# 読んで絵に（物語の場面を組み立てる）

公開URL: https://sorafjah.github.io/yondee/

- `index.html` は `src/` から組み立てたファイルです。直すときは `src/` を直して `node src/build.mjs 版の名前` を実行します。
- 物語と答えは `src/data.js`、絵は `src/art.js`、ふりがなの辞書は `src/ruby.js` です。
- `node src/lint.mjs` で、ふりがなのない漢字を探せます。
- 物語はすべて自作です。読み上げは `sorafjah/tts`（ぴよよみあげ）を使い、使えないときは端末の声で読みます。
