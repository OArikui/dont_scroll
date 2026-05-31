/*copilotの説明

🧠background.js（バックグラウンドスクリプト）(任意)
✔ 役割
拡張機能の中心ロジック

ブラウザイベントの監視

タブ操作、通知、メッセージ処理

永続的に動く（Service Workerとして）

✔ できること
タブのURLを監視

拡張アイコンのクリックを検知

content.js とメッセージ通信

コンテキストメニューの追加

アラーム（定期実行）

✔ できないこと
Webページの DOM を直接触る
→ これは content.js の仕事

✔ 例：アイコンをクリックしたらログを出す

    js
    chrome.action.onClicked.addListener((tab) => {
    console.log("拡張アイコンが押された", tab);
    });

*/