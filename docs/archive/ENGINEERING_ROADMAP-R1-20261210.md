> **歷史工程規劃 R1**：原始文件原樣留存，現行工程協作安排請看 [R2 工程規劃](../ENGINEERING_ROADMAP.md) 和 [共同產品認知](../../共同產品認知.md)。下文是封存前的候選規劃，不代表目前工程決策。

# Nooki｜共同開發工程規劃與交付路線

> **歷史工程候選（非最新共同產品認知與非執行授權）**：2026-12-10 的[共同產品認知 NCK-20261210-R1](../共同產品認知.md)已確認以群組貼文／留言／最近活躍 Widget 為方向，排除私人日記、待辦、按讚及獨立好友系統。本頁承接的舊設計候選若與共同認知不同，僅作歷史背景；不得因此自動改寫已核可 Feature Spec 或將所有新方向納入工程排程。


> Development Plan Candidate R1｜2026-12-10｜**公開協作規劃，不是正式 Feature Plan / Tasks / Implement 授權**  
> 本文件承接 [產品設計藍圖](PRODUCT_DESIGN.md)，以可執行的階段、模組責任與驗收對齊共同開發者。技術選型、時程、負責人及部署尚未核可。

## 1. 目前工程基線（避免把文件當產品）

| 工作面 | 已完成或已核可 | 尚欠什麼 |
| --- | --- | --- |
| 開發儲存庫 | GitHub `main`、`develop`、`feature/*` 流程及 Pages 公開協作網站 | Android App／後端原始工程 |
| 跨 Feature 原則 | Constitution v0.2 已核可 | GitHub 正式原件接收／權威移交尚未核可 |
| Feature 001 畫畫 | Spec v0.8、Plan（含 G0～G5）已核可；34 項 Tasks 草案存在 | Tasks 採用、實作與實測尚未完成 |
| Feature 002 心情 | 指向「查看他人日別心情」的需求探索 | F2-01～04 與權利決策 |
| 照片＋Widget | A（App）／B（Widget）兩段 MVP 路線已核可 | DEC-1～3 權利、完整 Specify、Plan、Tasks、程式及測試 |
| Pages | 共開資訊的公開入口 | 不是 App 或 API 正式營運環境 |

**核心產品路線與正式工程授權不同**：已核可「要達到 A+B」不代表已核可照片每一項權利、框架、後端、費用、部署或開始 Coding。

## 2. 建議交付路線（可並行的研究與工程，不假設日期）

```text
已完成產品探索 R-A/R-B/R-C
       │
       ▼
P0 照片 Specify 收束 ── DEC-1/2/3 確認 + 驗收規則 → 正式核可
       │
       ▼
P1 方案及介面規劃 ──── App/Widget/服務端權責、存取及成本的可驗證方案
       │
       ▼
P2 Tasks／依賴確認 ─── 可交付工項與測試檢查（經正式授權）
       │
       ├── P3A 群組照片 App 閉環 ──→ A-G01～A-G06
       │                                  │
       └── P3B Android Widget ──────────→ B-G01～B-G07
                                          │
                                          ▼
P4 A+B 端到端測試、風險驗收、可用原型
                                          │
                                          ▼
P5 小型真實群組試用 → 關係價值證據（另行判斷）
```

- P0 應優先做**產品權利裁決**，不是重做 R-A/R-B 的研究或先選資料庫。
- P1 規劃共用身分、授權與 App/Widget 接收能力，先驗證風險與成本；若發現無法滿足核可 Spec，回到 Living Spec 更正。
- P3A 可先獨立驗收，但 P3A 成功**不等於**完整 MVP 完成。
- P3B 的被動接收、安全顯示與背景運作需在真正的 Android 桌面情境驗證。
- P5 評估是否真正改善「日常中想起朋友」與「共享現實感」，不可用下載數、訊息量或日活代替。
- Feature 001 可依它自己的已核可 Plan 推進，**不自動作為**照片功能的前置，也不因照片重排而撤銷。

## 3. 產品架構：職責切分而不是提前決定技術

```text
+----------------------- ANDROID ------------------------+
| Compose App                                            |
| Account / Group / Photo Feed / Photo Composer / Detail|
|       |           |              |                    |
|       +---- domain operations + individual view ------+
|                         |                              |
|              Authorized data interface                |
|                         |                              |
| Glance Widget <--- shared viewer state + selection    |
+-------------------------|------------------------------+
                          |
                          ▼
+--------------------- TRUSTED SERVER -------------------+
| Identity, group membership, action authorization        |
| Photo publish & current visibility                      |
| Recipient-specific visibility & revoke-event decisions  |
| Private media access, audit-minimum & lifecycle          |
+-------------------------|------------------------------+
                          |
                  durable data / private media
```

以上是**邏輯職責**，不是 Kotlin package、SQL schema、雲端服務或 Endpoint 的正式規定。相同資訊不應因 App 與 Widget 兩個入口而出現互相矛盾的權利真值。

### 候選模組責任

| 能力 | 主要責任 | 跨功能複用候選 | 特別風險 |
| --- | --- | --- | --- |
| Identity | 身分、登入／換帳、失效控制 | F001／照片／F002 | 舊登入權杖不能擴權 |
| Relationship & Group | 群組、成員期、邀請、退出 | F001／照片 | **不同內容歷史權利不相同** |
| Photo Publishing | 目標確認、發布唯一性、照片生命週期 | 照片專屬 | 未知成功、誤發、重複 |
| Photo Access | 依當下規則取得有權內容 | 服務端可共用授權機制 | 原圖／縮圖／URL 繞權 |
| Recipient View | 個人顯示／隱藏、事件已套用狀態 | App + Widget | 個人隱藏 ≠ 撤回 |
| Revoke Coordination | 合法事件受理、可靠傳遞及接收端收斂 | 候選跨事件能力 | 授權未定，不可實作任意人撤回 |
| Widget Surface | 來源選擇、展示、更新、安全空白 | F001／照片顯示框架 | 離線、背景延遲、桌面旁觀 |
| Lifecycle | 離群、解散、刪帳後權利和資料處理 | 部分通用流程 | 個人資料、共同回憶的張力 |

## 4. 技術選擇：承接既有研究，不自動套用

Feature 001 已核可 Plan 的**待驗證技術候選**：Kotlin／Jetpack Compose／Jetpack Glance，以及 Supabase Auth／Postgres RLS／Private Storage 等受控服務；這是可供照片功能重用或比較的**研究起點**，不是照片 Feature 已核可選型。

照片 Plan 階段應回答四個可驗證問題：
1. Android App 和 Widget 是否能在目標版本上分享**同一個個人有效狀態**，同時安全處理背景更新、帳號切換與登出？
2. 是否能對照片原圖、縮圖、歷史、Widget 及媒體請求**逐次套用有效授權**，不依賴長期可公開下載的 URL？
3. 撤回事件在弱網、重複、亂序與長期離線後可否**收斂**，又不把未受理、已受理和已渲染混成單一狀態？
4. 小型群組的儲存、下載、Widget 更新、備份與維運成本是否可接受？付費資源、正式雲端環境和私人資料處理須另外取得授權。

不要提前引入微服務、AI 照片分析、同步聊天、3D 虛擬房屋、跨平台 iOS 或複雜事件基礎設施，除非它們被正式需求與實證需要。

## 5. 核心操作契約（候選，不是 API 定義）

| 操作意圖 | 必須提供的可測語意 | 依賴決策 |
| --- | --- | --- |
| AcceptGroupInvitation | 確認群組身分與歷史範圍後才成立資格 | DEC-1 |
| PublishPhoto | 使用者指定群組、可辨狀態、重試不重複 | DEC-1、照片大小／隱私 |
| ListReadablePhotos | 逐次以身分、群組和歷史政策決定合法資料 | DEC-1 |
| HideForSelf | 僅改動本人視圖，不影響其他接收者 | 已確立個人維護方向 |
| RequestRevocation | 在具體已核可的資格與期限下產生撤回事件 | DEC-2，**目前未核可發起權** |
| ReconcileRecipientState | 補收或核對權威狀態，不讓過時照片復活 | 撤回事件語意及安全驗證 |
| ConfigureWidgetSource | 自願設定合法來源；不可作為獨立讀取授權 | DEC-3 |
| LeaveGroup / Dissolve / DeleteAccount | 依各事件的權利與資料生命週期結案 | DEC-2 |

**不要將操作名稱直接轉成路由／資料庫表**。先確立行為規格與授權，Plan 再選擇合適的端點、交易、資料結構與排程策略。

## 6. 研發驗收與失敗條件

### Specify 核可條件（P0）

- 決策紀錄對 DEC-1、DEC-2、DEC-3 都有明確有效的產品選擇，與先前「個人移除」和「撤回事件」語意相容。
- A-G01～06、B-G01～07 及反例具有可觀測的 Given／When／Then，讀取／撤權／離線呈現無自相矛盾承諾。
- 對群組、成員期、作者、接收者、管理員、媒體與已渲染畫面分別敘述，不把共同歸屬解讀成著作權移轉。
- 不影響 Feature 001 已核可的畫作訊息規則，也不替 Feature 002 決定權利。
- 產品責任人**正式核可**完整照片 Spec，才將 DISCOVERY 轉 APPROVED；核可不等於測試通過。

### 工程驗收風險（P1～P4）

- **存取安全**：不同群組的 ID／媒體路徑不構成通行證，權限一旦失效，新服務端請求拒絕未授權內容。
- **可靠傳遞**：同一請求重試、重複撤回、事件先後顛倒、重連後資料不完整，結果可收斂且不誤報成功。
- **UI 一致性**：App 隱藏後 Widget 不再主動選擇同圖；換帳不顯示前帳的受控資訊；Widget host 延遲不被誤稱已清除。
- **可用性**：群組加入、分享到觀看的完整旅程在真實裝置可執行；無照片、無網、未知上傳結果都可理解。
- **非功能要求**：背景更新、電耗、延遲、網路與儲存成本用實測評估，不臆造性能數值或發布日。

## 7. 共同開發流程與公開文件界線

```text
Issue / 設計討論
    ▼
feature/<topic>（由 develop 分出）
    ▼
Pull Request → develop（確認規格影響、內容及實證）
    ▼
發版 PR：develop → main
    ▼
網站同步到 gh-pages → GitHub Pages 部署驗證
```

- `main`：已審核的公開程式／文件；`develop`：候選整合；`feature/*`：主題分支；`gh-pages`：目前 GitHub Pages 真正使用的獨立發布分支。
- PR 最少要說明**來源與目的、已核可或候選、改動文件／模組、驗證與尚未驗證**；任何新行為不得默認改動 Constitution、已核可 Spec 或資料權利。
- 共同開發者可先貢獻產品 flow、概念 UI、授權反例、測試設計、規格一致性檢查；**不能把待裁決的規則當作確定需求直接部署**。
- GitHub Repo 是**公開**的。真實群組照片、Token、個資、私密文件及未經同意的材料都不能提交。
- 目前完整有效的 Constitution／F001 Spec／Plan 等仍以 Nooki Library 原件為準；網站、摘要與此規劃**不是規格移交**。

## 8. 可認領議題候選（不是正式已核可 Tasks）

| 建議 Issue | 可交付的結果 | 進行條件 |
| --- | --- | --- |
| 設計群組加入與生活牆操作草圖 | 含無照、讀取無權、上傳未知的流程稿 | 可作不涉及權利裁決的設計候選 |
| 對比 Widget 來源與隱私預設 | 兩到三種顯示方案及風險比較 | 不把方案誤標成已核可 |
| 把 DEC-1～3 轉為 Given/When/Then | 單一待裁決清單、可驗收的權利邊界 | 完整 Specify 核可前 |
| 識別跨 Feature 共用與不可共用部分 | 群組與內容權限矩陣、架構影響 | 不覆寫 F001 正式政策 |
| 規劃 Android 概念驗證門檻 | Compose／Glance／授權技術測試方案 | 實際執行須有相應工程授權 |

## 9. 下一個真正的決策

先集中處理 **DEC-1（群組及新人歷史）／DEC-2（撤回發起權、退出、解散及副本）／DEC-3（Widget 私密、離線及照片資訊）**。一旦核可，更新 Nooki Library 中的唯一照片 Specify 原件並完成核對，再進 Plan 和正式工程 Tasks。不要讓共同開發者各自從早期研究稿推出不同、互相衝突的產品政策。

其他文件：[產品設計藍圖](PRODUCT_DESIGN.md) · [公開產品摘要](PRODUCT_OVERVIEW.md) · [共同開發](../CONTRIBUTING.md) · [分支契約](BRANCHING.md)。
