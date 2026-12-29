---
title: SSRカードメーカーのテキスト編集｜フォント・箔カラー・文字の凹凸
slug: 2026-09-23-ssr-card-maker-text-ja
date: '2026-12-30'
updated: '2026-12-30'
status: published
category: implementation
tags: [ssr-card-maker, guide, image-editing]
summary: タイトルと説明文を別々に編集し、フォント、配置、箔カラー、テクスチャを調整します。フレームに合わせる機能や文字の凹凸を使える条件も解説します。
canonical: /notes/2026-09-23-ssr-card-maker-text-ja/
lang: ja
translationOf: 2026-09-23-ssr-card-maker-text
---

`編集`画面の`テキスト項目`で編集したい文字を選ぶと、**基本設定**、**箔・光**、**テクスチャ・凹凸**のタブが表示されます。タイトルだけを金色に輝かせ、下の説明文には加工を加えずにおくなど、項目ごとに設定できます。

[オリジナルSSRカードメーカーを開く](https://yioo.link/tools/ja/image/ssr-card-maker/)・[基本の使い方](/notes/2026-09-23-ssr-card-maker-guide-ja/)

比較画像を押すと拡大できます。スマートフォンで表が画面に収まらないときは、表の中を横にスワイプしてください。

比較にはキャラクターと背景の画像に専用フレームを重ねたカードを使いました。タイトルは「Karahe」、下の説明文は「Custom holographic card」です。各表では同じ位置を切り出し、色、明るさ、コントラストは補正していません。文字の効果はカード全体を見るよりも、タイトルを拡大したほうがよく分かります。

**変更前は、各表で比べる設定を変える前のカード**です。フォント、色、配置を比べる表では文字のホログラムをオフにし、後半の質感を比べる表では光の効果をオンにしています。表によって基準の画像の設定が異なるので、分けて見てください。

## テキスト項目ごとに編集する

1. 左側で編集したい項目を選びます。新しい項目は`テキスト追加`で作ります。
2. `基本設定`で内容、フォント、文字色、位置、サイズを決めます。
3. 文字を輝かせるには、`箔・光`で`ホログラム質感`をオンにします。
4. `テクスチャ・凹凸`で表面の模様を選び、文字の立体加工をフラット、エンボス、デボスから選びます。

`このテキストを非表示`を使うと、**選んだ項目だけ**が隠れます。一時的に消して比べたいときは非表示にし、不要な項目は`削除`で消します。**最後の1件は削除できないので、文字のないカードにするには、残った項目を非表示にしてください。** タイトルと下の説明文は別々に編集します。

## 基本設定

ここで基準にするタイトルは、フォントがCinzel、サイズが32px、文字色が #c4b7e6、横位置が51%、縦位置が3.8%です。作例のカードに合わせた値で、ツールを開いたときの初期値とは異なります。

### フォント

| 変更前・Cinzel | 変更後・EB Garamond |
| --- | --- |
| [![Cinzelで組んだタイトル「Karahe」](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-base.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-base.webp) | [![EB Garamondで組んだ同じタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-serif.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-serif.webp) |

同じ文章でも、フォントを変えるだけで幅や印象が変わります。長い名前をタイトルにするなら、先にフォントを決めてからサイズと位置を合わせましょう。表では欧文フォントを2種類比べました。日本語や韓国語の見え方は実際に入力して確かめてください。

フォントの一覧には、システムの標準フォントのほか、Noto Sans JP、Noto Serif JP、Dela Gothic One、Zen Maru Gothic Bold、韓国語・欧文用のNoto Sans KR、Noto Serif KR、Black Han Sans、Do Hyeon、Jua、Yeon Sung、MaruBuri Bold、Hahmlet、Gmarket Sans Bold、欧文用のCinzel、Cabin、Jost、EB Garamondなどがあります。初めて使うウェブフォントはダウンロードが終わってから字形を確認します。日本語なら「はじめてのカード」のような短いタイトルで`Noto Sans JP`を、韓国語ならNoto Sans KRを試し、枠に収まるようにサイズを調整してください。

### 文字の基本色

| 変更前・薄紫 #c4b7e6 | 変更後・黄色 #ffe070 |
| --- | --- |
| [![文字の基本色を薄紫に設定](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-base.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-base.webp) | [![文字の基本色を黄色に設定](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-gold-color.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-gold-color.webp) |

ここで選ぶのは**文字そのものの基本色**です。後で選ぶ`箔カラー`とは別に設定します。ホログラムを切ってあるので、文字色の変化だけを確認できます。

### サイズ

| 変更前・32px | 変更後・44px |
| --- | --- |
| [![タイトルのサイズ 32px](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-base.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-base.webp) | [![タイトルのサイズ 44px](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-size44.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-size44.webp) |

大きくしたら、タイトル欄からはみ出したりフレームと重なったりしていないか確認します。同じ数値でもフォントによって文字が占める面積は変わります。

### 位置

| 変更前・縦位置 3.8% | 変更後・縦位置 10% |
| --- | --- |
| [![フレームのタイトル欄に配置した文字](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/full/text-base.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/full/text-base.webp) | [![下に移動したタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/full/text-move.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/full/text-move.webp) |

横位置と縦位置を調整し、フレームの空きに合わせます。右側は移動の様子を示す例です。数値を入力して微調整するほか、テキストの編集中にプレビュー上の文字をドラッグして移動できます。

フレームのタイトル欄や説明欄に連動している項目は、`フレームに合わせる`で位置とサイズを合わせ直せます。`テキスト追加`で作った項目はフレームに連動しないので、自分で位置とサイズを調整します。自分でアップロードしたフレーム画像を使うときも、文字を入れる場所を確認しながら合わせてください。

## ホログラム質感をオンにする

ここからは、**カードの反射パターン強さ80%、直接光の強さ40%、昼光、おすすめ角度**で統一します。カード全体の表面テクスチャは`なし`にし、フレームと下の説明文の個別のホログラムはオフにしました。タイトルだけを比べます。

| 変更前・タイトルのホログラムはオフ | 変更後・タイトルのホログラムはオン |
| --- | --- |
| [![タイトルのホログラムをオフにした状態](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-optics-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-optics-off.webp) | [![タイトルのホログラムをオンにした状態、表面テクスチャなし](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-optics-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-optics-classic.webp) |

右側はフラット、クラシックスペクトル、文字面の反射100%、きらめき70%、表面テクスチャなしです。**この組み合わせと角度では、オンにするだけでは変化はわずかです。** 白い光と縁の見え方に少し差があります。

| 変更前・表面テクスチャなし | 変更後・コントゥア 100% |
| --- | --- |
| [![表面テクスチャなしのホログラムタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-optics-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-optics-classic.webp) | [![コントゥアの強さ 100%のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) |

同じ文字にコントゥアを選び、テクスチャの強さを100%にすると、文字の内側の色の反射がぐっと見えやすくなります。輝きが弱いと感じたら、ホログラムのチェックだけでなく、**テクスチャ、強さ、光の位置**も確認してください。

## 箔カラー

以下のパレット比較はすべて、**フラット、コントゥアの強さ100%、密度100%、角度0°、文字面の反射100%、きらめき70%です**。小さなタイトルでも色の差が分かるようにした設定です。いつもここまで強くする必要はありません。左側はすべてクラシックスペクトルです。

### ソフトオーロラ

| 変更前・クラシックスペクトル | 変更後・ソフトオーロラ |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![ソフトオーロラのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-aurora.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-aurora.webp) |

ミント、紫、ピンクを組み合わせています。同じ模様のまま反射色の印象が変わります。

### コズミックダスト

| 変更前・クラシックスペクトル | 変更後・コズミックダスト |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![コズミックダストのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-cosmic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-cosmic.webp) |

紫、青緑、オレンジの配色です。模様は表面テクスチャで選びます。

### ギルデッド格子

| 変更前・クラシックスペクトル | 変更後・ギルデッド格子 |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![ギルデッド格子のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-gilded.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-gilded.webp) |

黄色、金色、温かみのあるオレンジが中心になります。この表では金色への変化が比較的よく分かります。

### プリズムブルーム

| 変更前・クラシックスペクトル | 変更後・プリズムブルーム |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![プリズムブルームのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-prism.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-prism.webp) |

ピンク、シアン、黄緑を組み合わせています。文字ごとにどの色が見えるかは、光の位置とテクスチャで変わります。

### フルスペクトル

| 変更前・クラシックスペクトル | 変更後・フルスペクトル |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![フルスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-full.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-full.webp) |

鮮やかな原色がいくつも並ぶ虹色の反射を試したいときに向いています。フルスペクトルを選んでも、1枚の画像にすべての色が均等に現れるわけではありません。

### ラディアントライン

| 変更前・クラシックスペクトル | 変更後・ラディアントライン |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![ラディアントラインのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-radiant.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-radiant.webp) |

オレンジ、青、紫の配色です。ここで選ぶのは色なので、線の模様自体を変えたい場合は表面テクスチャも確認してください。

### レリックウェーブ

| 変更前・クラシックスペクトル | 変更後・レリックウェーブ |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![レリックウェーブのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-relic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-relic.webp) |

黄緑、青緑、オレンジを使います。パレットを変えてもフォントや文字の輪郭は変わりません。

### エナジーフラックス

| 変更前・クラシックスペクトル | 変更後・エナジーフラックス |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![エナジーフラックスのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-energy.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-energy.webp) |

緑、青、ピンクの配色です。カード全体と同じ反射色にしたい場合は、固定のパレットの代わりに`カードパレットを継承`を選べます。文字の基本色は変わりません。

### シルバーとカスタムカラー

| 変更前・クラシックスペクトル | 変更後・シルバー |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![シルバーを選んだタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-silver.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-silver.webp) |

| 変更前・クラシックスペクトル | 変更後・カスタムカラー #e8b947 |
| --- | --- |
| [![クラシックスペクトルのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![カスタムカラーで箔の色を指定したタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-custom.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-color100-custom.webp) |

シルバーでは銀色系の光が、カスタムカラーでは自分で選んだ色の光が反射します。ただし、**今回のようにテクスチャの反射が強い組み合わせでは、虹色が残ります。** 文字自体の色を変えるには、基本設定の`文字色`を使ってください。

## 文字面の反射ときらめき

ここではコントゥアの**強さを40%にして**比べます。パレットの比較で使った100%のときよりも、文字の色が穏やかに見えます。

| 変更前・文字面の反射 25% | 変更後・文字面の反射 100% |
| --- | --- |
| [![文字面の反射 25%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-face25.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-face25.webp) | [![文字面の反射 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp) |

文字面の反射では、素材の反射が文字にどのくらい現れるかを調整します。文字の基本色と不透明度はそのままです。上の表ではきらめきを70%に固定しました。

| 変更前・きらめき 0% | 変更後・きらめき 70% |
| --- | --- |
| [![文字のきらめき 0%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-sparkle0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-sparkle0.webp) | [![文字のきらめき 70%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp) |

きらめきは、明るいハイライトの出方を調整します。このタイトルと角度では違いはわずかです。静止画で分かりにくければ、光を文字のほうに動かしながら確認してください。

## テクスチャ・凹凸

### フラット・エンボス・デボス

| 通常・フラット | エンボス (凸) | デボス (凹) |
| --- | --- | --- |
| [![コントゥアを使ったフラットなタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![コントゥアを使ったエンボスのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-raised100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-raised100.webp) | [![コントゥアを使ったデボスのタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset100.webp) |

コントゥアの強さは100%です。エンボスとデボスは、凹凸の深さを100%、側面のなめらかさを42%にそろえました。フラットにはこの2項目は適用されません。エンボスは盛り上がった文字の縁、デボスはくぼんだ文字の縁での光の反応を表します。印刷素材でカード全体に施すエンボス・デボスとは違い、**選択した文字の形**が基準になります。

この大きさのタイトルでは3つの仕上がりの差は小さく、色鮮やかな模様に縁の違いが隠れることもあります。カードを傾けながら、文字の縁のどちら側が明るく、どちら側が暗くなるかを見てください。

### 凹凸の深さと側面のなめらかさ

どちらも`ホログラム質感`をオンにし、**エンボス (凸) またはデボス (凹)** を選ぶと調整できます。フラットでは操作できません。

| 変更前・デボスの深さ 25% | 変更後・デボスの深さ 100% |
| --- | --- |
| [![デボスの深さ 25%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset-depth25.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset-depth25.webp) | [![デボスの深さ 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset40.webp) |

コントゥアの強さを40%にして比べました。深さの値で調整するのは、画面上での凹凸の見え方です。

| 変更前・側面のなめらかさ 42% | 変更後・側面のなめらかさ 100% |
| --- | --- |
| [![デボスの側面のなめらかさ 42%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset40.webp) | [![デボスの側面のなめらかさ 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset-soft100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-inset-soft100.webp) |

文字の縁で光と影がどれだけ滑らかにつながるかを調整します。小さい文字ではわずかな違いなので、タイトルを拡大したり、光を動かしたりして判断してください。

### 文字専用の表面テクスチャ

| 変更前・コントゥア | 変更後・シェブロン |
| --- | --- |
| [![コントゥアを使ったタイトルのテクスチャ](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![シェブロンを使ったタイトルのテクスチャ](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-chevron.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-chevron.webp) |

| 変更前・コントゥア | 変更後・放射状 |
| --- | --- |
| [![コントゥアを使ったタイトルのテクスチャ](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) | [![放射状を使ったタイトルのテクスチャ](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-radial.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-radial.webp) |

いずれもテクスチャの強さは100%です。カード全体とは別のテクスチャをタイトルだけに指定できます。文字は面積が狭いので、カード全体では大きな模様に見えていたものが、小さな光のかけらのように見えることがあります。

`カードテクスチャを継承`を選ぶとカード全体のテクスチャが使われ、`なし`を選ぶと文字の表面からその模様が消えます。新しいテクスチャは`テクスチャを追加`から取り込めます。

| 変更前・コントゥア 40% | 変更後・カスタムテクスチャ 40% |
| --- | --- |
| [![コントゥアの強さ 40%](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp) | [![カスタムテクスチャ「Satin-Weave」](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-custom-texture.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-custom-texture.webp) |

右側では、プロジェクトのZIPから復元したカスタムテクスチャ「Satin-Weave」を選びました。

### 強さ・密度・角度

| 変更前・テクスチャ強さ 40% | 変更後・テクスチャ強さ 100% |
| --- | --- |
| [![テクスチャ強さ 40%のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp) | [![テクスチャ強さ 100%のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-texture-contour.webp) |

このカードでは強さによる違いがはっきり出ます。文字が華やかになりすぎて読みにくいときは、箔カラーを変える前にテクスチャの強さを下げてみてください。

| 変更前・密度 100% | 変更後・密度 200% |
| --- | --- |
| [![テクスチャ密度 100%のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp) | [![テクスチャ密度 200%のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-density200.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-density200.webp) |

密度は模様の細かさを変えます。この表では強さが40%なので、変化は控えめです。密度を上げると、小さな文字では模様が細かくなりすぎることがあります。

| 変更前・角度 0° | 変更後・角度 90° |
| --- | --- |
| [![テクスチャ角度 0°のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-contour40.webp) | [![テクスチャ角度 90°のタイトル](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-angle90.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-text/text-package5-crops/detail/text-angle90.webp) |

ここでの角度は**表面の模様の向き**を変えます。文字やカードの向きは変わりません。光の帯の向きはフォイルの`反射帯の角度`で調整します。

## 仕上げの確認

- カード全体が見える大きさに戻し、タイトルと説明文の両方が読めるか確認します。
- 文字色、箔カラー、表面テクスチャは一度に変えず、一つずつ比べます。
- テクスチャを調整するには`ホログラム質感`をオンにします。凹凸の深さや側面のなめらかさも調整するには、さらにエンボスかデボスを選びます。
- 編集画面で見た反射を保存するには、PNGの書き出し時に角度か正面ライトスイープの位置も確認します。
- 後で文章を書き換えるなら、プロジェクト情報を含むZIPも保管してください。PNGにした文字は、編集可能なテキスト項目としては残りません。

このガイドで紹介した凹凸や反射はデジタル表現です。実際の金箔、銀箔、デボス加工の色や深さは、印刷会社のサンプルで確認してください。


## 関連ガイド

[基本の使い方](/notes/2026-09-23-ssr-card-maker-guide-ja/)・[印刷素材](/notes/2026-09-23-ssr-card-maker-print-materials-ja/)・[フォイル](/notes/2026-09-23-ssr-card-maker-foil-ja/)・[表面仕上げ](/notes/2026-09-23-ssr-card-maker-surface-finishes-ja/)・[光・環境・インク](/notes/2026-09-23-ssr-card-maker-lighting-inks-ja/)

---

> **AI disclosure**
>
> Translated with OpenAI Codex using GPT-6.3 Astra (xhigh reasoning). Reviewed and edited by Yioo.
