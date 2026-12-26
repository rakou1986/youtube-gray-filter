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
```

---

## v2（YouTube Dark Filter / `youtube-gray-filter-v2.user.js`）

サムネイルと動画を単純に暗くするバージョンです。個人的にこちらのほうが好みです。  
CSSの `filter: brightness()` を使い、動画本体に加えて通常動画・Shorts・プレイヤー上などのサムネイルもまとめて暗くします。

### インストール

1. ブラウザに [Tampermonkey](https://www.tampermonkey.net/) を導入します。
2. 下のリンクをクリックし、開いた画面で **「インストール」** を押します。

👉 **[YouTube Dark Filter (v2) をインストール](https://raw.githubusercontent.com/rakou1986/youtube-gray-filter/main/youtube-gray-filter-v2.user.js)**

インストール後、YouTubeのタブを再読み込みすると反映されます。

### 明るさの調整

スクリプト内の `VIDEO_BRIGHTNESS`（動画）と `THUMBNAIL_BRIGHTNESS`（サムネイル）の数値（`0.0`〜`1.0`）を変えると、それぞれの明るさを個別に調整できます。

```js
const VIDEO_BRIGHTNESS = 0.6; // 動画の明るさ（0.0〜1.0）
const THUMBNAIL_BRIGHTNESS = 0.6; // サムネイルの明るさ（0.0〜1.0）
```

---

## バージョンの切り替え方法

元のバージョン（`YouTube Gray Filter`）と v2（`YouTube Dark Filter v2`）は別のスクリプトとして登録されます。両方を有効にするとフィルターが二重にかかってしまうため、片方のみを有効にして切り替えてください。

1. ブラウザのツールバーにある **Tampermonkey アイコン** をクリックし、**「ダッシュボード」** を開きます（YouTube を開いた状態でアイコンを押すと、その場で ON/OFF を切り替えることもできます）。
2. 使いたいバージョンのスイッチを **ON**、使わない方のスイッチを **OFF** にします。
3. YouTube のタブを再読み込みすると反映されます。

## アンインストール方法

1. ブラウザのツールバーにある **Tampermonkey アイコン** をクリックし、**「ダッシュボード」** を開きます。
2. 削除したいスクリプト（`YouTube Gray Filter` または `YouTube Dark Filter v2`）の行の右端にある **ゴミ箱アイコン（削除）** をクリックします。
3. 確認ダイアログが表示されたら削除を確定し、YouTube のタブを再読み込みします。

※ 一時的に止めたいだけの場合は、削除せずにスイッチを **OFF** にすれば無効化できます。

