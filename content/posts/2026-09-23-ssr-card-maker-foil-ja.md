---
title: SSRカードメーカーのフォイル｜光の反射と虹色の輝き、表面の模様
slug: 2026-09-23-ssr-card-maker-foil-ja
date: '2026-12-30'
updated: '2026-12-30'
status: published
category: implementation
tags: [ssr-card-maker, guide, image-editing]
summary: フォイルプリセット、反射方式、配色、表面テクスチャを作例で比較します。強さや密度、角度の調整と、対象ごとに異なる模様を付ける方法を解説します。
canonical: /notes/2026-09-23-ssr-card-maker-foil-ja/
lang: ja
translationOf: 2026-09-23-ssr-card-maker-foil
---

`カード詳細`の`フォイル`では、カードに光が当たったときの反射や細かな模様を選びます。大きく流れる光の形と、その光を受けて浮かび上がる表面のテクスチャは、別々に変えられます。

[オリジナルSSRカードメーカーを開く](https://yioo.link/tools/ja/image/ssr-card-maker/)・[基本の使い方](/notes/2026-09-23-ssr-card-maker-guide-ja/)

比較画像を押すと拡大できます。スマートフォンで表が画面に収まらないときは、表の中を横にスワイプしてください。

各表の**変更前は、比較する設定を変える前のカード**です。アップロードした絵にはすでにフレームと文字を配置してあります。作例には同じキャラクターと背景、専用フレーム、タイトル「Karahe」、下部の説明文を使いました。用紙、白押さえ、特殊インク、コート、エンボス、デボスはオフにしました。フレームと文字に個別にかけるホログラム効果も、対象別の作例まではオフです。

画像はすべて同じおすすめ角度で、照明を昼光にして保存しました。静止画に写るのは一つの角度から見た様子だけで、動かしたときの反射の変化までは分かりません。

## 最初に押さえておきたい設定の違い

- **フォイルプリセット**　反射パターン、色、テクスチャ、強さをまとめて選べます。
- **反射方式**　幅広い光の帯や細い線、交差する光など、反射の仕方を選びます。
- **反射パターン**　反射の流れのベースとなる形です。細かな模様は表面テクスチャで選びます。
- **反射カラーとスペクトル**　`反射カラー`で選ぶ光の色の組み合わせです。元の絵や文字の基本色は変わりません。
- **表面テクスチャ**　光を受けたときに現れる細い線や格子などの模様です。

まずプリセットを選び、反射方式と表面テクスチャを一つずつ変えてみると、違いをつかみやすくなります。金属光沢のある素材やフィルムを変えるには、[表面仕上げのガイド](/notes/2026-09-23-ssr-card-maker-surface-finishes-ja/)をご覧ください。`ホログラム素材`もそちらのメニューにあります。

## フォイルプリセット

迷ったら、`クラシック`の曲線、`回折 (ディフラクション)`のV字、`プリズマティック`の放射状の線を見比べてみてください。模様が決まったら、`反射設定`で光の動きを変えます。

以下の表の左側は、反射パターン強さと直接光の強さを0%にし、表面テクスチャを外したカードです。右側はプリセットを適用した結果です。**プリセットを選ぶと複数の設定が一度に変わります。**

現在、フォイルプリセットを選んでも反射方式は自動で切り替わりません。以下の作例もすべて`スタンダード`に固定しました。一部の名前の横にある「おすすめ」は、相性のよい反射方式です。使いたい場合は`反射設定`で別に選んでください。

### クラシック

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![クラシックのフォイルプリセット](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-classic.webp) |

穏やかな反射と、等高線のような`コントゥア`のテクスチャを組み合わせた基本の設定です。暗い服や髪の毛の上に、細くうねる線が見えます。

### 回折 (ディフラクション)

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![フォイルプリセットの回折 (ディフラクション)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-diffraction.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-diffraction.webp) |

斜めに流れる反射パターンと、V字が連なるシェブロンのテクスチャを組み合わせています。

### プリズマティック

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![プリズマティックのフォイルプリセット](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-prismatic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-prismatic.webp) |

反射とテクスチャの両方に放射状のパターンを使います。クラシックの緩やかな曲線と比べると、線が一方向に集まったり、広がったりして見えます。

### リバース格子

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![リバース格子のフォイルプリセット、スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-reverse-lattice.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-reverse-lattice.webp) |

目の細かい格子と金色系の反射を組み合わせています。おすすめの反射方式は`リバースフィールド`です。上の画像は、おすすめの反射方式に切り替えず、プリセットだけを適用したものです。

### ホロスキャン

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![ホロスキャンのフォイルプリセット、スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-holo-scan.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-holo-scan.webp) |

細かな線が並ぶ模様に、柔らかなオーロラ調の色を合わせています。おすすめの`ホロフォイル`を別に選ぶと、細い線状の光も加わります。

### プリズムダスト

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![プリズムダストのフォイルプリセット、スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-prism-dust.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-prism-dust.webp) |

コントゥアの模様を少し大きくし、紫や青緑の反射と組み合わせています。粒がきらめくような効果を加えるには、おすすめの`アメイジングプリズム`を選びます。

### ラディアントフォーカス

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![ラディアントフォーカスのフォイルプリセット、スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-radiant-focus.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-radiant-focus.webp) |

放射状のテクスチャの密度を下げ、線の流れを大きく見せます。おすすめの反射方式は`ラディアントスペクトル`です。

### Vクロス

| 変更前 | 変更後 |
| --- | --- |
| [![フォイル効果を切った比較用カード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![Vクロスのフォイルプリセット、スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-v-cross.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/preset-v-cross.webp) |

斜めに傾いたシェブロンの模様に緑、青、マゼンタを合わせています。光が交差する様子を見るには、おすすめの`Vスペクトル`を別に選んでください。

## 反射方式

`反射設定`で選びます。ここではテクスチャをオフにして、広い範囲に出る光の違いを比べました。2番目以降の表の左側は、**すでにスタンダードを適用したカード**です。

### スタンダード

| 変更前・フォイル効果なし | 変更後・スタンダード |
| --- | --- |
| [![フォイル効果なし](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/foil-off.webp) | [![スタンダード、表面テクスチャなし](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) |

カードを横切る幅広い光の帯と、光源の周りの明るさを表現します。細かな模様を外して光だけを残しても、色の均一な服や暗い髪の毛の上で、どこが明るくなるかが分かります。

### リバースフィールド

| 変更前・スタンダード | 変更後・リバースフィールド |
| --- | --- |
| [![スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![リバースフィールド](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-reverse-field.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-reverse-field.webp) |

広い面に出る反射の強さと、光の帯の分布が変わります。今回の条件では、スタンダードとの差は比較的穏やかです。

### ホロフォイル

| 変更前・スタンダード | 変更後・ホロフォイル |
| --- | --- |
| [![スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![ホロフォイル](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-holofoil.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-holofoil.webp) |

広い範囲の反射に細い線状の光が重なります。この作例では服や髪に繰り返し現れる縦の線が目立ちます。表面テクスチャを付けなくても、反射方式自体から生じる線です。

### アメイジングプリズム

| 変更前・スタンダード | 変更後・アメイジングプリズム |
| --- | --- |
| [![スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![アメイジングプリズム](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-amazing-prism.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-amazing-prism.webp) |

さまざまな方向からの反射と細かな粒のきらめきが混ざります。均一に流れる光の帯より、ところどころがきらっと光る印象を出したいときに向いています。粒が小さいため、縮小したカードでは違いが分かりにくいことがあります。

### ラディアントスペクトル

| 変更前・スタンダード | 変更後・ラディアントスペクトル |
| --- | --- |
| [![スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![ラディアントスペクトル](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-radiant-spectrum.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-radiant-spectrum.webp) |

方向の異なる色の反射を重ねて見せます。格子をカードに固定したいときは、後で紹介する表面テクスチャの`ラディアント格子`を選びます。

### Vスペクトル

| 変更前・スタンダード | 変更後・Vスペクトル |
| --- | --- |
| [![スタンダード](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![Vスペクトル](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-v-spectrum.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-v-spectrum.webp) |

何本もの光の帯が交差する向きが際立ちます。V字の模様を表面に固定するシェブロンのテクスチャとは別の効果です。カードを動かすと、帯が重なる位置も色も変わります。

## 反射パターン

反射方式が光の反応の種類を決めるのに対し、反射パターンは光の流れのベースとなる形を決めます。以下は反射方式を`スタンダード`に固定し、表面テクスチャを外して、パターンだけを変えた結果です。

### クリーンクロッシングから斜めフローへ

| 変更前・クリーンクロッシング | 変更後・斜めフロー |
| --- | --- |
| [![クリーンクロッシングの反射パターン](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![斜めフローの反射パターン](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/field-diagonal.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/field-diagonal.webp) |

初期設定のクリーンクロッシングでは光が緩やかに交差し、斜めフローでは斜めに流れます。パターンを選んだ後、強さや反射帯の角度を調整できます。

### クリーンクロッシングから放射ファンへ

| 変更前・クリーンクロッシング | 変更後・放射ファン |
| --- | --- |
| [![クリーンクロッシングの反射パターン](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![放射ファンの反射パターン](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/field-radial.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/field-radial.webp) |

一点から広がる反射のパターンです。放射状のテクスチャと組み合わせることも、それぞれ単独で使うこともできます。

## 反射カラーとスペクトル

カード中央の同じ部分を拡大しました。左側はすべて`クラシックスペクトル`、右側は各見出しの配色です。表面テクスチャはオフにしました。

配色によって反射の際立ち方も少し変わります。元の絵の色が強いと差が小さく見えることがあります。また、すべての色が1枚の画像に同時に現れるわけではありません。

### ソフトオーロラ

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![ソフトオーロラの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-soft-aurora.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-soft-aurora.webp) |

ミント、薄紫、ピンクを合わせた柔らかな配色です。絵の雰囲気を大きく変えずに、ほのかな色の反射を加えたいときに試してみてください。

### コズミックダスト

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![コズミックダストの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-cosmic-dust.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-cosmic-dust.webp) |

紫と青緑に、温かみのあるオレンジが混ざります。

### ギルデッド格子

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![ギルデッド格子の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-gilded-lattice.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-gilded-lattice.webp) |

金、黄緑、赤みのある茶色が反射します。金属の装飾によく合う配色です。格子模様を付けるには、別にテクスチャを選んでください。

### プリズムブルーム

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![プリズムブルームの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-prism-bloom.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-prism-bloom.webp) |

ピンク、シアン、黄緑の組み合わせです。温かみのある金属色よりも明るい色の反射が欲しいときに比べてみてください。

### フルスペクトル

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![フルスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-full-spectrum.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-full-spectrum.webp) |

赤、シアン、黄色を含む鮮やかな配色です。この絵をこの角度から見ると、変化が小さい部分もあります。

### ラディアントライン

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![ラディアントラインの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-radiant-lines.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-radiant-lines.webp) |

オレンジ、青、紫を組み合わせた反射色です。

### レリックウェーブ

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![レリックウェーブの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-relic-wave.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-relic-wave.webp) |

黄緑、青緑、コーラルを使い、寒色と暖色を組み合わせています。

### エナジーフラックス

| 変更前・クラシックスペクトル | 変更後 |
| --- | --- |
| [![クラシックスペクトルの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![エナジーフラックスの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-energy-flux.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/palette-energy-flux.webp) |

緑、青、マゼンタの組み合わせです。ネオン調の絵によく合います。もともと色の鮮やかなカードでは、動かしながら比べると違いが分かりやすくなります。

## 詳細な反射調整

`反射設定`の`詳細な反射調整`でベースライン、ディフラクション、プリズマティックを切り替えると、**同じテクスチャが光を受けたときの細かな反応**が変わります。先ほどのプリセット「回折 (ディフラクション)」を選ぶとテクスチャも変わります。ここではクラシックのコントゥアを使い、ほかの設定も固定しました。

### ベースラインからディフラクションへ

| 変更前・ベースライン | 変更後・ディフラクション |
| --- | --- |
| [![ベースラインの反応の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp) | [![ディフラクションの反応の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/response-diffraction.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/response-diffraction.webp) |

コントゥアの模様は同じまま、光の帯とその周りの色の移り変わり方が変わります。

### ベースラインからプリズマティックへ

| 変更前・ベースライン | 変更後・プリズマティック |
| --- | --- |
| [![ベースラインの反応の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp) | [![プリズマティックの反応の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/response-prismatic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/response-prismatic.webp) |

テクスチャの細かな線に現れる色の反応が変わります。どちらのモードも微調整用です。光の形を大きく変えたいときは、反射方式や反射パターンから変えるほうが早く仕上がります。

## 反射の強さと角度

### 反射パターン強さ

| 変更前・20% | 変更後・100% |
| --- | --- |
| [![反射パターン強さ 20%](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-field-20.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-field-20.webp) | [![反射パターン強さ 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-field-100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-field-100.webp) |

選んだ反射パターンがどれだけはっきり見えるかを調整します。ここではテクスチャをオフにしました。直接光の強さは別に設定した値のままです。

### 直接光の強さ

| 変更前・0% | 変更後・100% |
| --- | --- |
| [![直接光の強さ 0%](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-glare-0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-glare-0.webp) | [![直接光の強さ 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-glare-100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/strength-glare-100.webp) |

光源からの光が当たる部分の強い反射を調整します。光が当たる位置によって、明るくなる度合いも変わります。

### 反射帯の角度

| 変更前・0° | 変更後・90° |
| --- | --- |
| [![反射帯の角度 0°](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/full/band-0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/full/band-0.webp) | [![反射帯の角度 90°](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/full/band-90.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/full/band-90.webp) |

光の帯の向きを変えます。カードの傾きや絵の向きは変わりません。表面の模様も回転させたい場合は、テクスチャ角度を別に調整します。

### 詳細反応の強さ

| 変更前・0% | 変更後・100% |
| --- | --- |
| [![詳細反応の強さ 0%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-response-0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-response-0.webp) | [![詳細反応の強さ 100%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-response-100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-response-100.webp) |

選んだ詳細反応の強さを調整します。フォイル全体を切り替えるスイッチではないので、0%でもほかの反射が残ることがあります。

## 表面テクスチャ

`表面テクスチャ`で`カード全体`を選びます。以下の表では、左側に**反射を残してテクスチャだけを外したカード**を置きました。右側はテクスチャの強さを70%、密度を100%、角度を0°にそろえています。

表面テクスチャは、光を受けて浮かぶ小さな模様です。印刷素材のエンボス・デボスで付ける凹凸とは別に設定します。ここでのキャラクターと背景には、カード全体の設定を使っています。

### コントゥア

| 変更前・テクスチャなし | 変更後・コントゥア |
| --- | --- |
| [![テクスチャなしの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![コントゥアの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp) |

等高線のようにうねる線の模様です。色が均一な面でよく見えます。標準のクラシックプリセットに含まれています。

### シェブロン

| 変更前・テクスチャなし | 変更後・シェブロン |
| --- | --- |
| [![テクスチャなしの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![シェブロンの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-chevron.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-chevron.webp) |

V字やジグザグが繰り返されます。光の帯が動いても、繰り返しの向きはカードの表面に固定されます。

### 放射状

| 変更前・テクスチャなし | 変更後・放射状 |
| --- | --- |
| [![テクスチャなしの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![放射状の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-radial.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-radial.webp) |

一点を中心に広がる細い線の模様です。反射パターンの放射ファンは広い範囲の光の分布を、このテクスチャは細かな線を表現します。

### ラディアント格子

| 変更前・テクスチャなし | 変更後・ラディアント格子 |
| --- | --- |
| [![テクスチャなしの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![ラディアント格子の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-radiant-lattice.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-radiant-lattice.webp) |

線が交差する格子模様です。格子の間隔はテクスチャ密度で変えられます。

### ホロスキャン

| 変更前・テクスチャなし | 変更後・ホロスキャン |
| --- | --- |
| [![テクスチャなしの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/family-standard.webp) | [![ホロスキャンの拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-holo-scan.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/texture-holo-scan.webp) |

細い線が密に並ぶ模様です。ホロスキャンのプリセットには色や反射の設定も含まれますが、ここでは模様だけを選びます。

### フォーカスパルス

| 変更前・テクスチャなし | 変更後・フォーカスパルス |
| --- | --- |
| [![テクスチャを外したカード全体](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/family-standard.webp) | [![フォーカスパルスを適用したカード全体](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/texture-focus-pulse.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/full/texture-focus-pulse.webp) |

カード上部の中心に向かって線が集まり、そこから広がります。流れの中心が分かるように、この項目ではカード全体を並べました。


## テクスチャを調整する

コントゥアを使い、同じ場所を拡大して比べました。強さ、密度、角度はそれぞれ役割が違うので、一つずつ変えると効果をつかみやすくなります。

### テクスチャ密度

| 変更前・50% | 変更後・200% |
| --- | --- |
| [![テクスチャ密度 50%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/density-50.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/density-50.webp) | [![テクスチャ密度 200%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/density-200.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/density-200.webp) |

密度を上げるほど、同じ面積に模様が細かく詰まります。設定範囲は40〜300%です。密度を上げても、反射そのものが強くなるわけではありません。模様が細かすぎると、カードを縮小したときに見えにくくなります。

### テクスチャ角度

| 変更前・0° | 変更後・45° |
| --- | --- |
| [![テクスチャ角度 0°の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/preset-classic.webp) | [![テクスチャ角度 45°の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/angle-texture-45.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/angle-texture-45.webp) |

カード表面の模様を回転させます。先ほどの反射帯の角度で変わるのは光の向き、ここで変わるのは細かな模様の向きです。

### テクスチャ強さ

| 変更前・0% | 変更後・100% |
| --- | --- |
| [![テクスチャ強さ 0%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-texture-0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-texture-0.webp) | [![テクスチャ強さ 100%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-texture-100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/strength-texture-100.webp) |

模様が光を受けたときにどれだけはっきり現れるかを変えます。0%まで下げても、模様とは別に、広い範囲に出るフォイルの反射は残ります。

### ハイライト強さ

| 変更前・0% | 変更後・100% |
| --- | --- |
| [![ハイライト強さ 0%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/highlight-0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/highlight-0.webp) | [![ハイライト強さ 100%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/highlight-100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/highlight-100.webp) |

テクスチャのうち、光を受けて明るく見える部分の強さを調整します。ここではカード全体の設定を使い、キャラクターと背景のハイライトを一緒に変えました。

### シャドウ強さ

| 変更前・0% | 変更後・100% |
| --- | --- |
| [![シャドウ強さ 0%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/shadow-0.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/shadow-0.webp) | [![シャドウ強さ 100%の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/shadow-100.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-crops/detail/shadow-100.webp) |

テクスチャの影や暗い筋の出方を調整します。黒い髪や濃い色の服など、もともと暗い面を比べると違いがよく分かります。元の絵の陰影が残るくらいを目安に調整してみてください。

## 対象ごとにテクスチャを使い分ける

`表面テクスチャ`では、カード全体のほかにキャラクター、背景、フレームを選べます。キャラクターと背景を別々にアップロードすると、それぞれ違う模様にできます。1枚にまとめた絵は、画像全体が一つの対象になります。

次の作例では、カード全体にコントゥアを設定した後、対象ごとに模様を一つずつ変えました。テクスチャの強さは70%、密度は100%、角度は0°で統一しています。

### キャラクターだけを変える

| 変更前・キャラクターもカードの設定を使用 | 変更後・キャラクターだけシェブロン |
| --- | --- |
| [![キャラクターと背景の両方にカードのコントゥアを適用](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/detail/target-inherit.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/detail/target-inherit.webp) | [![キャラクターだけにシェブロンを適用](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/detail/target-character-chevron.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/detail/target-character-chevron.webp) |

背景にコントゥアを残し、キャラクターだけにシェブロンを適用しました。赤い服の上で、うねる線がV字の模様に変わっています。

### 背景も個別に変える

| 変更前・背景はカードの設定を使用 | 変更後・背景にラディアント格子 |
| --- | --- |
| [![キャラクターはシェブロン、背景はコントゥア](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/background/target-character-chevron.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/background/target-character-chevron.webp) | [![キャラクターはシェブロンのまま、背景をラディアント格子に変更](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/background/target-background-lattice.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/background/target-background-lattice.webp) |

背景が広く見えるカード左側を切り出しました。キャラクターのシェブロンを残し、背景だけをラディアント格子に変えています。個別の設定を使っていると、カード全体のテクスチャを変えても、その対象の模様は変わらないことがあります。

### フレームにも模様を付ける

| 変更前・フレームもカードの設定を使用 | 変更後・フレームにホロスキャン |
| --- | --- |
| [![コントゥアを使ったフレーム上部の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/frame/target-frame-inherit.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/frame/target-frame-inherit.webp) | [![ホロスキャンを適用したフレーム上部の拡大図](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/frame/target-frame-holo-scan.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-review-2026-10-14/frame/target-frame-holo-scan.webp) |

フレームに模様を付けるには`フレーム ホログラム質感`をオンにします。上の比較では両方ともオンにし、フレームの模様をコントゥアからホロスキャンに変えました。タイトルの横の暗い部分で線の違いが分かります。

文字のホログラムとテクスチャは、テキスト項目ごとに設定します。ここではタイトルと下の説明文の位置、色、フォントをそろえ、文字独自のホログラムはオフにしました。

## 効果だけを確認する

元の絵が華やかで違いが分かりにくいときは、`反射パターンのみ表示`と`表面テクスチャのみ表示`を使ってみてください。以下の画像は**実際のプレビュー部分のスクリーンショット**です。ほかの比較表とは撮影方法が異なります。

### 反射パターンのみ表示

| 変更前・カードに合成 | 変更後・反射パターンのみ表示 |
| --- | --- |
| [![カードに効果を重ねたプレビュー](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-composited.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-composited.webp) | [![反射パターンだけを表示したプレビュー](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-foil-only.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-foil-only.webp) |

元のカードを変えずに、確認用のグレーの背景で反射パターンの流れを見られます。

### 表面テクスチャのみ表示

| 変更前・カードに合成 | 変更後・表面テクスチャのみ表示 |
| --- | --- |
| [![カードに効果を重ねたプレビュー](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-composited.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-composited.webp) | [![表面テクスチャだけを表示したプレビュー](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-texture-only.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-foil/foil-package5-options/view-texture-only.webp) |

絵を隠して、テクスチャの線と光の反応を確認します。ここで模様が見えるかを確かめてから、カードに重ねた状態で強さを調整すると、元の絵の色に模様が紛れているのかを判断しやすくなります。どちらも編集中の確認用です。PNGには元の構成のカードが保存されます。

## 違いが分かりにくいときは

テクスチャが細かすぎるときは密度を少し下げ、反射パターンが弱いときは強さを上げて比べます。キャラクターや背景に個別のテクスチャを選んでいる場合は、カード全体の設定を引き継いでいるかも確認します。最後にカードをゆっくり動かしてみてください。もともと明るい絵や色の濃い絵では、同じ設定でも見え方が変わります。

ここで紹介した反射は、画面上でのデジタル表現です。実際のフォイルや印刷素材の色、手触り、加工の仕上がりは、印刷会社のサンプルで確かめてください。


## 関連ガイド

[基本の使い方](/notes/2026-09-23-ssr-card-maker-guide-ja/)・[印刷素材](/notes/2026-09-23-ssr-card-maker-print-materials-ja/)・[表面仕上げ](/notes/2026-09-23-ssr-card-maker-surface-finishes-ja/)・[光・環境・インク](/notes/2026-09-23-ssr-card-maker-lighting-inks-ja/)・[テキスト](/notes/2026-09-23-ssr-card-maker-text-ja/)

---

> **AI disclosure**
>
> Translated with OpenAI Codex using GPT-6.3 Astra (xhigh reasoning). Reviewed and edited by Yioo.
