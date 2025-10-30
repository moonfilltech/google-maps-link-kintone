/*
 * 住所のGoogleマップへのリンク化
 *
 * Copyright (c) 2025 Ryo ONODERA <ryo@tetera.org>
 * All rights reserved.
 */

(function(PLUGIN_ID) {
  "use strict";
  // 保存された、このプラグインの設定を読み出す。
  let savedConfig = function(plugin_id) {
    const config = kintone.plugin.app.getConfig(plugin_id);
    return Object.entries(config).reduce(
      (acc, [key, value]) => ({...acc, [key]: JSON.parse(value)}),
      {}
    );
  }(PLUGIN_ID);

  // レコード詳細画面を開いた直後の処理
  kintone.events.on('app.record.detail.show', function(event) {
    // プラグインの設定から住所を入力したフィールドコードを取得する。
    let addr_field_code = '';
    if (Object.entries(savedConfig).length > 0) {
      addr_field_code = savedConfig.settings['addr_field'];
    } else {
      // 未設定の場合には、何もしないで終了する。
      return event;
    }

    // 画面の住所フィールドを取得する。
    let addr_field = kintone.app.record.getFieldElement(addr_field_code);
    // 住所の文字列を取得する。
    let addr_value = addr_field.innerText;

    // 現在の表示の代わりに表示させるdivタグを作成する。
    //// 現在のフィールドの中のspanタグを取得する。
    let addr_tag = addr_field.childNodes[0];

    let inner_a_tag_html = '<a href="' + 'https://www.google.com/maps/search/' + addr_value + '" target="_blank">' + addr_value + '</a>';

    // 画面の住所フィールドの子のspanタグを作成したaタグに入れ替える。
    addr_tag.innerHTML = inner_a_tag_html;


    return event;

  });

})(kintone.$PLUGIN_ID);

