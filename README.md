# clinic-booking-web

クリニック全体を対象とした**順番待ち制（整理券方式）**予約システムのフロントエンドリポジトリ。  
React + TypeScript + Vite を用いて実装しています。

> 本リポジトリはバックエンド API（`clinic-booking-api`）と連携して動作する、フロントエンド開発の学習・検証を目的としたプロジェクトです。

## 技術スタック

- **フレームワーク / ライブラリ**: React 19
- **言語**: TypeScript
- **ビルドツール / 開発サーバー**: Vite
- **Linter**: ESLint
- **パッケージマネージャ**: pnpm

## セットアップ & 起動手順

### 1. 依存パッケージのインストール

```bash
pnpm install
```

### 2. 開発サーバーの起動

```bash
pnpm dev
```

起動後、コンソールに表示されるローカル URL（デフォルト: `http://localhost:5173`）をブラウザで開いて確認します。

## 主なコマンド

| コマンド | 説明 |
| :--- | :--- |
| `pnpm dev` | 開発サーバーを起動（HMR 対応） |
| `pnpm build` | TypeScript の型チェックと本番用ビルド（`dist/` に出力） |
| `pnpm lint` | ESLint によるコードチェックを実行 |
| `pnpm preview` | ビルド済みファイル（`dist/`）をローカルで確認 |
