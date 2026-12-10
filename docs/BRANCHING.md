# Nooki｜Git 分支與網站發布規範
> 公開共同開發工作流程；不會自動核可任何功能的 Specify／Plan／Tasks／Implement。

| 分支 | 用途 | 正常合併流程 |
| --- | --- | --- |
| `main` | 正式發布、已審核的公開網站與說明文件；GitHub Pages 唯一發布來源 | 從 `develop` 經 PR 合併 |
| `develop` | 團隊整合與下一版候選內容 | 從 `feature/*` 經 PR 合併 |
| `feature/<主題>` | 各項獨立功能、網站或文件改善 | 從 `develop` 建立；PR 回 `develop`；完成後可刪除 |

`feature/*` 是短期分支**命名規則**，不是永久共用一條 `feature` 分支。例如 `feature/photo-experience`、`feature/website-content`。

## 工作流程
1. 先確認 Issue、需求來源與核可狀態，區分探索和可實作項目。
2. 從最新 `develop` 建立 `feature/<主題>`，只修改該工作需要的文件與程式。
3. 開 Pull Request：`feature/<主題>` → `develop`，明確列出內容、風險及實際驗證。
4. 整合通過後開 `develop` → `main` PR；核對對外描述、可用性與敏感資訊。
5. 合併 `main` 後，由 GitHub Pages 發布正式網站；`develop` 與 `feature/*` 的內容不直接向外發布。

## 發布 GitHub Pages
管理者在 Repository **Settings → Pages → Build and deployment** 設為 `Deploy from a branch`，`Branch: main`、`Folder: /(root)`。正式網址預期為 https://s10459020.github.io/Nooki/ ，但網址只有在 Pages 配置及部署成功後才可宣稱已發布。

## 內容與權威界線
網站和產品摘要是公開協作介紹，不直接取代 Library 中已核可的 Constitution 或 Feature 001 規格。不得將私人群組內容、帳號憑證或未獲授權的內部原件放到公開 Repository。多小窩與房間屬後期；照片事件傳遞、同步和儲存細節暫緩。

首次專案初始化已從 `main` 基線建立 `develop`；本次公開網站使用 `feature/public-introduction-site` → `develop` → `main` 的 PR 流程。
