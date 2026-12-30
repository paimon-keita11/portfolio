# KEITA | Portfolio

7匹の犬が経歴、スキル、制作物、資格、技術記事、連絡先を案内する静的サイトです。React、TypeScript、Vite、CSS Modules、GSAP、SVG、React Router を使っています。画像とフォントはローカルから読み込みます。

## Windows 11 での起動

Node.js 24 LTS（npm 同梱）と VS Code をインストールし、このフォルダを開きます。PowerShell で以下を実行します。

```powershell
node -v
npm.cmd ci
npm.cmd run dev
```

ターミナルに表示された http://127.0.0.1:5173/ を開きます。ポートが使用中なら表示された番号を使ってください。停止は Ctrl+C です。起動だけで外部公開されることはありません。

## 品質確認とビルド

```powershell
npm.cmd run format
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npx.cmd vite preview --host 127.0.0.1
```

Prettier、ESLint、TypeScript、Node のテストランナーを使います。テスト対象は犬のリンクと素材、資格数、記事検索と並び替えです。ビルド結果は dist に出力されます。相対 base と HashRouter を使うため、サブディレクトリや #/skills などの再読み込みに対応します。表示確認は幅 375、768、1024、1366、1920px で行い、Tab と Enter、左下の停止ボタン、記事検索、メニューも確認してください。

## 内容の更新

基本情報は src/data/content.ts にあります。

- name、roles、specialty、intro、career、vision で氏名、肩書き、専門分野、自己紹介、経歴、強みと目標を編集します。career は年月、見出し、説明の順です。年月は未確認のため空欄です。氏名を変える際は index.html の検索・OGP用テキストも更新してください。
- social にサービス名と公開プロフィールURLを追加すると Home と Contact に反映されます。
- skills と experience で技術名と実務・個人学習の区分を管理します。アイコンは icons と src/data/logos.ts に Devicon の SVG を登録します。
- certificates の該当カテゴリに `{ title: "資格名" }` を追加します。取得年月 date、認定機関 issuer、認定証 url、有効期限 expiry、バッジ画像 badge は任意です。利用条件を確認した画像のみ使用してください。
- works は確認済みの制作物が揃うまで空です。Work 型に従って category、title、summary、tech（文字列配列）、role を登録します。thumbnail は ./images/works/ 以下のパスを指定できます。github、article、url は任意です。EC-CUBE や Mailpit の貢献は OSS Contributions に登録できます。
- annual、period、award は年間実績です。記事の自動取得では上書きされません。

### イラストと色

public/images/dogs/ の同名 WebP を透明背景の正方形に近い画像に差し替えます。目の位置は src/components/Dog.tsx の eyes、重なり、動かす範囲やクリック領域は src/styles/site.module.css の .pack と .part で調整します。背景は public/images/backgrounds/、テーマ色は CSS 冒頭の :root で管理します。左下のボタンで動きを止められます。OS の視差効果軽減設定も参照します。

## Qiita

`npm.cmd run articles` で keitakei777 の公開記事を100件ずつ取得し、全件の検証後に src/data/articles.json を置き換えます。通信失敗、空の結果や重複時には前回分を維持します。対象を変える場合は scripts/fetch-qiita.mjs と social を変更してください。認証が必要な場合だけ環境変数 QIITA_TOKEN を使用します。VITE_ 接頭辞や公開ファイルにはトークンを入れないでください。

## 将来 GitHub Pages に公開する場合

非公開リポジトリへの push ではサイトを公開しません。公開を決めるまでは以下の手動ワークフローを実行しないでください。

1. 公開先に合わせて public/sitemap.xml を更新します。現在は paimon-keita11.github.io/portfolio/ を仮定しています。ハッシュ内のページは個別に登録していません。
2. GitHub の Settings → Pages で Source に GitHub Actions を選択します。必要なら Settings → Secrets and variables → Actions に QIITA_TOKEN を登録します。
3. Actions → Deploy Pages → Run workflow で main を選択すると .github/workflows/deploy.yml が依存関係の導入、静的検査、テスト、ビルドを実行し、成功時に dist を公開します。
4. .github/workflows/update-articles.yml はActions → Update Qiita → Run workflow の main 選択で動きます。変更がある場合は記事JSONを main にコミットし、デプロイ処理を再利用します。保護ブランチでは bot の書き込み権限を確認してください。更新処理にも公開が含まれます。

## 表示設定と軽量画像

ヘッダーで表示言語とテーマを切り替えます。初期値は日本語と端末の配色です。設定はブラウザ内の localStorage に保存します。翻訳は src/data/language.ts で管理し、Qiita記事名とタグは原文を使います。犬の画像変更後は node scripts/responsive.mjs を実行し、small 内の縮小版も更新してください。

## 天気の演出

左下の雲でオン・オフを切り替えます。利用には HTTPS または localhost / 127.0.0.1 と位置情報の許可が必要です。緯度経度は小数第1位に丸め、Open-Meteo に現在の weather_code のみ問い合わせます。位置と設定は保存せず、再読み込み時はオフです。表示中は30分ごとに更新します。晴れ・ほぼ晴れは光、霧雨・雨・雷雨は雨、降雪は雪に変換し、それ以外や取得失敗時は元の背景です。気象データは [Open-Meteo](https://open-meteo.com/)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。無料APIは非商用向けです。公開前に[利用条件](https://open-meteo.com/en/terms)をご確認ください。
