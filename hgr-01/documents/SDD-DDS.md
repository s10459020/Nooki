# SDD+DDS｜Nooki 軟體詳細設計與資料設計規格
> Document ID: `SDD-DDS-NOOKI-001`
> Revision: `R6`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 軟體詳細設計、邏輯資料模型、操作及不變量
> Decision Authority: SDD+DDS 是詳細設計與邏輯資料規格入口；不直接代表 SQL、程式碼或已驗證行為。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-13`

## 1. 適用範圍與消費關係

本文件是八個工程入口中的 SDD+DDS（同一入口、兩類資訊責任），SDD 管理元件內部行為與操作協作，DDS 管理資料語意、權威及不變量。[SRS](SRS.md) 管需求與 BR/AC，[SAD](SAD.md) 管架構責任，[ICD](ICD.md) 管交換格式及語意。原 B1/B2/PG-01 保留為來源與局部證據；本稿不改原 JSON graph、SQL 或 wire schema。首版只深化群組照片 App+Widget；擴充設計只達到能檢查相容性的深度。

## 2. SDD｜內部單元與契約

以下為 30 個 SAD 具體元件的白箱候選，名稱為邏輯單元，非實際類別、獨立套件或部署承諾。19 個分組／環境節點不建立程式。輸入輸出沿 ICD、純規則及下節 UC；各元件只能寫 DDS 指定權威，無獨立交易提交。前端仍需適當責任人核對。

| SAD ID | 內部單元候選 | 主要輸入／交換 | 行為與限制 |
| --- | --- | --- | --- |
| MOD-APP-NAV | NavState：account/currentGroup/projectionKey；GroupPicker | ListGroups、Session.currentScope | 切群只改導航；舊發送目的不變；無合法群回加入入口 |
| MOD-APP-SHARE | ShareIntent、EditorState、SendPresentation | ClientWrite.submit / resolve；Media input | 確認目標後固定；未確認不發；失敗取消一般發布，不清 F001 特有草稿 |
| MOD-APP-VIEW | ViewState：loading/empty/ready/expired/error/unavailable | ClientRead list/get、Session gate | 僅展示驗權後投影；非法／過時回應丟棄；原圖附加層分開 |
| MOD-WIDGET-BIND | WidgetBinding：instanceId/account/group/projectionKey | Session、ClientRead；OS Widget config | 獨立 App 選群；設定不是權利；OS 綁定不能承諾換機恢復 |
| MOD-WIDGET-RENDER | RenderModel、UpdateRequest | ClientRead lawful feed、MediaRead | 只用合法快取，已知失權中性；背景時效及 OS 像素待真機 |
| MOD-CLIENT-SESSION | SessionIncarnation、ScopeGate、QueryGeneration | INT-01，Auth 狀態 | 帳號/session/projection/group/epoch/query/request 匹配；重啟不可重用 incarnation |
| MOD-CLIENT-READ | ScopedCache、PageAccumulator、ResourceInvalidation | INT-01/03、ICD list/get/sync | 只存合法投影；每頁去重重驗；錯誤不當新內容；resource/group 失效區分 |
| MOD-CLIENT-WRITE | FixedIntent、ReconcileJournal、FeedbackQueue（擴充） | INT-01/03、UC 結果 | prepare/publish op 各自固定；未知只查原 op；回饋排隊另行重驗；無通用草稿 |
| MOD-CLIENT-TRANSPORT | EnvelopeCodec、BinaryAdapter、VersionGate | INT-02/03 | 驗版本與 Schema；requestId 每傳輸可換；不自動更改 operationId 或 scope |
| MOD-CLIENT-AUTH | SecureSessionAdapter、TokenRefresh | INT-02 | token 不入 operation/receipt/log；換帳/登出通知 session gate；不自判伺服權利 |
| MOD-API | OperationRouter、EnvelopeValidator、ActorBinding、ResultMapper | INT-03/04、UC.<op> | 不控制業務 tx、不接受 client actor；allowlist；在 UC commit 後映射結果 |
| MOD-GROUP-MEM | GroupRules.D、MembershipRules.D、ScopedWriter | INT-06/07、PORT.DATA | 唯一 Group/Membership writer；epoch 不重用；無 nested tx；owner policy 尚未共同確認 |
| MOD-GROUP-INV | InviteRules.D、GenerationControl、SecretIssuer | INT-06/07、PORT.DATA | digest/generation 權威；原子消耗由 UC 協調；秘密發行不跨交易曝露 |
| MOD-GROUP-GOV | TransferRules.D、DissolvePolicy.D | INT-06/07、PORT.DATA | proposal 權威；角色及群狀態只 MEM 寫；永久失效例外 fence 待政策 |
| MOD-CONTENT-POST | PostRules.D、PublishState、ActivityOrderUpdate | INT-06/08、PORT.DATA | Post 唯一寫入；createdAt 不變；撤回單向；擴充回饋透過 UC 協調，不直寫 |
| MOD-CONTENT-HIDE | HideRule.D、RecipientStateWriter | INT-06、PORT.DATA | 只寫本人 hidden；不刪原文；跨重入保留 |
| MOD-MEDIA-PREP | AssetRules.R、AttemptCAS、Verifier、CleanupAdapter | INT-08、PORT.OBJECT/DATA | 不可重用 key；驗證用可信 bytes；不在 tx 做遠端 I/O；cleanup claim/fence |
| MOD-MEDIA-READ | RefIssuer、ReadGuard、StreamAdapter | INT-06/11、PORT.DATA/OBJECT | 每次新 bytes 重驗 parent；只讀生命週期；短效 ref 不等於已授權 |
| MOD-PROJ-QUERY | PolicyFilter、ProjectionAssembler、CursorCodec | INT-06/10、PORT.DATA | 讀取衍生投影；不寫 Post；排序依使用情境；每頁驗權 |
| MOD-AUTHZ-RULE | ScopePolicy.D、RightsPolicy.D、OwnerExceptionPolicy.D | 可信 transaction facts→Decision | 純、預設拒絕；無 DB/網路；不同政策 profile 不暗中合併 |
| MOD-SYNC-STATE | ScopeRevalidation、ResetPlan | INT-07/12、PORT.DATA | 不建立事件平台；draft.1 全 scope reset；resource 細粒度需新版 |
| MOD-RECEIPT | CanonicalIntent.R、ReceiptWriter、TerminalFence.R（候選） | INT-09、PORT.DATA | actor/op 共鍵；效果回執同 tx；查核重新驗權；不保存 bearer |
| MOD-STORE | TxScope、ScopedRepo、ObjectAdapter | PORT.TX/DATA/OBJECT | UC 唯一交易入口；parameterized；禁止任意 SQL、nested commit；不判業務規則 |
| MOD-AUTH-SDK | TokenVerifier、TrustedActorMapper | INT-04 | 驗 issuer/signature/audience/expiry 等；產品失效另查；不可用請求欄位冒充 actor |
| MOD-DRAW-EDITOR | CanvasState、UndoRedo、AccountDraftStore | F001 專屬創作；ShareIntent | 本機帳隔離、成功才清稿；不把一般發布變自動補發；非首版 |
| MOD-INTERACT-COMMENT | FeedbackRules.D、ElementOrdering、RevisionCAS | 擴充 UC.EditFeedback | 同人一份 P；共用權利但不強制跨應用模型；變更競爭不可靜默覆寫 |
| MOD-INTERACT-DECOR | LayerRules.D、BaseRevisionGuard | 擴充 UC.EditDecoration | 原媒體不可修改；layer 權利及隱藏/移除待定；不恢復已遮蔽資訊 |
| MOD-TOPIC-MOOD | PersonalMood.D、GroupInteraction.D、ContributionPolicy.D | 擴充 UC.SaveMood／InteractMood | 三個權威分開；無 Post 依賴；貢獻與歷史讀權分離；日別/貢獻規則未定 |
| MOD-TOPIC-DAILY | ActivityWindow.D、ParticipationRule.D | 擴充 UC.JoinActivityPost | 活動與貼文在同 UC 協調；不引入報名；結束/重發待決 |
| MOD-UPDATE-INSTALL | VersionManifestVerifier、InstallHandoff | 延後；OPS/Release | 不繞過平台；簽署、渠道、復原待 OPS；非首版 |

## 3. SDD｜操作協調規格

共通守衛 G = 可信有效 actor ∧ effectiveGroup ∧ currentMembership(actor,group,epoch) ∧ resourceScopeMatch ∧ policyAllows；Account 操作不套用尚未成立的群資格，改用其專屬守衛。所有 write 具固定原意圖與 operationId，原始 payload 正規化摘要由可信端計算；同一 actor/op 的不同 operationName/參數必拒絕，重試不是新意圖。每個 UC 唯一掌控交易，Store 只供機制，所有 domain/receipt 寫入共用 transaction handle。下表成功效果僅在 commit 後可觀察；失敗不可暗示已提交，timeout 一律未定，重新驗權才披露。各 operation 與 wire Schema 連結見 ICD；@ 為內部或 binary，不新增 wire。

| UC／內部工作 | SRS 來源 | 個別前置條件 | 成功效果及後置條件 | 失敗、例外與重放 | 協作責任（SAD §4.1） |
| --- | --- | --- | --- | --- | --- |
| ListGroups | REQ-GROUP,REQ-AUTH | 可信有效 actor；account cursor | 讀合法群與 current epoch、role；穩定排序及 account query cursor；不授權未知群 | 無業務寫入；過期 cursor/會話拒絕 | MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, PORT.DATA, PORT.TX |
| CreateGroup | REQ-GROUP-CREATE,REQ-OWNER | 有效 actor；新意圖；合法名稱 | Group + fresh owner Membership + Receipt 同交易；群名非 identity | 重放同一效果；不建立第二群；失敗全回滾 | MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| CreateInvite | REQ-INV | G；個人全員邀請政策；有效原意圖 | Invitation + generation + digest + Receipt；秘密只在受權回應 | 未知不另創；期限及重取見 ICD | MOD-GROUP-INV.D, MOD-AUTHZ-RULE, MOD-GROUP-MEM.D, MOD-RECEIPT, PORT.DATA, PORT.TX |
| PreviewInvite | REQ-INV,REQ-PRIVACY | 有效 actor + token；不要求已有群資格 | 只回可用性；驗當前邀請 generation、inviter 和群狀態 | 不消耗、不洩漏群名或成員 | MOD-GROUP-INV.D, MOD-AUTHZ-RULE, PORT.DATA, PORT.TX |
| AcceptInvite | REQ-INV,REQ-GROUP | 有效 actor 明示接受；token 當前可用；重驗 inviter | 非成員：consume + fresh Membership + Receipt 原子；已是成員：保留 epoch、不消耗（候選） | 競爭僅合法勝者；舊 op 不再次消耗；舊 epoch 不重入 | MOD-GROUP-INV.D, MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| RevokeInvite | REQ-INV | G；原邀請者權限（候選）；inviteId 同群 | available→revoked + Receipt；已終態不復活 | 不可藉撤銷取得秘密；權限共同待議 | MOD-GROUP-INV.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| LeaveGroup | REQ-LEAVE,REQ-GOV | G；普通成員；owner 需合法交接/解散 | Membership ended + 相關邀請/提案邏輯失效 + Receipt；不改 Post/Hidden | 舊世代禁止新寫讀；回執不授權 | MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| ProposeTransfer | REQ-OWNER,REQ-GOV | G；當前 owner；target≠actor 且 target current | 綁雙方 epoch/治理版本的新 pending proposal；候選終止舊案；Receipt | 角色不變；不因回應未知重建提案 | MOD-GROUP-GOV.D, MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| AcceptTransfer | REQ-OWNER,REQ-GOV | G；target 本人；pending；雙方 epoch/role/revision 仍有效 | 原子交換 owner/member、治理版本增、提案 accepted、Receipt；epoch 不換 | 任何 guard 失敗不改角色；舊案不能復活 | MOD-GROUP-GOV.D, MOD-GROUP-MEM.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| CancelTransfer | REQ-GOV,REQ-OWNER | G；原 owner；pending 合法案 | proposal cancelled + Receipt；不改角色 | 拒他人案及終態；target decline 未入 wire | MOD-GROUP-GOV.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| DissolveGroup | REQ-GOV,REQ-OWNER,REQ-PRIVACY | G；owner；confirmed=true | 群 dissolved、治理 revision 增；普通權利/邀請/提案失效 + Receipt | 不等同刪媒體/作者全部權利；特殊作者政策待裁決 | MOD-GROUP-GOV.D, MOD-GROUP-MEM.D, MOD-GROUP-INV.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| PrepareMedia | REQ-PHOTO,REQ-RETENTION | G；可信限制檢查；新 prepare op | Media + UploadAttempt + Receipt；綁 immutable key/期效；上傳憑據在交易外安全發行 | prepared 不等於 verified；若憑據丟失不重建 Media | MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| PublishPost | REQ-PHOTO,REQ-RELIABILITY | G；publish op 與 prepare op 不同；本人同群同 epoch；當前 verified attempt 未 claim | Media→attached + Post + Receipt + committed 防重記錄（候選）同交易；原始時間/排序服務端設定 | 提交後才回成功；未知只查原 op；無遠端 I/O 在交易內 | MOD-CONTENT-POST.D, MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| ListGroupPosts | REQ-HISTORY,REQ-SECURITY | G；cursor 綁原查詢範圍 | 按 createdAt/postId 降序、每頁新驗權、filter hidden/withdrawn；合法過期紀錄不給 bytes | 錯群/舊世代 cursor 拒；不承諾靜態完整快照 | MOD-PROJ-QUERY, PORT.TX |
| GetPost | REQ-HISTORY,REQ-PRIVACY | G；post 同群；有效政策允許 | 只回合法 metadata 投影；自然過期與撤回分開 | 通用拒絕不洩漏資源存在 | MOD-PROJ-QUERY, PORT.TX |
| GetMedia | REQ-SECURITY,REQ-RETENTION | G；post/media/variant 同關聯且允許 | 合法可讀時發 opaque ref；過期無 ref；每次取 bytes 再驗權 | 不提供可轉傳永久 URL；不保證回收在途 bytes | MOD-MEDIA-READ, PORT.TX |
| HideForSelf | REQ-HIDE,REQ-SYNC | G；actor 合法可管理的 post | 以 (actor,group,post) 冪等持久 hidden + Receipt | 不改 Post；不清其他人的資料；重入保持 | MOD-CONTENT-HIDE.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| WithdrawPost | REQ-WITHDRAW,REQ-SECURITY | G；作者合法權限；特殊作者入口尚非 wire | Post withdrawn + Receipt；新普通讀拒；另排媒體清理 | 不復活、不保證物理清除；離群作者權利待裁決 | MOD-CONTENT-POST.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| GetActiveGroupFeed | REQ-WIDGET,REQ-WIDGET-VIEW | G；有界 limit | 合法最近活動首屏；首版 lastActivityAt=createdAt；每次驗權 | 空/過期與失權分離；不固定成員數 | MOD-PROJ-QUERY, PORT.TX |
| SyncGroupState | REQ-SYNC,REQ-CACHE | G；合法現行 epoch | draft.1 resetRequired=true；客戶端重拉，不提供細粒度事件 | 清除過期投影，非第二權威；失權通用拒 | MOD-SYNC-STATE, PORT.TX |
| ResolveOperation | REQ-RELIABILITY,REQ-PRIVACY | 有效 actor；原 op/name/scope；僅 CreateGroup/AcceptInvite 允許未知 scope | 查 receipt/fence 的可披露結果；draft.1 只 committed/unknown/retry_same；新候選終止證明見 ICD | 無 receipt≠未提交；不回 bearer 或舊 payload；失權拒新披露 | MOD-RECEIPT, PORT.TX |
| @UploadBytes | REQ-PHOTO,REQ-RETENTION | G；opaque uploadRef 綁當前 attempt；受限 length/digest | 先保留 attempt/lease；交易外寫不可變 key；可信驗證後 CAS verified | 晚到舊 attempt 隔離，不能附著；lease 非 writer fence | MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, PORT.TX, PORT.DATA, PORT.OBJECT |
| @ReadBytes | REQ-SECURITY,REQ-WITHDRAW | 有效 actor + ref；重新查 parent/hidden/epoch/variant | 當下允許才開始受控串流；不信任 storage key 作權利 | 拒新取；已開始的傳輸與外部副本不可回溯保證 | MOD-MEDIA-READ, PORT.TX |
| @CleanupMedia | REQ-RETENTION,REQ-WITHDRAW | 可信 worker；非客戶端；政策允許且不可再附著 | claim 短交易→交易外刪除→可信 absence+writer fence finalize；否則 tombstone 重掃 | 失敗可重試；不把 TTL 當終止證據；不清有效引用 | MOD-MEDIA-PREP.R, PORT.TX, PORT.DATA, PORT.OBJECT |

### 3.1 交易與鎖序候選（BR-01～08）

1. 驗證結構、可信 actor、固定意圖；非交易性預讀只可定位必要帳號、group、邀請/資源，不授權。寫入先以 actor/op 共鍵取得 receipt/fence 序列化權；讀取/worker 不需命令回執鍵。以一致順序取得涉及的帳號 fence（包含 actor、必要 inviter/owner/target）、group、membership 及資源鎖；同類按穩定 ID 排序。若在鎖內發現預讀範圍已改，回滾並重新定位；不得持 group 再倒序補鎖。這是對 PG-01 順序的候選補充，尚未證明多群永久失效/死鎖安全。
2. 交易內取得可信目前狀態並重驗全部必要 guard；domain rules 產生允許的變更，所屬 writer 寫入，回執與業務效果同交易。READ COMMITTED + 明確鎖/constraint 是候選而非隔離級別證明。DB commit 是效果線性化點。拒絕後若需要可信 no-effect，須在同一序列化協議中建立不可逆 seal；普通 rollback/找不到 row 不是證據。
3. 禁止 DB tx 中等待遠端 Auth/Storage I/O；可信 token 預先驗證，交易內驗產品帳號狀態及當前資格。遠端媒體校驗先於附著。必要死鎖/serialization 重試只在確知 rollback 且原意圖不變時由服務端有界處理；無法確知結果改為查核。任何外部 I/O 不得因 DB rollback 宣稱撤銷。
4. 退出、撤回、移交、邀請接受、publish、cleanup 等共享衝突資源的線性化順序決定合法效果。舊成功回應抵達時再經 Client scope gate；已提交的歷史效果不因回應丟棄而消失。刪帳/群主永久失效的受控例外保留 B1、DC-09 及 F001；全帳號 fence 與跨群異步處置須實證，不能假設所有群一次交易。

### 3.2 可信帳號與群組資格（C10-G1，候選）

以既有 Account.state / accountRevision 為產品 fence，不另建第二 Account 權威；MOD-IDENTITY 內的產品帳號生命週期寫入角色是必要責任候選，不新增正式 MOD 或部署。AUTH-SDK 只核身，API 綁定可信 actor；Membership 是角色及有效世代的唯一來源，Group 不另持可獨立修改的 owner。下列細化不替換共同產品政策、GJ-D03 暫行接任方向或 F001 作者權利。

| 權威 | 可信事實／寫入者 | 不能作為替代權威 |
|---|---|---|
| Account | 產品帳號生命週期角色；唯一 issuer+subject 映射、不可重用 accountId、單調 accountRevision | JWT 有效期、email、裝置登出、外部 Auth user 狀態 |
| Group/Membership | MOD-GROUP-MEM；同一群當前 owner 資格與 epoch | 邀請 token、前端選群、治理提案、歷史成員資格 |
| Invitation / TransferProposal | INV / GOV；僅提出受控變更，MEM 唯一寫角色 | 已快取的邀請／提案、通知、舊 generation |
| Post / RecipientState / Media | POST / HIDE / PREP；分別管理原文、本人隱藏、附著及位元 | Feed、回執、object key、已下載內容 |
| Operation guard / detail | RECEIPT；一個 actor/op 終態；可清理明細 | requestId、HTTP 成功、client 自報 digest、逾時 |

定義 `accountOK(a) := a.state=active`；`current(m) := m.endedAt=null`；`ownerOK(g) := card({m | m.group=g ∧ current(m) ∧ m.role=owner ∧ accountOK(m.account)})=1 ∧ card({m | m.group=g ∧ current(m) ∧ m.role=owner})=1`；`effectiveGroup(g) := g.state=active ∧ ownerOK(g)`。普通群操作須同時滿足 effectiveGroup、actor 的 accountOK、當前 membership epoch 及對資源的操作規則。初始入群、建群、帳號管理及 F001 作者專屬入口採各自 guard，不能藉例外提升普通群權。暫時 blocked、裝置登出、token expired 不能被當作永久 owner loss；若產品帳號 blocked，普通授權保守拒絕，是否採不同群可用政策留 HGR-R02 比較。

**帳號事件流程。** 可信生命週期用例以經核對的 eventId、subject、預期 accountRevision 及政策為輸入；排他鎖 Account 後提交狀態、revision++ 與必要事件去重證據，這是 fence 線性化點。永久刪帳意圖先以受控 deleting 停止新權利，最終 deleted 與實體資料清理分開；事件紀錄是邏輯責任，不預定新表。Auth webhook 只有在來源、簽章、重送、順序與對象對照成立後才能消費；未核實訊號不直接觸發永久失效。外部 session 撤銷及逐群治理在 fence commit 之後執行，失敗不回滾 fence。owner 不可用即使 Group row 仍 active，也先拒一般群操作；逐群處置依實際共同政策，不自動解散或選接任者。

**精確鎖序。** UC 對寫入先取得 actor/op guard 鍵（沒有命令 guard 的 worker 直接進入後續層），Account 依 accountId、Group 依 groupId、Membership 依 (groupId,accountId,epoch)、Domain resource 依固定類型與 ID 排序。Account 有效性讀採與 lifecycle 排他寫衝突的鎖；預讀參與者只定位，不授權。取得 Group 鎖後重新讀 owner、inviter、target、epoch、generation 等；集合變更 → rollback → 重取完整集合，禁止持 group 補鎖新 Account。禁止在資源層重新取得 guard；receipt/detail 以已持鍵保存。永久 fence 自身只鎖 Account；逐群後續工作另起交易，遵守相同順序。需證明 PostgreSQL 具體 lock mode 與唯一索引競爭，非隔離級別名稱即可保證。

| 競爭 | 共同序列化邊界 | 必須保持的結果（設計判準） |
|---|---|---|
| fence vs protected write | Account 共享／排他鎖 | fence 先提交則新命令拒絕；命令先取得有效鎖可先提交 |
| owner fence vs ordinary group read | 權威讀取含 ownerOK | fence 後啟動的授權視圖拒絕，不等待群清理 |
| transfer vs owner/target 變更 | 全參與者→Group→Membership/Proposal | 集合不符重取；單一合法角色交接，epoch 不重用 |
| invite accept vs revoke/replace | Group→Invitation generation | 只有合法先勝者；consume + join 同交易 |
| publish vs leave/cleanup | Account→Group→Media/Attempt | 失權先勝拒發布；attach 與 cleanup claim 互斥 |
| restore vs historical revocation | 獨立可信 fence/guard/tombstone 水位 | 未證水位不開放寫／讀權；不可從舊備份復活資格 |

普通讀取在主權威的單一一致視圖內取得授權事實及投影（單 SQL 或經證明的同一讀取 snapshot），授權點不得使用過期 replica、cache 或請求前已開始的 snapshot。讀取若與撤權重疊，可在撤權前授權點線性化；新請求在撤權 commit 後不得讀出舊權。媒體 ref 僅為定位；每個新 bytes 請求重驗當前權利，交易外串流；已送出的位元、在途串流及 OS 舊 frame 不能承諾遠端收回，後續驗收量測實際窗口。

### SDD-V03｜發布跨元件行為
動態協作視圖（數字是發布邏輯順序；上傳驗證在此交易之前）。Storage 線不是公開 bucket 直連承諾；參考 ICD 的 binary adapter。

[歷史閱讀投影（SDD+DDS R1；非現行 R3）](detail-review-R1.html#SDD-V03)

<details><summary>可重現圖形來源（DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.22", nodesep="0.32", ranksep="0.58", fontname="Noto Sans CJK TC"];
node [shape=box, style="rounded,filled", color="#64748b", fillcolor="#eef4fb", fontname="Noto Sans CJK TC", fontsize=11, margin="0.12,0.08"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"Client" [label="ClientWrite\n固定 intent"];
"API" [label="API\n驗身分、格式"];
"UC" [label="UC.PublishPost\n交易唯一協調"];
"Rules" [label="Post.D + Media.R\n純守衛"];
"DB" [label="Tx/ScopedRepo\n原子 commit"];
"Storage" [label="Storage\n交易外驗證"];
"Client" -> "API" [label="1. prepare / publish"];
"API" -> "UC" [label="2. trusted actor"];
"UC" -> "Rules" [label="3. transaction-local facts"];
"UC" -> "DB" [label="4. post + media + receipt"];
"DB" -> "UC" [label="5. committed or unknown"];
"UC" -> "API" [label="6. 結果"];
"API" -> "Client" [label="7. scope gate"];
"Client" -> "Storage" [label="另：受控 binary adapter（實際路徑待定）"];
}
```

</details>

## 4. SDD｜媒體及可靠發布

### 4.1 媒體狀態與雙儲存一致性
### SDD-V01｜媒體嘗試狀態機
UML 狀態機風格。每條箭頭是事件/守衛摘要；rotate 只封存舊 attempt，另建 generation；expired 媒體是讀取投影，非此處刪除完成狀態。

[歷史閱讀投影（SDD+DDS R1；非現行 R3）](detail-review-R1.html#SDD-V01)

<details><summary>可重現圖形來源（DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.22", nodesep="0.32", ranksep="0.58", fontname="Noto Sans CJK TC"];
node [shape=box, style="rounded,filled", color="#64748b", fillcolor="#eef4fb", fontname="Noto Sans CJK TC", fontsize=11, margin="0.12,0.08"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"attached" [label="attached"];
"cleanup_claimed" [label="cleanup_claimed"];
"deleted" [label="deleted"];
"prepared" [label="prepared"];
"retired" [label="retired"];
"upload_pending" [label="upload_pending"];
"verified" [label="verified"];
"prepared" -> "upload_pending" [label="reserve attempt"];
"upload_pending" -> "verified" [label="trusted verify + CAS"];
"verified" -> "attached" [label="atomic post + receipt"];
"prepared" -> "retired" [label="rotate"];
"upload_pending" -> "retired" [label="rotate"];
"verified" -> "retired" [label="policy / no attach"];
"attached" -> "retired" [label="retention/withdraw policy"];
"prepared" -> "cleanup_claimed" [label="policy + unreferenced"];
"upload_pending" -> "cleanup_claimed" [label="policy + no attach"];
"verified" -> "cleanup_claimed" [label="policy + no attach"];
"retired" -> "cleanup_claimed" [label="claim"];
"cleanup_claimed" -> "deleted" [label="absence + writer fence"];
}
```

</details>

| 轉移 | 必要守衛／效果 |
| --- | --- |
| prepared → upload_pending | reserve attempt |
| upload_pending → verified | trusted verify + CAS |
| verified → attached | atomic post + receipt |
| prepared → retired | rotate |
| upload_pending → retired | rotate |
| verified → retired | policy / no attach |
| attached → retired | retention/withdraw policy |
| prepared → cleanup_claimed | policy + unreferenced |
| upload_pending → cleanup_claimed | policy + no attach |
| verified → cleanup_claimed | policy + no attach |
| retired → cleanup_claimed | claim |
| cleanup_claimed → deleted | absence + writer fence |

* 服務端準備交易產生 media/attempt；prepareOperationId 與 publishOperationId 必不同（B2），同一次發布意圖固定 group/epoch/bytes digest。不同 attempt 不得改該內容；恢復只允許明示當次前景意圖、CAS generation 且未附著。verified 的現行 attempt 可直接用於當次發布；非自動補發。
* 驗證由可信 worker 取得實際 bytes 長度、格式及 digest；比較不可變 key/generation；客戶端完成宣稱不可信。只有 current、verified、未 claim 的 asset 能在 PublishPost tx 附著。發布 rollback 不使外部 bytes 消失，後續清理依政策。
* 已附著媒體可因合法自然保留政策退休，但 metadata 仍保留合法紀錄；withdrawn/hidden/失權不能用縮圖或回顧重新展示。清理先 claim、阻止新 attach，再遠端刪除；無可信 writer fence，即使物件暫時不存在也不能 finalize，保留墓碑重掃。已開始串流／已下載副本另有界線。

### 4.2 發布意圖的終止證明（G2 重要缺口）
### SDD-V02｜操作結果終止圍欄狀態機
伺服端單一 actor/op 的耐久終態候選。absent 不代表客戶端已知失敗。write 與 seal 序列化；在途與失權的客戶端認知另見 SDD §4.2。

[歷史閱讀投影（SDD+DDS R1；非現行 R3）](detail-review-R1.html#SDD-V02)

<details><summary>可重現圖形來源（DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.22", nodesep="0.32", ranksep="0.58", fontname="Noto Sans CJK TC"];
node [shape=box, style="rounded,filled", color="#64748b", fillcolor="#eef4fb", fontname="Noto Sans CJK TC", fontsize=11, margin="0.12,0.08"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"absent" [label="absent"];
"committed" [label="committed"];
"sealed_no_effect" [label="sealed_no_effect"];
"absent" -> "committed" [label="write / atomic commit"];
"absent" -> "sealed_no_effect" [label="seal / no prior effect"];
"committed" -> "committed" [label="same op / return existing outcome"];
"sealed_no_effect" -> "sealed_no_effect" [label="late write / reject"];
"sealed_no_effect" -> "sealed_no_effect" [label="seal / same result"];
"committed" -> "committed" [label="seal / return committed"];
}
```

</details>

**建議設計**：採單一耐久 operation ledger 的互斥終態，而非靠超時推斷。邏輯分成 Receipt 明細及 IntentFence；實體可合併一表，不得有兩個獨立終態權威。唯一 actor/op 在所有原命令與 seal 命令之前序列化，利用 DB 唯一約束 + row/鍵鎖（候選，需 PostgreSQL 實證）。若 absent：write 可提交效果及 committed；明示 seal 可在同鍵原子寫 sealed_no_effect。若 write 已在途握鎖，seal 必須等待或回 unknown；write 先提交則 seal 回 committed（僅當前合法可披露結果），seal 先成功則所有晚到、已預約但未持鍵、重試 write 都必拒絕。禁止任何旁路寫。交易 rollback 後不能直接宣布 seal 成功，必須讀回 durable fence。帳號/群已失權時停止呈現及送出，不以權限拒絕冒充 no-effect。

**保存條件**：明細可依政策清除；只要伺服端仍接受舊 operationId 就須保留防重/封存鍵及必要摘要。刪除 terminal fence 只有在已驗證服務端能拒絕所有舊意圖（例如簽發、不可偽造的操作期限且包含已在途處置）的方案下可行；客戶端時間、普通 ID、TTL 不足。跨備份恢復需防回滾終態證據或停止服務（DC-06/10）。本候選不核定保存期限或新 wire。

| 服務端可信證據 | Client 顯示 | 行為 |
|---|---|---|
| 尚未送 PublishPost 且確知無在途 | Cancelled | 明示告知本次失敗；不自動補發；暫存另清理 |
| committed 且 scope 仍合法 | Committed | 獨立合法查詢更新；不拿舊回執當讀取權 |
| durable sealed_no_effect 且無任何晚提交可能 | Cancelled | 使用者明示建立新意圖；新 op；重驗媒體與資格 |
| timeout / missing receipt / retry_same / transport failure after send | Unknown | 只查原 op；不由背景重送一般發布；無權提供新意圖替換 |
| 失權或帳號切換 | Unavailable | 清相應受控分區，不披露原效果；不改伺服歷史 |

同意圖手動重試與新意圖重發有不同語意；draft.1 的 retry_same 不是終止證明，R2 個人方向優先查核而非自動 retry。Journal 只保留 account、原群/epoch、兩階段 op ID、必要指紋及提交階段；不存 bearer 或完整一般發布草稿。F001 畫板專屬草稿仍須跨帳隔離、成功才清除。新版 seal 候選僅對 PublishPost 定義，其他治理/憑據操作需要自己的合法恢復路徑，不自動套用。

## 5. SDD｜讀取、快取與擴充協作

**投影與分頁。** 首版 history 使用 (createdAt,postId) 降序（draft.1），Widget 使用 (lastActivityAt,postId)；PHOTO 首版兩時間相同。以伺服端產生 upperBoundary/lastKey 與 actor/group/epoch/query/version 綁定 opaque cursor；每頁重驗現行權利。若同 timestamp 且新寫入 ID 可能落在已見區間，僅 timestamp 上界不足以排除新插入；候選增獨立單調 publishOrder 水位作 snapshot membership filter，createdAt 排序仍不改 wire；水位必在同一合法查詢邊界捕捉並經並行驗證。不是完整長期 snapshot，撤回/隱藏立刻排除。可重整首屏，不承諾動態 feed 無跳漏；擴充 activityOrder 另採固定窗口＋刷新策略待定。

**提交水位細化（C10-G2 候選）。** Group 新增邏輯 `feedRevision`（只在需更新 feed 的同群序列化交易中遞增）；Post 現有 `publishOrder` 語意精確為不可變 `createdFeedRevision`，`activityOrder` 為後續活動修訂值，非另增兩套欄位。首次頁在合法一致視圖固定 upperRevision；首版 history 以 (createdAt,postId) 降序，條件 publishOrder≤upperRevision，後頁使用嚴格小於 lastKey，逐頁重驗權。普通 sequence 在 commit 前分配不能充當提交水位。首版 lastActivityAt=createdAt；遠期動態上浮的候選以提交 revision 排序並固定水位，變更後可能移出 traversal，refresh 後重新取得；不承諾凍結全歷史或無漏項，且不把活動 revision 排序誤認為已採用 Widget 排序。排序方向、刷新與消費差異見 ICD §5.3，UI 不改。

**Session gate。** `accept(r,c)` 當且僅當可信 transport context 與 account、不可重用 session incarnation、projectionKey、scope、membershipEpoch、queryGeneration、requestId 相符且版本/結構/資源檢查通過。寫入 journal 按原 op 查核，不因 UI 切群更改目的；晚回應不得寫入不相符投影。App 與各 Widget 獨立 context。帳號失效清全帳可控分區；群資格失效清該群；draft.1 NOT_AVAILABLE 的 group scope 保守失效受控群投影並重驗（不宣稱退群），新版 resource granular invalidation 見 ICD。重新登入/換機從權威重建合法持久資料及個人狀態，不復活已清理媒體或舊 epoch。

**回饋（P，非首版）。** UC.EditFeedback 以 actor/post/current epoch + expectedRevision 判定同一回饋；離線隊列保留最小語意意圖與 base revision、固定 op，恢復時重驗父貼文及資格，失權/撤回停止。相同 op 去重；跨裝置 revision conflict 不自動覆寫或改 op（建議取當前合法版本，讓本人解衝突；可交換的 Emoji 重新排序合併另證）。成功新增實質回饋與 Post.activityOrder 更新在同交易，Post 唯一 writer；原 createdAt 不變。無實質變更不升序是候選，刪除/編輯是否升序尚未裁決。Emoji 再點移至尾端是明示 P 方向；單份回饋與附加層不修改原圖。J 仍是留言依附貼文，不得以 P 取代共同 R1。

**心情（P）。** UC.SaveMood 以帳號與 policy day 查個人唯一紀錄；同日更新 revision；日別時區、補登及文字必填未決。可讀日曆時即時引用合法個人紀錄，但群組回饋以 group/moodId 隔離，不複製各群心情。共同貢獻另由受控資格/時間政策決定，不由歷史可見權推導；退出後不新形成貢獻，既有貢獻保留，退出後更新/撤回影響未定。暫不寫死快照結構。

**活動（P）。** 以服務端時間、activity scope、actor、有效 membership guard；候選 [startsAt,endsAt)；Participation + Post + Receipt 在同 tx 成立，活動參與的 Post 不進普通生活集；唯一 current participation。撤回後是否重發、閉幕後是否回饋及成員牆納入需產品裁決；不提前定稿。

**個人設定／回顧（P）。** 逐窩設定持久化由獨立寫入責任持有，SESSION 僅消費，不讓群主管理他人偏好。推薦在既有單體 application 層增專屬 Preference use case/資料 writer（暫無正式 MOD ID），待 SAD 整合；拒絕通知不影響合法觀看。個人綜合回顧與各應用特化檢視消費合法資料，無全域作品庫或公開全域個人牆；小窩綜合回顧延期。

## 6. DDS｜邏輯資料設計與資料字典

資料模型是邏輯規格，不是 SQL DDL。Id/Epoch 為不透明識別（不可猜測不是授權）；Rev 單調修訂值；Seq 為服務端穩定排序值候選；Scope 為 account 或 group+epoch 的判別聯集（不可混用）；PolicyDay 是尚未裁決的使用者日別鍵；Kind 依業務／版本允許類型；PrivateKey 只在受信端使用；EvidenceRef 指可信驗證證據而非任意布林；TypedValue 依事件/設定類型定義，待政策裁決；Instant 服務端 UTC 時間（產品日別另定）；Digest 為可信 SHA-256 或等效；Nat 非負整數（具體限制待規格）；? 表可空；TypedRef 具類型及受控作用域，非可轉傳 bearer。除明示 ? 或狀態條件外必要欄位不得空。logical FK 可用複合鍵／等價約束；所有 FK 包含作用域一致性，不能只靠單一 ID 外鍵。刪除政策待定，不預設級聯刪除歷史。實際 PostgreSQL types/長度/index、遷移與 RLS 留實證；PG-01 九表研究不冒充此完整模型。

### DDS-V01｜核心資料實體關係
ER 邏輯視圖，箭頭由父端到子端，標籤為基數；複合 FK、唯一性及權威以資料字典為準；IntentFence 是新版可靠性候選。

[歷史閱讀投影（SDD+DDS R1；非現行 R3）](detail-review-R1.html#DDS-V01)

<details><summary>可重現圖形來源（DOT）</summary>

```dot
digraph G {
graph [rankdir=TB, bgcolor="white", pad="0.22", nodesep="0.32", ranksep="0.58", fontname="Noto Sans CJK TC"];
node [shape=box, style="rounded,filled", color="#64748b", fillcolor="#eef4fb", fontname="Noto Sans CJK TC", fontsize=11, margin="0.12,0.08"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"Account" [label="Account\nDATA-ACCOUNT"];
"Group" [label="Group\nDATA-GROUP"];
"Membership" [label="Membership\nDATA-MEMBER"];
"Invitation" [label="Invitation\nDATA-INV"];
"TransferProposal" [label="TransferProposal\nDATA-TRANSFER-PROPOSAL"];
"Media" [label="Media\nDATA-MEDIA"];
"UploadAttempt" [label="UploadAttempt\nDATA-MEDIA 的內部子資料候選"];
"Post" [label="Post\nDATA-POST"];
"RecipientState" [label="RecipientState\nDATA-STATE"];
"OperationReceipt" [label="OperationReceipt\nDATA-OP-RECEIPT"];
"IntentFence" [label="IntentFence\nDATA-OP-RECEIPT 內部增量候選"];
"Account" -> "Membership" [label="1 : 0..*"];
"Group" -> "Membership" [label="1 : 0..*"];
"Membership" -> "Invitation" [label="1 : 0..* inviter"];
"Membership" -> "TransferProposal" [label="1 : 0..* owner/target（各角色）"];
"Membership" -> "Media" [label="1 : 0..* creator"];
"Media" -> "UploadAttempt" [label="1 : 0..*"];
"Group" -> "Post" [label="1 : 0..*"];
"Account" -> "Post" [label="1 : 0..* author"];
"Media" -> "Post" [label="1 : 0..1（PHOTO）"];
"Post" -> "RecipientState" [label="1 : 0..*"];
"Account" -> "RecipientState" [label="1 : 0..*"];
"Account" -> "OperationReceipt" [label="1 : 0..*"];
"OperationReceipt" -> "IntentFence" [label="0..1 : 1（提交與封存共鍵）"];
}
```

</details>

### DDS-V02｜擴充資料及群組隔離
P 方向候選，未共同採用；心情與 Post 無關聯線；群組貢獻與個人紀錄不互相冒充權威。

[歷史閱讀投影（SDD+DDS R1；非現行 R3）](detail-review-R1.html#DDS-V02)

<details><summary>可重現圖形來源（DOT）</summary>

```dot
digraph G {
graph [rankdir=TB, bgcolor="white", pad="0.22", nodesep="0.32", ranksep="0.58", fontname="Noto Sans CJK TC"];
node [shape=box, style="rounded,filled", color="#64748b", fillcolor="#eef4fb", fontname="Noto Sans CJK TC", fontsize=11, margin="0.12,0.08"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"Account" [label="Account"];
"Group" [label="Group"];
"Post" [label="Post"];
"Feedback" [label="Feedback"];
"FeedbackElement" [label="FeedbackElement"];
"Decoration" [label="Decoration"];
"MoodRecord" [label="MoodRecord"];
"MoodInteraction" [label="MoodInteraction"];
"MoodContribution" [label="MoodContribution"];
"Activity" [label="Activity"];
"Participation" [label="Participation"];
"GroupPreference" [label="GroupPreference"];
"Group" -> "Post" [label="1 : 0..*"];
"Account" -> "Post" [label="1 : 0..* author"];
"Post" -> "Feedback" [label="1 : 0..*"];
"Feedback" -> "FeedbackElement" [label="1 : 0..*"];
"Post" -> "Decoration" [label="1 : 0..*"];
"Account" -> "MoodRecord" [label="1 : 0..*"];
"MoodRecord" -> "MoodInteraction" [label="1 : 0..*"];
"Group" -> "MoodInteraction" [label="1 : 0..*"];
"Group" -> "MoodContribution" [label="1 : 0..*"];
"Group" -> "Activity" [label="1 : 0..*"];
"Activity" -> "Participation" [label="1 : 0..*"];
"Post" -> "Participation" [label="1 : 0..1（候選）"];
"Account" -> "GroupPreference" [label="1 : 0..*"];
"Group" -> "GroupPreference" [label="1 : 0..*"];
}
```

</details>

| 邏輯實體 | 來源識別／候選 | 唯一維護責任 | 欄位及鍵（邏輯型別） | 必要不變量 | 效力／範圍 |
| --- | --- | --- | --- | --- | --- |
| Account | DATA-ACCOUNT | 身分生命週期（MOD-IDENTITY 內待配置的寫入責任；Auth SDK 只核身） | accountId: Id PK; authIssuer: Text; authSubject: Text; state: active/blocked/deleting/deleted; accountRevision: Rev; displayName: Text | UQ(issuer,subject)；外部身分映射不等於產品刪帳；失效 fence 先阻止新權利；產品刪帳另待政策 | 核心/刪帳擴充 |
| Group | DATA-GROUP | MOD-GROUP-MEM | groupId: Id PK; name: Text; state: active/dissolved; governanceRevision: Rev; createdAt: Instant | 有效狀態另須帳號及群主資格；無合法群主時停止一般操作候選；不可直接硬刪歷史 | 核心 |
| Membership | DATA-MEMBER | MOD-GROUP-MEM | groupId: Id FK; accountId: Id FK; epoch: Epoch; role: owner/member; joinedAt: Instant; endedAt: Instant?; PK(groupId,accountId,epoch) | 同對(group,account)最多一 current；epoch 永不重用；群主唯一依 P 政策；角色移交不換 epoch；歷史資格非授權 | 核心 |
| Invitation | DATA-INV | MOD-GROUP-INV | inviteId: Id PK; groupId: Id; inviterId: Id; inviterEpoch: Epoch; generation: Rev; tokenDigest: Digest; state: available/consumed/revoked/expired; expiresAt: Instant?; consumedBy: Id?; consumedAt: Instant? | FK(group,inviter,epoch)；tokenDigest 唯一；generation 只增；一次性消耗與入群同交易；期限 null 僅舊 fixture，產品政策未定 | 核心政策待共同裁決 |
| TransferProposal | DATA-TRANSFER-PROPOSAL | MOD-GROUP-GOV | proposalId: Id PK; groupId: Id; ownerId/ownerEpoch; targetId/targetEpoch; governanceRevision: Rev; state: pending/accepted/cancelled/invalidated/expired; expiresAt: Instant? | 兩組複合 FK 到同群 Membership；owner≠target；pending 至多一候選；終態不重開 | 核心治理候選 |
| Media | DATA-MEDIA | MOD-MEDIA-PREP | mediaId: Id PK; groupId: Id; creatorId: Id; creatorEpoch: Epoch; kind: Kind; contentType: Text; expectedBytes: Nat; expectedDigest: Digest; currentGeneration: Rev; state: prepared/verified/attached/retired | creator 複合 FK；只允許當前 verified attempt 附著；同一 PHOTO 最多一 Post；媒體退休不等於物理刪除 | 核心 |
| UploadAttempt | DATA-MEDIA 的內部子資料候選 | MOD-MEDIA-PREP | mediaId: Id FK; generation: Rev; PK(mediaId,generation); objectKey: PrivateKey UQ; state: prepared/upload_pending/verified/attached/retired/cleanup_claimed/deleted; leaseUntil: Instant?; trustedDigest: Digest?; cleanupClaim: Id?; writerFence: EvidenceRef? | 不可覆寫 key；verified 僅可信校驗；當前 generation CAS；清理 claim 先於刪除；未證 writer fence 保留墓碑及重掃 | 核心技術候選 |
| Post | DATA-POST | MOD-CONTENT-POST | postId: Id PK; groupId: Id FK; authorId: Id FK; authorEpoch: Epoch（候選溯源）; mediaId: Id FK; kind: Kind; createdAt: Instant; publishOrder: Seq（候選）; activityOrder: Seq?（擴充候選）; lastActivityAt: Instant; revision: Rev; state: valid/withdrawn | 同群複合 FK；首版 mediaId UNIQUE；author 來自可信 actor；createdAt 不變；撤回不可逆；離群不改狀態；活動排序擴充另定 | 核心 PHOTO |
| RecipientState | DATA-STATE | MOD-CONTENT-HIDE | accountId: Id FK; groupId: Id; postId: Id; hiddenAt: Instant; PK(accountId,groupId,postId) | FK(groupId,postId)；不含 epoch；本人專屬；不影響 Post 或其他帳號 | 核心 P |
| OperationReceipt | DATA-OP-RECEIPT | MOD-RECEIPT | actorId: Id; operationId: Id; PK(actorId,operationId); operationName: Text; intentDigest: Digest; originalScope: Scope; outcome: committed; resultRef: OpaqueRef?; committedAt: Instant | 與業務效果同交易；結果再驗權；不保存 bearer；摘要不得由外部聲稱；詳細回執清除不等於防重放失效 | 核心 |
| IntentFence | DATA-OP-RECEIPT 內部增量候選 | MOD-RECEIPT | actorId: Id; operationId: Id; PK(actorId,operationId); operationName: Text; intentDigest: Digest?; originalScope: Scope; terminal: committed/sealed_no_effect; terminalAt: Instant | 與 receipt 共用同一序列化鍵；每次寫入先確認；不可同時 committed/sealed；sealed 禁止所有晚到原命令；保留或可信服務端期限待裁決 | CANDIDATE_ONLY：未入 draft.1、未形成現行 wire operation 或實作 |
| Feedback | DATA 候選（不新增正式 NSD ID） | MOD-INTERACT-COMMENT | feedbackId: Id PK; groupId: Id; postId: Id; authorId: Id; revision: Rev; state: active/withdrawn; updatedAt: Instant | P 模式 UQ current(post,author)；FK(group,post)；元素不作獨立留言；J 模式仍需保留父貼文留言差異；並行採 CAS 候選 | 擴充 P |
| FeedbackElement | Feedback 子資料候選 | MOD-INTERACT-COMMENT（註記由 MOD-INTERACT-DECOR 維護自身資料） | feedbackId: Id FK; elementId: Id; kind: text/emoji/drawing/media; orderKey: Seq; payloadRef: TypedRef; PK(feedbackId,elementId) | 同回饋順序唯一；Emoji 重點移尾；媒體不得一律去重；原圖不修改；內容容量未定 | 擴充 P |
| Decoration | 獨立附加層候選 | MOD-INTERACT-DECOR | decorationId: Id PK; groupId: Id; postId: Id; authorId: Id; baseMediaRevision: Rev; layerRef: TypedRef; revision: Rev; state: active/withdrawn | 父貼文與原媒體關係重驗；與發布前遮蔽分離；是否與 Feedback 元素關聯待共同裁決，不重複擁有 layer | 擴充 |
| MoodRecord | 獨立心情紀錄候選 | MOD-TOPIC-MOOD 個人紀錄責任 | moodId: Id PK; accountId: Id FK; dayKey: PolicyDay; emoji: Text; text: Text?; revision: Rev; state: active/withdrawn | UQ(accountId,dayKey)；dayKey 定義待政策；不依 Post；跨窩即時引用、讀取仍驗權；私人無群使用未定 | 擴充 P |
| MoodInteraction | 小窩心情互動候選 | MOD-TOPIC-MOOD 群組互動責任 | interactionId: Id PK; groupId: Id; moodId: Id FK; actorId: Id; actorEpoch: Epoch; payload: TypedRef; revision: Rev; state: active/withdrawn | 互動綁群；不可跨群消費；不套用生活集的一人一份或共同 R1 既有留言規則；待共同裁決 | 擴充 P |
| MoodContribution | 共同貢獻紀錄候選 | MOD-TOPIC-MOOD 群組貢獻責任（與個人紀錄分開） | contributionId: Id PK; groupId: Id; accountId: Id; eligibilityRef: TypedRef; dayKey: PolicyDay; valueRef: TypedRef; state: eligible/retained/withdrawn | 獨立貢獻權威；不從歷史讀權推出；何時形成、退出後更新/刪除、快照/值內容待決，不能先固定唯一鍵 | 擴充 P，部分設計 |
| Activity | 活動候選 | MOD-TOPIC-DAILY | activityId: Id PK; groupId: Id; initiatorKind: system/member; initiatorId: Id?; prompt: Text; startsAt: Instant; endsAt: Instant; state: scheduled/open/closed/withdrawn | endsAt=startsAt+24h P；採服務端時間，區間 [start,end) 候選；發起權未定；閉幕不等於刪內容 | 擴充 P |
| Participation | 活動參與候選 | MOD-TOPIC-DAILY | activityId: Id; groupId: Id; accountId: Id; postId: Id; state: current/withdrawn; revision: Rev; 參與識別: Id | FK(activity,group), FK(post,group), author 相符；同活動同人最多一 current；重發規則未決；活動貼文排除普通 feed | 擴充 P |
| GroupPreference | 個人設定候選 | 持久偏好寫入責任（SAD 缺口 REQ-PREF；建議 MOD-CLIENT-SESSION 只消費，不是權威） | accountId: Id; groupId: Id; eventKey: Text; channel: notification/unread; policyValue: TypedValue; revision: Rev; PK(accountId,groupId,eventKey,channel) | owner=actor；讀寫重驗群資格；設定不能授權；同帳換機恢復合法設定；重入預設/繼承政策未定 | 擴充 P，責任待 SAD 回饋 |

### 6.1 其他資料類別（不得誤建為業務主表）

| 資料 | 維護與作用域 | 約束 |
| --- | --- | --- |
| ProjectionContext / DATA-PROJECTION-CTX | MOD-CLIENT-SESSION；帳號/session/projection/group/epoch/query/request | 本機暫態、重啟防碰撞；不授權 |
| ScopedCursor / DATA-CURSOR | MOD-PROJ-QUERY；server opaque、actor/scope/query/version/upperBoundary/lastKey/expiry | 不必持久化表；簽章/驗證待實作 |
| Feed / DATA-FEED | MOD-PROJ-QUERY；合法 Post 及其活動時間 | 衍生；不能獨立改寫貼文 |
| Media access ref | MOD-MEDIA-READ；actor/group/epoch/post/media/variant/expiry | 非公開 URL；不授權下次新讀；不入 log/receipt |
| WidgetBinding / Local cache | MOD-WIDGET-BIND / CLIENT-READ；account+instance/scope | 裝置狀態與受控快取，不保證 OS 位置跨機 |
| Publication journal / DrawDraft | MOD-CLIENT-WRITE / DRAW-EDITOR；account partition | 一般發布最小查核資訊，F001 草稿保留專屬契約；不跨帳 |
| 情緒瓶／成員牆／回顧 | 各領域權威輸入的合法投影 | 不建立永久通用作品權威；快照政策尚未定 |

### 6.1.1 C10-G1/G2 資料細化（既有 20 個邏輯實體，不增加主表清冊）

| 既有資料權威 | 細化的必要欄位／語意 | 生命週期及一致性 |
|---|---|---|
| Account | accountRevision 是 fenceRevision 的既有欄位語意；外部 issuer+subject 不可冒用舊 accountId | active/blocked/deleting/deleted；可信 eventId 去重與單調 revision 證據，清理與 fence 分離 |
| Group / Membership | Group.feedRevision: Seq（候選）；owner 由 current Membership 推導，epoch 不重用 | 初始 owner、角色交接與群狀態同交易；唯一 owner 只限制有效群；owner fence 後 effectiveGroup=false，不強迫背景清理同交易 |
| Post | publishOrder=createdFeedRevision；activityOrder=lastActivityRevision（後續候選），createdAt immutable | revision 水位與 Post 效果同 commit；撤回不復活；authorEpoch 僅溯源，不授權 |
| Media / UploadAttempt | expectedDigest/bytes/type 固定；generation CAS；writerFence: EvidenceRef?；objectKey 永不重用 | 舊 attempt 即使遠端晚到也不得 verified/attached；真 writer 終止未證則保留隔離 tombstone，不能 finalize deleted |
| OperationReceipt + IntentFence | 統一 OperationGuard 邏輯角色：actor/op 唯一、原 scope、operationName、contractVersion、canonicalizationVersion、trusted intentDigest、terminal、terminalAt；OperationDetail 為現有 resultRef 等明細 | 終態只有 committed 或 sealed_no_effect（後者下一版候選），互斥且不可逆；detail 可依政策清理，guard 只有在能拒絕所有舊意圖時才可回收。兩個邏輯記錄共享同鍵，不得各自聲稱終態；非新增兩表 |

Canonical intent 由服務端依版本正規化全部業務參數、actor、原 scope、binary digest 後計算，排除 requestId、token、傳輸時間。重送依已保存 canonicalizationVersion 比對；版本／名稱／參數／epoch 不同即衝突。以可信 guard 結果知識分離資源可見性；不得因 detail 消失刪防重。跨 DB/Storage restore 需要不可倒退的獨立可信證據；具體存放、RPO/RTO 及遷移留 G4，未證時維持隔離。

### 6.2 約束落點與交易保障

| SRS 規則 | DDS/SDD 落點 | 驗證要求（非已實現） |
| --- | --- | --- |
| BR-01 | 可信 transaction facts、複合 FK、AUTHZ-RULE，帳號 fence + scope | 跨帳/群/epoch/父關聯負例；特殊作者 policy 獨立 |
| BR-02 | Membership partial UQ(group,account) WHERE endedAt IS NULL | 兩連線 AcceptInvite 競爭 |
| BR-03 | 群鎖＋至多一 current owner 唯一約束＋至少一有效 owner 交易末檢驗（P） | 轉移/解散/永久失效；不可只驗單一 index |
| BR-04 | 不可重用 epoch key，歷史保留及權威世代重驗 | 退出/重入、晚回應、舊 op |
| BR-05 | RecipientState 複合 PK；writer 不改 Post | 跨裝置重入、本人與其他人差異 |
| BR-06 | Post state＋Media/variant＋RecipientState + 現行 scope | 撤回/過期/隱藏、ref 直取、在途界線 |
| BR-07/08 | 同 actor/op 鍵序列化及 durable seal；查核不授權 | write-vs-seal、rollback、晚到、回執清除/恢復 |
| BR-09 | MoodRecord UQ(account,dayKey)，MoodInteraction group 隔離 | 日別政策及跨群互動，非首版 |
| BR-10 | Participation current UQ(activity,actor)，Post/Activity group FK | 截止競爭、撤回後重發待決 |
| BR-11 | Feedback current UQ(post,actor)，Decoration 原圖不可改 | 跨機 CAS、元素移尾，P 未共同採用 |
| BR-12 | Post immutable createdAt，UC 提交時更新 activityOrder | 相同時間/併發回饋、分頁漂移 |
| BR-13 | FeedbackQueue fixed op/baseRevision，送出重驗 | 離線失權、父貼文撤回、CAS conflict |
| BR-14 | SessionIncarnation + projection key + query/request context | 換帳、程序重啟、Widget 獨立 |
| BR-15 | GroupPreference 本人權威；MoodContribution 獨立；回顧合法投影 | 重入設定、貢獻/歷史讀權反例 |

### 6.3 保存、刪除與復原

| 事件 | 即時效果 | 後續處理 |
|---|---|---|
| 本人隱藏 | 本人投影失效；原文不變 | 跨機／重入保留個人狀態 |
| 離群 | 舊 epoch 不再授權；原文不自動撤回 | 清 App 可控群分區；歷史資格不可讀權 |
| 撤回 | 新普通媒體/內容讀拒絕 | 媒體清理獨立，外部副本不保證回收 |
| 自然過期 | 依政策合法紀錄可保留，媒體不可讀 | 變體保留期/降質未決，禁止藉衍生圖恢復撤回 |
| 解散 | 停普通群權利 | 既有 F001 作者專屬權利保留待共同整合；非物理刪除 |
| 刪帳/永久失效 | 先停止新權利，F001 作者撤回義務保留 | 多群治理、作者入口、備份政策及刪除可恢復作業待設計 |
| 服務復原 | 在可信權利/防重/邀請消耗水位未確認前隔離 | 不恢復舊 bearer、失權世代及撤回；DB/Storage 對帳，OPS 深化 |

### 6.4 C10-G3 R1｜遠期資料權威、基數與協作不變量
本節細化 DM-D01～11 的個人方向及 SRS R4 已有需求，不增正式 REQ/DATA/MOD ID、SQL 或 wire。下列名稱為候選邏輯記錄。Instant 是服務端 UTC，PolicyDay 由待裁決時區規則決定；同一日鍵規則未確定前不開放正式寫入。共用帳號與群組 fence、OperationSlot 及唯一鎖序依 NSD G1/G2 R3 §3；任何需跨群寫入先完整收集帳號及群組集合、排序鎖定並重驗，改變則 rollback/replan，不在持群鎖時補帳號鎖。

| 候選記錄／主要 writer | 關鍵欄位、鍵與關係 | 生命週期與不變量 |
|---|---|---|
| MoodRecord／個人心情 | PK(accountId,policyDay); moodId 唯一；emotionCode, text?, revision, lifecycle, updatedAt；owner=actor | 一人一天最多一筆；發布/修訂需服務端確認；個人紀錄不含 groupId；是否補登、文字必填、無窩私密保存及刪除待政策 |
| MoodGroupInteraction／群互動 | PK(groupId,moodId,actorId)（一份互動為候選，非 DM 強制）；scope epoch 供操作驗證；revision, elements | 必須同窩、合法 MoodRecord 引用及實際互動權；即時引用可令舊留言語境變動，不為每次心情修改生成共同歷史版本；R1 心情留言未共同採用 |
| MoodContribution／小窩貢獻 | PK(groupId,accountId,policyDay); moodId, creditedEpoch, emotionCodeSnapshot, creditedAt, sourceRevision, lifecycle；不複製心情文字 | 推薦有效參與時建立/更新最小統計事實；離群保留已成立貢獻、退出後個人編輯不回寫；重入不重複計數。入群前是否計入、同日重入是否重取快照、撤回/刪帳影響及日界待共同裁決；未核可前不生成真實統計。 |
| Activity／活動 | PK(activityId); groupId; startsAt, endsAt, lifecycle, topic, origin; endsAt=startsAt+24h（候選以服務端時間） | 只於 active 且 startsAt<=serverNow<endsAt 接受新參與；發起權、修改與終止後互動未定，拒絕未核准動作。 |
| ActivityParticipation／參與槽 | PK(activityId,accountId); groupId; postId? UNIQUE; originEpoch; lifecycle; FK(activityId,groupId), FK(postId,groupId)；Post 的發表 scope ordinary / activity(activityId) | 與 Post 同一交易提交；無另行簽到，只有有效提交形成參與；撤回後保留 slot tombstone，推薦不允許再發直至政策明確（另一方案以同槽新 generation 替代且保留舊 tombstone）；禁止跨窩、重複有效作品及一般生活集混排。 |
| Feedback／生活集回饋 | PK(groupId,postId,actorId); feedbackId UNIQUE; revision, lifecycle；元素 PK(feedbackId,elementId)；position unique per current revision；Emoji identity 在該回饋中唯一；畫作/文字元素按各自 identity | 同一人一份可編輯，重點 Emoji 移至尾端；不強制其他元素去重；無 second-level reply；附加層與原媒體分離。舊 draft.1 Comment 不遷移或改義；多筆舊留言如何轉換仍待採用及 migration 策略。 |
| RecipientPreference／接收偏好 | PK(accountId,groupId); revision, notificationPolicy, unreadPolicy（具名事件 allowlist，預設/值域待裁決） | 本人專屬 writer，群主不可覆寫；退出 dormant，不可通知或授權；重入時恢復與否待政策，安全預設不自動投遞；合法跨機設定恢復；OS 權限與服務偏好皆須允許。 |
| ReviewProjection／回顧 | 非權威；query scope + policy/window + sourceRevision/recoveryEpoch；結果可重建 | 個人綜合回顧僅本人合法資料；小窩情緒瓶用有效貢獻；小窩綜合回顧延期。回顧/快取不得超越現行來源權利或復活 tombstone。 |

**心情與貢獻的選項：**A 即時以 MoodRecord 重算所有群統計（退出後修改會改寫歷史，拒絕）；B 每群每人每日最小貢獻事實，在有效參與期間按核可規則更新，離群凍結（推薦，需處理刪帳/撤回）；C 每次心情修改保存完整版本（無歷史版本需求，成本及隱私較高，不推薦）。發布 MoodRecord 不等於形成每群貢獻；個人寫入與群貢獻計算可分開，群貢獻候選若非同交易完成須透過持久意圖/工作紀錄和可重入處理，於處理時重驗資格及來源版本；禁止事後根據目前 membership 推定過去已成立貢獻。需要歷史時序語意前先選定當時資格證據與貢獻提交線性化點。資料刪除政策可以撤銷貢獻/互動可見性；凍結不代表永久不可刪。合法歷史觀看與群貢獻集合不可互推。

**活動提交：**交易外驗可信 actor→OperationSlot→按 G1 順序取得 Account／Group／Membership／Domain locks 並重驗 fence/group/epoch→在同一交易驗活動 scope、服務端有效時窗與參與槽→建立 Post/attach 已驗媒體/占用 slot/Guard/Detail 同 commit；結束時窗是服務端鎖內接受線性化時點候選，不宣稱真 DB 時間語意已驗。若鎖內接受時點已過期則拒絕新提交；已成功回執重放不重新建立。發布未知走 G2 Resolve，已知未提交才允許使用者重新意圖。

**回饋提交：**命令攜帶 parent、actor scope、operationId、expectedRevision 及確定的元素變更意圖。相同 operationId 重試由 Guard 去重；新意圖對舊 revision 回 conflict/unknown 分離，重取合法內容後由使用者確認或經證明的可交換元素操作才可 rebase；不得靜默以晚到整份資料覆蓋新裝置內容。相同 Emoji 在同份回饋內再點移至末位；如已在末位且資料無差異為 no-op。新增/實質編輯是否觸發上升：推薦實質新回饋或新增表達才更新 `lastActivityAt/activityOrder`，純調序、no-op、刪除不 bump；仍待 DM-D11 政策裁決。原發布時間不變。離線 queue 僅允許獲選定的回饋意圖，綁 account/group/epoch/parent/base revision，重連後重驗；失權／父文撤回即停止並清理，不重播到新 epoch。普通貼文/心情已知失敗不自動補發；F001 專屬畫板草稿保留。

**投影：**history 用不可變 createdOrder 及插入上界；活動排序用動態 activityOrder，refresh/dedupe，不承諾跨頁完整靜態快照；投影分普通生活集、活動頁、成員牆、心情日曆、情緒瓶及 Widget，不以通用作品庫統一。所有受保護查詢依 G1 當前 fence/資格、來源 lifecycle/本人狀態、G2 reset generation 消費；Widget 不因 App 選群或未讀偏好改變綁定。

## 7. 需求覆蓋與詳細設計深度

下表逐需求承接 SAD 分派。標記「已具候選」只表示本文件/ICD 有設計段落；不表示實作或共同核可。探索/延期不創造新元件。品質與價值必須另由 UI/V&V/OPS 承接。

| 需求 | SAD 配置（原樣） | 設計位置 | 深度／剩餘 |
| --- | --- | --- | --- |
| REQ-AUTH | MOD-CLIENT-AUTH, MOD-AUTH-SDK, MOD-API, MOD-CLIENT-SESSION | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-GROUP | MOD-APP-NAV, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-CLIENT-SESSION | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-GROUP-CREATE | MOD-GROUP-MEM, MOD-RECEIPT, MOD-STORE, MOD-APP-NAV | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-INV | MOD-GROUP-INV, MOD-GROUP-MEM, MOD-AUTHZ-RULE, MOD-APP-NAV | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-GOV | MOD-GROUP-GOV, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-AUTHZ-RULE | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-LEAVE | MOD-GROUP-MEM, MOD-AUTHZ-RULE, MOD-SYNC-STATE, MOD-CLIENT-SESSION | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-OWNER | MOD-GROUP-GOV, MOD-GROUP-MEM, MOD-RECEIPT | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-HISTORY | MOD-PROJ-QUERY, MOD-AUTHZ-RULE, MOD-MEDIA-READ, MOD-CONTENT-HIDE, MOD-CLIENT-READ | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-PRIVACY | MOD-AUTHZ-RULE, MOD-GROUP-MEM, MOD-CONTENT-POST, MOD-CONTENT-HIDE, MOD-MEDIA-READ, MOD-CLIENT-SESSION | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-HIDE | MOD-CONTENT-HIDE, MOD-PROJ-QUERY, MOD-SYNC-STATE, MOD-CLIENT-READ | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-WITHDRAW | MOD-CONTENT-POST, MOD-AUTHZ-RULE, MOD-MEDIA-READ, MOD-PROJ-QUERY | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-ACCOUNT | MOD-IDENTITY, MOD-CONTENT-POST, MOD-AUTHZ-RULE, MOD-SYNC-STATE | §3.1、§6.3；ICD §5 | 既有 F001 義務保留；通用刪帳及作者權限未決 |
| REQ-SECURITY | MOD-AUTH-SDK, MOD-AUTHZ-RULE, MOD-STORE, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-CLIENT-SESSION | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-PHOTO | MOD-APP-SHARE, MOD-CLIENT-WRITE, MOD-CONTENT-POST, MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-RECEIPT | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-RELIABILITY | MOD-CLIENT-WRITE, MOD-RECEIPT, MOD-CONTENT-POST, MOD-STORE | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-RETENTION | MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-CONTENT-POST, MOD-STORE | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-MEDIA | MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-CONTENT-POST | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-DRAW-POST | MOD-DRAW-EDITOR, MOD-APP-SHARE, MOD-CONTENT-POST, MOD-MEDIA-PREP | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-DRAW-REPLY | MOD-DRAW-EDITOR, MOD-INTERACT-COMMENT, MOD-MEDIA-PREP, MOD-AUTHZ-RULE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-TOOLS | MOD-DRAW-EDITOR | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-DRAFT | MOD-DRAW-EDITOR, MOD-CLIENT-WRITE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-COMMENT | MOD-INTERACT-COMMENT, MOD-PROJ-QUERY, MOD-CONTENT-POST, MOD-CLIENT-WRITE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-DECOR | MOD-INTERACT-DECOR, MOD-MEDIA-READ, MOD-APP-VIEW | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-DECOR-ACTOR | MOD-INTERACT-DECOR, MOD-AUTHZ-RULE, MOD-CONTENT-POST | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-MOOD | MOD-TOPIC-MOOD, MOD-PROJ-QUERY, MOD-AUTHZ-RULE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-TOPIC | MOD-TOPIC-DAILY, MOD-CONTENT-POST, MOD-PROJ-QUERY | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-SUG | MOD-TOPIC-DAILY, MOD-APP-VIEW | SRS/後續 UI 與 ICD | 僅保留意見入口需求；未定資料/交換 |
| REQ-AUTHOR | MOD-PROJ-QUERY, MOD-GROUP-MEM, MOD-AUTHZ-RULE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-GAME | 不分派 | 保留 SRS/SAD 範圍 | 探索/延期；不作首版前置 |
| REQ-SPACE | 不分派 | 保留 SRS/SAD 範圍 | 探索/延期；不作首版前置 |
| REQ-LIVE-DRAW | 不分派 | 保留 SRS/SAD 範圍 | 探索/延期；不作首版前置 |
| REQ-WIDGET | MOD-WIDGET-BIND, MOD-WIDGET-RENDER, MOD-CLIENT-READ, MOD-PROJ-QUERY | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-WIDGET-SET | MOD-WIDGET-BIND, MOD-CLIENT-SESSION | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-WIDGET-VIEW | MOD-WIDGET-RENDER, MOD-CLIENT-READ, MOD-PROJ-QUERY, MOD-MEDIA-READ | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-SYNC | MOD-SYNC-STATE, MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-CLIENT-WRITE, MOD-CONTENT-HIDE | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-CACHE | MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-SYNC-STATE | §2、§3、§6；ICD §2–4 | 具核心候選；政策/真實實證未完成 |
| REQ-UX | MOD-APP-NAV, MOD-APP-SHARE, MOD-APP-VIEW, MOD-WIDGET-RENDER | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-SETTINGS | MOD-APP-NAV, MOD-WIDGET-BIND, MOD-CLIENT-SESSION | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-VALUE | MOD-APP, MOD-WIDGET | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-SPEED | MOD-PLATFORM, MOD-PROJ-QUERY, MOD-MEDIA-PREP, MOD-CLIENT-READ, MOD-WIDGET-RENDER | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-COMPAT | MOD-API, MOD-CLIENT-TRANSPORT, MOD-PLATFORM, MOD-UPDATE-INSTALL | §2、§5；另由 UI/V&V/OPS | 部分設計；UI/V&V/OPS 缺證或細節 |
| REQ-UPDATE | MOD-UPDATE-INSTALL, MOD-PLATFORM | 保留 SRS/SAD 範圍 | 探索/延期；不作首版前置 |
| REQ-MOOD-HISTORY | MOD-TOPIC-MOOD, MOD-PROJ-QUERY | §5、§6；ICD §5 | 獨立貢獻候選；統計/修改/撤回政策待議 |
| REQ-REVIEW | MOD-PROJ-QUERY, MOD-AUTHZ-RULE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-PREF | MOD-CLIENT-SESSION, MOD-APP-NAV | §5、§6；ICD §5 | 資料規格候選；候選 writer 由 SAD R7 §12 配置於 MOD-SYNC-STATE 的獨立本人偏好責任 |
| REQ-FEED-ACTIVITY | MOD-CONTENT-POST, MOD-INTERACT-COMMENT, MOD-PROJ-QUERY | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-FEEDBACK-DELIVERY | MOD-CLIENT-WRITE, MOD-INTERACT-COMMENT, MOD-RECEIPT, MOD-AUTHZ-RULE | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |
| REQ-APPLICATION-BOUNDARY | MOD-GROUP, MOD-CONTENT, MOD-TOPIC, MOD-INTERACTION | §5、§6；ICD §5 | 擴充部分候選，未共同採用 |

## 8. 來源、模型驗證與待整合責任

**R4 接續（2026-12-13）。** C10-G1／G2 來源為 NSD v34 LA-C08～10、B1/B2、AR-02、draft.1 及[C10-G1/G2 R2 研究原件](nsd/c10-g1-g2-r2.md)（另存的完整 NSD 候選副本，未原位修改 NSD；內容由本文件及 ICD 原位承接，副本只保留來源）。§3.2、§5、§6.1.1 是 R4 歷史細化候選；G1/G2 R3 及本版 §11 統一現行差異。下表為前版歷史設計／有限模型證據，未重跑，不涵蓋新增 Account lock、提交水位、版本化恢復及真實平台。驗證義務沿既有 VV-AUTH-001、VV-GOV-001、VV-OWNER-001、VV-MEDIA-002、VV-OP-001/002、VV-OP-003（候選限定）、VV-SYNC-001、VV-Q09；新增候選判準不自動算現行 draft.1 測例或 PASS。

| 檢查 | 本輪結果 |
| --- | --- |
| SRS/SAD 需求 ID 交叉比對 | 48/48，配置保留，不是語意充分性 |
| 具體元件識別 | 30/30 |
| UC/內部工作 | 21+3 / 24 |
| DDS 實體候選 | 20；關聯 25，端點有效 |
| INT | 12/12 |
| 圖形 | 6 個 DOT 實際渲染 SVG，節點/邊數一致 |
| 原 Python wire | Python JSON Schema + semantic: 67/67 PASS (21 operations) |
| 原 Node wire | Node independent consumer: 67/67 PASS |
| 原 B1 | 22/22 bounded checks PASS (14 race linearizations + 8 scenarios); not product evidence |
| 原 B2 | 21/21 PASS; 19 test groups, 4 serialized race orders |
| 新增 seal 有限序列（下一版候選） | 32 條長度 5 的 write/seal 序列；效果唯一且封存後不提交；unsafe late-write mutation 被偵測；CANDIDATE_ONLY，非 draft.1 測試 |
| 擴充回饋 guard | 8 個布林/版本組合；只是抽象真值表 |

新 seal 驗證只假設單鍵原子步驟，不模擬交易持鎖、兩連線、備份復原或過期；它驗證未來契約候選的抽象規格方向而非 DB 能力。`MVP-C01-draft.1` 不包含 seal／terminal-fence operation 或 no-effect 終止證明；此模型不得用來宣稱 draft.1 支援安全終止。可重現的核心轉移與測試（Python，無服務）：

```python
from itertools import product

def step(state, action, unsafe=False):
    fence, count = state
    if action == "write" and (fence == "absent" or (unsafe and fence == "sealed_no_effect")):
        return "committed", count + 1
    if action == "seal" and fence == "absent":
        return "sealed_no_effect", count
    return state

for seq in product(("write", "seal"), repeat=5):
    state = ("absent", 0)
    ever_sealed = False
    for action in seq:
        state = step(state, action)
        ever_sealed |= state[0] == "sealed_no_effect"
        assert state[1] <= 1
        assert not ever_sealed or state == ("sealed_no_effect", 0)
        assert state[0] != "committed" or state[1] == 1
assert step(step(("absent", 0), "seal"), "write", True)[1] == 1
```

待整合：共同權利 profile、F001 特殊作者、群主永久失效例外、前端實際操作、版控協商、真正 PostgreSQL/Storage/Android 證據、容量/期限/復原、擴充政策。SAD R4 的偏好缺責以本稿候選回饋，不登記新正式 MOD；原 219/556 graph 未改。C10-G1/G2 已有詳細設計候選，尚非全部缺口結案；UI R3、V&V R3、OPS R3 均已建立現行入口，仍有 F-06/F-07 等審查缺口。HGR-01 OPEN。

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



## 10. F001 繼承設計責任與限制

本文件 R2 承接 F001 v0.8 的已核可需求義務，但不恢復所有與 T03／共同基準衝突的歷史設計。以下設計責任必須保留於後續詳細設計：

- `F001-OBL-01`：畫板工具與筆畫狀態的設計責任（`REQ-TOOLS`）。
- `F001-OBL-02`：本機私有草稿的持久化、帳號隔離、恢復及成功清除（`REQ-DRAFT`）；此草稿生命週期不得與一般發布 retry 或服務端訊息混為一談。
- `F001-OBL-03`：發布前固定目標、唯一操作識別及結果查核（`REQ-DRAW-POST`, `REQ-RELIABILITY`）。
- `F001-OBL-04`：作者撤回的權威狀態先阻止新受控讀取，媒體物理清理另行可重試（`REQ-WITHDRAW`）。
- `F001-OBL-05`：作者離群或群組解散後，作者專屬入口只能定位及管理本人作品，不得透過該入口列舉其他作者內容（`REQ-ACCOUNT`）。
- `F001-OBL-06`：帳號刪除必須處理該帳號所有作品與私有草稿，且不連帶撤回其他作者內容（`REQ-ACCOUNT`, `REQ-DRAFT`）。

上述是設計義務，不是本輪已完成的實際資料庫或裝置實作。資料表、交易、元件或端點仍需依現行設計與權限決策驗證。F001 舊雙人分享為相容審查項，不得在未裁決前加入現行 group-only 產品流程；舊全來源 Widget 選擇已由 T03 取代。

## 11. C10-G5 R1｜G1/G2 R3 統一詳細設計及特殊權利

**11.1 可信事實及操作結果。** AccountFence 的安全生效點為權威 DB commit；JWT、provider session、Group row active 不單獨證明資格。Account lifecycle、IdentityBinding、Session incarnation 分離。鎖順序：actor/op slot（如需）→排序 Account→排序 Group→排序 Membership→排序 domain resources；所有預讀只用於定位，鎖後重驗參與者集合；若改變，rollback 並以完整集合重取，禁止持 Group 補鎖 Account。保護讀取在 fence 生效後開始的授權視圖不得使用過期 cache/replica/snapshot。跨 store I/O 不在 DB tx 內，可信 Verify + generation CAS + 單一 attach tx。原 NSD R3 §3–5 為來源。具體 PG lock mode/unique-index/外部 writer 終止待真實驗證。

OperationGuard：唯一 (trustedActorId,operationId)，保存 operationName、contractVersion、canonicalizationVersion、originalScope、可信 args digest、OutcomeKnowledge、TerminalReason、generation/fence ref。OperationDetail：可清除的最小 outcome detail/ref；不保存 bearer 或可繞權舊 payload。Resolve 與 write 用同 slot；無 Guard 只表示無證據，DB-only 可能 UNKNOWN + SAME_INTENT_SAFE，外部 I/O 未對帳則 UNKNOWN + WAIT_AND_RECONCILE。COMMITTED 原效果不可重做；NO_EFFECT_PROVEN 要耐久終態與晚到防護，不能由 timeout、rollback 或無明細推得。明示 SealPublication 僅封存原 PHOTO PublishPost，與原 write 共鍵、原版本/scope/digest，不否定已上傳 bytes；對其他命令不自動提供 seal。失權的 active actor 可否查本人最小結果須 HGR 裁決；無權僅通用拒絕，不能推導原效果。Guard 保存依服務端可證重放邊界，不能指定任意 TTL。現行 draft.1 三值不變；候選四維見 ICD §8。

**11.2 憑據及查詢。** `Invite`/`Media` 的 generation 由原 writer 原子遞增；status query 不發 secret、不 rotate；ReplaceInviteCredential/RecoverUpload 新 op + expectedGeneration CAS，舊 token/key 不再合法，已 accepted/attached 拒替換；已 verified 可直接進合法 attach。first response 可能具當次限權 credential，重送成功只能回安全知識（credential=null），遺失後先查 state，不回放 bearer。查詢 history 使用 group tx 內單調 feedRevision，keyset=(createdFeedRevision,postId)，固定上界；新貼文刷新可見，隱藏/撤回可能縮短頁。dynamic activity 使用 lastActivityRevision 弱一致 traversal，只有採用 G3 政策才啟用；首版 GetActiveGroupFeed 保留 latest slice。cursor 綁 actor/accountFence/group/epoch/query/sort/version/limit/watermark/lastKey/expiry/keyVersion/recoveryEpoch；不是授權票。5 scope reset 只清原已知槽位，未知版/過時回應拒收。App、每個 Widget 独立綁定/查詢，OS 像素不承諾即時收回。

**11.3 作者專屬控制與刪帳候選（保全 F001，待共同政策）**
- Author-control UC：active ProductAccount + trusted actor；ListMyControlledWorks 以作者所有權查最小本人作品 metadata（workId, kind, lifecycle, revision），每頁重驗；不讀一般群歷史、不帶他人資料。WithdrawMyWork 同 actor/op→Account→必要 Group/Resource 依同鎖序查作者而非會員資格；expectedRevision 防晚到競爭；已撤回不得復活，原效果去重。群不存在/解散也不自動擴權；如需讀本人原圖，另需窄權利及受控 media route，候選不默認允許。PHOTO/DRAWING/DRAWING_REPLY 標籤僅為作者控制的原權利類別；不等同採用遠期畫板/回覆發布 wire。
- 刪帳狀態：active → deleting（明示可信 RequestAccountDeletion 取得 Account fence 排他鎖，原子記錄 deletion intent + accountRevision/fence closed + Guard；此點起拒普通本人命令及其所有作品新的普通受控讀）→ logical_withdrawal_complete（遍歷全部本人作品，對各原 writer 以持久工作及可重入 tx 撤回、關閉舊資格/憑據、依原治理政策處理 affected groups；完成對帳及負面事實證據）→ 物理清理另列 cleanupState。群主未決不讓群回到無主 active，群處置按 HGR-R02。不得代撤其他作者內容；不以 provider deletion event、cleanup job submitted 或 HTTP success 宣稱完成。Auth 外部停用/清理與產品邏輯事實分離；先保存最低必要恢復與刪除證據再執行授權清理。
- 普通 access fence 關閉後，僅允許專用 deletion status 驗證：以同一可信身份重新證明 deletion intent 所有權及短範圍能力，不接受 operationId 當 bearer；若 provider 身分已刪或無可證安全機制，通用拒絕並走已核可人工作業。候選不指定密碼/憑據發行實作；普通群/作品/媒體 read 或 Resolve 不因此恢復。用戶端只在可信刪帳狀態清除相應本機 F001 草稿及受控 session/cache，離線裝置及外部副本的殘留需量測，不保證遠端回收。
- G3 RecipientPreference：PK(accountId,groupId)，revision，notification/unread allowlist；MOD-SYNC-STATE 專屬本人 writer，UC 驗權/CAS，不由 SESSION 或群主寫。dormant/重入政策依 §6.4 候選。心情貢獻、回饋元素、活動 Post slot 仍用 §6.4；不將歷史讀權當貢獻、不把 G3 候選列為首版 schema。

設計仍不是 SQL、真實 Auth/Storage adapter、共同採用或 T16 C35/C37 完成。不得以 JSON 形狀測試替代上述線性化/權利/恢復證據。
