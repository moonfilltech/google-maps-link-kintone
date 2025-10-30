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

  // kintone.app.getFormFields()は非同期なので、同期的に利用するように定義する。
  async function getAppFields() {
    try {
      return (await kintone.app.getFormFields());
    } catch (error) {
      throw error
    }
  }

  // kintone.app.getFormFields()の結果を取得して、
  // 文字列1行のもののみ、ドロップダウンの選択肢として登録する。
  // 保存された設定も同時に復帰させる。
  getAppFields()
    .then(value => {
      Object.keys(value).forEach((key) => {
        let field_type = value[key].type;

        if (field_type == "SINGLE_LINE_TEXT") {
          // 追加する選択肢のoptionタグを用意する。
          let option_tag = document.createElement("option");
          // optionタグに値と表示名称を設定する。
          option_tag.value = value[key].code;
          //// 表示名称は、「フィールド名(フィールドコード)」にする。
          option_tag.textContent = value[key].label + "(" + value[key].code + ")";

          // config.htmlのselectタグにoptionタグを付加する。
          document.querySelector("#google-maps-link-plugin-target-field")
            .append(option_tag);

          // 保存されている設定を読み込む。
          //// 初回の場合には設定が保存されていないので、何もしない。
          if (Object.entries(savedConfig).length > 0) {
            if (value[key].code == savedConfig.settings['addr_field']) {
              document.querySelector("#google-maps-link-plugin-target-field")
                .value = savedConfig.settings['addr_field'];
              document.querySelector("#google-maps-link-plugin-target-field")
                .selected=true;
            }
          }
        }
      });
    }
  );
  
  // 保存された設定を画面に反映させる。
  document.querySelector("#google-maps-link-plugin-target-field").value 

  // 保存ボタンを押下したら、設定を保存する。
  document.querySelector("#google-maps-link-plugin-submit").onclick = () => {
    // フラットな(エンコード前の)設定をconfigオブジェクトに格納する。
    let config = {};
    config['addr_field'] = document.querySelector("#google-maps-link-plugin-target-field").value;

    // 保存するのは、フラットなconfigオブジェクトを文字列にしたものにする。
    let config_to_save = {
      "settings": JSON.stringify(config),
    };

    kintone.plugin.app.setConfig(config_to_save);
  };

  // キャンセルボタンを押下したら、設定を破棄する。
  document.querySelector("#google-maps-link-plugin-cancel").onclick = () => {
    history.back();
  };

})(kintone.$PLUGIN_ID);
