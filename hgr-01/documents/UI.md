# UI Specification｜Nooki 使用者介面、旅程與狀態模型

> Document ID: `UI-NOOKI-001`  
> Revision: `R5`  
> Document Status: `WORKING_DRAFT`  
> Document Responsibility: 使用者介面資訊架構、畫面、互動、狀態呈現及可審查線框  
> Decision Authority: UI 維護介面呈現與互動規格；產品規則及權利仍由 PRD/SRS 與有效共同基準決定。  
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）  
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`  
> Last Reviewed: `2026-12-13`

## 1. Purpose, authority and status

本文件補足 F-06：使主要使用旅程能逐畫面檢視，並將正常、空白、載入、失敗、未知結果、失權及作者／個人權利狀態分開。它是介面規格與審查模型，不是 PRD、權利政策、API 契約、像素級視覺稿或實作授權。任何 UI 操作都必須消費 SDD+DDS／ICD 已定義的操作；UI 不自行推導授權。

### 1.1 Status vocabulary

| Label | Meaning |
|---|---|
| `BASELINE` | 共同基準已成立，可作現行 UI 工作依據 |
| `PERSONAL_DIRECTION` | 菇菇雞已明示的產品方向；尚非共同基準，不得冒稱雙方已採用 |
| `INHERITED_OBLIGATION` | F001 v0.8 等既有核可 Feature 的義務；不因 Extension 標記消失 |
| `CANDIDATE` | 介面方案或呈現方式候選；尚待共同檢視／採用 |
| `OPEN` | 缺少必要決定、來源資產或細部規格 |
| `EXTENSION` | 非首個完整 MVP；只保留設計責任，不顯示假入口 |
| `OUT-OF-SCOPE` | 不屬現行產品範圍，不得自行加入入口 |

### 1.2 Product and UI scope

| Capability | Product/UI status | UI rule |
|---|---|---|
| 登入、群組建立／加入、目前群組與群組切換 | `BASELINE`（治理細節部分待共同裁決） | 必須先辨識合法群組作用域；無有效群組時提供建立／接受邀請入口 |
| 生活集：群組照片發布與合法觀看 | `BASELINE` / MVP | 首版主畫面；不得混群或誤發 |
| 自願群組 Widget | `BASELINE` / MVP | 使用者自行安裝與選群；不承諾即時刷新 |
| 留言、畫作、共同媒體註記 | `EXTENSION` + 部分 `INHERITED_OBLIGATION` | 不擴張照片 MVP；F001 義務仍須保留可審查入口與生命週期 |
| 心情 | `PERSONAL_DIRECTION` / `EXTENSION` | 未共同採用、未納入 MVP；只保留未來頁面模型，不在 MVP 假裝可用 |
| 活動紀錄 | `PERSONAL_DIRECTION` / `EXTENSION` | 24 小時主題式活動、獨立分類與觀看；不混入生活集，不在 MVP 顯示假入口 |
| 作者專屬作品管理／帳號刪除 | `INHERITED_OBLIGATION` + `OPEN` | 保留必要畫面與狀態；權利細節依 SRS／F001 義務，不自行擴張 |
| 房間／多小窩、好友、私訊、Like、收藏、Tag | `OUT-OF-SCOPE` | 不新增入口、按鈕或假互動 |

### 1.3 Scope and authority guard

- 共同基準 `NCK-20261210-R1` 優先於個人方向、公開提案與 mockup。
- `product.md` 的 DM-D01～DM-D11、GJ-D01～03、DW-D01／02 等個人方向可供介面候選設計，但不因此成為共同契約。
- F001 的畫板工具、私有本機草稿、目標確認、作者撤回、作者專屬管理及刪帳義務不得因其列為 Extension 而標示為永久 N/A。
- 本輪不修改共同基準、PRD/SRS/SAD/SDD/ICD 的產品與權利語意，不改 `MVP-C01-draft.1`，不啟動 Codex、Android、資料庫、雲端或發布。

## 2. Application information architecture

```text
Nooki App
├── Session
│   ├── Sign in / session recovery
│   └── Sign out / account switch
├── No valid group
│   ├── Create group
│   └── Preview / accept invitation
└── Valid group context
    ├── 生活集 (MVP)
    │   ├── Feed
    │   ├── Post detail
    │   ├── Photo publish
    │   └── Group information / member actions
    ├── Group switcher
    └── Account / settings
        ├── Account lifecycle
        └── F001 author-only management entry (inherited obligation)

Full-app navigation direction (`PERSONAL_DIRECTION`, not common baseline or MVP navigation):
生活集 | 心情 | 活動紀錄

Widget (optional, independent binding per widget instance)
└── Selected valid group → recent-activity projection → open App and re-authorize
```

未來完整應用的導覽方向保留 `生活集／心情／活動紀錄`；目前首個完整 MVP 只呈現生活集與其必要群組／帳號操作。`心情`、`活動紀錄` 不得因已建立畫面候選而提前成為 MVP 可用入口。

群組選擇是資料與操作作用域，不是一般內容分類。切換 G1→G2 後，畫面資料、讀取請求及尚未送出的新發布意圖必須綁定 G2；已建立的 G1 發布意圖不得被靜默改寫為 G2。已送出的 G1 命令仍須在原作用域查核。

![UI-V04 application journeys](diagrams/ui-v04-journey-map.svg)

### 2.1 UI visual views and stable identifiers

| View ID | View | Canonical diagram | Purpose |
|---|---|---|---|
| `UI-V01` | Navigation and group scope | `diagrams/ui-v01-navigation.svg` | 群組作用域、無群入口與切群 |
| `UI-V02` | Post card anatomy | `diagrams/ui-v02-post-card.svg` | 媒體、貼文文字與回饋分層 |
| `UI-V03` | Publish result state | `diagrams/ui-v03-publish.svg` | 成功、可信無效果與未知結果分流 |
| `UI-V04` | Major journeys | `diagrams/ui-v04-journey-map.svg` | 主要 App／Widget 與擴充旅程 |
| `UI-V05` | State model | `diagrams/ui-v05-state-map.svg` | 帳號、群組、操作、內容、Widget、草稿狀態維度 |
| `UI-V06` | Surface sorting and card hierarchy | `diagrams/ui-v06-surface-sort.svg` | App 與 Widget 排序責任分離 |
| `UI-V07` | F001 draft lifecycle | `diagrams/ui-v07-f001-lifecycle.svg` | 草稿恢復、發布結果與作者專屬入口 |
| `UI-V08` | MVP screen layouts | `diagrams/ui-v08-mvp-screen-layouts.svg` | 生活集、群組切換／無群入口、照片發布的區塊層級 |
| `UI-V09` | Inherited and future screen layouts | `diagrams/ui-v09-extension-screen-layouts.svg` | F001、心情、活動紀錄的區塊層級與範圍隔離 |

## 3. Screen inventory and per-screen contract

以下是 F-06 的可審查畫面清單。畫面存在不等於功能已納入 MVP；各畫面的 Scope 欄位控制是否能在首版顯示。

| Screen ID | Screen | Scope | Required content / interaction | Main states and boundaries |
|---|---|---|---|---|
| `UI-SCR-01` | Session / 登入 | MVP prerequisite | 登入、會話恢復、登出、切換帳號；不要求通訊錄或好友 | signed-out、authenticating、active、expired、cancelled、error |
| `UI-SCR-02` | No-group landing | MVP | 無有效群組時提供建立群組、接受邀請；不展示失權舊群組內容 | no-group、loading、error、invite-pending |
| `UI-SCR-03` | Create group | MVP | 建立群組必要資訊、提交、成功後進入該群空生活集 | editing、submitting、committed、known-failure、unknown |
| `UI-SCR-04` | Invitation preview / accept | MVP | 顯示邀請對應群組及入群後可見範圍；使用者明示接受才加入 | valid-preview、expired、revoked、consumed、already-member、accept-pending、unknown |
| `UI-SCR-05` | Group switcher | MVP | 列出目前帳號可用群組；清楚標示當前群組；選擇後切換內容作用域 | loading、available、empty、stale、membership-revoked |
| `UI-SCR-06` | 生活集 feed | MVP | 群組名稱、群組切換、帳號入口、已要求的刪除控制位置、照片卡與空狀態 | loading、populated、empty、offline/stale、error、revoked |
| `UI-SCR-07` | Post detail | MVP for photo viewing; comments are extension | 媒體、作者、所屬群組、原發布時間、貼文文字；若留言功能上線，留言區獨立於貼文文字 | readable、media-expired、withdrawn、personally-hidden、resource-unavailable、revoked |
| `UI-SCR-08` | Photo composer / publish | MVP | 選照、預覽、確認固定目的群組、提交、結果回饋；不建立一般發布草稿系統 | selecting、preview、confirm、pending、committed、known-no-effect、unknown、cancelled |
| `UI-SCR-09` | Group information / members | MVP minimum; governance details partly open | 群組識別、成員與必要加入／退出／群主操作入口；權限由契約決定 | loading、member、owner、handover-pending、leave-pending、dissolve-pending、unknown |
| `UI-SCR-10` | Account / settings / delete account | account settings MVP; deletion policy open | 帳號資訊、登出、切換帳號；刪帳入口與影響摘要必須保留設計 | active、delete-confirm、deleting、partial-failure、unknown、deleted |
| `UI-SCR-11` | Widget setup / binding | MVP | 自願新增、選擇合法群組、確認桌面可見性；每個 Widget instance 有自己的綁定 | unbound、selecting、bound、binding-unknown、removed、access-revoked |
| `UI-SCR-12` | Widget projection | MVP | 顯示合法近期活動、作者與原發布時間；點入 App 對應內容並重新驗權 | populated、empty、stale/offline、media-expired、known-revoked、account-mismatch、refresh-requested、host-rendered |
| `UI-SCR-13` | F001 drawing editor | inherited obligation / extension | 畫板、工具／顏色／畫布、橡皮擦、復原／重做、私有草稿狀態 | editing、autosaving、saved、restore-available、account-mismatch、publish-pending、unknown、committed |
| `UI-SCR-14` | F001 draft recovery / author-only works | inherited obligation | 本機草稿恢復；作者離群／解散後僅管理本人仍有效作品的專屬入口 | draft-restorable、draft-unavailable、author-only-authorized、no-eligible-work、account-deleting、access-denied |
| `UI-SCR-15` | 心情 | personal direction / extension | 心情牆優先；日曆為次要區塊；選取非當日日期後，該日心情列表顯示在同頁日曆下方；不另設歷史牆 | no-entry、mood-wall、calendar-selected、date-list、editing、sharing-pending、unknown |
| `UI-SCR-16` | 活動紀錄 | personal direction / extension | 24 小時主題式活動；活動提示與參與內容分開；進行中與歷史活動可檢視 | no-activity、ongoing、participating、response-pending、history、expired-to-history |

### 3.1 App bar and navigation shell

`UI-SCR-06` 生活集 App bar 的可審查結構：

- 左側群組選擇入口：可開啟群組切換。
- 中央顯示目前群組名稱；長名稱不得被必要操作遮蔽。
- 右側保留帳號／個人入口及刪除按鈕；兩者的精確排列仍是視覺細節。
- 刪除按鈕保留使用者明示的位置，但 `UI-OPEN-01` 尚未確定它刪除的是貼文、群組或其他具體對象、可用角色及確認流程。未完成權利映射前不得連接模糊的全域刪除操作。
- 不加入獨立訊息／聊天圖示。
- MVP 生活集頁不因未來心情／活動頁而加入尚未採用的導覽入口。

### 3.2 Screen composition contracts

此表把 `UI-SCR-01..16` 的畫面區塊順序與互動邊界固定到可逐畫面審查的程度；它不設定像素尺寸、品牌 token 或最終元件。

| Screen ID | Composition order / regions | Primary action | State-dependent behavior |
|---|---|---|---|
| `UI-SCR-01` | Nooki 原 Logo／登入主區 → 帳號認證 → 恢復／錯誤訊息 | 登入／恢復會話 | 失敗不顯示群組內容；會話過期重新驗權 |
| `UI-SCR-02` | 無群組說明 → 建立群組 → 接受邀請 | 建立／接受 | 不展示失權群組或其縮圖 |
| `UI-SCR-03` | 群組必要欄位 → 確認區 → 提交結果 | 建立群組 | unknown 查原操作，不重複建立 |
| `UI-SCR-04` | 邀請來源／群組識別 → 加入後作用域說明 → 接受／取消 | 明示接受 | 接受前不讀取群組內容；失效狀態分開 |
| `UI-SCR-05` | 目前群組 → 合法群組清單 → 建立／加入入口 | 切換群組 | 選擇後重載標題、資料與操作作用域 |
| `UI-SCR-06` | App bar → 群組背景識別色 → 生活集卡片串流 → 單一發布入口 | 查看／發布照片 | empty/error/stale/revoked 分開；不顯示三圓點展開選單 |
| `UI-SCR-07` | 媒體 → 作者／群組 metadata → 貼文文字 →（擴充時）獨立回饋區 → 原發布時間 | 返回／查看合法回饋 | 媒體過期、個人隱藏、作者撤回、失權分開 |
| `UI-SCR-08` | 固定目的群組 → 照片選擇／預覽 → 貼文文字（若有）→ 取消／確認 | 確認發布 | 結果分為 committed／trusted-no-effect／unknown |
| `UI-SCR-09` | 群組識別 → 成員清單 → 依權限呈現邀請／退出／交接／解散 | 進行合法群組操作 | 未決治理操作不顯示成可用按鈕 |
| `UI-SCR-10` | 帳號資訊 → App 設定 → 刪帳說明／影響摘要 → 最終確認 | 設定／刪帳 | 刪帳處理中、部分失敗、未知、完成分開 |
| `UI-SCR-11` | Widget 新增說明 → 選群 → 隱私提示 → 預覽 → 系統新增 | 自願新增 | 未授權群組不可選；取消不改 App 群組 |
| `UI-SCR-12` | 合法媒體預覽 → 作者／群組／原發布時間 → 點入 App | 查看對應內容 | empty/stale/expired/revoked 使用不同投影 |
| `UI-SCR-13` | 工具列 → 畫布 → 草稿保存狀態 → 預覽目的群組 → 確認發布 | 編輯／發布 | 草稿保存與發布結果分開 |
| `UI-SCR-14` | 草稿恢復入口 → 作者專屬作品列表 → 單一作品管理 | 恢復／管理本人作品 | 不提供一般群組歷史或他人作品 |
| `UI-SCR-15` | 當前心情牆 → 月曆 → 選取日期的心情列表（同頁） | 查看／表達心情 | 非 MVP；不另建歷史牆 |
| `UI-SCR-16` | 進行中／歷史分區 → 活動題目卡 → 參與回覆／作品 | 自願參與／查看 | 非 MVP；卡片不顯示狀態、數量或時間 |

生活集的單一發布入口保留使用者已提出的 `＋` 方向；目前不展開三圓點多選單。按鈕的最終圖示、尺寸及位置仍由原視覺參考決定，不在工程線框中創造新風格。

![UI-V08 MVP screen layouts](diagrams/ui-v08-mvp-screen-layouts.svg)

### 3.3 Life-feed post card anatomy

卡片由上而下：

1. 媒體／圖片區（卡片最上方）。
2. 作者自己的貼文文字（圖片下方；若存在）。
3. 最新一則回饋／留言預覽（獨立區塊；僅當該互動能力已上線且使用者有權觀看，不顯示留言數）。
4. 原始發布時間置於卡片右下角；相對時間標籤（例如「一週前」）是格式候選，不能改寫原始時間。
5. 作者與群組脈絡作為必要的次要 metadata 呈現，不打斷「媒體 → 貼文文字 → 時間」的主要閱讀層級。

不得加入 Like、留言數、收藏、Tag、私訊入口或未採用的額外操作列。不得把最新留言拼接到作者貼文文字，造成讀者誤認作者說過留言內容。沒有留言時不保留空白留言框。留言屬非首版擴充，首版不得以 mock 或空殼假裝可用。

若貼文存在附加塗鴉／Emoji，右上角眼睛控制是使用者提出的觀看者個人顯示提案；只控制附加裝飾層，不控制原始媒體、不恢復發布前隱私遮蔽、不改寫他人作品，也不等於個人隱藏貼文。其共同效力、預設值、偏好保存範圍及實際互動契約仍 `CANDIDATE / OPEN`；沒有附加裝飾時不顯示無作用的眼睛按鈕。

不建立獨立插畫卡。插畫／畫作若未來正式上線，依其有效貼文／媒體形式呈現，不自行建立新的卡片分類。

### 3.4 Two independent ordering surfaces

| Surface | Ordering rule | What must remain unchanged | Open details |
|---|---|---|---|
| App `生活集` | `DM-D11` 個人方向：新貼文置頂；舊貼文收到新回饋後重新升至前方 | 原始發布時間不變；不把回饋當成新貼文；不跨群混排 | 並發回饋的 tie-break、更新標記、刪除／無實質變更是否觸發、分頁策略 |
| Widget | 共同 R1 的近期活動排序 | Widget 不繼承 App `DM-D11` 排序；顯示作者及原發布時間；無新資訊可保留合法舊投影 | 候選數量、並列規則、尺寸裁切、刷新節奏、OS 延遲 |
| Historical views | 依各應用回顧目的獨立設計 | 不擴張當前讀取權或跨群可見性 | 具體排序與篩選方式 |

![UI-V06 surface and card model](diagrams/ui-v06-surface-sort.svg)

## 4. End-to-end user journeys

### `UI-FLOW-01`｜登入、無群組與回到合法群組

1. 使用者登入；App 取得目前帳號及合法群組清單。
2. 無有效群組：進入 `UI-SCR-02`，提供建立或接受邀請。
3. 有有效群組：進入合法群組內容；「上次群組直達」與「先顯示群組總覽」仍為候選，不能在此文件替產品裁決。
4. 上次群組已退出、解散或資格失效：不得短暫展示其舊內容；回到其他合法群組或無群組入口。
5. 會話過期：停止受保護操作，完成重新登入後重新驗權。

### `UI-FLOW-02`｜建立群組與邀請加入

1. 建立群組：輸入必要資訊 → 確認 → 提交 → 可信成功後進入新群空生活集。
2. 建立群組與初始資格必須作為一致結果呈現；未知結果查核原操作，不重複建立。
3. 邀請預覽只展示可公開的群組識別及必要加入說明，不授予群內容讀取權。
4. 受邀者明示接受後才建立會員資格；返回／取消不消耗邀請。
5. 已使用、過期、撤銷、失效、已是成員及結果未知分開呈現；邀請期限、撤銷權、轉傳與替換政策尚待共同裁決，不在 UI 中自行定案。

### `UI-FLOW-03`｜生活集與切群

1. 進入 G1 生活集；App bar 顯示 G1。
2. 只呈現 G1 當前合法內容；空群組顯示正常空狀態。
3. 切換 G2 後更新標題、內容與發布目的地。
4. G1 的晚到讀取回應不得覆蓋 G2；G1 已送出的命令仍綁定 G1 並須在原作用域查核。
5. 沒有新內容、離線或暫時載入失敗，不得冒充空群組或失權。

### `UI-FLOW-04`｜照片發布與未知結果

1. 從 G1 生活集啟動照片選擇；若相簿／相機權限被拒絕，提供合法替代或返回，不強迫開啟權限。
2. 選照及預覽；顯示目的群組 G1。
3. 使用者確認前可取消；取消不建立已發布貼文。
4. 確認後固定 actor、group、membership epoch、operation identity 及內容摘要；切換群組不得改寫既有意圖。
5. 提交中顯示處理狀態，不以動畫結束當成成功。
6. 可信提交結果成立才顯示已發布；可信無效果才顯示未發布／取消。
7. 結果未知時顯示「結果待確認」，查核原操作；不得自動建立新發布意圖或顯示成功。
8. 使用者可在確認結果後自行決定是否發起新的獨立分享。

### `UI-FLOW-05`｜觀看貼文與回饋分離

1. 點選卡片進入詳情；媒體、作者、所屬群組、原發布時間及貼文文字清楚分層。
2. 留言／回饋若尚未上線，不顯示假入口；若上線，置於獨立回饋區，不能混入作者貼文文字。
3. 媒體過期時保留適用的合法紀錄並顯示媒體不可用；不能偽裝成貼文撤回。
4. 已撤回、已個人隱藏或已失權的內容，依各自狀態處理；不得從縮圖、快取、Widget 或舊回應重新呈現。

### `UI-FLOW-06`｜個人移除、作者撤回與媒體過期

- 接收者個人移除：只影響本人；不向其他成員廣播，不改作者原貼文狀態。
- 作者撤回：是對群組內容的權利操作；需服務端確認作者資格，不能與接收者個人移除共用模糊「刪除」。
- 媒體自然過期：媒體可讀性失效，貼文紀錄可能仍合法存在。
- Widget 移除：只移除該 Widget 綁定，不退出群組、不刪除 App 貼文。
- 已知失權後停止新受控讀取；不承諾已下載副本、截圖或 OS 已渲染像素可被遠端即時抹除。

### `UI-FLOW-07`｜群組資訊、退出、交接與解散

1. 從群組資訊查看成員及必要群組操作；不建立首版管理員治理中心。
2. 一般成員退出、群主交接、群主解散是不同操作，必須分別顯示影響及確認。
3. 群主交接只有接任者接受後才完成；未接受不改變現任群主。
4. 群主本人退出需依有效治理規則先交接或確認解散；相關個人方向尚待共同裁決。
5. 退出／移除／解散後，停止該群新讀取並清理 App 可控資料；不影響其他群。
6. 重入建立新資格期間，重新驗權；不直接還原舊快取。
7. 群主永久失效、邀請撤銷／期限、移除成員資格等細節仍待裁決，不在畫面候選中假裝已有唯一規則。

### `UI-FLOW-08`｜Widget 設定、觀看與移除

1. 使用者自願新增 Widget；未新增不影響 App。
2. 每個 Widget instance 綁定一個使用者選定的合法群組；是否支援多個 Widget instance 是候選，不把不同群組混成單一投影。
3. 無群組可選時顯示選群／空狀態，不展示私人媒體。
4. 有合法近期內容時呈現作者、群組、原發布時間及合法媒體預覽；不把舊照片偽裝為即時在線。
5. 無新資訊或普通離線時，可保留最後合法渲染；不更新時間假裝新鮮。
6. 已知撤回、退出、換帳或失權後，不再以失效內容產生新投影；安排可控替換，但不承諾 host 即時清除舊像素。
7. 點入 App 後重新驗權並開啟對應群組／貼文。
8. 使用者移除 Widget 只解除顯示綁定，不退出群組、不刪除貼文。

### `UI-FLOW-09`｜帳號刪除

1. 從帳號設定進入刪除帳號說明與最終確認。
2. 必須在確認前清楚列出尚待共同裁決的作品、群主角色、邀請、私人草稿、媒體及保留影響；不得用籠統「全部資料立即刪除」承諾。
3. 提交後顯示處理中；部分失敗／結果未知不能顯示完成，也不能讓使用者以舊 session 繼續操作。
4. 完成後不得恢復舊身分授權；F001-OBL-06 的作者作品撤回與其他作者作品保護義務仍須成立。
5. 刪帳具體政策、保留期限及恢復／重試方式待 HGR-01 人工審查與後續權利契約，不由 UI 候選決定。

### `UI-FLOW-10`｜F001 畫板、草稿恢復與作者專屬管理

1. 進入畫板後可辨識目前工具、顏色、畫布及草稿狀態。
2. 保留既有筆刷（粉筆／實心／螢光）、固定色／自由色／滴管、黑板／白板／白紙、粗細、橡皮擦、復原／重做。
3. 草稿自動保存於本機並隔離帳號；切換帳號不得讀取其他帳號草稿。
4. 重啟後若草稿可恢復，提供明確恢復入口；不可恢復時誠實告知，不冒稱跨機備份。
5. 發布前明確顯示目的群組與內容型態；取消不發布。
6. 可信發布成功才清除草稿；已知失敗或未知結果保留草稿，未知查核原操作，不自動補發。
7. 作者離群／群組解散後，F001-OBL-05 仍須有作者專屬管理入口，只列出本人仍有權管理的作品；不得因此取得群組一般歷史或他人作品。
8. F001 舊雙人分享目標不建立現行入口，等待既有相容裁決。

### `UI-FLOW-11`｜心情（個人方向／非 MVP）

- 未來頁面名稱採「心情」，不是「心情日曆」。
- 進入後先呈現當前心情牆；日曆是次要檢視。
- 選取非當日日期後，該日期的心情列表顯示在同一頁日曆下方；不另建獨立歷史牆。
- 心情系統與貼文系統分開；心情不是私人日記。空白日期表示沒有分享，不代表負面情緒或需要補寫。
- 個人方向中的心情分享範圍、每日筆數、日期／時區、回溯、文字必填與刪除等細節，依 `product.md` DM-D01～DM-D04，仍須保留其個人效力，不冒稱共同採用或首版。

### `UI-FLOW-12`｜活動紀錄（個人方向／非 MVP）

- 活動為 24 小時主題式參與內容，獨立分類與集中觀看，不混入一般生活集。
- 活動卡主要呈現題目／問題；參與內容以回覆／作品承接，不將活動卡設計成聚會通知、日程、待辦或倒數。
- 卡片本身不顯示狀態、參與人數／回覆數或時間標籤；可再次浮現／重複被看見，不把曝光次數變成參與義務。
- 頁面可分開檢視進行中與歷史活動；卡片視覺仍不增加狀態、數量或時間標籤。
- 發起者權限、活動內容修改／撤回後重發、結束後回覆、歷史保留與排序細節仍 `OPEN`；本節是個人方向 UI 候選，非共同基準或 MVP。

主要流程關係見 §2 的 UI-V04；各流程的詳細例外見本節逐條旅程。

## 5. State model and presentation rules

### 5.1 State dimensions are independent

以下狀態不得合併成一個「刪除／錯誤」狀態。帳號、群組資格、貼文、媒體、個人隱藏、Widget 顯示、操作回執與草稿各有不同權威與生命週期。

| Dimension | State IDs | Meaning |
|---|---|---|
| Account/session | `UI-ACT-01..06` | signed-out、authenticating、active、expired、deleting、deleted/failed |
| Group context | `UI-GRP-01..08` | no-group、loading、active、empty、offline-stale、error、revoked、dissolved |
| Invitation | `UI-INV-01..08` | created、preview、accepted、consumed、expired、revoked、rejected/cancelled、unknown |
| Publish operation | `UI-OP-01..07` | composing、pending、committed、trusted-no-effect、unknown、resolving、cancelled-before-submit |
| Post / media | `UI-CNT-01..08` | readable、personally-hidden、withdrawn、media-expired、resource-unavailable、permission-denied、stale、deleted-under-policy |
| Widget | `UI-WDG-01..10` | unbound、binding、bound-populated、bound-empty、offline-stale、media-expired、known-revoked、account-mismatch、refresh-requested、host-rendered |
| F001 draft | `UI-DRF-01..09` | editing、autosaving、saved、restore-available、unavailable、account-mismatch、publish-pending、unknown、clear-after-commit |
| Governance | `UI-GOV-01..08` | member、owner、handover-pending、leave-pending、dissolve-pending、unknown、revoked、dissolved |

### 5.2 State presentation matrix

| State ID | Condition | User-visible behavior | Allowed next action | Forbidden behavior |
|---|---|---|---|---|
| `UI-ST-01` Loading | 首次取得群組投影 | 顯示目前群組標題及載入狀態 | 等待／返回／切換群組 | 用上一群組資料填充新群組 |
| `UI-ST-02` Empty | 合法群組沒有可顯示內容 | 友善空狀態與當前可用操作 | 自願發布或離開 | 當成伺服器錯誤、催促參與 |
| `UI-ST-03` Offline/stale | 暫時離線且未確認失權 | 可保留最後合法資料並標示更新狀態 | 重試讀取 | 宣稱資料最新或自動清空所有內容 |
| `UI-ST-04` General error | 請求失敗但權利狀態未知 | 說明暫時無法載入，保留安全上下文 | 重試同一讀取 | 推斷群組已刪除或成員已退出 |
| `UI-ST-05` Access revoked | 可信結果確認群組資格失效 | 停止新讀取、清理受控範圍、回合法入口 | 選擇其他合法群組 | 繼續展示可操作的失權內容 |
| `UI-ST-06` Resource unavailable | 單一貼文／媒體不可用 | 局部呈現中性不可用資訊 | 返回生活集 | 推斷整個群組失權或洩漏資源存在性 |
| `UI-ST-07` Personally hidden | 使用者只對自己移除 | 本人不再看到該貼文；不改其他成員畫面 | 檢視其他內容 | 將其顯示成作者撤回 |
| `UI-ST-08` Withdrawn | 作者撤回已生效 | 顯示符合政策的撤回狀態／移除內容 | 返回 | 以縮圖、快取、Widget 或舊回應復活 |
| `UI-ST-09` Media expired | 貼文仍可存在但媒體不可讀 | 保留合法紀錄並標示媒體過期 | 返回／依政策查看文字 | 把媒體過期說成作者撤回 |
| `UI-ST-10` Publish pending | 服務端尚未確認 | 顯示處理中 | 等待或查核 | 顯示已發布 |
| `UI-ST-11` Publish unknown | 結果未知 | 顯示結果待確認及查核原操作 | Resolve 原 operation | 建立新操作替代查核 |
| `UI-ST-12` Publish committed | 可信提交證據成立 | 顯示成功並刷新同群生活集 | 查看貼文 | 只憑 HTTP 200／動畫判成功 |
| `UI-ST-13` Trusted no-effect | 可信無效果且不能晚提交 | 顯示未發布／取消 | 使用者自行發起新分享 | 把 timeout、缺回執或 retry_same 當無效果證明 |
| `UI-ST-14` Widget empty | 綁定合法群但無近期合法內容 | 中性空狀態 | 點入 App | 冒出其他群或私人資料 |
| `UI-ST-15` Widget offline/stale | 無新成功更新 | 保留最後合法渲染，不假裝新鮮 | 等待 OS 後續更新 | 承諾即時刷新 |
| `UI-ST-16` Widget known-revoked | 已知失權／撤回／換帳 | 停止新受控讀取並請求替換為中性占位 | 點入 App 重新驗權 | 以舊帳號或失權照片生成新畫面 |
| `UI-ST-17` Draft saved | F001 本機草稿已保存 | 顯示草稿已保存／可恢復 | 繼續編輯 | 當成已發布 |
| `UI-ST-18` Draft unknown | F001 發布結果未知 | 保留草稿，查核原操作 | Resolve 原 operation | 清除草稿或自動重發 |
| `UI-ST-19` Account deleting | 刪帳處理中 | 明示處理中及可確定的下一步 | 依正式契約查核／恢復 | 顯示刪除完成或讓舊 session 繼續寫入 |
| `UI-ST-20` Author-only | 作者依 F001 特殊權利可管理本人作品 | 只顯示本人仍可管理的作品及允許操作 | 管理／撤回本人作品 | 顯示群組一般歷史、他人作品或擴張讀取權 |

![UI-V05 state map](diagrams/ui-v05-state-map.svg)

### 5.3 Critical state-transition invariants

- `groupId`、`membershipEpoch`、`sessionGeneration`、`queryGeneration` 及 `widgetId` 不可互相代用。
- 群組切換後，舊 query response 不得覆蓋新作用域；已送出命令仍綁定原群組。
- `committed`、`trusted-no-effect`、`unknown` 是互斥結果；timeout、missing receipt、客戶端時間及 `retry_same` 不是終止證明。
- 個人隱藏、作者撤回、媒體過期、群組失權、Widget 移除、帳號刪除是不同事件。
- Widget 的 refresh requested 不等於 host rendered；OS 已渲染像素的延遲需實測，不作即時清除承諾。
- F001 草稿的 saved／restorable 不等於 published；只有可信成功才清除草稿。
- 任何失權後的新受控讀取必須拒絕；已下載到 App 外的副本不承諾遠端回收。

## 6. F001 drawing and author-rights UI

F001 v0.8 的畫板工具與草稿生命週期是繼承義務。相關畫面雖屬 Extension／Feature 範圍，仍須保留設計責任，不得標為永久 N/A。

| UI obligation | Required visible model | Acceptance boundary |
|---|---|---|
| `F001-OBL-01` Editor | 工具選擇、筆刷／顏色／畫布、橡皮擦、復原／重做 | 工具操作不會意外發布 |
| `F001-OBL-02` Draft | 自動保存狀態、恢復入口、帳號隔離 | 本機私有草稿可恢復；不承諾跨機 |
| `F001-OBL-03` Publish | 明確目的群組與內容型態、提交結果 | 取消不發布；成功才清稿；失敗／未知保稿 |
| `F001-OBL-04` Withdraw | 作者撤回本人作品的確認與結果 | 撤回後停止新受控讀取 |
| `F001-OBL-05` Author-only management | 離群／解散後作者專屬入口 | 只管理本人仍有效作品，不提供群組一般讀取 |
| `F001-OBL-06` Account deletion | 刪帳前影響摘要、處理中、部分失敗／未知、完成 | 本人全部作品按義務撤回，不影響其他作者；草稿不可恢復 |
| `F001-OBL-07/09` Governance/history | 群組退出／解散後的可見入口與歷史邊界 | 依共同採用權利 profile；個人方向不得冒充共同規則 |

![UI-V07 F001 draft lifecycle](diagrams/ui-v07-f001-lifecycle.svg)

原始發布內容與後續附加塗鴉／Emoji 必須分層。眼睛顯示切換不能還原發布前不可逆遮蔽；附加創作不能覆寫原始媒體。共同成員註記的編輯、移除、重疊、排序、顯示偏好及 Widget 行為尚未共同裁決。

## 7. Mood and activity future surfaces

本節保存使用者近期個人方向，方便一次性人工審查理解整體產品表面；不代表共同基準、首版功能或正式實作決定。

### 7.1 `UI-SCR-15` 心情

- 頁面名稱採「心情」。
- 首屏先呈現當前心情牆；日曆作為同頁次要區塊。
- 選取非當日日期後，該日心情清單呈現在日曆下方，不另開獨立歷史牆。
- 心情資料與貼文系統分開；不建私人日記，不把空白日解讀為負面情緒或需要補寫。
- 日別時區、回溯、文字必填、分享例外、刪除及跨群授權等依 `product.md` DM-D01～DM-D04 保留未決。

### 7.2 `UI-SCR-16` 活動紀錄

- 活動為 24 小時主題式活動／貼文集合，獨立分類及集中觀看，不混入一般生活集。
- 每人每活動一份參與內容的方向來自 `product.md` DM-D05；具體發起權、修改／撤回後重發及結束後互動仍待決。
- 活動卡只呈現題目／問題；參與回覆另行承接。
- 活動卡不顯示狀態、數量或時間標籤；可再次浮現，不能以曝光／參與次數製造義務。
- 頁面分開呈現進行中與歷史活動是介面候選；24 小時生命週期不是卡片倒數或時間標籤。
- 不將活動設計成聚會通知、日程、待辦、投票或聊天遊戲。

![UI-V09 inherited and future screen layouts](diagrams/ui-v09-extension-screen-layouts.svg)

## 8. Visual system, assets and accessibility

### 8.1 Brand preservation

- 使用使用者提供的 Nooki Logo 及既有品牌視覺方向；不得擅改主色、字體風格、Logo 比例或自行增加裝飾效果。
- 群組可有各自的背景識別色（使用者已確認的視覺方向）；此為群組辨識層，不等於重設 Nooki 全域品牌色。實際色值需取自原始參考，不從截圖猜測。
- 本輪線框／工程圖僅表達資訊結構，不是新的 App 色彩或視覺風格提案。
- 不虛構色碼、字級、間距、圓角、陰影、圖示線寬或 Figma 元件變體；數值需從原始設計資產取得。
- 每個可操作圖示都必須有清楚動作、權限及無障礙標籤；純裝飾圖示不得偽裝成按鈕。

### 8.2 Asset traceability register

| Asset ID | Asset | Source / trace | Current status | Use rule |
|---|---|---|---|---|
| `UI-ASSET-LOGO-01` | Nooki 原始 Logo | 使用者提供的 Nooki 品牌設計對話（2026-12-10/11）；Library 根目錄另有 `溫馨友誼小角落「Nooki」.png` (`file_0000000018c88206bceb013e575d7153`) 與 `Nooki溫暖貓咪抱枕窩.png` (`file_0000000050c88206ac6d19ac865b1b62`)，但兩者尚未驗證哪一份是 canonical Logo | `SOURCE_TRACEABLE_BINARY_NOT_PINNED` | 不重繪、不裁切、不以候選檔替換原 Logo；高保真實作前需鎖定正確原件 |
| `UI-ASSET-BRAND-01` | 品牌色彩／字體／比例參考 | 同一品牌設計對話及使用者提供的視覺參考 | `SOURCE_TRACEABLE_TOKENS_NOT_EXTRACTED` | 保留原方向；不從低解析預覽猜色碼或比例 |
| `UI-ASSET-GROUP-COLOR-01` | 群組個別背景識別色 | 使用者於 2026-12-12 UI 討論確認的群組背景色方向 | `PERSONAL_DIRECTION_SOURCE_TRACEABLE_VALUES_NOT_PINNED` | 不改全域品牌色；實際群組色值沿用原始參考，不自行造值 |
| `UI-ASSET-ACT-01` | 活動紀錄圖示替換稿 | 使用者在 Nooki UI 討論中提供的活動圖示參考（2026-12-11/12）；目前未找到可引用的獨立 Library 檔案 ID／路徑 | `CHAT_SOURCE_ONLY_BINARY_NOT_PINNED` | 不使用通用圖示替代；原始圖示需在高保真設計前重新連結到正式資產 |
| `UI-ASSET-MOOD-01` | 心情頁視覺色彩方向 | 使用者在心情 UI 討論中選定的第二組色彩方向 | `CHAT_SOURCE_ONLY_TOKENS_NOT_PINNED` | 只作個人方向參考，不推導為全域品牌 token |

以上明確記錄了可追溯來源與不可取得的原始位元；未聲稱已取得原始檔案 digest。這不阻止低保真架構審查，但在原始資產鎖定前不得進行像素級複製或正式視覺實作。

### 8.3 Accessibility and responsive acceptance

- 支援動態字體放大、長群組名稱、多語文字與窄螢幕；必要確認資訊不得被裁切。
- 明確定義讀屏標籤、焦點順序、鍵盤／輔助操作、觸控目標與色彩對比；實際門檻由採用的設計系統及平台標準確定，不在本輪虛構數值。
- 載入、空白、錯誤、失權、媒體過期及未知提交必須以文字語意區分，不只靠顏色。
- Widget 的可見性與桌面旁觀風險需在選群確認時說明；不把 Widget 當成私密 App 畫面。

## 9. UI traceability and verification

| UI area | Requirement / source | Existing V&V design references | Evidence limit |
|---|---|---|---|
| Session / group scope | `REQ-GROUP`, `REQ-GROUP-CREATE`, `REQ-UX` | `VV-GROUP-001`, `VV-GROUP-002`, `VV-UI-001` | Test design only; no Android runtime evidence |
| Invitation | `REQ-INV`, `REQ-GROUP` | `VV-INV-001` | Expiry/revoke details remain policy-open |
| Feed / post card | `REQ-PHOTO`, `REQ-UX`, `DM-D11` | `VV-UI-002` | UI ordering direction is personal; common Widget order remains separate |
| Publish / unknown | `REQ-PHOTO`, `REQ-RELIABILITY`, `BR-07/08` | `VV-UI-003`, `VV-OP-001`, `VV-OP-002` | No production service proof; `EV-R6-TERM` remains candidate-only |
| Hide / withdraw / expiry | `REQ-HIDE`, `REQ-WITHDRAW`, `REQ-RETENTION` | `VV-RIGHTS-001`, `VV-RIGHTS-002`, `VV-MEDIA-001`, `VV-MEDIA-002` | Policy profiles and actual execution remain separate |
| Widget | `REQ-WIDGET`, `REQ-WIDGET-SET`, `REQ-WIDGET-VIEW`, `REQ-CACHE` | `VV-WIDGET-001`, `VV-WIDGET-002`, `VV-SETTINGS-001` | No device/host timing acceptance |
| Governance / account | `REQ-GOV`, `REQ-OWNER`, `REQ-ACCOUNT` | `VV-GOV-001`, `VV-LEAVE-001`, `VV-OWNER-001`, `VV-SETTINGS-001`, `VV-F001-ACCOUNT-001` | Governance and account deletion remain open |
| F001 editor / draft / author | `REQ-TOOLS`, `REQ-DRAFT`, `REQ-DRAW-POST`, `REQ-ACCOUNT` | `VV-F001-EDITOR-001`, `VV-F001-DRAFT-001`, `VV-F001-PUBLISH-001`, `VV-F001-WITHDRAW-001`, `VV-F001-AUTHOR-001` | Inherited obligations retained; not implemented |
| Mood / activity | `DM-D01..DM-D05` personal directions | Future V&V design when adopted | Not MVP; not common-baseline acceptance |

## 10. Open decisions

| ID | Decision | Why it remains open |
|---|---|---|
| `UI-OPEN-01` | App bar 刪除按鈕的具體對象、角色權限及確認流程 | 使用者要求保留按鈕，但目前不能推斷是刪貼文、刪群組或其他操作 |
| `UI-OPEN-02` | 眼睛圖示控制的共同效力、預設值、偏好保存範圍 | 個人提案；不得還原發布前遮蔽 |
| `UI-OPEN-03` | 首次啟動預設上次合法群組直達或群組總覽 | 尚未裁決 |
| `UI-OPEN-04` | Widget 尺寸、每個 Widget 顯示筆數、選片／聚合、並列與刷新體驗 | 保留自願與合法投影，不承諾即時 |
| `UI-OPEN-05` | Nooki Logo canonical binary、品牌 token 與活動圖示原始檔案固定 | 對話來源可追溯，原始二進位尚未釘選 |
| `UI-OPEN-06` | 相對時間標籤、並發排序、分頁與回饋觸發規則 | DM-D11 的核心排序方向保留；細節未決 |
| `UI-OPEN-07` | 邀請期限、撤銷、轉傳、替換及已消耗後恢復 | 產品／權利契約尚未共同裁決 |
| `UI-OPEN-08` | 群主移交、退出、解散、移除成員及永久失效例外 | 個人方向與共同基準須分開 |
| `UI-OPEN-09` | 帳號刪除的資料、作品、群主、邀請、草稿及保留影響 | 需共同權利政策及工程契約 |
| `UI-OPEN-10` | 心情及活動未來頁面的共同採用、完整內容與互動規則 | 僅保留個人方向，非 MVP |
| `UI-OPEN-11` | F001 作者專屬管理入口的精確導航位置及允許操作 | 繼承義務明確；具體權利契約仍待整合 |
| `UI-OPEN-12` | 貼文文字與最新回饋預覽的實際版面比例、是否在首批展示 | 結構必須分離；留言功能非首版 |

## 11. F-06 readiness assessment

| F-06 criterion | UI R4 coverage | Result |
|---|---|---|
| 主要旅程可逐畫面檢視 | `UI-SCR-01..16`, `UI-FLOW-01..12` | Covered |
| 建群／邀請／治理 | `UI-SCR-02..05`, `UI-SCR-09`, `UI-FLOW-02/07` | Covered; policy-open items remain explicit |
| 照片權限／取消／未知結果 | `UI-SCR-08`, `UI-FLOW-04`, `UI-ST-10..13` | Covered |
| 貼文詳情與作者操作 | `UI-SCR-06/07`, `UI-FLOW-05/06` | Covered |
| Widget 空／過期／失權 | `UI-SCR-11/12`, `UI-ST-14..16`, `UI-FLOW-08` | Covered |
| 帳號刪除 | `UI-SCR-10`, `UI-FLOW-09`, `UI-ST-19` | Covered; deletion policy remains open |
| F001 草稿恢復與作者專屬入口 | `UI-SCR-13/14`, `UI-FLOW-10`, `UI-ST-17/18/20` | Covered |
| 貼文文字與留言預覽分離 | §3.3 | Covered; comments remain extension |
| App 生活集與 Widget 排序分離 | §3.4 | Covered |
| 品牌 Logo／token／活動圖示來源 | `UI-ASSET-LOGO-01` / `UI-ASSET-BRAND-01` / `UI-ASSET-ACT-01` | Source traceable; binary pinning remains before high-fidelity implementation |

**F-06 裁決：`CLOSED_FOR_REVIEW_READINESS_WITH_ASSET_LIMITATIONS`。** 主要畫面、旅程、狀態、權利分離、排序及既有資產來源均已可供一次性人工大審查檢視。原始 Logo／品牌 token／活動圖示仍須在高保真視覺設計或實作前鎖定為可讀取的 Library 資產；不把此項誤稱為已完成像素級設計。

## 12. Revision history

- R1：初始資訊架構與互動整理。
- R2：延伸資訊架構、互動狀態及 F001 畫板義務。
- R3：對齊文件集與 HGR-01 追溯，保留未裁決項目。
- R4：完成 F-06 16 個畫面、12 條旅程、獨立狀態模型、逐畫面區塊契約、App／Widget 排序分離、貼文／回饋分層、心情／活動未來頁面及資產來源登錄；新增 UI-V08/V09 結構圖，不改產品基準、權利契約或實作授權。

## 13. C10-G5 R1｜交換候選消費規格（非新畫面／未共同採用）
保留 16 screens/12 journeys/20 state presentation、既有九張圖與品牌資產界線。以下是狀態語意與前端消費責任，實際畫面與工程實現須果子核對，不跨讀私人研究。

| 旅程／狀態 | G5 候選消費與畫面行為 |
|---|---|
| UI-FLOW-01/03、ST-01/03/05/06 | 驗原 account/session/group/epoch/widget binding/query/request；晚回應丟棄。account reset 清該帳受控槽；group 清該群/epoch；resource 清已知項；query 只重載；credential 清 pending credential，不能推測存在或永久失權。draft.1 仍保守 revalidate。 |
| UI-FLOW-02/07 | 現任成員/本人可處理移交提案需獨立入口（若治理採用）；通知非唯一入口；拒絕與取消角色分開。邀請回應遺失先查本人 state，再明示 replacement，提示舊碼失效；不重播秘密。 |
| UI-FLOW-04、ST-10/11/12/13 | 送出後 unknown 保留原 op，Resolve 四維只映射已證結果；SAME_INTENT_SAFE 不等於未發，普通發布不自動補發。只有可信 NO_EFFECT_PROVEN 且使用者明示才建立新意圖；SealPublication 是明示封存舊發布，不宣稱沒上傳 bytes。COMMITTED + MINIMAL_ACTOR_ONLY 不顯示失權群內容，不由回執直接讀貼文。 |
| UI-FLOW-05/06、ST-06/07/08/09 | 隱藏、撤回、媒體過期獨立；群失效不由單篇不可用推得；history keyset 與 Widget 最新活動分離；每頁 reauthorize，合法減少項不視成錯誤。 |
| UI-FLOW-08、ST-14/15/16 | 每個 Widget 綁定與 App 選群互不覆蓋；已知失權停止新讀、要求 OS 中性圖；refresh requested 不等於 host rendered；不承諾立即清除舊像素。 |
| UI-FLOW-09、ST-19 | 刪帳明示確認後僅在可信回應呈現 deleting；失去普通會話後走核可 restricted status，無安全狀態時保留未知/人工處置；logical withdrawal complete 不宣稱物理清理已完成。停止該帳本機草稿恢復及受控快取；不影響他人作品。 |
| UI-FLOW-10、ST-17/18/20 | F001 草稿未知保留，可信提交才清；作者專屬入口僅本人可管理 metadata/撤回，不復活普通群歷史或默認媒體 bytes 讀取；完整畫板及舊雙人交換另行相容裁決。 |
| UI-FLOW-11/12 | 個人心情/群互動/群貢獻獨立，日曆看歷史不構成貢獻；活動獨立呈現並消費 Post；回饋離線 queue 與一般發布分離；僅候選，未擴首版。 |

HGR-R03 應由雙方確認正常/取消/未知/失權/恢復各主要畫面及責任；具體字句、互動視覺與資產可由前端專業主導，本節不改共同產品共識。後續實機仍需驗 Android/Widget 更新時效、可及性、版本拒絕、離線/跨機，T16 C35/C37 不結案。
