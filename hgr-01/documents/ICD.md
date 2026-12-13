# ICD｜Nooki 介面控制與交換規格
> Document ID: `ICD-NOOKI-001`
> Revision: `R6`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 交換契約、Schema、操作及內部介面語意
> Decision Authority: ICD 維護現行 wire schema 及介面語意；未採用候選不得改寫 MVP-C01-draft.1。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-13`

## 1. 契約分層與版本權威

* wire 現行交換候選唯一欄位來源：[mvp-contract.schema.json](nsd/mvp-contract.schema.json)（JSON Schema Draft 2020-12），[操作目錄](nsd/mvp-operations.json)（21 項）。`MVP-C01-draft.1` 保持封閉結構；ICD 本文是其語意入口與新版差異設計，**不改其版本、操作或 enum**。非共同採用或正式 API。
* 內部介面以 §3 定義；命令業務行為由 [SDD+DDS](SDD-DDS.md) 維護，權利依 [SRS](SRS.md)。HTTP route、OpenAPI、後端語言及 transport 實際形式尚未定，不提前新增假 endpoint。
* envelope：`contractVersion`, `requestId`, `args`；response 回相同 version/requestId，`data XOR error`。可信 actor 由服務端核身取得，不接受 client authorId。group scope 帶 groupId/membershipEpoch；write 再帶固定 operationId；requestId 只是傳輸關聯，不作冪等鍵。每次收到 response 先驗當前 client context，再驗版本、schema、作用域、目標識別、父關係、排序/去重。過時回應直接 discard，不更新現在的帳號或群資料。

### ICD-V01｜交換與查核路徑
概念交換流程，不是繞過 API 的網路路徑；丟失回應後只查核原意圖；新版 seal 是明示命令，尚未採用。

[歷史閱讀投影（ICD R1；非現行 R3）](detail-review-R1.html#ICD-V01)

<details><summary>可重現圖形來源（DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.22", nodesep="0.32", ranksep="0.58", fontname="Noto Sans CJK TC"];
node [shape=box, style="rounded,filled", color="#64748b", fillcolor="#eef4fb", fontname="Noto Sans CJK TC", fontsize=11, margin="0.12,0.08"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"C" [label="Client\n固定原 op"];
"A" [label="API\nversion + actor"];
"U" [label="UC command"];
"T" [label="Receipt / Fence"];
"R" [label="UC.ResolveOperation"];
"C" -> "A" [label="requestId + operationId"];
"A" -> "U" [label="dispatch"];
"U" -> "T" [label="same transaction"];
"T" -> "U" [label="commit result"];
"U" -> "A" [label="safe result"];
"A" -> "C" [label="response / lost"];
"C" -> "R" [label="via API: query original op"];
"R" -> "T" [label="reauthorize & lookup"];
"R" -> "C" [label="via API: visible outcome"];
}
```

</details>

## 2. MVP-C01-draft.1 現有 wire 操作目錄

以下型別索引直接由現有 JSON Schema 生成；`?` 表欄位非 required，`or null` 表可空，`oneOf` 保留分支；縮寫 Id、Epoch、Opaque、Time、Post、GroupSummary 等以 Schema `$defs` 為唯一欄位、長度、格式、enum 規格來源，不在此另行定義；kind/policy 由原 operations.json，候選個人政策不等於共同採用。成功資料以 `data` 內部結構呈現；錯誤依 §4。

| 操作 | scope / kind | policy | args（結構索引） | data（成功索引） | NSD 介面 |
| --- | --- | --- | --- | --- | --- |
| ListGroups | account / read | core | {cursor:Opaque or null, limit:PageLimit} | {items:Array<GroupSummary>, nextCursor:Opaque or null} | IF-GROUP-LIST |
| CreateGroup | account / write | core | {operationId:Id, name:string} | {operationId:Id, group:GroupSummary} | IF-GROUP-CREATE |
| CreateInvite | group / write | personal-invite | {groupId:Id, membershipEpoch:Epoch, operationId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, inviteId:Id, token:Opaque, expiresAt:Time or null} | IF-INV |
| PreviewInvite | account / read | personal-invite | {token:Opaque} | {state:'available'} | IF-INV |
| AcceptInvite | account / write | personal-invite | {operationId:Id, token:Opaque} | {operationId:Id, group:GroupSummary, state:{joined,already_member}} | IF-INV |
| LeaveGroup | group / write | core | {groupId:Id, membershipEpoch:Epoch, operationId:Id} | {groupId:Id, operationId:Id, state:'left'} | IF-LEAVE |
| ProposeTransfer | group / write | personal-governance | {groupId:Id, membershipEpoch:Epoch, operationId:Id, targetAccountId:Id, targetMembershipEpoch:Epoch} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, proposalId:Id, state:'proposed'} | IF-GOV |
| AcceptTransfer | group / write | personal-governance | {groupId:Id, membershipEpoch:Epoch, operationId:Id, proposalId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, proposalId:Id, role:'owner'} | IF-GOV |
| CancelTransfer | group / write | candidate-governance | {groupId:Id, membershipEpoch:Epoch, operationId:Id, proposalId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, proposalId:Id, state:'cancelled'} | IF-GOV |
| DissolveGroup | group / write | personal-governance | {groupId:Id, membershipEpoch:Epoch, operationId:Id, confirmed:True} | {groupId:Id, operationId:Id, state:'dissolved'} | IF-GOV |
| RevokeInvite | group / write | candidate-invite | {groupId:Id, membershipEpoch:Epoch, operationId:Id, inviteId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, inviteId:Id, state:'revoked'} | IF-INV |
| PrepareMedia | group / write | core | {groupId:Id, membershipEpoch:Epoch, operationId:Id, kind:'PHOTO', contentType:{image/jpeg,image/png,image/webp}, byteLength:integer, sha256:string} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, mediaId:Id, uploadRef:Opaque, expiresAt:Time, state:'prepared'} | IF-PHOTO |
| PublishPost | group / write | core | {groupId:Id, membershipEpoch:Epoch, operationId:Id, kind:'PHOTO', mediaId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, post:Post} | IF-PHOTO |
| ListGroupPosts | group / read | core | {groupId:Id, membershipEpoch:Epoch, cursor:Opaque or null, limit:PageLimit} | {groupId:Id, membershipEpoch:Epoch, items:Array<Post>, nextCursor:Opaque or null} | IF-HISTORY |
| GetPost | group / read | core | {groupId:Id, membershipEpoch:Epoch, postId:Id} | {groupId:Id, membershipEpoch:Epoch, post:Post} | IF-HISTORY |
| GetMedia | group / read | core | {groupId:Id, membershipEpoch:Epoch, postId:Id, mediaId:Id, variant:{thumbnail,original}} | MediaResult | IF-GET-MEDIA |
| HideForSelf | group / write | core | {groupId:Id, membershipEpoch:Epoch, operationId:Id, postId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, postId:Id, state:'hidden'} | IF-HIDE |
| WithdrawPost | group / write | core | {groupId:Id, membershipEpoch:Epoch, operationId:Id, postId:Id} | {groupId:Id, membershipEpoch:Epoch, operationId:Id, postId:Id, state:'withdrawn'} | IF-WITHDRAW |
| GetActiveGroupFeed | group / read | core | {groupId:Id, membershipEpoch:Epoch, limit:PageLimit} | {groupId:Id, membershipEpoch:Epoch, items:Array<Post>} | IF-FEED |
| SyncGroupState | group / read | core | {groupId:Id, membershipEpoch:Epoch} | {groupId:Id, membershipEpoch:Epoch, resetRequired:True} | IF-SYNC |
| ResolveOperation | account / read | core | {operationId:Id, originalOperation:{CreateGroup,CreateInvite,AcceptInvite,LeaveGroup,ProposeTransfer,AcceptTransfer,CancelTransfer,DissolveGroup,RevokeInvite,PrepareMedia,PublishPost,HideForSelf,WithdrawPost}, groupId:Id or null, membershipEpoch:Epoch or null} | ResolveResult | IF-RESOLVE |

### 2.1 語意檢查（超越 Schema）

| 檢查 | 契約 |
|---|---|
| 作用域 | group scoped 成功 groupId 相同；除 LeaveGroup/DissolveGroup 無有效 epoch 外，回傳同 membershipEpoch；nested Post.groupId 也必相符 |
| 意圖 | write 成功回原 operationId；媒體、post、proposal、invite、variant 等相關識別與原 args 一致；不同 digest 不允許重用 op |
| List | limit 內、同 ID 不重複；history 按 createdAt/postId 降序；feed 按 lastActivityAt/postId 降序；PHOTO 首版 lastActivityAt=createdAt |
| ResolveOperation | originalOperation/op 原樣；group/epoch 同時 null 或同時有值。只 CreateGroup/AcceptInvite 允許原 scope 未知；只有 committed 可回當前合法群/epoch。不得披露舊世代、token 或 post payload |
| Error | UNKNOWN_COMMIT 僅 write；error 不附資源敏感細節；通用 NOT_AVAILABLE 不提供存在性證據 |
| 各次新讀 | cursor/ref 非授權；服務端 reauthorize；客戶端 context 失效不消費舊資料 |

### 2.2 二進位交換（非 JSON operation catalog）

PrepareMedia → uploadRef、mediaId、expiresAt、prepared。ref 必須受控、短效、綁 actor/group/epoch/media/attempt 及限制；不可相信 client 回報上傳完成。adapter 對不可變 key 寫入，可信長度/格式/digest 檢查及 generation CAS 才 verified；PublishPost 只附著 current verified asset。供應商授權路徑尚需實證，不承諾 client 直接 Storage 存取。

GetMedia 的 available 分支含 resourceRef/expiresAt，expired 分支不含參照。每次 consumeRef 重驗 parent post、membership、hidden、media/variant 與撤回狀態；opaque ref 不視為永久 bearer 權利。不可回收已開始的串流、外部下載或已渲染 OS 像素。具體 binary frame/HTTP status/range/重試策略待 transport 設計。

## 3. 內部介面控制（INT-01～12）

| ID | 提供責任 | 邏輯操作 | 輸入／輸出 | 語意約束 |
| --- | --- | --- | --- | --- |
| INT-01 | MOD-CLIENT-SESSION | currentScope/acceptResponse | account/session incarnation/projectionKey/group/epoch/query/request | 匹配且版本/資源檢查通過才消費；不授權；換帳/群重驗清理。 |
| INT-02 | MOD-CLIENT-AUTH | session/refresh/signOut | SDK session → token 或失效 | 秘密留 secure store；無明文 log；失效通知 session。 |
| INT-03 | MOD-API | invoke(operation, envelope) + binary adapter | 可信 actor 綁定後送單一 UC；wire 依 §2 | 拒非 allowlist/版本/格式；API 不開業務交易。 |
| INT-04 | MOD-AUTH-SDK | authenticate(token) | token → TrustedActor 或 reject | 驗 issuer/signature/audience/expiry；帳號可用性在 UC 重驗。 |
| INT-05 | MOD-STORE | withTransaction(scope, work) + scopedRepo | UC 提供 work，輸入 transaction-bound handle → commit result/rollback/unknown | LA-D09 修正：UC 唯一交易協調；參與者不 nested commit；handle 不跨 tx；受限查詢及 lock 協定；無 remote I/O。 |
| INT-06 | MOD-AUTHZ-RULE | decide(actor,action,trustedFacts) | 可信 current state、resource relation、policy profile → Allow/Deny | 純規則、不查外部；預設拒絕；不得以舊 claim 或前端配置代替。 |
| INT-07 | MOD-GROUP-MEM | readQualification / transitionGroup / createMembership | transaction facts + typed change → group/member state | 唯一群與資格 writer，參與者共 tx；epoch 不重用。 |
| INT-08 | MOD-MEDIA-PREP | prepare / verify / claimAttachable / markAttached | scope + media/generation/verified digest → state transition | UC 協調；同 actor/group/epoch；attach 同 Post tx；外部驗證與清理在 tx 外。 |
| INT-09 | MOD-RECEIPT | beginIntent / commitReceipt / resolve | actor/op/name/digest/scope → reservation 或已有 outcome | LA-D09 修正：UC 持 tx handle 呼叫；同意圖去重；seal 候選共享共鍵；重驗結果披露，不保存 bearer。 |
| INT-10 | MOD-PROJ-QUERY | list / get / feed | trusted scope + query + cursor → legal projection | 每頁重驗；filter hidden/withdrawn；不獨立寫 Post。 |
| INT-11 | MOD-MEDIA-READ | issueRef / consumeRef | actor/scope/post/media/variant → opaque ref/受控 stream/expired | 每次新 bytes 重新驗權；不提供永久可轉傳 signed URL；在途界線另測。 |
| INT-12 | MOD-SYNC-STATE | revalidate / resetRequired | current scope → reset/reject | draft.1 保守群失效；粒度新契約候選，不靜默改舊行為。 |

### 3.1 交易介面候選

`TxScope` 只在 UC 的 work 期間有效，`ScopedRepo` 不接受任意 caller SQL，且只提供必要資料權威操作。`PORT.OBJECT` 是交易外 adapter；驗證回報必具可信來源及 immutable key/generation 關聯。純規則只取 value/facts，不能自行 I/O。若交易結果不明，Store 不假回 rollback；回傳 unknown 供同原意圖查核。此為修訂 AR-02 INT-05/09 的內部設計，尚未改舊原件或正式跨方契約。

### 3.2 C10-G4 R1｜AR-02／LA 內部契約整合差異（候選，不改 draft.1）
沿用原 INT-01～12 ID，不造新的正式 wire operation。NSD G1/G2 R3 是最新架構候選；下表補足原 INT 語意，未列差異沿 §3。跨角色交換名稱、欄位與錯誤仍待完整 vNext schema 和共同採用。禁止把本表新候選偷偷映射成 draft.1 的新 enum。

| INT | 內部語意差異／提供者義務 | 消費者處理與驗證 |
|---|---|---|
| 01/02 | currentScope 包含 actor/account、session、group epoch、projection/query/binding generation、recoveryEpoch；Auth refresh 不是 ProductAccount 解 fence | 晚回應拒收；credential reset 與 account/group/resource/query 分開；安全儲存及撤權測試 |
| 03/04 | API 單一 UC 分派；驗 issuer/audience/expiry/signature 及適用 session；可信 actor 不等於 ProductAccount/群授權；格式/版本錯誤無副作用 | 不相容版本拒絕，不盲目降級；私有 token 無 log |
| 05 | `withTransaction(scope,work)` 由 UC 唯一主控；OperationSlot→Account→Group→Membership→Domain；stable participant set 重驗；無遠端 object I/O；只回 commit/rollback/unknown 的真實知識 | adapter 必能保證同 connection/transaction；結果 unknown 不冒作 rollback，Resolve 同 slot；真 PG 故障注入 |
| 06/07 | 純授權輸入來自同一可信主資料一致性視圖；Group/Membership 唯一 writer；帳號 lifecycle/fence 由 MOD-IDENTITY 內受控責任維護 | 即使 JWT 有效或 row 存在，未證 current authorization 仍拒；不得由前端/維護服務旁路 |
| 08/11 | attach 只接受 immutable object/version/generation 的已驗事實；bytes 讀取新請求重新驗權；媒體票證、上傳 generation 及 recoveryEpoch 皆有失效邊界 | Storage 晚到完成不得復活撤回；不由永久 URL 供讀取；讀取在途窗口留實測 |
| 09 | write／Resolve 同 OperationSlot；Guard/Detail 與 effect 同交易；OutcomeKnowledge、TerminalReason、RetryDisposition、ResultDisclosure 分離；查無 Guard 不能證明無效果 | 同意圖去重；失權只許適用 minimal outcome，不披露資源/bearer；未知重試依證明，不依 HTTP 成敗 |
| 10/12 | Query 及 reset 僅供合法投影；history 插入上界 vs activity 動態游標分離；account/group/resource/query/credential reset 與 recoveryEpoch | 每頁重驗；快取不是真值；restore 後舊引用拒絕，draft.1 NOT_AVAILABLE 保持保守原義 |

**G3 業務候選交換：**以下為命令意圖/消費關係，不是對外名稱、schema 或 22+ operation 版本發布。

| 意圖 | 輸入及 scope | 可觀察結果／失敗邊界 |
|---|---|---|
| 個人心情發布/修訂 | actor＋PolicyDay＋expectedRevision＋emotion/text＋opId | 服務確認後成功；個人記錄不以 groupId 為主鍵；未知 Resolve；群互動另命令且未共同採用 |
| 活動貼文提交 | group/epoch＋activityId＋已驗媒體/內容＋opId | 唯一參與槽與 Post 同提交；逾時/跨窩/已占槽拒絕；撤回重發政策待決 |
| 回饋變更 | group/epoch/parentId＋expectedRevision＋typed element intent＋opId | 目前回饋 revision 或 conflict；known-no-effect/unknown 分離；原圖不變；重放不 bump |
| 偏好變更 | actor/group/epoch＋expectedRevision＋事件類別 allowlist＋opId | 本人持久偏好結果；不能變更他人、OS 許可或讀取權；重入投遞未決 |
| 合法回顧查詢 | actor＋限定 group/個人範圍、policy/window/cursor | 投影或保守拒絕；無通用作品 payload、無跨群擴權；恢復重建 |

真實 consumer、schema、資料庫/adapter、Widget 與復原未驗證；以上只作下一版研究候選。

## 4. 錯誤、查核與客戶端處置

| draft.1 code／結果 | 現行消費語意（不改 schema） | DM-D07 及下一版限制 |
| --- | --- | --- |
| UNAUTHENTICATED | 僅目前 auth context 回應可清全帳受控資料，重新登入 | 過時回應 discard；不證明原交易未提交 |
| NOT_AVAILABLE | group-scoped 保守 clear-scope/revalidate；account operation unavailable；Resolve 依原 scope | 不推斷資源不存在或已退群；新版粒度待裁決 |
| RETRYABLE | 可有界重試原 op；讀取重新請求 | 一般發布已知失敗取消，已送且未知只查核；不能自動補發；不證明 no-effect |
| UNKNOWN_COMMIT | 只對 write；原 op reconcile | 不得新 op 盲發；失權停止披露 |
| CONFLICT | 拒改參數/世代；重新查狀態 | 無自動重設意圖/覆寫跨機回饋 |
| INVALID_INPUT | 修正參數需新意圖，不用同 op 表示不同內容 | 若已送且無確定終止，不作重發授權 |
| Resolve committed | 合法範圍可見已提交知識；獨立合法查詢資源 | 不授權舊 payload；不保證結果可見永久 |
| Resolve unknown | 未知，可能晚提交 | 不得自動補發或替換意圖 |
| Resolve retry_same | 同原意圖安全重送之能力，不是 no-effect | P 方向一般發布優先查核，不由背景重送 |

## 5. 版本化缺口與下一版交換候選

此節所有鍵為設計語意名稱，不在現行 wire allowlist。建議先維持 draft.1 相容消費，另設新版本候選承接必要差異。版本名、欄位最終採用需共同裁決，不能 silently reinterpret 舊 enum。無新 HTTP route 或正式 wire 授權。尤其 G2-01 terminal-fence/seal 是未來版本候選：`MVP-C01-draft.1` 沒有對應 operation、enum 或 durable no-effect proof；現行 `ResolveOperation` 仍只表達 `committed`／`unknown`／`retry_same`。

| 缺口 | 候選交換語意（邏輯型別） | 前置及後置條件 | 決定與證據缺口 |
| --- | --- | --- | --- |
| G2-01 / DC-07 終止證明 | SEAL_PUBLICATION：原 groupId,epoch,originalPublishOperationId,原 PublishPost 的 kind/mediaId；獨立明示封存意圖（候選）；結果 {originalOp, outcome: committed/sealed_no_effect/unknown}；無 bearer | 以可信端重算原 digest；與原 write 同鍵序列化；只有 durable seal 成功及 scope 合法才回 no-effect；committed 不得變 seal；失權通用拒 | 推薦耐久互斥終態；需設計 versioned schema、重放安全、保存期限及真 DB 並行；不允許客戶端指定任意終態 |
| G2-02 / DC-01 治理查詢 | GROUP_MEMBER_QUERY(group,epoch,cursor,limit) → minimal member summary；MY_TRANSFER_QUERY → 本人可處置提案 | 只回目前合法可見資訊；不回 token；列表需重驗目標/提案效力 | 名稱未統一；非現有 wire；必要治理閉環待共同確認 |
| G2-03 / DC-02 邀請憑據恢復 | RECOVER_INVITE(inviteId,expectedGeneration,獨立 op) → current generation+新短效憑據 | 有效原 inviter/current scope；未消耗；CAS 替換舊 digest；舊碼失效；明文秘密不留 receipt | 候選 B；若先消耗拒替換；到期/撤銷權政策待決 |
| G2-04 / DC-03 上傳恢復 | RECOVER_UPLOAD(mediaId,expectedGeneration,獨立 op) → current attempt+受限 ref；必要 STATUS_MEDIA | 原意圖/bytes 不變；未 attached；CAS 置換新 immutable key；晚到舊 attempt 不附著 | 供應商可信 verify/fence、憑據取得方式待證；只當次前景恢復，非自動重發 |
| G2-05 / DC-04 錯誤粒度 | 資源失效 vs 群失效（新版本 error discrimination）；可信 scope revalidation | 不以資源錯誤洩漏存在性；僅可信群級失權清群 | draft.1 保守 clear-scope 不改；比較資訊外洩與可用性 |
| G2-06 / DC-05 分頁 | cursor opaque 綁 actor/scope/query/version/upperBoundary/lastKey；內部 publishOrder 水位 | 頁面重驗權；水位與 query 同一致性界線；拒跨群/epoch | 現行 cursor 型別可不變，但實際水位、過期、排序/並行待證 |
| G2-07 / BR-11/13 回饋 | EDIT_FEEDBACK(postId,expectedRevision,typed change,op) → new revision 或 conflict；scope 必含 epoch | 父貼文有效且本人權利；去重同原 op；原圖不變；新回饋活動更新原子 | P 候選，跨機合併策略與元素型別未定，不首發 |
| G2-08 / BR-09/15 心情 | SAVE_MOOD(dayKey,emoji,text?,expectedRevision,op)；GROUP_MOOD_VIEW(scope,day range)；GROUP_MOOD_INTERACTION | 本人紀錄與群互動獨立；每群重新驗權；貢獻非歷史讀權 | P 未共同採用；日別/例外/互動型別與貢獻未決 |
| G2-09 / BR-10 活動 | ACTIVITY_QUERY(scope,window)；PUBLISH_ACTIVITY_POST(activityId,mediaRef,op) | 服務端窗口、同群、同人唯一 current；Post+參與同交易 | P 非首版；重發、發起權、結束後互動待議 |
| G2-10 / BR-15 偏好、回顧 | GET/SET_GROUP_PREFERENCE(scope,eventKey,channel,value,expectedRevision,op)；合法個人/應用回顧查詢 | 本人設定；不授權；重入與可見性重驗；回顧消費合法權威 | P；事件類型、預設、寫入責任及統計窗待裁決 |
| G2-11 / REQ-ACCOUNT 作者與刪帳 | AUTHOR_CONTROL、ACCOUNT_DELETION 語意入口待裁決；不綁 group regular read | 保留 F001 本人作品管理/撤回及刪帳義務；不可讀他人內容；合法退出/群主治理先處理 | 未定共同政策、刪帳 workflow 與資源清理，非由 Auth 刪除替代 |

### 5.1 相容性原則

舊 client 只能接受現有 draft.1 schema；新 client 也不可將未知 enum 當成功或失敗，必拒不支援版本並安全呈現。新增 operation/enum/必填欄位需新版本協議，服務端保留明確版本入口；相容期間及遷移由 OPS 決定。舊 client 不能消費 seal 證據；未採用前保持 Unknown，沒有假 no-effect fallback。HTTP/OpenAPI 待實際 transport 決定後再由相同 wire schema 生成或引用。

### 5.2 操作結果知識與恢復（C10-G2，下一版候選）

下列契約為 G2-01～04 的歷史細化及語意來源；表中 retry_same/unavailable 非現行候選的結果事實，G5 R1 四維與機讀定義以 §8 為準。不是 draft.1 的變更。領域狀態／guard 權威依 [SDD+DDS](SDD-DDS.md) §4.2、§6.1.1；`sealed_no_effect` 是明確耐久終態，不以一般 rejected、HTTP error 或 rollback 結果替代。採用前只允許 draft.1 原語意。版本化 `retry_same` 保留能力語意而非終態。

| 知識 | 服務端可信條件 | 允許 consumer 行為 | 禁止 |
|---|---|---|---|
| committed | 同 actor/op 的原領域效果與 guard 原子提交 | 另行合法讀取；即使 detail 已清除仍維持效果知識 | 重放舊 payload/bearer；把提交當當前群權 |
| sealed_no_effect（候選） | 原發布 guard 終態已持久封存，任何晚到原 PublishPost 都不能提交 | 使用者明示新意圖才可新 op；重驗資格及媒體 | 把找不到 receipt、timeout、失權當封存 |
| retry_same | 同一版本／名稱／原 scope／原參數可以安全重送且外部副作用受控 | 只允許原操作，仍須重驗；一般照片依 DM-D07 優先查核、不自動補發 | 改 epoch、group、media 或建立新 op |
| unknown | 其餘未能可靠判明結果 | 查核／受控對帳；UI 維持未知 | 以等待時間當成功或無效果 |
| unavailable | 無法合法披露或作用域已失效 | 停止原 scope 操作／合法重驗；屬披露結果，不是 guard 終態 | 推論原效果不存在 |

**G2-01：SEAL_PUBLICATION。** 明示封存原發布；輸入原 contractVersion、原 group/epoch、originalPublishOperationId、完整原 PublishPost 業務參數供可信重算 digest。只以原 actor/op guard 鍵序列化封存及原 write；seal requestId 可變，原鍵即封存冪等身分，不另建第二終態權威。驗證原 actor/scope 及同意圖；absent 且能以相同鍵排除晚到寫入時，原子寫 sealed_no_effect；committed 時不得轉 sealed；持鍵交易在途則等待或 unknown；失權時不得泄露。此操作只封存 Post 發布，並不承諾先前 PrepareMedia／bytes 沒有副作用。終止與撤回不同；原已提交時只能走合法撤回或作者權利入口。

**Resolve 的最小本人查核候選。** 原 actor、originalOperation、originalContractVersion、operationId、原始 scope 精確比對；必要時依保存 canonicalizationVersion 核對 fingerprint。對 active 帳號，考慮允許離群後只查本人曾明示發起操作的最小 terminal knowledge，不傳群資料、結果 ref、邀請 token、uploadRef 或原 payload。此為待 HGR-R02/R04 核可的披露政策，非 draft.1 現行行為。無權、不存在及不匹配不能形成 operation enumeration oracle；old client 仍依原 scope 回應，不能藉新版查核偷偷取得新權利。

| 語意（既有缺口索引） | 前置條件 | 成功效果／恢復（下一版候選） |
|---|---|---|
| STATUS_MEDIA / G2-04 | 同 actor + 原群/epoch + mediaId，合法 creator scope | 回 current generation/state；不回 bearer、不 rotate；已 attached 引導查原 PublishPost |
| RECOVER_UPLOAD / G2-04 | 同 media、expectedGeneration、原 digest/bytes/type、獨立 recovery op；未 attached；驗權 | 已 verified 且可附著則回 verified；否則 CAS 換 generation + 新不可變 key；僅成功安全回應提供受限新 uploadRef。相同 recovery op 不重發 bearer 或第二次 rotate；回應遺失先查 STATUS_MEDIA，再明示新 recovery op；舊 writer 只可落舊 key，不能附著。清理另需 writer fence |
| MY_INVITE_QUERY / G2-03 | 本人原邀請者、當前合法資格 | 有界回 inviteId/generation/state/expiry，無 token；供換機撤銷／替換 |
| RECOVER_INVITE / G2-03 | 本人、原邀請 epoch、inviteId/expectedGeneration、新 recovery op、available | 同 inviteId CAS 替換 digest/generation，舊 token 失效；accept 先勝拒替換。只在安全成功回應給新 token；回執只保存結果知識。回應再遺失需查目前狀態與新的明示替換 |
| GROUP_MEMBER_QUERY / G2-02 | current group/epoch、有界 cursor | 同群合法摘要；治理必要才回 target epoch；不回 email/Auth subject/跨群資格 |
| MY_TRANSFER_QUERY / G2-02 | 本人相關、當前合法 scope | 有界本人提案摘要；通知非唯一入口；失權不擴張披露 |
| DECLINE_TRANSFER / G2-02 | target 本人、提案 current/pending、原 group/epoch、新 op | terminal declined，角色不變；與 owner CancelTransfer 分離；採用及 expiry 仍待共同政策 |

生成的秘密不落回執；provider ref 到期不等於 writer 終止。所有查詢不產生替換效果；替換與接受／附著依 SDD 鎖序及 CAS。候選操作名稱只是語意 ID，是否全部納首版需依共同必要權利及可達替代方案裁決；F001 作者權利與刪帳義務不得因延期 wire 而取消。

### 5.3 失效指令、游標與跨版本消費（C10-G2 候選）

| resetDirective scope | 可信判準及 consumer 動作 | 保護邊界 |
|---|---|---|
| account | 原 auth context 被拒；清該帳號受控 session/projection | 不影響其他帳號槽；不代表原操作失敗 |
| group | 原 group/epoch 不可用；清該群受控 projection、cursor、Widget 資料並 ListGroups | 不披露是不存在、解散或失權；不可把 App 切群當失權 |
| resource | 本次已知 ref 無法合法讀；只清相應資源，必要時重驗群 | 不暴露其他群／作者存在性 |
| query | cursor、排序、版本、查詢作用域不相容；丟 cursor 重查 | 不誤清群或帳號 |
| credential | invite/uploadRef 的已知槽不可用、過期、替換；清原憑據及相應 pending context | 不清群、不自動再建、不重播 bearer |

只有經原 request context 驗證的 directive 才能消費（account/session incarnation、原 group/epoch、Widget binding、queryGeneration、requestId）；舊 draft.1 保守 NOT_AVAILABLE 語意不變。Cursor 是完整性保護的不透明 continuation，不是 bearer 授權；綁 version、actor、accountRevision、group/epoch、query/filter/sort、watermark、lastKey、expiry、keyVersion，limit 依契約允許值。首版 history 採 SDD §5 的同群提交水位與不可變 keyset；每頁重驗權，允許撤回/隱藏造成缺項。遠期活動排序另定 revision key，內容上浮可能移出原遍歷，不能宣稱完全凍結或無漏項；refresh 建新 traversal。App/Widget 各自獨立 query，GetActiveGroupFeed 可由合法 App 或 Widget consumer 使用，不以 App 當前群改寫 Widget scope。水位與 token 結構是候選，expiry/尺寸/更新體驗未定。

| Provider / consumer | 必要相容結果 |
|---|---|
| draft.1 / draft.1 | 原封閉 schema、21 個 operation、原 enum 與消費語意完全保留 |
| vNext provider / draft.1 consumer | 只走明確 draft.1 adapter，共用 domain UC 與權威；不偷偷增加 reset/terminal 值 |
| draft.1 provider / vNext consumer | 明確不支援新能力；保持 unknown 或原合法處置；不得自動降級改變意圖 |
| vNext / vNext | G5 R1 提供獨立封閉 schema、catalog、shape fixtures；版本/錯誤解析與 provider-consumer 實測仍待共同契約及授權；不可將本表稱為實測 |

## 6. 來源與驗證

R4 已重新解析 draft.1 原始 JSON Schema 的 Request 定義，核對 21 個操作；§5.2–5.3 為新增候選語意，未生成 vNext schema 或 consumer。現行 `MVP-C01-draft.1` Schema／21-operation catalog 原件保持不變；既有 Python JSON Schema+語意消費器與 Node 獨立消費器各記錄 67/67 fixture PASS，僅屬 draft.1 指定原件的既有 consumer 證據，不等於 API 服務、資料庫、安全或新版契約通過。新版 G2-01～11 只為可裁決語意設計，尚未產生新版 Schema 或實際 consumer；不得把未採用 enum 寫入 draft.1。`VV-OP-003` 與 `EV-R6-TERM` 僅支援未來 terminal-fence 候選，不屬 draft.1 測試或證據。SDD+DDS §8 的 32 序列模型只驗抽象 seal 候選。共同裁決及版本相容、憑據 recovery、作者控制、查核終止及真實平台證據仍缺。HGR-01 OPEN。

| 來源原件（本輪實際消費版本） | Revision | SHA-256 |
| --- | --- | --- |
| SRS.md | R4 | 3233174c1600b41ea8eb686710c91ef15132e765e957f0dbde39b110d4dc8fc3 |
| SAD.md | R4 | 02f11e4e4218b4a4631dba6c9421725c3c4c553a8d88bc62763c59c89b258c16 |
| architecture-ar02.md | 2026-12-11 candidate | 58cf009e40e5ef63dfbf92c5669e164998571c4f7dbe79b81f799150868c40b1 |
| b1-membership-governance.md | 2026-12-11 candidate | c55361a22582aa71b6f32136fdef7d4b4e85a18725aee713f1ed3b6ca89eb9ed |
| b2-photo-publication.md | Revision 2 (2026-12-12) | c7c7b0ab571f6225ff1381f5465ce293d84305bd76cf149ab2a1938c26c2997b |
| hgr-contract-decisions.md | 2026-12-11 candidate | 21f43118d8910b79d46ed9fa255b28485b163be369ab16b3d1e3ad401d96b74e |
| pg01.md | 2026-12-11 candidate | 62de64d82f181e0bd81327441c0c039da26ca83db475ca3e2d89de2c79105fba |
| mvp-contract.md | draft.1 (2026-12-11) | 24fc5e8e9f2ed4744cbf7b73e44f3fdc301334d5b4df6162b2a973e8bd281f19 |
| mvp-contract.schema.json | Draft 2020-12 source snapshot | 8bffa2e360c583c753e8658b070d5802758fdc48cc9c9455b28d1a0fe39275ed |
| mvp-operations.json | source snapshot | bc0613339be3078ced6a3fcf6e175180220911b1ad2ab0e628a5dddcf8e113cc |
| mvp-fixtures.json | source snapshot | 66dacc47481ace9941c6ecad3f387337cb3cbd50dd70d95c9c69c14faf831104 |



## 7. F001 交換義務與版本隔離

F001 v0.8 的繼承義務不授權修改現行 `MVP-C01-draft.1`。目前必須在交換設計中保留的語意包括：發布目標明確、原操作可查核、未知結果不被誤判、畫板草稿與服務端已發布訊息分離、作者撤回、作者專屬管理入口及刪帳撤回全部本人作品。這些語意的需求映射見 [F001 obligation register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §2。

特別限制：
1. 不得把本機 `LocalDraft` 當成 wire 上可讀取的服務端訊息。
2. `requestId` 不替代原操作冪等識別；未知結果只能查核原操作。
3. 作者專屬管理操作不得與一般群組歷史讀取共用寬鬆授權。
4. 刪帳／解散工作流若未能以現行 draft.1 表達，不得私自擴充 allowlist；新版操作須另行設計、相容審查及採用。
5. F001 舊雙人分享的對話操作與 Widget 全來源 selector 不屬於現行 draft.1 採用契約；雙人分享等待相容裁決，全來源 selector 由 T03 取代。

本節是交換設計限制，不是新增 wire operation、enum、route 或 schema。

## 8. C10-G5 R1｜單一審查交換候選 NCK-C10-G5-wire.R1
**效力：REVIEW_ONLY_NOT_ADOPTED。** [Schema](nsd/g5-wire.schema.json)、[33 操作目錄](nsd/g5-wire-operations.json)、[176 合成形狀案例](nsd/g5-wire-fixtures.json) 是本輪唯一機讀審查候選；不是 draft.2 或已上線 API。21 項 draft.1 原件（含 schema/catalog/fixtures）未更動。新增 12 項候選：SealPublication；GetMediaUploadState/RecoverUpload；ListGroupMembers/ListMyTransferProposals/DeclineTransfer；ListMyInvitations/ReplaceInviteCredential；ListMyControlledWorks/WithdrawMyWork；RequestAccountDeletion/GetAccountDeletionStatus。後四項是 F001 權利的最小交換候選，不擴展畫板／遠期回饋 wire。候選包括原照片/Widget 的 21 操作語意及必要權利修補，未包含 G3 擴充的 wire、F001 畫板/繪畫回覆發布及舊雙人 profile 的完整交換規格；這些不能被本 schema 視為取消、完整產品契約或已採用首版。GetActiveGroupFeed 保留 latest slice；G3 dynamic activity pagination 未啟用。

| 四維 | 值及約束 |
|---|---|
| outcomeKnowledge | COMMITTED（原效果有可信提交）、NO_EFFECT_PROVEN（耐久終態及晚到 fence）、UNKNOWN（其餘） |
| terminalReason | POLICY_REJECTED / INVALID_INPUT / CONFLICT / CANCELLED_BEFORE_EFFECT / EXPIRED / NONE；已提交/未知為 NONE；no-effect 不得為 NONE |
| retryDisposition | SAME_INTENT_SAFE / NEW_INTENT_REQUIRED / WAIT_AND_RECONCILE / NOT_RETRYABLE；COMMITTED 不再生效；UNKNOWN 不允許新意圖替代；耐久 no-effect 不重用舊 op（本候選保守限制） |
| resultDisclosure | CURRENT_SCOPE_ONLY / MINIMAL_ACTOR_ONLY；NONE 映射通用 NOT_AVAILABLE（不回 identity 或真實 outcome）；成功 Resolve 不回 group/post/media/token payload |

所有 envelope 一個版本、requestId 對應；同 actor/op、原版本/name/scope/參數摘要必須 exact match。Resolve 原群與 epoch 同時有值或同時空；只有原 account/author scoped 命令可空，不能以重入的新 epoch 修改；CreateGroup/AcceptInvite 的原未知群亦不以結果群倒填。本候選只查原 R1 意圖，舊 draft.1 仍走原 adapter；跨版查核需另裁決，不自動翻譯。SealPublication 是 control（不是第二 write/Guard），原 R1 PublishPost 同 op/args（PHOTO/mediaId）且 confirmed=true；只封存發布效果，不封存先前 bytes；未驗證終態不得回 no-effect。服務端驗權與 durable proof 不是 schema 可驗證事實。

候選成功 CreateInvite/PrepareMedia/ReplaceInviteCredential/RecoverUpload 包含 generation 及 nullable credential。credential 非空僅合法首次發行時可交付；重試不得重發秘密，null 不表示工作失敗，需查 state；prepare 的 prepared 是原效果而不是現行 generation 真值，status query 才可取得 current state。已 verified 的 RecoverUpload 不帶 ref。候選只有 5 類 resetDirective（account/group/resource/query/credential）且不帶目標或洩漏原因：服務端只對已知原請求語境允許相應 scope，未有可信定位不附 directive；client 驗版本、requestId、原身份/群/世代/slot 後才消費。`NOT_AVAILABLE` 不表示資源存在；UNAUTHENTICATED 只處理有效原帳號；UNKNOWN_COMMIT 只允許原變更或 SealPublication 控制（查詢本身無提交），不代表可新發。

作者權利：author scope 不接受 client authorId、groupId 或 member epoch 作授權；可信 active actor 驗作品歸屬；metadata 只限本人，opaque cursor 綁本人及 recoveryEpoch；WithdrawMyWork CAS + 原 op。普通 read 仍受 group fence；不允許以作者入口列他人內容或自動取媒體 bytes。刪帳 request 需可信 active actor 明示確認；status 僅 dedicated restricted-deletion scope，須另驗原身份/刪帳 intent，operationId 不是 credential。未具安全 status mechanism 時拒絕/核可人工處理，不利用一般 access token 繞過 closed fence；logical withdrawal complete 不等於物理刪除，cleanupState 獨立；deleting 階段不可回 verified complete。詳 SDD+DDS §11.3；需在 HGR 裁決權利入口與復原機制，後續真 provider 實證。

### 8.1 候選版本相容矩陣
| Consumer/provider | 審查候選策略 |
|---|---|
| draft.1/draft.1 | 現行原 schema 及 enum；無新版操作 |
| draft.1/R1 provider | 明確舊 adapter 同權威 UC；不將 nullable credential/四維/細粒度錯誤注入舊回應；若無法安全維持原 secret replay/狀態，受控拒絕或不承諾支援舊操作，HGR 決定實際相容範圍，不默默降權 |
| R1 consumer/draft.1 | 不支援新能力；拒不相容版本，保留 unknown，禁止翻譯成新意圖 |
| R1/R1 | 封閉 shape + 原 scope/identity/semantic 校驗 + 共享單一 UC；真正消費驗收待 T16 C35/C37；不冒稱現在已能交換 |

本地 Python Draft202012Validator + FormatChecker 對 176 個合成形狀案例預期一致（68 合法、108 拒絕），68 合法候選 envelope 全被舊 schema 拒絕；僅檢查格式，未測 UC 授權/交易/跨端/parser、未連真平台。操作名/credential nullable/actor minimal/author/deletion 狹義選擇為本輪建議；共同採用後才固定正式版本、support window 及 provider/client 實證。
