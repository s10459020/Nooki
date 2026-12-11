# Nooki｜Git 分支與網站發布規範
> 公開共同開發工作流程；不會自動核可任何功能的 Specify／Plan／Tasks／Implement。

| 分支 | 用途 | 正常合併流程 |
| --- | --- | --- |
| `main` | 已審核的公開網站與文件之發版基線 | 從 `develop` 經 PR 合併 |
| `gh-pages` | GitHub Pages 實際讀取並部署的靜態網站分支 | 每次正式發版後，以已驗收的 `main` 同步 |
| `develop` | 團隊整合與下一版候選內容 | 從 `feature/*` 經 PR 合併 |
| `feature/<主題>` | 各項獨立功能、網站或文件改善 | 從 `develop` 建立；PR 回 `develop`；完成後可刪除 |

`feature/*` 是短期分支**命名規則**，不是永久共用一條 `feature` 分支。例如 `feature/photo-experience`、`feature/website-content`。

## 工作流程
1. 先確認 Issue、需求來源與核可狀態，區分探索和可實作項目。
2. 從最新 `develop` 建立 `feature/<主題>`，只修改該工作需要的文件與程式。
3. 開 Pull Request：`feature/<主題>` → `develop`，明確列出內容、風險及實際驗證。
4. 整合通過後開 `develop` → `main` PR；核對對外描述、可用性與敏感資訊。
5. 合併 `main` 後，僅將通過驗收且獲授權的網站資產同步到 `gh-pages`，由 GitHub Pages 自動建置與發布；`develop` 與 `feature/*` 的內容不直接向外發布。

## 發布 GitHub Pages
Nooki 已在 2026-12-10 以 `gh-pages` 分支成功自動啟用 GitHub Pages，實際發布來源是 **`gh-pages`／root**，不是 `main`。正式網址為 https://s10459020.github.io/Nooki/ 。發版需將已驗收之 `main` 同步至 `gh-pages`，核對 GitHub Pages Actions Build／Deploy 結果；單純合併 `main` 不代表新站已發布。

## 管理員維護例外與分支基線復原

正常協作仍遵循 `feature/*` → `develop` → `main` → `gh-pages`；**不能把管理員修復例外變成每次都直接推 main 的習慣**。

若使用者以管理員身分明確授權單次跨檔協作修復，可直接修正相關共同文件與兩人研究入口。但操作後必須：
1. 比對 `develop...main`，確認 `develop` 是否為 `main` 的祖先（若已分叉，**不強制重設、不覆蓋**，改採 PR 合併／衝突審查）。
2. 若只有 `main` 領先，使用帶預期 SHA 的**非強制 fast-forward** 更新 `develop`，保留全部提交歷史。
3. `gh-pages` 是獨立發布分支，**不得任意將它強制重設為 main**；有網站內容變更才按實際發布需求同步及驗證。
4. 保留本次管理員授權範圍與實際讀回驗證；正常工程 PR、已核可 Spec、其他人的研究與暫存分支均不得因同步而被清除。

**內容一致性與 Git 分支不是同一件事**：共同產品決議由[唯一共同產品認知](../共同產品認知.md)與雙份相同 BASELINE 決定；菇菇雞／果子 README 各自獨立發想，不要求內容相同。

## 內容與權威界線
網站和產品摘要是公開協作介紹，不直接取代 Library 中已核可的 Constitution 或 Feature 001 規格。不得將私人群組內容、帳號憑證或未獲授權的內部原件放到公開 Repository。現行小窩概念為一個群組對應一個小窩；房間及小窩延伸已暫緩。照片事件傳遞、同步和儲存細節仍依正式規格流程處理。

共同開發者設計入口本次修訂採 `feature/co-developer-design-hub` → `develop` → `main` → `gh-pages`；任何階段均以實際 PR、分支及 Pages 部署紀錄驗證。

## 官網資產發布邊界

官網固定來源為根目錄 `index.html`、`functions.html`、`frontend.html`、`backend.html`、`design.css` 及必要網站資產。舊網站入口僅作相容轉址；發布時只同步核可的網站資產到 `gh-pages`，不複製整個 Monorepo 或工程與研究原件。官網依分頁責任維護；不改變共同產品核可規則。

菇菇雞日常維護 `index.html`（產品）、`functions.html`（功能）、`backend.html`（後端）；果子維護 `frontend.html`（前端）。菇菇雞提出更新頁面或官網時，預設只涵蓋前三者。雙方完成討論並有當次明確管理員全面同步授權時，才可同時更新前端。公開前端成果可作產品與功能的研究輸入，不延伸至私人研究資料夾；後端成果亦可回饋產品與功能，未共同確認的改變不得冒稱共識。共用樣式、腳本、導覽及其他資產若影響前端，日常不得擅改；使用隔離資產或取得相應授權。發布前核對最新 main/develop/gh-pages 的前端及相依資產，保留果子同期成果；未獲授權的前端候選不得隨整體分支同步發布。發現分支衝突或未核可變更即停止該發布，不強制覆蓋。此為協作權限規則，不表示 GitHub 技術存取控制已設定。
