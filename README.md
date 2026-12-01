# Math Path

中学数学から高校数学まで、範囲を選んでランダム問題に取り組める静的サイトです。スマートフォンにも対応しています。

## できること

- 高校数学の全範囲、中学数学の全範囲、教科・学年、単元を選んで出題
- 数字を入れ替えて繰り返し解ける問題と、ヒント・解き方の表示
- 回答数、正答数、学習時間、現在の学習範囲を記録
- 回答数・正答数・学習時間のランキング
- ゲスト利用では、この端末のブラウザーに記録を保存
- Supabase 接続後はメール登録、記録の同期、共有ランキングを利用
- GitHub Actions から GitHub Pages へ自動公開

問題はパラメーターを変えて生成します。指定された `index.html`、`script.js`、`style.css` は空ファイルだったため、読み込める既存問題データはありませんでした。このサイトには、中学1〜3年と数I・A・II・B・III・Cの45単元を扱う問題生成式を収録しています。

## まず試す

`index.html` をブラウザーで開けば、ゲストとして問題演習を試せます。回答・学習時間はブラウザーの `localStorage` に保存されます。別の端末や別のブラウザーには自動で共有されません。

## 登録と共有ランキングを有効にする

アカウント登録と全ユーザー共通のランキングには Supabase プロジェクトが必要です。

1. Supabase でプロジェクトを作ります。
2. Supabase の SQL Editor で [`supabase/schema.sql`](supabase/schema.sql) の内容を一度実行します。
3. Supabase の Project Settings から Project URL と **Publishable key** を確認します。`secret` / `service_role` key は使わないでください。
4. [`config.js`](config.js) の `supabaseUrl` と `supabasePublishableKey` に、Project URL と Publishable key を設定します。公開用 key はブラウザーに配布されます。データの読み書きは SQL の RLS と RPC 関数で制限します。
5. Supabase の [Redirect URLs 設定](https://supabase.com/docs/guides/auth/redirect-urls)で Site URL と Redirect URL に、公開予定の GitHub Pages URL を登録します。メール確認を有効にする場合は、確認メールから戻る URL も設定してください。
6. ファイル一式を GitHub リポジトリのルートに push します。リポジトリの Settings → Pages で Build and deployment の Source を **GitHub Actions** にします。詳しくは [GitHub Pages の公式ガイド](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically)を参照してください。
7. `main` ブランチへの push 後、Actions の `Deploy Math Path to GitHub Pages` が完了すると公開されます。リポジトリの Pages 設定にサイト URL が表示されます。

GitHub Pages は静的サイトを配信します。ユーザー認証・複数人の記録共有は Supabase が担当し、GitHub Pages だけではアカウントや共有ランキングは有効になりません。

## 保存する情報

- Supabase Auth: 登録メールアドレスと認証情報（Supabase が管理）
- `profiles`: ニックネーム、回答数、正答数、学習時間（ランキング用）
- `study_status`: 現在の学習範囲（本人のアカウントだけが読める設定）
- 学習した問題の単元別内訳: ブラウザー内に保存。アカウント接続時も同じブラウザーでのみ表示

ランキングにはニックネームと集計値が表示されます。実名、学校名、連絡先を表示名に使わないでください。ゲスト記録を消す場合はブラウザーのサイトデータを削除してください。

## ファイル

- `index.html` — ページ構成
- `style.css` — レスポンシブデザイン
- `script.js` — 問題生成、採点、記録、ランキング、認証連携
- `config.js` — Supabase 接続設定
- `supabase/schema.sql` — テーブル、権限、集計用関数
- `.github/workflows/deploy.yml` — GitHub Pages の自動公開
