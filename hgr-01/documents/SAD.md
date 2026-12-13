# SAD｜Nooki 軟體架構描述
> Document ID: `SAD-NOOKI-001`
> Revision: `R7`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 系統架構視角、元件責任、依賴及運行策略
> Decision Authority: SAD 是架構責任與關係的主要描述入口；模型候選不等於已採用架構或實作。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-13`

## 1. 架構目標與系統情境
服務私人群組低負擔分享；首版 Android App、Widget、可信後端及外部 Auth/DB/Storage。產品範圍及權利以 [PRD](PRD.md)、[SRS](SRS.md) 為來源。利益相關者：一般成員、群主、作者、Widget 使用者、前後端開發及維護者；他們分別關注自願使用、合法操作、內容控制、低注意力、可驗證契約、故障復原。架構描述不決定 UI 美術或部署授權。品質目標：隔離、資料一致性、可理解結果、恢復、可維護與低成本；定量門檻仍待實測。

## 2. 架構策略與約束
LA-D01～09 為已確認個人架構方向：業務語意/工程元件分離、初期獨立用例後續按證據組合、可獨立驗證純業務規則、對象與跨對象政策分責、資料權威與一致性邊界明確、選擇性依賴反轉、混合工程組織、最小充分粒度、交換入口與業務操作分離。具體候選 LA-C04～10 待大審查，不預先採用。初期單一模組化服務；不為各產品功能建獨立服務、不引入通用流程引擎或外掛平台。既有 MR-D01 Monorepo 多工程承載維持。

詳細架構結構、運行調用及程式相依分別見 §2.1～2.4、§5；外部 I/O 不可從純領域規則呼叫。API 只解析、驗證可信 actor、分派及轉換結果，個別 Use Case 唯一控制交易；Store 提供機制。此工作稿以 LA-D09 修正 AR-02 RC06/INT05 候選，對外 draft.1 不變。依賴反轉只用於實際隔離/測試/替換需要。前端實體組織由適當責任人共同核對。

## 2.1 架構視角與模型規格

| 視角 | 主要關注者 | 關注點／模型 | 來源及限制 |
|---|---|---|---|
| Context | 產品、維護者 | SAD-V01 系統邊界 | PRD 範圍；非 deployment |
| Container | 架構、前後端 | SAD-V02 運行單位與交換 | AR-02 候選、LA-D09 |
| Component | 開發者 | SAD-V03 與 §3/4 | 30 具體元件，19 組織/環境節點 |
| Source Dependency | 開發、測試 | SAD-V04 | LA-D06/09；不等同運行呼叫 |
| Runtime | 開發、驗收 | SAD-V05、§5 | 可靠發布與交易/失敗 |
| Deployment/Trust | 維護、安全 | SAD-V06、§6/7 | 環境隔離，物理配置待 OPS |


### SAD-V01｜系統情境（C4 L1）
**關注點：** 成員、維護者及 Nooki 與外部認證供應者的系統邊界  **版本：** R2 工作候選。 **表達：** C4 System Context 風格；箭頭使用者/系統→被使用者；此層不畫 App/Widget、DB 或程式類別；外部 Auth 為候選，未核定部署。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SAD-V01)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"ACT-M" [label="既有關係成員\n[ACT-M]", shape=box, fillcolor="#f8fafc"];
"ACT-OPS" [label="獲授權維護者\n[ACT-OPS]", shape=box, fillcolor="#f8fafc"];
"MOD-SYSTEM" [label="Nooki\n私人生活分享與陪伴\n[MOD-SYSTEM]", shape=box, fillcolor="#dbeafe"];
"EXT-AUTH" [label="外部身分認證供應者", shape=box, fillcolor="#f1f5f9"];
"ACT-M" -> "MOD-SYSTEM" [label="分享／觀看／控制"];
"ACT-OPS" -> "MOD-SYSTEM" [label="維護／診斷（授權）"];
"MOD-SYSTEM" -> "EXT-AUTH" [label="核身及會話"];
}
```

</details>

### SAD-V02｜容器視圖（C4 L2）
**關注點：** 區分實際應用運行單位、資料儲存及外部認證；Widget 不是獨立服務  **版本：** R2 工作候選。 **表達：** C4 Container 風格；箭頭為容器運行交換，非程式 imports；DB/Storage 是服務所用資料資源，實際託管/供應商未定；媒體 adapter 的具體上傳路徑待 ICD；不畫未核可直接存取。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SAD-V02)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"ACT-M" [label="成員\n[ACT-M]", shape=box, fillcolor="#f8fafc"];
"MOD-CLIENT" [label="Android 應用\nApp + Widget + 受控本機資料\nKotlin / Compose / Glance 候選\n[MOD-CLIENT]", shape=box, fillcolor="#dbeafe"];
"MOD-BACKEND" [label="Backend API Service\n單一模組化服務\n語言未定\n[MOD-BACKEND]", shape=box, fillcolor="#dbeafe"];
"DB" [label="Private PostgreSQL\n業務資料", shape=cylinder, fillcolor="#fef3c7"];
"STORAGE" [label="Private Object Storage\n媒體 bytes", shape=cylinder, fillcolor="#fef3c7"];
"EXT-AUTH" [label="外部 Auth", shape=box, fillcolor="#f1f5f9"];
subgraph cluster_0 { style="rounded,dashed"; color="#94a3b8"; fontname="Noto Sans CJK TC"; label="Nooki 邏輯運行範圍"; "MOD-CLIENT"; "MOD-BACKEND"; "DB"; "STORAGE"; }
"ACT-M" -> "MOD-CLIENT" [label="操作／桌面觀看"];
"MOD-CLIENT" -> "EXT-AUTH" [label="登入／更新 token"];
"MOD-CLIENT" -> "MOD-BACKEND" [label="JSON／受控 binary"];
"MOD-BACKEND" -> "EXT-AUTH" [label="驗證身分／會話（適配）"];
"MOD-BACKEND" -> "DB" [label="交易／受限查詢"];
"MOD-BACKEND" -> "STORAGE" [label="受控媒體 I/O"];
}
```

</details>

### SAD-V03｜後端元件視圖（C4 L3）
**關注點：** 後端交換、用例、領域規則及基礎設施的責任配置  **版本：** R2 工作候選。 **表達：** C4 Component 風格（選擇性投影）；箭頭為運行調用/消費；只選群資格與貼文代表規則，邀請、治理、隱藏及其他元件見 §3/4；完整 49 節點與用例協作見 §3/4；UC 為局部架構角色非新增正式 MOD。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SAD-V03)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"MOD-CLIENT" [label="Android client\n[MOD-CLIENT]", shape=box, fillcolor="#f1f5f9"];
"MOD-API" [label="API｜交換\n[MOD-API]", shape=box, fillcolor="#e0efff"];
"UC" [label="個別 Use Case\n唯一業務交易協調", shape=box, fillcolor="#e0efff"];
"MOD-AUTH-SDK" [label="認證 adapter\n[MOD-AUTH-SDK]", shape=box, fillcolor="#e0efff"];
"MOD-GROUP-MEM" [label="群／資格規則\n[MOD-GROUP-MEM]", shape=box, fillcolor="#e0efff"];
"MOD-CONTENT-POST" [label="貼文規則\n[MOD-CONTENT-POST]", shape=box, fillcolor="#e0efff"];
"MOD-AUTHZ-RULE" [label="純授權規則\n[MOD-AUTHZ-RULE]", shape=box, fillcolor="#e0efff"];
"MOD-MEDIA-PREP" [label="媒體準備／附著規則\n[MOD-MEDIA-PREP]", shape=box, fillcolor="#e0efff"];
"MOD-RECEIPT" [label="操作回執責任\n[MOD-RECEIPT]", shape=box, fillcolor="#e0efff"];
"MOD-PROJ-QUERY" [label="合法投影\n[MOD-PROJ-QUERY]", shape=box, fillcolor="#e0efff"];
"MOD-STORE" [label="受限持久化與 I/O adapter\n[MOD-STORE]", shape=box, fillcolor="#e0efff"];
"DB" [label="DB / Storage（資源）", shape=cylinder, fillcolor="#fef3c7"];
subgraph cluster_0 { style="rounded,dashed"; color="#94a3b8"; fontname="Noto Sans CJK TC"; label="Backend 容器"; "MOD-API"; "UC"; "MOD-AUTH-SDK"; "MOD-GROUP-MEM"; "MOD-CONTENT-POST"; "MOD-AUTHZ-RULE"; "MOD-MEDIA-PREP"; "MOD-RECEIPT"; "MOD-PROJ-QUERY"; "MOD-STORE"; }
"MOD-CLIENT" -> "MOD-API" [label="request"];
"MOD-API" -> "MOD-AUTH-SDK" [label="authenticate"];
"MOD-API" -> "UC" [label="dispatch"];
"UC" -> "MOD-GROUP-MEM" [label="evaluate"];
"UC" -> "MOD-CONTENT-POST" [label="evaluate"];
"UC" -> "MOD-AUTHZ-RULE" [label="evaluate"];
"UC" -> "MOD-MEDIA-PREP" [label="prepare/attach"];
"UC" -> "MOD-RECEIPT" [label="record"];
"UC" -> "MOD-PROJ-QUERY" [label="query"];
"UC" -> "MOD-STORE" [label="coordinate via ports"];
"MOD-PROJ-QUERY" -> "MOD-STORE" [label="scoped query via port"];
"MOD-STORE" -> "DB" [label="data/object I/O"];
}
```

</details>

### SAD-V04｜原始碼依賴方向
**關注點：** 避免把 runtime 調用與接口實現混為一談；展示必要的依賴反轉  **版本：** R2 工作候選。 **表達：** 型別化依賴圖（UML-informed）；實線箭頭=原始碼必要依賴候選；虛線空三角=實現 port；純業務不依賴 I/O。實際套件與語言待 SDD，非完整 UML realization 規格。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SAD-V04)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"X" [label="交換層 API", shape=box, fillcolor="#e0efff"];
"UC" [label="應用 Use Case", shape=box, fillcolor="#e0efff"];
"D" [label="純業務規則", shape=box, fillcolor="#e0efff"];
"PORT" [label="應用擁有的受限 port\nTX / DATA / OBJECT 角色", shape=box, fillcolor="#fef3c7"];
"I" [label="基礎設施 adapter", shape=box, fillcolor="#e0efff"];
"EXT" [label="SDK / DB / Storage client", shape=box, fillcolor="#f1f5f9"];
"X" -> "UC" [label="dependsOn: source"];
"UC" -> "D" [label="dependsOn: source"];
"UC" -> "PORT" [label="dependsOn: source"];
"I" -> "PORT" [label="implements", style=dashed, arrowhead=empty];
"I" -> "EXT" [label="dependsOn: source"];
}
```

</details>

## 3. 全域元件組織與責任
19 個舊上層/環境節點保留為分類或工程環境，不計為 19 個新產品元件。30 個具體候選保留既有 ID，調整內部責任；未直接刪除或合併正式元件。P=呈現、A=應用、D=純業務、I=基礎設施、X=交換。複合標記指同一既有 ID 內不同責任，不是該元件整體純化。

| 既有 ID | 分類／責任 |
|---|---|
| MOD-SYSTEM | 系統邊界，不是程式元件 |
| MOD-CLIENT | Android App/Widget 部署與共用客戶端責任 |
| MOD-APP | App 視圖與操作協調；果子確認內部設計 |
| MOD-WIDGET | 獨立選群與合法呈現；非 App 選群副本 |
| MOD-BACKEND | 單一服務候選；容納交換、用例、業務及適配 |
| MOD-GROUP | 成員、邀請及治理責任群；不是巨大聚合 |
| MOD-CONTENT | 貼文及個人隱藏責任；Media 原 partOf 僅分類不等於所有權 |
| MOD-PROJECTION | 合法讀取；不擁有業務真值 |
| MOD-AUTHZ | 純授權規則；不取得外部資料 |
| MOD-IDENTITY | 身分信任及帳號權利；外部 Auth 不負責產品刪帳政策 |
| MOD-MEDIA | 媒體登記、讀取及清理；不取代貼文權利 |
| MOD-INTERACTION | 生活集回饋/註記責任群，待共同採用 |
| MOD-SYNC | 失效重驗與恢復；不建立第二權威 |
| MOD-TOPIC | 歷史分類；心情與活動分別維護，不強制同一業務元件 |
| MOD-CLIENT-DATA | 會話、讀寫與交換；不共享所有快取 |
| MOD-DRAW | 創作與草稿；非一般發布草稿 |
| MOD-PLATFORM | 持久化、環境、運行與交付責任群 |
| MOD-UPDATER | 版本及安裝責任群；延後 |
| MOD-LOCAL-ENV | 工程環境與測試入口；非產品運行元件 |

| 既有 ID | 處置 | 層次 | 核心及排除責任 | 影響／限制 |
|---|---|---|---|---|
| MOD-APP-NAV | 保留 | P+A | 選群導航、失效返回；不授權 | 果子核對 |
| MOD-APP-SHARE | 保留 | P+A | 固定目的群、編輯與提交呈現；不決定共享結果 | 果子核對 |
| MOD-APP-VIEW | 保留 | P+A | 內容與空/錯誤/失權呈現；不保存跨帳真值 | 果子核對 |
| MOD-WIDGET-BIND | 保留 | P+A | 每個 Widget 獨立選群及配置；不依賴 App 選群 | 果子與平台驗證 |
| MOD-WIDGET-RENDER | 保留 | P+A | 消費合法投影、更新與點入；不擁有原文 | 果子與平台驗證 |
| MOD-CLIENT-SESSION | 保留 | A | 帳號/會話/群/查詢世代閘門；不代替服務端驗權 | INT-01 |
| MOD-CLIENT-READ | 保留 | A+I | 合法快取、查詢/分頁與失效；不寫業務權威 | INT-01/03 |
| MOD-CLIENT-WRITE | 調整 | A+I | 固定意圖、operationId、未知對帳；發布已知失敗不自動補發，回饋策略分離 | B2/DM-D07 |
| MOD-CLIENT-TRANSPORT | 保留 | I | 交換、二進位、版本及錯誤適配；不判業務權利 | INT-03 |
| MOD-CLIENT-AUTH | 保留 | I | SDK token/refresh/signOut；不裁決可信 actor | INT-02 |
| MOD-API | 調整 | X | 解析、可信 actor、格式驗證、分派、結果轉換；不開業務交易 | LA-D09；UC.<operation> 取代舊協調部分 |
| MOD-GROUP-MEM | 內部分責 | D+A | 唯一群/資格寫入責任，純狀態規則 .D；用例協調 .A/UC | DATA-GROUP/MEMBER；不自開交易 |
| MOD-GROUP-INV | 內部分責 | D+A | 邀請合法性與消耗狀態 .D；加入由 UC 協調 MEM | DATA-INV；不直接寫資格 |
| MOD-GROUP-GOV | 內部分責 | D+A | 治理與移交政策 .D；UC 協調 MEM | DATA-TRANSFER-PROPOSAL；不另寫群狀態 |
| MOD-CONTENT-POST | 內部分責 | D+A | 貼文歸屬、狀態、不變條件 .D；UC 協調媒體與寫入 | DATA-POST；不管理 bytes |
| MOD-CONTENT-HIDE | 內部分責 | D+A | 個人隱藏規則 .D；UC 維護本人狀態 | DATA-STATE；不改原文 |
| MOD-MEDIA-PREP | 內部分責 | A+I | 登記/校驗/附著/清理狀態規則 .R 與 adapter .I；UC 協調跨 store | DATA-MEDIA；外部 I/O 不在 DB 交易內 |
| MOD-MEDIA-READ | 內部分責 | A+I | 授權後媒體票證、串流及技術適配；每次新讀重驗 | 不寫 DATA-MEDIA 生命週期 |
| MOD-PROJ-QUERY | 內部分責 | A | 合法投影、排序與游標；查詢存取走 port，規則由 D 提供 | DATA-FEED/CURSOR 為衍生 |
| MOD-AUTHZ-RULE | 保留 | D | 純 deny-by-default 規則，可信交易內事實為輸入 | 無外部 I/O、無狀態權威 |
| MOD-SYNC-STATE | 保留 | A | 重驗資格、resetRequired；不產生第二投影權威 | INT-12；細粒度失效待版本 |
| MOD-RECEIPT | 內部分責 | A+I | 意圖摘要/回執規則 .R 與儲存；不獨立 commit | DATA-OP-RECEIPT；同交易 |
| MOD-STORE | 內部分責 | I | scoped repository、transaction、migration、物件儲存適配；不定義規則 | PORT.TX/DATA/OBJECT；同服務 |
| MOD-AUTH-SDK | 保留 | I | 驗證可信 token 產生 actor；不信任請求作者 | INT-04 |
| MOD-DRAW-EDITOR | 保留候選 | P+A | 畫板與專屬本機草稿；不推廣為一般發布草稿 | F001/DM-D07；非首版 |
| MOD-INTERACT-COMMENT | 調整候選 | D+A | 每人每貼文一份可編輯回饋候選；留言/表達規則 .D | DM-D09；不生成聊天鏈 |
| MOD-INTERACT-DECOR | 調整候選 | D+A | 原圖不可改寫、附加層與回饋關係；保留獨立責任待模型核對 | DM-D09/DW-D02；不強制同一儲存模型 |
| MOD-TOPIC-MOOD | 調整候選 | D+A | 個人日別紀錄 .D 與群組互動 .D（兩個寫入責任）；合法檢視獨立 | DM-D02/04；去除 Post 必要依賴；歷史貢獻未決 |
| MOD-TOPIC-DAILY | 調整候選 | D+A | 24h 活動及每人一筆規則 .D；UC 協調 Post 關聯 | DM-D05；與生活集投影分離 |
| MOD-UPDATE-INSTALL | 保留候選 | A+I | 可信版本、安裝交接、失敗續接；非自主繞過 OS | 延後；不作首版前置 |

新增必要責任候選（非新模組清冊）：UC.<operation>（各用例獨立協調，不建立通用流程引擎）；PORT.TX/DATA/OBJECT（交易、用途受限資料、外部物件 I/O 的契約角色，按必要性實作，不設萬用 CRUD）；持久個人接收偏好由 MOD-SYNC-STATE 內獨立本人偏好 writer 候選承擔（詳 §12）；產品帳號生命週期寫入責任已在 SDD+DDS §3.2 形成候選，屬 MOD-IDENTITY 內的責任而非新增正式 MOD，AUTH-SDK 不持產品權威；心情紀錄/群組互動分別寫入責任，活動與貼文保留各自所有權。回饋和註記是否同一一致性邊界待 LA-C07/08，不能因一份回饋視圖直接合併資料模型。

### 3.1 最新方向的增量責任
- 心情：個人紀錄與小窩互動分別具有寫入責任；日曆是合法衍生檢視。既有 MOD-TOPIC-MOOD 僅沿用識別，不保留舊 Post 必要依賴。共同情緒貢獻需獨立生命週期，不能以即時引用推導歷史統計。
- 活動：MOD-TOPIC-DAILY 維護活動規則，Content Post 維護貼文；用例協調參與一致性；一般生活集排除活動分類。
- 回饋：MOD-INTERACT-COMMENT 維護每人一份候選，註記原圖不變；交互排序與合法性由業務及用例共同保障。
- 個人偏好/回顧：本人逐窩偏好必須具有單一持久寫入責任（待 DDS）；回顧僅合法投影，非通用作品庫。此六項增量 SRS 責任尚未分派新正式 MOD ID。

### 3.2 C10-G3／G4 R1｜業務邊界與運行責任配置（未共同採用）
承接 REQ-MOOD、REQ-MOOD-HISTORY、REQ-TOPIC、REQ-COMMENT、REQ-DECOR-ACTOR、REQ-PREF、REQ-REVIEW、REQ-FEED-ACTIVITY、REQ-FEEDBACK-DELIVERY、REQ-APPLICATION-BOUNDARY 與 DM-D01～11。小窩是產品作用域，不是通用作品 aggregate。首版照片＋自願 Widget、F001 繼承義務、draft.1 及 30 個既有具體元件 ID 保持。以下分配是既有元件內部責任候選，不另立微服務或產品功能。

| 業務／責任 | 唯一寫入者／協作者 | 合法消費及失效邊界 | 範圍 |
|---|---|---|---|
| 個人心情（日別） | MOD-TOPIC-MOOD 內個人紀錄 writer；可信 Account fence | 以本人狀態為來源，群組日曆以當前合法資格及分享政策引用；不依賴 Post | extension／P |
| 群組心情互動及貢獻 | MOD-TOPIC-MOOD 內 group interaction/contribution writer；MEM 只提供資格事實 | 群互動不跨窩；情緒瓶只從合法、有效的 group contribution 讀取；退出後不增加，非全歷史觀看即全歷史貢獻 | extension／P；統計與刪除政策待裁決 |
| 活動與貼文 | MOD-TOPIC-DAILY 維護主題/時間/參與槽；MOD-CONTENT-POST 唯一貼文 writer；UC 同交易協調 | 活動頁消費活動貼文；一般生活集排除 activity scope；作者牆/Widget 納入與否待政策 | extension／P |
| 單人一份回饋 | MOD-INTERACT-COMMENT 維護目前回饋、MOD-INTERACT-DECOR 維護附加層；同一 UC 保持引用/版本原子一致 | parent post 合法且互動權限成立；不改原圖、不建立聊天鏈；重送只認原 operation | extension／P；共同 R1 僅限定留言依附貼文 |
| 個人接收偏好 | MOD-CONTENT-HIDE 之外、MOD-CLIENT-DATA 的服務端配合責任由 MOD-BACKEND 內獨立 recipient preference writer 承擔（候選，非新 MOD） | 個人帳號×群組資料；群主不得寫他人；偏好不授權、失權時不可投遞；裝置 OS 許可另層 | extension／P |
| 回顧與成員牆 | MOD-PROJ-QUERY 的具名合法查詢；不擁有作品真值 | 本人及當前小窩之合法來源；個人綜合回顧不跨權利公開，離群成員牆不可見，小窩綜合回顧延期 | extension／P；投影不永久保存承諾 |

統一功能供給不是逐窩外掛平台。按需共享可信 actor、授權 facts、ScopedRepo、媒體、OperationSlot/Guard、cache invalidation；不共用 Mood 與 Post 的生命週期或強制通用回饋資料。刪除某應用表達能力不要求刪除其他應用。活動真依賴僅為 Post 提交協同，不是所有活動頁必先載入生活集。

### 3.3 G4｜邏輯到技術的責任落點
採用既定 Kotlin/Compose/Glance、Supabase/PostgreSQL 本地優先方向；單一可部署後端（模組化 use cases）為現行候選，後端語言與 hosting 仍未定。可信 API 統一核身、唯一 UC 協調、純 D 規則、transaction-bound store、外部 object adapter、每次受保護讀取驗權。禁止把 Auth SDK token、客戶端群組設定、RLS 單一檢查或 Storage key 當完整產品授權。AR-02 INT-01～12 依 ICD §3.2 修正內部語意；具體 provider transaction/lock/receipt/restore 支援須後續驗證。OPS §15 統一環境、版本、恢復與運行證據；不要求首版就建正式四環境、額外事件匯流排或微服務。

## 4. 需求配置與依賴
以下由 LA-C05 候選轉入現行責任視圖；不是實作或安全驗收。

| 需求 | 責任配置 | 必要驗證／缺口 |
| --- | --- | --- |
| REQ-INV | MOD-GROUP-INV, MOD-GROUP-MEM, MOD-AUTHZ-RULE, MOD-APP-NAV | 邀請消耗與加入同交易；憑據恢復/期限未決 |
| REQ-HISTORY | MOD-PROJ-QUERY, MOD-AUTHZ-RULE, MOD-MEDIA-READ, MOD-CONTENT-HIDE, MOD-CLIENT-READ | 完整有效歷史、撤權、隱藏、過期分開 |
| REQ-PHOTO | MOD-APP-SHARE, MOD-CLIENT-WRITE, MOD-CONTENT-POST, MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-RECEIPT | B2；真實媒體與交易待驗 |
| REQ-WIDGET | MOD-WIDGET-BIND, MOD-WIDGET-RENDER, MOD-CLIENT-READ, MOD-PROJ-QUERY | 自願、獨立選群、合法近期內容 |
| REQ-GOV | MOD-GROUP-GOV, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-AUTHZ-RULE | B1；永久失效政策及查詢待決 |
| REQ-PRIVACY | MOD-AUTHZ-RULE, MOD-GROUP-MEM, MOD-CONTENT-POST, MOD-CONTENT-HIDE, MOD-MEDIA-READ, MOD-CLIENT-SESSION | 隔離與撤回；不可回收外部下載 |
| REQ-SYNC | MOD-SYNC-STATE, MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-CLIENT-WRITE, MOD-CONTENT-HIDE | 重驗、失效、恢復；粒度待版本 |
| REQ-AUTH | MOD-CLIENT-AUTH, MOD-AUTH-SDK, MOD-API, MOD-CLIENT-SESSION | 可信 actor；session 撤銷窗口待測 |
| REQ-GROUP | MOD-APP-NAV, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-CLIENT-SESSION | 明確當前群，固定意圖 |
| REQ-LEAVE | MOD-GROUP-MEM, MOD-AUTHZ-RULE, MOD-SYNC-STATE, MOD-CLIENT-SESSION | 離群立即拒新合法操作，不自動撤文 |
| REQ-OWNER | MOD-GROUP-GOV, MOD-GROUP-MEM, MOD-RECEIPT | 轉移/解散原子；永久失效未決 |
| REQ-WIDGET-SET | MOD-WIDGET-BIND, MOD-CLIENT-SESSION | 自主配置，跨機能力待驗 |
| REQ-WIDGET-VIEW | MOD-WIDGET-RENDER, MOD-CLIENT-READ, MOD-PROJ-QUERY, MOD-MEDIA-READ | 空、過期、失權；時效不保證 |
| REQ-COMMENT | MOD-INTERACT-COMMENT, MOD-PROJ-QUERY, MOD-CONTENT-POST, MOD-CLIENT-WRITE | DM-D09/11 修訂候選；非共同採用 |
| REQ-DECOR | MOD-INTERACT-DECOR, MOD-MEDIA-READ, MOD-APP-VIEW | 原圖/附加層與遮蔽權；待裁決 |
| REQ-DECOR-ACTOR | MOD-INTERACT-DECOR, MOD-AUTHZ-RULE, MOD-CONTENT-POST | 可信資格/父貼文、原圖不可改 |
| REQ-DRAW-POST | MOD-DRAW-EDITOR, MOD-APP-SHARE, MOD-CONTENT-POST, MOD-MEDIA-PREP | 專屬創作，沿發布契約 |
| REQ-DRAW-REPLY | MOD-DRAW-EDITOR, MOD-INTERACT-COMMENT, MOD-MEDIA-PREP, MOD-AUTHZ-RULE | DM-D09 整合語意待核對 |
| REQ-TOOLS | MOD-DRAW-EDITOR | 工具和畫布由前端設計 |
| REQ-DRAFT | MOD-DRAW-EDITOR, MOD-CLIENT-WRITE | F001 專屬草稿 vs 一般發布取消；差異待核 |
| REQ-MEDIA | MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-CONTENT-POST | 類型、容量和限制未定 |
| REQ-AUTHOR | MOD-PROJ-QUERY, MOD-GROUP-MEM, MOD-AUTHZ-RULE | DM-D03 群組成員牆；無全域牆 |
| REQ-MOOD | MOD-TOPIC-MOOD, MOD-PROJ-QUERY, MOD-AUTHZ-RULE | DM-D02/04；舊索引失效於個人方向；日別/貢獻未決 |
| REQ-TOPIC | MOD-TOPIC-DAILY, MOD-CONTENT-POST, MOD-PROJ-QUERY | DM-D05 活動集合；每人一筆，非共同採用 |
| REQ-SUG | MOD-TOPIC-DAILY, MOD-APP-VIEW | 意見入口仍待產品確認 |
| REQ-GAME | 不分派 | 探索，無規格；不創造元件 |
| REQ-SPACE | 不分派 | 延期，保留現有範圍 |
| REQ-LIVE-DRAW | 不分派 | 探索，無現行義務 |
| REQ-HIDE | MOD-CONTENT-HIDE, MOD-PROJ-QUERY, MOD-SYNC-STATE, MOD-CLIENT-READ | 個人狀態跨世代；單一寫入 |
| REQ-WITHDRAW | MOD-CONTENT-POST, MOD-AUTHZ-RULE, MOD-MEDIA-READ, MOD-PROJ-QUERY | 停止受控讀，保留與清理政策分開 |
| REQ-ACCOUNT | MOD-IDENTITY, MOD-CONTENT-POST, MOD-AUTHZ-RULE, MOD-SYNC-STATE | 產品刪帳/特殊作者權利缺協調設計，不等於 Auth 刪帳 |
| REQ-RETENTION | MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-CONTENT-POST, MOD-STORE | 過期/撤回分離；期限與補償未驗 |
| REQ-CACHE | MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-SYNC-STATE | 作用域失效與重入重驗 |
| REQ-UX | MOD-APP-NAV, MOD-APP-SHARE, MOD-APP-VIEW, MOD-WIDGET-RENDER | 清楚群組與狀態，果子核對 |
| REQ-SETTINGS | MOD-APP-NAV, MOD-WIDGET-BIND, MOD-CLIENT-SESSION | 基本入口可及；DM-D10 持久偏好缺寫入責任 |
| REQ-UPDATE | MOD-UPDATE-INSTALL, MOD-PLATFORM | 延後；簽署及相容窗口未決 |
| REQ-VALUE | MOD-APP, MOD-WIDGET | 低負擔；真實價值須 T14 實證 |
| REQ-RELIABILITY | MOD-CLIENT-WRITE, MOD-RECEIPT, MOD-CONTENT-POST, MOD-STORE | 同意圖對帳、原子提交；draft.1 無效應證明未決 |
| REQ-SPEED | MOD-PLATFORM, MOD-PROJ-QUERY, MOD-MEDIA-PREP, MOD-CLIENT-READ, MOD-WIDGET-RENDER | 資源/延遲/成本未量測 |
| REQ-COMPAT | MOD-API, MOD-CLIENT-TRANSPORT, MOD-PLATFORM, MOD-UPDATE-INSTALL | 版本/建置/遷移；正式窗口未定 |
| REQ-SECURITY | MOD-AUTH-SDK, MOD-AUTHZ-RULE, MOD-STORE, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-CLIENT-SESSION | 可信事實、每次新讀重驗、RLS 真實驗證 |
| REQ-GROUP-CREATE | MOD-GROUP-MEM, MOD-RECEIPT, MOD-STORE, MOD-APP-NAV | 群與初始資格同交易；治理待共同確認 |

增量需求以下列責任候選承接；G5 R1 已將六項 REQ 補入 graph，舊 v11 為歷史結構。

| 需求 | 責任配置 | 必要驗證／缺口 |
|---|---|---|
| REQ-MOOD-HISTORY | MOD-TOPIC-MOOD, MOD-PROJ-QUERY | 共同貢獻獨立寫入/生命週期待 DDS |
| REQ-REVIEW | MOD-PROJ-QUERY, MOD-AUTHZ-RULE | 依各應用規則投影；無通用作品權威 |
| REQ-PREF | MOD-CLIENT-SESSION, MOD-APP-NAV | 候選持久偏好 writer 位於 MOD-SYNC-STATE 內獨立本人偏好責任；SESSION/NAV 只消費；不授權讀取 |
| REQ-FEED-ACTIVITY | MOD-CONTENT-POST, MOD-INTERACT-COMMENT, MOD-PROJ-QUERY | 更新順序及分頁待 G2 |
| REQ-FEEDBACK-DELIVERY | MOD-CLIENT-WRITE, MOD-INTERACT-COMMENT, MOD-RECEIPT, MOD-AUTHZ-RULE | 排隊重驗/並行待 G2 |
| REQ-APPLICATION-BOUNDARY | MOD-GROUP, MOD-CONTENT, MOD-TOPIC, MOD-INTERACTION | 群組為分類/責任關係，非執行分派；各應用獨立規則 |

### 4.1 操作協調依賴
每項用例按必要責任調用，`.D` 純業務、`.R` 技術規則、PORT.TX/DATA/OBJECT 分別表示交易、受限資料及外部資源契約角色，非新增部署或強制三個介面。

| 既有 wire 操作／非 wire 工作 | 應用協調呼叫的責任 |
|---|---|
| ListGroups | MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, PORT.DATA, PORT.TX |
| CreateGroup | MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| LeaveGroup | MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| CreateInvite | MOD-GROUP-INV.D, MOD-AUTHZ-RULE, MOD-GROUP-MEM.D, MOD-RECEIPT, PORT.DATA, PORT.TX |
| PreviewInvite | MOD-GROUP-INV.D, MOD-AUTHZ-RULE, PORT.DATA, PORT.TX |
| AcceptInvite | MOD-GROUP-INV.D, MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| RevokeInvite | MOD-GROUP-INV.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| ProposeTransfer | MOD-GROUP-GOV.D, MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| AcceptTransfer | MOD-GROUP-GOV.D, MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| CancelTransfer | MOD-GROUP-GOV.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| DissolveGroup | MOD-GROUP-GOV.D, MOD-GROUP-MEM.D, MOD-GROUP-INV.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| PrepareMedia | MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| PublishPost | MOD-CONTENT-POST.D, MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| WithdrawPost | MOD-CONTENT-POST.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| ListGroupPosts | MOD-PROJ-QUERY, PORT.TX |
| GetPost | MOD-PROJ-QUERY, PORT.TX |
| GetActiveGroupFeed | MOD-PROJ-QUERY, PORT.TX |
| GetMedia | MOD-MEDIA-READ, PORT.TX |
| HideForSelf | MOD-CONTENT-HIDE.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| SyncGroupState | MOD-SYNC-STATE, PORT.TX |
| ResolveOperation | MOD-RECEIPT, PORT.TX |
| @UploadBytes | MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, PORT.TX, PORT.DATA, PORT.OBJECT |
| @ReadBytes | MOD-MEDIA-READ, PORT.TX |
| @CleanupMedia | MOD-MEDIA-PREP.R, PORT.TX, PORT.DATA, PORT.OBJECT |

## 5. 主要運行協作
| 情境 | 一致性／控制流 | 失效責任 |
|---|---|---|
| 建立群組、入群 | 用例重驗可信 actor、邀請及群；群/成員或邀請消耗+成員+回執同交易 | 邀請不授權；重複不得增資格；舊世代拒絕 |
| 移交、退出、解散 | 用例維護治理/資格與回執；唯一有效群主；撤權 guard 即時生效 | 群主永久失效按原暫行政策及例外待裁決；不刪全部作者資料 |
| 照片發布 | 準備受限 media attempt→外部上傳/校驗→用例重驗 actor/群/epoch/媒體→Post+attach+receipt 原子提交 | 未知只查原 op；無終止證明仍未知；清理與附著序列化 |
| 合法讀取與 Widget | 每次新讀驗當前合法資格、父資源、隱藏、媒體；App/Widget 各自投影 | 帳號/群/資源失效粒度待 ICD 版本；清除受控資料不保證 OS 像素立即清空 |
| 回饋及活動（擴充） | 父貼文合法性、回饋唯一性、活動參與約束由用例協調；原發布時間固定 | 排隊重驗、並行衝突、結束後行為待 SDD/DDS |
| 心情（擴充） | 個人日別紀錄、合法群組即時引用及分群互動；日曆/情緒瓶衍生 | 不以貼文表或歷史觀看推導貢獻；離群後不再參與 |

交易主控：操作 ID 預約→涉及帳號有效性→群/成員→資源（固定順序候選）→效果與回執提交。不得有第二主控或被呼叫元件獨立 commit；DB 不等待 Storage I/O。精確候選鎖序及跨群撤權 fence 已由 [SDD+DDS](SDD-DDS.md) §3.2 細化；真 PostgreSQL 的 lock mode、隔離級別、deadlock retry 與並行仍須實證。回執不授權目前資料；提交、有效、可見、同步四態不可混同。


### SAD-V05｜可靠發布運行協作
**關注點：** 以事件與效果顯示操作交易、外部 I/O 及未知結果的邊界  **版本：** R2 工作候選。 **表達：** 動態流程圖（非 UML 循序圖）；箭頭為先後/分支，非原始碼相依；圖省略一般輸入錯誤及失權，失權優先走 SRS DR-01；終止 fence 是待設計假設，非現有 wire 保證。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SAD-V05)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=TB, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"A" [label="Client 固定意圖\noperationId / scope", shape=box, fillcolor="#e0efff"];
"P" [label="PrepareMedia\n獨立準備用例", shape=box, fillcolor="#e0efff"];
"O" [label="受限 upload / verify\nDB transaction 外", shape=box, fillcolor="#e0efff"];
"R" [label="PublishPost UC\n重驗 actor/group/epoch/media", shape=box, fillcolor="#e0efff"];
"T" [label="單一 DB transaction\nPost + attach + receipt", shape=box, fillcolor="#e0efff"];
"K" [label="是否收到可信結論", shape=diamond, fillcolor="#fef3c7"];
"C" [label="Committed\n當前合法才呈現", shape=box, fillcolor="#e2e8f0"];
"U" [label="Unknown\nResolve 原 operationId", shape=box, fillcolor="#e0efff"];
"N" [label="Cancelled\n不自動補發", shape=box, fillcolor="#e2e8f0"];
"A" -> "P" [label="prepare"];
"P" -> "O" [label="受限憑據"];
"O" -> "R" [label="verified"];
"R" -> "T" [label="合法且可附著"];
"T" -> "K" [label="提交/錯誤/網路結果"];
"K" -> "C" [label="可信 committed"];
"K" -> "U" [label="未知"];
"K" -> "N" [label="可信終止無效果"];
"U" -> "K" [label="重新查核，不新發"];
}
```

</details>

## 6. 資訊架構與安全
群/資格由 MEM，邀請由 INV，治理提案由 GOV，貼文由 POST，個人隱藏由 HIDE，媒體生命週期由 PREP，操作結果由 RECEIPT；資料存取適配不取得業務權威，投影/游標/快取不是第二真值。帳號與外部 Auth 身分區分。媒體 immutable key，verified→attached 與貼文/回執同交易，清理先 claim 再遠端刪除，晚到寫入需要 fence/tombstone/reconcile；已附著不得因租約過期直接清除。

信任邊界：客戶端無特權 secret，服務端驗 issuer/expiry/audience/簽章及必要 session；私有 DB/Storage、受限 runtime role 非 owner/BYPASSRLS、migration role 分開。直接 SQL 作用域必須交易內可信 actor 且 pool 不殘留，缺失拒絕；每次新媒體讀重驗，非公開長效 URL。撤權與已開始傳輸仍有競爭窗，不宣稱回收外部下載或截圖。實際 Auth/RLS/Storage 及 Android 證據未完成。

## 7. 技術、部署與演進
候選 Kotlin/Compose/Glance + Supabase Auth/PostgreSQL/private Storage + 單一後端 API；後端語言、hosting、計費、具體 SDK 版本未定。App 與 Widget 共用合法資料適配但作用域隔離；維護命令共用後端程式，日後按需排程，不新建微服務。開發本機/隔離測試/正式雲端的資源與秘密分離；正式部署/付款/商店另須授權。

保持穩定：業務語意、資料權威、操作效果、信任邊界及已採用交換契約；允許替換實作、adapter、儲存與部署。在實際重複穩定及可驗證時由獨立用例重構為組合式協調；不以版本日期要求抽取。遷移採擴充、回填、驗證、切換、淘汰；跨服務拆分須先證明一致性。詳細策略來源 EV-01 與 LA-C09；OPS R3 已建立運行設計入口，仍為工作候選，未代表供應商或部署核可。


### SAD-V06｜候選部署與信任邊界
**關注點：** 端點、後端、私有資料資源與維護角色的信任隔離；本機/測試/雲端不得混用  **版本：** R2 工作候選。 **表達：** 部署/信任拓撲（C4 Deployment 風格的邏輯候選）；虛線群框=信任/部署邊界，箭頭=允許的候選通訊；每個環境各有獨立資源、secret 與權限；無實際主機/供應商/網路配置承諾。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SAD-V06)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"DEVICE" [label="Android 裝置\nApp + Widget\n無特權 secret", shape=box, fillcolor="#dbeafe"];
"API" [label="可信 Backend API\n受控 runtime role", shape=box, fillcolor="#dbeafe"];
"AUTH" [label="Auth provider\n可信身分來源", shape=box, fillcolor="#f1f5f9"];
"DB" [label="Private PostgreSQL\n非 owner runtime role", shape=cylinder, fillcolor="#fef3c7"];
"STORE" [label="Private Storage\n受控媒體資源", shape=cylinder, fillcolor="#fef3c7"];
"MAINT" [label="獲授權維護命令\n獨立 migration role", shape=box, fillcolor="#e0efff"];
subgraph cluster_0 { style="rounded,dashed"; color="#94a3b8"; fontname="Noto Sans CJK TC"; label="不可信端點"; "DEVICE"; }
subgraph cluster_1 { style="rounded,dashed"; color="#94a3b8"; fontname="Noto Sans CJK TC"; label="可信服務／維護"; "API"; "MAINT"; }
subgraph cluster_2 { style="rounded,dashed"; color="#94a3b8"; fontname="Noto Sans CJK TC"; label="私有資料資源"; "DB"; "STORE"; }
"DEVICE" -> "API" [label="TLS / API"];
"DEVICE" -> "AUTH" [label="認證"];
"API" -> "AUTH" [label="核身"];
"API" -> "DB" [label="受限 transaction"];
"API" -> "STORE" [label="私有 I/O"];
"MAINT" -> "DB" [label="獨立維護權限"];
"MAINT" -> "STORE" [label="有界維護"];
}
```

</details>

### 架構約束（對應 SRS；候選，非實作證據）
| ID | 關注點 | 可檢查約束 | 需求／驗證 |
|---|---|---|---|
| ARC-01 | 交易主控 | 每項業務命令只有一個協調者 UC；API 與被調元件不自行 commit | REQ-RELIABILITY, REQ-GROUP-CREATE；G1/G2 候選已細化，真 DB 測試待後續實作 |
| ARC-02 | 純規則 | Domain rules 不呼叫 SDK/DB/網路；只接受可信事實 | REQ-SECURITY；未有實際程式依賴圖 |
| ARC-03 | 外部資源 | DB transaction 內不等待遠端 object I/O；attach 與 Post/receipt 同交易 | REQ-PHOTO, REQ-RETENTION；storage fence 待驗 |
| ARC-04 | 資料權威 | 每項業務狀態有唯一主要寫入責任；投影、快取、游標不可授權 | REQ-HIDE, REQ-SYNC, REQ-SECURITY；DDS 待細化 |
| ARC-05 | 隔離 | client 無特權 secret；runtime 不使用 owner/BYPASSRLS；環境與維護角色隔離 | REQ-PRIVACY, REQ-SECURITY；真 Auth/RLS 測試待驗 |
| ARC-06 | 應用界線 | 心情不以 Post 為必要寫入對象；活動透過用例協調 Post；不建通用作品權威 | REQ-MOOD, REQ-TOPIC, REQ-APPLICATION-BOUNDARY；個人候選 |
| ARC-07 | 呈現與真值 | Widget/APP 作用域獨立；提交、有效、可見與已同步分離 | REQ-WIDGET, REQ-CACHE, REQ-RELIABILITY；實機及契約待驗 |
| ARC-08 | 演進 | 先保持獨立用例協調，只有證據顯示穩定共性才抽取；不破壞交易/權利 | REQ-COMPAT；設計約束，實作未開始 |

## 8. 架構充分性、關鍵未決與驗證
本文件覆蓋 AV-01～10 的架構責任，深度不等於全部完成。G1 可信權威、帳號 fence 與鎖序、G2 操作結果/終止/憑據恢復/失效/分頁已由 [SDD+DDS R4](SDD-DDS.md) 與 [ICD R4](ICD.md) 深化成候選；不是完整新版 schema 或共同採用。G3 遠期業務、G4 技術運行、G5 最終整合仍待；HGR 準備進行中。現有 draft.1 21 操作及 schema、原型、PG-01、B1/B2 有限設計證據不是實際服務驗收。需要 PostgreSQL 並行、真 Auth/RLS/Storage、Android/Widget、費用/延遲、遷移與復原測試，並核對共同權利政策與前端設計。HGR-01 OPEN。

## 9. 來源及文件關係
[SRS](SRS.md) 提供需求權威入口；[NSD](nsd/NSD.md) v34 LA-D01～09/LA-C04～10 與 [AR-02](nsd/architecture-ar02.md) 候選為設計來源；[nsd-model.json](nsd/nsd-model.json) v11 為原 219 物件/556 關係歷史追溯，尚未同步本稿，歷史 HTML 不作現行投影。SDD+DDS R4、ICD R4、UI R4、V&V R4、OPS R3 均已建立為文件入口，仍待語意整合及共同審查；暫時引用 [B1](nsd/b1-membership-governance.md)、[B2](nsd/b2-photo-publication.md)、[MVP Contract](nsd/mvp-contract.md)、[EV-01](nsd/architecture-evolution.md)。原 AR-02 交易入口、舊心情貼文索引、普通每日主題、通用草稿方向不作本稿現行候選；保留來源供追溯，不修改共同決議。

## 10. 模型一致性與設計限制
R2 以分離模型取代 R1 混合 Mermaid 圖。6 個 SAD 視圖與各表之間以相同識別及型別關係對應，實際 DOT→SVG 渲染並逐圖核對節點、邊端點及標籤。既有 49 MOD 與 48 REQ（含六個增量）已核對，增量保留明示缺責；19 組織/環境節點不計為獨立部署。原 NSD graph 219/556 仍為歷史追溯，未同步全部舊語意；不得由其舊描述推翻本 R2 工作候選。SRS 新增 AC/BR 不是新正式 Check 或 wire contract。圖形編譯、端點檢查與邏輯抽象驗證不能替代 V3 全語意一致性或 V4 實際工程驗收；HGR-01 OPEN。


## 11. 文件效力、架構配置與繼承義務

本 SAD 的元件、關係、部署拓撲及架構約束均屬 `WORKING_DRAFT` 設計候選；需求配置表示預期責任，不代表元件已實作或已共同採用。每項需求的 `Scope / Authority / Adoption / Evidence / Implementation Authorization` 以 [工程控制登錄](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1 及 [48 項需求追溯矩陣 R2](../management/document-control-remediation-R1/requirement-verification-matrix-R2.csv) 為準。

F001 繼承義務是跨越範圍標籤的架構輸入：私有本機畫板草稿、作者撤回、刪帳撤回全部本人作品、解散後作者本人專屬管理入口，均須有明確元件責任及安全邊界。它們不因 REQ-TOOLS／REQ-DRAFT／REQ-ACCOUNT 被標為 Extension 而取消。舊雙人分享仍屬相容審查，不得據舊架構圖直接建立雙人對話或好友子系統；舊 Widget 全來源選擇已由 T03 取代。

對於未分派的探索／延期需求，`NOT_ALLOCATED_BY_SCOPE` 是刻意的範圍結果，不是架構缺漏。對於有 F001 繼承義務的需求，則不得用相同 N/A 理由。

## 12. C10-G5 R1｜全域責任收斂（審查候選）
本節與 SDD+DDS R6 §11、ICD R6 §8、UI R5 §13、OPS R5 §16 共同形成可審查候選。共用能力不等於新服務；保留 49 個舊分類及具體元件識別。以下僅配置既有模組內部責任，不擴首版。NSD G1/G2 R3、G3/G4 R1 為推導來源，AR-02 歷史 transaction 定義不再作現行 authority。

| 跨層責任 | 唯一主責／邊界 | 消費與後續驗證 |
|---|---|---|
| ProductAccount / IdentityBinding / AccessFence | MOD-IDENTITY 的產品生命週期 writer；AUTH-SDK 驗證外部可信事件/會話，不自行刪帳；UC 鎖序 | MEM/AUTHZ 讀當前事實；外部事件可信性、fence 和 owner race 真實驗證 |
| 業務交易 | UC.<operation> 唯一協調，STORE 提供 tx/repo；API 分派，不自主 commit；OperationSlot 由 RECEIPT 在同 tx 使用 | INT-03/05/09；原 AR-02 RC06 的 API tx 語意被 LA-D09 取代，不建中央流程引擎 |
| 各領域真值 | MEM 唯一資格/群 writer；INV 持 credential generation；GOV 持 proposal；POST 持內容/撤回；MEDIA-PREP 持 asset/attempt；HIDE 持本人隱藏 | 共同 transaction 協調但不讓一個領域直接寫另一權威；read/Widget 為投影 |
| 作者專屬權利 | POST 的 author-control UC 只由可信 active actor 擁有自己的 work；與 group read 分離；群 fence 不授一般權，作者特殊權依 F001 | UI-ST-20；ICD author scope；候選僅最小可管理 metadata 與撤回，不默認可讀私有 bytes；政策/展示待 HGR-R02 |
| 刪帳 | IDENTITY 關 fence 與刪帳狀態；POST/MEM/MEDIA/RECEIPT 按原 writer 完成撤回、資格處置、媒體回收、證據保全；不可逆工作可重入 | 受限 status 不使用已失效普通權利；不以 Auth 刪除當產品完成；F001 本人全部作品及本機草稿 |
| 心情、活動、回饋 | MOOD 的本人日別、群互動、貢獻分權；活動 DAIlY 的參與槽與 POST 同 UC；COMMENT/DECOR 維持父文、revision、原圖不變 | REQ-MOOD-HISTORY、REQ-TOPIC、REQ-FEEDBACK-DELIVERY；不以 Post 模型或通用作品替代心情 |
| 接收偏好 | 建議 MOD-SYNC-STATE 的獨立 RecipientPreference writer，按本人及 group scope；AUTHZ/SESSION 不是 writer，投遞消費本人政策及合法來源 | REQ-PREF；重入/事件/預設未共同裁決；非首版新增承諾；現行使用者設定不因此被改寫 |
| 恢復及投影 | STORE/維護適配持可驗獨立恢復證據；IDENTITY/MEM/POST 等各權威提供不可回退事實；PROJ-QUERY 重建而非第二真值 | OPS §15–16，無證水位 quarantine；舊 ref/cursor/epoch 不復活 |

Graph R12 的 48 REQ 及責任連線用於需求索引；其歷史 AR-01/02、EV-01、HGR slices 仍為舊研究快照，具體新增欄位/狀態以八份工程文件及 G5 wire R1 為候選權威。未重畫所有歷史 DOT/HTML；如舊圖未含新細節，以上責任表與現行文件優先。實際平台/共同政策/產品採用未發生。
