# Nooki｜共同開發者入口

> 2026-12-10｜**產品研究與規格進行中，尚無已發布的 Android App。**  
> 本儲存庫現階段公開網站、產品設計候選與共同開發規劃；不代表所有規格已核可或程式已實作。

**Nooki 要解決的問題**：熟人朋友即使在 Discord 等地方有聊天與語音相聚的關係，白天各自生活時仍可能缺少彼此在真實世界生活的線索。Nooki 想透過自願分享的普通生活照片及低注意力桌面 Widget，讓群組關係自然延伸到不同人的日常，而非用打卡、排名或即時回覆製造互動壓力。

## 產品定位（R6 修訂版，2026-12-10 正式核可）

**Nooki 是為已有關係的私人群組打造、可逐步擴充表達形式的輕量日常分享與陪伴平台。** 成員自願分享當下或近期的生活片段，不必頻繁聊天、同步在線或回覆，也有機會自然感知彼此日常。產品重視個人的生活可見與群組共同脈絡、簡單明確且低互動壓力；首版不建好友／一對一入口，不是 Discord 式高頻聊天平台。

**第一個完整 MVP 是群組照片 Android App 分享與觀看＋自願群組 Widget（A+B）**，目前尚無已發布 App、PHOTO 完整 Spec 仍為探索稿。F001 畫作 Spec／Plan 已核可但尚未實作，且其雙人分享權利需於後續發版整合時明確處理；F002 心情仍為探索。Emoji 類輕回應在首版可運作後才考慮；未來共同主題活動（例如一起找紫色物品）、多房間／多小窩與群組回憶不屬第一個 MVP。

**產品定位已核可 ≠ 功能已實作 ≠ 陪伴效果已驗證。** 目前較新的功能架構 F-A R1 仍是研究候選，不視作正式功能清單。詳細資訊見 [產品與決策摘要](docs/PRODUCT_OVERVIEW.md)。

## 給共同開發者的入口

| 資源 | 內容 |
| --- | --- |
| [產品設計與合作網站](https://s10459020.github.io/Nooki/) | 從產品目標、體驗、畫面、權利到研發計畫的圖文總覽 |
| [完整產品設計藍圖](docs/PRODUCT_DESIGN.md) | 系統概念、核心旅程、畫面 IA、個人隱藏／撤回事件、DEC-1～3、驗收反例 |
| [工程研發規劃](docs/ENGINEERING_ROADMAP.md) | A/B MVP 分段、邏輯架構、模組責任、規格門檻、測試與協作方式 |
| [產品與決策摘要](docs/PRODUCT_OVERVIEW.md) | 已核可的方向、各 Feature 階段與風險 |
| [共同開發指南](CONTRIBUTING.md) | 提案／Issue／PR 的資料與規範 |
| [分支與發布流程](docs/BRANCHING.md) | `feature/* → develop → main`；網站另由 `gh-pages` 部署 |

[Issues](https://github.com/s10459020/Nooki/issues) · [Pull Requests](https://github.com/s10459020/Nooki/pulls) · [Actions](https://github.com/s10459020/Nooki/actions)

## 產品路線與有效規格狀態

- **照片＋Widget**：[已核可的路線] 完整核心 MVP 分兩段：**A 段**群組照片 App 可信閉環，**B 段**自願啟用且安全的 Android Widget。A 可以先完成工程驗收，但不能單獨代表核心 MVP 完成。照片正式 Spec、具體權利和工程方案**尚未核可**。
- **照片的既有產品語意**：群組分享、個人獨立管理接收資訊、個人移除不影響其他人、撤回藉由事件傳給相關接收者分別處理。作者／管理員的撤回權、退出與新成員歷史、刪帳與 Widget 離線策略均尚待裁決。
- **Feature 001 畫畫訊息**：Spec v0.8 和 Plan **已核可**，Tasks 草案未核可，未完成程式及實測。畫作的作者撤回、雙人歷史與群組入退權利不可搬用或由照片覆寫。
- **Feature 002 共享心情日曆**：DISCOVERY／NOT APPROVED。
- **多房間、多小窩與共同布置**：已提出的後續產品能力；群組、房間、小窩如何對應仍未決，不作照片 MVP 的前置。

## 工程與文件權威

Nooki 使用 **GitHub Spec Kit Lean + Living Spec**：Specify → Plan → Tasks → Implement；需要原位維護有效規格、明確驗收與實際證據。**目前 Constitution v0.2、Feature 001 正式 Spec／Plan 及照片探索稿的權威仍位於原 Nooki Library**。本 Repo 的公開設計文件是共同開發者可閱讀的解說與提案，不代表正式原件已移轉，更不構成照片 Feature 的 Plan／Tasks／Codex／部署授權。

## 建議參與方法

先讀 [產品設計藍圖](docs/PRODUCT_DESIGN.md) 的體驗與權利，再看 [研發規劃](docs/ENGINEERING_ROADMAP.md) 的架構與工作門檻。若發現設計衝突，以 Issue 指出具體使用情境、風險及可驗收結果。修改使用 `feature/<topic>` 分支，PR 回 `develop`，審核後由 `develop` 合併 `main`；公開站點由 `gh-pages` 發布。

此儲存庫公開：**勿提交真實朋友照片、帳密、金鑰、私人群組資料或未經同意的內部原件。**
