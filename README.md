# PERFECT ダーツ知識クイズ

スマートフォンとPCのブラウザで動く、ログイン・データベース不要のクイズです。選択問題と記述問題に対応し、回答直後に正誤、模範解答、解説、出典を表示します。得点や回答履歴は保存しません。

## 手元で開く

`index.html` をブラウザで開いてください。ネット接続がなくても動作します（フォントは接続できる場合のみGoogle Fontsから読み込みます）。

## 問題を追加・編集する

`questions.js` の `window.QUIZ_QUESTIONS` 配列に問題を追加します。

- 選択問題: `type: 'choice'`、`options`、`correctIndex` を指定
- 記述問題: `type: 'written'`、`acceptedAnswers`、必要に応じて`requiredKeywords`、`displayAnswer`を指定
- 全問題に`explanation`、`sourceLabel`、`sourceUrl`を記入

記述採点は全角半角や空白、句読点などを正規化したうえで、登録済みの回答または全必須キーワードの一致で判定します。複雑な説明を要する回答は、必須語句を吟味して登録してください。

## GitHub Pagesで無料公開

1. GitHubで公開リポジトリを作り、このフォルダ内の4ファイルをアップロードします。
2. リポジトリの **Settings → Pages** を開き、公開元に `Deploy from a branch`、ブランチに `main`、フォルダに `/ (root)` を指定して保存します。
3. GitHubが表示する `https://ユーザー名.github.io/リポジトリ名/` のURLを共有します。
4. 更新時はファイルを再アップロードまたはコミットします。数分後に公開サイトへ反映されます。

プレイヤーはログイン不要ですが、GitHub Pagesの公開サイトとリポジトリの内容はインターネット上で公開されます。

## 免責と出典

この問題集は学習用に作成したオリジナル問題で、公式試験の過去問ではありません。問題は主にPERFECT公式競技規定の試合進行、得点判定、マナー・安全対策に基づいています。規定改定時には問題と解説を見直してください。

- [PERFECT プロテスト](https://www.prodarts.jp/protest/)
- [PERFECT 競技規定](https://www.prodarts.jp/about/rule/)
