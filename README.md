# Nooki — 讓日常有彼此的存在

**Nooki** 是一個以熟人群組為核心的 Android 產品構想：即使朋友沒有同時在線，也能透過日常照片、桌面 Widget 與輕量表達，自然感受到彼此仍在同一個世界裡生活。

> **目前狀態（2026-12-10）**：產品研究與功能規格探索中，尚無已發布 App。此 Repository 用於公開介紹與共同開發溝通；公開網站是產品資訊入口，不代表功能已實作。

## 第一次認識 Nooki

- **[產品介紹網站](https://s10459020.github.io/Nooki/)**：介紹 Nooki 的起點、使用情境、功能與路線。**該網址僅在 GitHub Pages 正式啟用／部署成功後有效。**
- **[產品與決策摘要](docs/PRODUCT_OVERVIEW.md)**：核心願景、已核可方向、仍待研究及後期功能。
- **[共同開發指南](CONTRIBUTING.md)**：提案、修改、審查和規格狀態。
- **[GitHub Issues](https://github.com/s10459020/Nooki/issues)**：需求與問題討論。
- **[Pull Requests](https://github.com/s10459020/Nooki/pulls)**：交付與審查紀錄。

## 現階段產品重點

1. **核心 MVP A 段：**群組生活照片的 App 基礎閉環（群組、分享、觀看、個別管理）。
2. **核心 MVP B 段：**自願啟用的 Android 桌面 Widget，讓使用者不主動開 App 也能自然看到朋友的日常。

**A 段不能單獨宣稱整體核心 MVP 功能完成。** 照片具體權利仍屬探索，撤回事件、裝置同步細節暫緩。

畫作 Feature 001 已核可 Spec／Plan，但未驗證實作；共享心情日曆 Feature 002 在探索中。多小窩、多房間、空間布置是後期方向，不是首版依賴。

## 文件權威與公開資訊

Nooki 採用 **GitHub Spec Kit Lean + Living Spec** 的 Specify → Plan → Tasks → Implement 流程。**既有經核可的完整 Constitution v0.2 和 Feature 001 基線目前在 Nooki Library，尚未正式驗收移轉到此公開 Repository**。本 Repo 中的頁面和產品摘要不能被誤認為取代完整有效規格；公開規格移交應有獨立的來源確認和核可。不能因資料夾名或網站文字假定已授權實作。

請勿將私密群組照片、憑證、個人資料或內部未核可原始文件直接加入公開 Repo。

## GitHub Pages 部署

這是一個**無建置依賴**的單頁網站，入口在根目錄 `index.html`。

Repository 擁有者至 **Settings → Pages → Build and deployment**，選擇 **Deploy from a branch**，分支選 `main`，資料夾選 `/(root)`，儲存後在 Pages 頁面確認公開網址並實際測試。GitHub Pages 可使用公開 Repository；如未啟用，檔案提交成功不代表頁面已上線。

公開資訊或 UI 更新請採 Pull Request 審核，並確認「已核可」和「探索中」描述未混淆。

## Git 分支流程

`main` 為正式發布與 GitHub Pages、`develop` 為整合、`feature/*` 為獨立開發短期分支。修改從 `develop` 建立 `feature/<主題>`，PR 回 `develop`，審查後由 `develop` PR 至 `main`。見 [分支規範](docs/BRANCHING.md)。
