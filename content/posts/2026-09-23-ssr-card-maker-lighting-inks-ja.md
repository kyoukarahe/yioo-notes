---
title: SSRカードメーカーの光・環境・インク｜照明で変わるカードの見え方
slug: 2026-09-23-ssr-card-maker-lighting-inks-ja
date: '2026-12-30'
updated: '2026-12-30'
status: published
category: implementation
tags: [ssr-card-maker, guide, image-editing]
summary: 昼光・UV光・暗室で、パールインク、光学可変インク、蛍光インク、蓄光インクの見え方を比較します。蓄光量や経過時間、適用範囲の調整方法も紹介します。
canonical: /notes/2026-09-23-ssr-card-maker-lighting-inks-ja/
lang: ja
translationOf: 2026-09-23-ssr-card-maker-lighting-inks
---

`カード詳細`の`光・環境・インク`では、**カードを見るときの照明環境**と、**その光に反応するインク**を選びます。昼光、UV光、暗室でカードの見え方がどう変わるかを確認できます。フォイルの反射パターンや色も一緒に表示できます。

[オリジナルSSRカードメーカーを開く](https://yioo.link/tools/ja/image/ssr-card-maker/)・[基本の使い方](/notes/2026-09-23-ssr-card-maker-guide-ja/)

比較画像を押すと拡大できます。スマートフォンで表が画面に収まらないときは、表の中を横にスワイプしてください。

作例には同じキャラクターと背景、専用フレーム、タイトル「Karahe」、下部の説明文を使いました。比較のため、用紙、白押さえ、エンボス・デボス、表面仕上げ、フォイルの反射とテクスチャをオフにしました。フレームと文字の個別のホログラムもオフです。

表の**変更前は効果を加える前のカード**です。インク単独の作例は強さ100%で、キャラクター、背景、フレーム、テキストをすべて選び、同じおすすめ角度で撮影しました。違いを見せるために強めに設定しています。自分のカードでは絵に合わせて調整してください。例外は表に記載しました。色、明るさ、コントラストは補正していません。

## まず照明環境を選ぶ

インクを選ばなくても`昼光`、`UV光`、`暗室`を切り替えられます。現在のツールでは、UV光や暗室にすると、インクを使っていないカードも暗くなります。**照明とインクを同時に変えると、どちらの影響か分かりにくくなります。先に照明を決め、同じ環境のままインクをオンにしてみてください。**

### 昼光 → UV光

| 変更前・昼光、インクなし | 変更後・UV光、インクなし |
| --- | --- |
| [![昼光で見たインクなしのカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp) | [![UV光で見たインクなしのカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-uv.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-uv.webp) |

ここではインクを切ったまま、照明だけをUV光に変えました。インクを使ったときの光り方は、後の蛍光インクの作例で確認できます。

### 昼光 → 暗室

| 変更前・昼光、インクなし | 変更後・暗室、インクなし |
| --- | --- |
| [![昼光で見たインクなしのカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp) | [![暗室で見たインクなしのカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-dark.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-dark.webp) |

暗室では、発光しない絵は暗くなります。蓄光インクを選んで蓄光量を設定すると、暗闇で光る部分を加えられます。

### 編集画面の背景も変わります

| 変更前・昼光での編集画面 | 変更後・UV光での編集画面 |
| --- | --- |
| [![昼光での編集画面とカード外側の背景](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-daylight.webp) | [![UV光での編集画面と紫がかった背景](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-uv.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-uv.webp) |

| 変更前・昼光での編集画面 | 変更後・暗室での編集画面 |
| --- | --- |
| [![昼光での編集画面](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-daylight.webp) | [![暗室での編集画面](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-dark.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-options/view-dark.webp) |

上の2つの表は**編集画面のスクリーンショット**です。カードの外側の作業背景は、編集中に照明環境が分かるように変わります。カードを正面に向け、ポインターの反応を切って撮影したので、先ほどのおすすめ角度のPNGとは構図が異なります。各表では照明モードだけを変えました。

## 特殊インク

選べるインクは**一度に1種類**です。フォイルやフィルムなど、ほかのメニューの効果と組み合わせられます。

現在、蛍光インクと蓄光インクが一覧に出るのは、**キャラクターと背景を別々にアップロードした場合だけ**です。背景の入った絵を1枚アップロードしてあっても、両方のアップロード欄にそれぞれファイルが必要です。このガイドのプロジェクトには両方が入っています。

### パールインク

| 変更前・昼光、インクなし | 変更後・パールインク |
| --- | --- |
| [![パールインクを使う前のカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp) | [![パールインク 100%のカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-pearl.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-pearl.webp) |

明るく柔らかな反射に、ほのかな色の変化が加わります。昼光でも効果があり、この作例では髪や服の暗い部分が明るくなる様子がよく分かります。

表面仕上げの`ホットフォイル パール`と名前は似ていますが、別の項目です。ここでは**インクだけ**をオンにしました。

### 光学可変インク (OVI)

| 変更前・昼光、インクなし | 変更後・OVI |
| --- | --- |
| [![OVIを使う前のカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp) | [![OVI 100%のカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-ovi.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-ovi.webp) |

カードを傾ける方向によって反射の色が変わるインクです。この角度では広い範囲が紫がかって見えます。小さな虹色の帯がいくつも現れるフォイルの反射とは印象が異なります。

| 変更前・左右 −7°、上下 4° | 変更後・左右 +7°、上下 4° |
| --- | --- |
| [![OVIを使って左に傾けたカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ovi-angle-left.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ovi-angle-left.webp) | [![OVIを使って右に傾けたカード](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ovi-angle-right.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ovi-angle-right.webp) |

インクと環境の設定値をそろえ、**左右の傾きだけ**を変えた2枚です。青緑系と紫系の色の違いが分かります。先ほどのOVI単独の表とは撮影条件が異なるので、明るさはこの2枚の間で比べてください。

### 蛍光インク

| 変更前・昼光、インクなし | 変更後・昼光、蛍光インク |
| --- | --- |
| [![昼光 インクなし](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-daylight.webp) | [![昼光 蛍光インク](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-daylight.webp) |

昼光では差がわずかです。インクを選んでも変化がよく見えないときは、まず照明環境を確認してください。

| 変更前・UV光、インクなし | 変更後・UV光、蛍光インク |
| --- | --- |
| [![UV光 インクなし](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-uv.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/ink-none-uv.webp) | [![UV光 蛍光インク](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-uv.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-uv.webp) |

同じUV光の下で蛍光インクをオンにすると、赤い発光色がはっきり見えます。この作例では全範囲に強さ100%で適用したため、色の変化が強く出ています。

| 変更前・昼光での蛍光インク | 変更後・UV光での蛍光インク |
| --- | --- |
| [![昼光での蛍光インク](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-daylight.webp) | [![UV光で見た同じ蛍光インク](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-uv.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-uv.webp) |

この表ではインクはそのままで、照明だけを変えました。初めて蛍光インクを試すときは、この順序で比べると光への反応を見分けやすくなります。

### 蓄光インク

| 変更前・昼光、蓄光量 100% | 変更後・暗室、蓄光量 100% |
| --- | --- |
| [![昼光での蓄光インク](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-daylight.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-daylight.webp) | [![暗室での蓄光インク](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-dark.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-dark.webp) |

蓄えた光を暗闇で放つ様子を表現します。この作例では青緑の光が強く出ています。画面に実際に光を当てたり、時間がたつのを待ったりする必要はありません。`蓄光量`と`経過時間`で状態を指定します。

## 環境の詳細設定

`環境の詳細設定`を開くと、選んだインクに応じた項目が操作できるようになります。**蛍光インクではUV強度**、**蓄光インクでは暗さ、蓄光量、経過時間**を確認します。パールインクとOVIでは、これらの項目は操作できません。

### UV強度

| 変更前・UV強度 0% | 変更後・UV強度 100% |
| --- | --- |
| [![UV光での蛍光インク、UV強度 0%](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/fluor-uv-zero.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/fluor-uv-zero.webp) | [![UV光での蛍光インク、UV強度 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/fluor-uv-full.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/fluor-uv-full.webp) |

どちらも**UV光モード**です。このモードでは最低限のUV反応が残るため、スライダーを0%にしても蛍光は完全には消えません。反応のない状態と比べるには、`昼光`に戻してUV強度も0%にするか、インクを解除してください。

### 蓄光量

| 変更前・蓄光量 0% | 変更後・蓄光量 100% |
| --- | --- |
| [![暗室での蓄光インク、蓄光量 0%](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-empty.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-empty.webp) | [![暗室での蓄光インク、蓄光量 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-dark.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-dark.webp) |

暗室で経過時間を0秒に固定し、蓄光量だけを変えました。蓄光インクを選んでも、蓄えた光がない設定では強く光りません。

### 経過時間

| 変更前・経過時間 0秒 | 変更後・経過時間 30秒 |
| --- | --- |
| [![蓄光インクの経過時間 0秒](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-dark.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-dark.webp) | [![蓄光インクの経過時間 30秒](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-after30.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/phosphor-after30.webp) |

蓄光量が同じなら、時間が経過した状態を選ぶほど発光は弱まります。**この値はプレビューで見る時点を指定するものです**。右側の画像は、スライダーを30秒に合わせてすぐに確認した結果です。

### 暗さ

| 変更前・暗さ 0% | 変更後・暗さ 100% |
| --- | --- |
| [![暗室での蓄光インク、暗さ 0%](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/phosphor-dark-zero.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/phosphor-dark-zero.webp) | [![暗室での蓄光インク、暗さ 100%](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/phosphor-dark-full.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/detail/phosphor-dark-full.webp) |

どちらも暗室で、蓄光量は100%、経過時間は0秒です。暗室モードでは最低限の暗さが残るため、0%にしても昼光と同じにはなりません。この比較での差は、蓄光量を0%から100%に変えたときより小さくなっています。

## 適用範囲と強さ

| 変更前・4項目すべて | 変更後・キャラクターのみ |
| --- | --- |
| [![蛍光インクをすべての範囲に適用](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-uv-full.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-uv-full.webp) | [![蛍光インクをキャラクターだけに適用](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-character.webp)](/notes/assets/posts/2026-09-23-ssr-card-maker-lighting-inks/light-package5-crops/full/fluor-character.webp) |

UV強度を100%、蛍光インクの強さを100%に固定し、適用範囲だけを変えました。背景とフレームを外すとキャラクターの光が際立ちます。選んでいない部分にも、**照明環境による暗さ**は残ることがあります。

`強さ`はインクの効果の出方を調整します。全範囲に100%でかけると絵の色が変わりすぎる場合は、強さを下げるか範囲を絞ってください。`範囲を表示`では対象の範囲を、`効果のみ表示`では絵を隠して素材の反応を確認できます。どちらも編集中の確認用です。

## 光を動かすには

編集画面ではカードのプレビューを動かして、角度による反射の変化を確かめられます。表示ツールの`ポインター反応`では、ポインターの動きにカードがすぐ反応するか、滑らかに追いかけるかを選びます。`正面ライトスイープ`では、カードを正面に向けたまま光が横切る様子を確認できます。

**表示ツールで再生する動きと、保存する演出は別々に選びます。** PNGでは書き出し時に角度か正面ライトスイープの位置を指定し、GIFとWebPではカード回転と正面ライトスイープから演出を選びます。インクの`経過時間`とアニメーションの総再生時間は別の値です。

## 変化が分かりにくいときは

- **蛍光インクや蓄光インクが見当たらないとき**　キャラクターと背景の両方にファイルをアップロードしたか確認します。
- **昼光で蛍光がほとんど見えないとき**　UV光に切り替え、同じ照明でインクなしの状態と比べます。
- **蓄光インクが暗いままのとき**　暗室を選んだか、蓄光量、経過時間、適用範囲がどうなっているかを確認します。
- **昼光に戻しても最初と違うとき**　環境の設定値が残っていないか確認します。モードを切り替えるだけでは、すべてのスライダーが初期値に戻るわけではありません。
- **文字やフレームと絵で変化が異なるとき**　元の色や透明度、選んだ適用範囲によって、領域ごとに見え方が変わります。

このツールは照明やインクの見え方をデジタルで表現します。実際の印刷物の蛍光色、蓄光の持続時間、色の変わり方は、印刷会社の仕様とサンプルで確認してください。


## 関連ガイド

[基本の使い方](/notes/2026-09-23-ssr-card-maker-guide-ja/)・[印刷素材](/notes/2026-09-23-ssr-card-maker-print-materials-ja/)・[フォイル](/notes/2026-09-23-ssr-card-maker-foil-ja/)・[表面仕上げ](/notes/2026-09-23-ssr-card-maker-surface-finishes-ja/)・[テキスト](/notes/2026-09-23-ssr-card-maker-text-ja/)

---

> **AI disclosure**
>
> Translated with OpenAI Codex using GPT-6.3 Astra (xhigh reasoning). Reviewed and edited by Yioo.
