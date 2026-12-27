export type QueueStatus = {
  queue_date: string
  waiting_count: number
  current_number: number | null
  calling_numbers: number[]
}

type ApiErrorResponse = {
  error?: {
    code?: string
    message?: string
  }
}

export async function fetchQueueStatus(): Promise<QueueStatus> {
  const res = await fetch('/api/queue/status')

  if (!res.ok) {
    let message = `APIエラーが発生しました (HTTP ${res.status})`
    try {
      const body = (await res.json()) as ApiErrorResponse
      if (body.error?.message) {
        message = body.error.message
      }
    } catch {
      // JSONとして読めないエラー応答の場合はデフォルトメッセージを使う
    }
    throw new Error(message)
  }

  return (await res.json()) as QueueStatus
}
