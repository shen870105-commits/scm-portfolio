# 供應鏈管理作品集 — SCM Portfolio

Yvonne Shen 的互動作品集，連結製程理解、成本與報價、跨國專案協調。

## 已實作與狀態

| 模組 | 公開版 | 本機版 |
| --- | --- | --- |
| 鋁擠型製程 | 六步互動、補充分支、中英文切換、手機適配 | 同公開版 |
| 成本與報價模擬器 | 手動試算、情境比較與成品售價結構 | 同公開版 |
| 跨國專案 | Coming Soon | Coming Soon |

## 本機預覽

執行 `python3 -m http.server 8766 --bind 127.0.0.1`，開啟 http://127.0.0.1:8766/ 。以 `npm test` 測試，發布流程見 docs/deployment.md。

## 修改位置

| 想修改 | 檔案 |
| --- | --- |
| 首頁雙語簡介、標題、卡片 | content/profile.js |
| 六步製程文字 | modules/processes/data/extrusion.js |
| 製程補充分支與管理心法 | modules/processes/process.js |
| 成本與報價模擬器 | modules/market-cost/index.html |
| 共用版面與色彩 | shared/styles.css |

## 素材與資料

首頁圖片由作者提供，並已確認有權公開使用。原始圖像不作任意轉授權；程式與其餘內容的開源授權尚未指定。素材紀錄見 `assets/README.md`。

一般製程說明不代表工廠 SOP，也不宣稱本人操作全部工序。實務心法與建議管理觀點分開標示；完整驗貨、出貨或批號查詢系統尚未開發。
