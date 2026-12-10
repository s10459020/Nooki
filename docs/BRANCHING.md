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
5. 合併 `main` 後，把通過驗收的 `main` 內容快轉同步到 `gh-pages`，由 GitHub Pages 自動建置與發布；`develop` 與 `feature/*` 的內容不直接向外發布。

## 發布 GitHub Pages
Nooki 已在 2026-12-10 以 `gh-pages` 分支成功自動啟用 GitHub Pages，實際發布來源是 **`gh-pages`／root**，不是 `main`。正式網址為 https://s10459020.github.io/Nooki/ 。發版需將已驗收之 `main` 同步至 `gh-pages`，核對 GitHub Pages Actions Build／Deploy 結果；單純合併 `main` 不代表新站已發布。

## 內容與權威界線
網站和產品摘要是公開協作介紹，不直接取代 Library 中已核可的 Constitution 或 Feature 001 規格。不得將私人群組內容、帳號憑證或未獲授權的內部原件放到公開 Repository。現行小窩概念為一個群組對應一個小窩；房間及小窩延伸已暫緩。照片事件傳遞、同步和儲存細節仍依正式規格流程處理。

共同開發者設計入口本次修訂採 `feature/co-developer-design-hub` → `develop` → `main` → `gh-pages`；任何階段均以實際 PR、分支及 Pages 部署紀錄驗證。
