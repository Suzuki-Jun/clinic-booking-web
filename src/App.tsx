import { useEffect, useState } from 'react'
import { fetchQueueStatus, type QueueStatus } from './api/queue'
import './App.css'

function App() {
  const [status, setStatus] = useState<QueueStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadStatus = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchQueueStatus()
      setStatus(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : '通信エラーが発生しました')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    fetchQueueStatus()
      .then((data) => {
        if (!cancelled) {
          setStatus(data)
          setError(null)
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : '通信エラーが発生しました')
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="container">
      <header className="header">
        <h1>クリニック順番待ち状況</h1>
        <button
          type="button"
          className="refresh-button"
          onClick={loadStatus}
          disabled={loading}
        >
          {loading ? '更新中...' : '最新に更新'}
        </button>
      </header>

      {error && (
        <div className="error-box" role="alert">
          <p>{error}</p>
          <p className="error-hint">
            Go API（localhost:8080）が起動しているか確認してください。
          </p>
        </div>
      )}

      {!error && status && (
        <section className="status-card">
          <p className="queue-date">日付: {status.queue_date}</p>

          <div className="metrics">
            <div className="metric">
              <span className="metric-label">現在の呼び出し番号</span>
              <strong className="metric-value">
                {status.current_number !== null
                  ? `${status.current_number} 番`
                  : '呼出なし'}
              </strong>
            </div>

            <div className="metric">
              <span className="metric-label">現在の待ち人数</span>
              <strong className="metric-value">{status.waiting_count} 人</strong>
            </div>
          </div>

          {status.calling_numbers.length > 0 && (
            <p className="calling-list">
              呼び出し中の番号: {status.calling_numbers.join(' / ')}
            </p>
          )}
        </section>
      )}

      {!error && !status && loading && <p className="loading-text">読み込み中...</p>}
    </main>
  )
}

export default App
