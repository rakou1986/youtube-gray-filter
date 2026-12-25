# YouTube White to Gray

YouTube動画のまぶしい白い部分を中心にグレーへ抑える、Tampermonkey用のUserScriptです。  
SVGフィルター（トーンカーブ）を使い、暗いシーンを潰しすぎずにハイライトのまぶしさだけを軽減します。

## インストール

1. ブラウザに [Tampermonkey](https://www.tampermonkey.net/) を導入します。
2. 下のリンクをクリックし、開いた画面で **「インストール」** を押します。

👉 **[YouTube White to Gray をインストール](https://raw.githubusercontent.com/rakou1986/youtube-white-to-gray/main/youtube-white-to-gray.user.js)**

インストール後、YouTubeのタブを再読み込みすると反映されます。

## 明るさの調整

スクリプト内の `CURVE` の数値を変えると、暗さや白の抑え具合を微調整できます。

```js
const CURVE = '0 0.08 0.17 0.25 0.34 0.42 0.50 0.57 0.61 0.62 0.62';