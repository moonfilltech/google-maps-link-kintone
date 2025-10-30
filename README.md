# Add a link to Google Maps from the address field of kintone

## Description
Add a link to Google Maps from a SINGLE_LINE_TEXT field of kintone application
which contains an address string.

## Dependencies
This project uses [51-modern-default](https://cybozu.dev/ja/kintone/sdk/library/plugin-stylesheet-guide/) stylesheet
which is provided by Cybozu, Inc. via [cybozu developer network](https://cybozu.dev/).
This project contains Git [a4e1a389a7edc80043e607a9e697b9f9b291cb34](https://github.com/kintone-samples/plugin-samples/blob/a4e1a389a7edc80043e607a9e697b9f9b291cb34/stylesheet/51-modern-default.css) snapshot.

## Getting started
I am using the older package.sh shell script to package this project.
You should use modern [@kintone/plugin-packer](https://www.npmjs.com/package/@kintone/plugin-packer)
for your build.

## Usage
You can upload a plugin.zip via a web user interface of your kintone
instance. Or upload it via its API.

![Add plug-ins (in English)](images/add_plug-ins_en.png)

![Plug-in settings (in Japanese only)](images/plug-ins_settings_en.png)

![App detail view (in English)](images/app_en.png)

## License
Distributed under BSD-2-Clause license.
See [LICENSE.txt](LICENSE.txt) for more information.

<!-- in Japanese -->
# kintoneの住所のGoogleマップへのリンク化

## このプロジェクトについての説明
kintoneアプリの文字列(1行) (SINGLE_LINE_TEXT)フィールドに住所を入力した場合に、
レコード詳細画面でGoogleマップへのリンクを追加します。

## 利用している外部プロジェクト
サイボウズが[cybozu developer network](https://cybozu.dev/)で公開している
[51-modern-default](https://cybozu.dev/ja/kintone/sdk/library/plugin-stylesheet-guide/)スタイルシートを利用しています。
Gitの[a4e1a389a7edc80043e607a9e697b9f9b291cb34](https://github.com/kintone-samples/plugin-samples/blob/a4e1a389a7edc80043e607a9e697b9f9b291cb34/stylesheet/51-modern-default.css)スナップショットをプロジェクト内に持っています。

## 始め方
私は古いpackage.shシェルスクリプトを利用してプラグインを作成していますが、
モダンな[@kintone/plugin-packer](https://www.npmjs.com/package/@kintone/plugin-packer)を
利用することを推奨します。

## 使い方
kintoneのウェブユーザーインターフェイスあるいはAPI経由で、
自身のkintoneドメインにアップロードしてください。

![プラグインの読み込み](images/add_plug-ins_ja.png)

![プラグインの設定](images/plug-ins_settings_ja.png)

![アプリの詳細表示画面](images/app_ja.png)

## ライセンス
2条項BSDライセンスを適用します。
具体的には[LICENSE.txt](LICENSE.txt)を参照してください。
参考日本語訳は、[オープンソースライセンスの日本語参考訳の2条項 BSD Licenseのページ](https://licenses.opensource.jp/BSD-2-Clause/BSD-2-Clause.html)で参照できます。
