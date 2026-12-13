# V&V Specification｜Nooki 驗證與確認規格
> Document ID: `VV-NOOKI-001`
> Revision: `R6`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 驗證策略、追溯、測試設計及證據解讀
> Decision Authority: V&V 維護驗證方法與證據效力；測試設計不等於執行，模型證據不等於產品驗收。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R3.md) §1
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-13`

## 1. Purpose and evidence rules

V&V 同時包含：

- **Verification：** 工程成果是否符合其規格（build the product right）。
- **Validation：** 產品是否符合實際使用者需要與預期情境（build the right product）。

文件、模型、程式、部署與實際使用證據不可互相冒充。

### 1.1 Evidence classes

| Class | Label | What it proves | What it does not prove |
|---|---|---|---|
| Formal/spec review | `REVIEWED` | 文件欄位、追溯及規格內容已檢查 | 執行時行為 |
| Static/model | `MODEL` | 指定抽象模型在有限範圍符合約束 | 真實資料庫、OS、網路 |
| Unit/component | `COMPONENT` | 指定程式單元的測試結果 | 跨服務或端到端整合 |
| Contract/consumer | `CONTRACT` | Provider/Consumer 對指定契約交換相容 | 生產安全與可用性 |
| Integration/system | `INTEGRATION` | 真實組件協作及資料流 | 未測環境／未測負載 |
| Device/field | `DEVICE` / `FIELD` | 指定裝置與真實使用情境 | 所有裝置及族群 |
| Operational | `OPS-EVIDENCE` | 部署、監控、備份、恢復等實際操作 | 未演練的故障情境 |

### 1.2 Evidence record minimum

每筆證據必須記錄：`Evidence ID, requirement/test ID, source revision/commit, build or model digest, environment, input/setup, expected oracle, observed result, logs/artifacts, date, limitations, reviewer`。詳細原件與逐筆欄位唯一維護於 [Evidence Register R1](../management/document-control-remediation-R1/evidence-register-R1.md)；本節只保留索引，不複製第二份詳細權威。需區分執行當時 digest 與後續讀回的保存快照 digest，後者不得倒推證明歷史執行使用同一 bytes。未記錄欄位必須明示 `UNKNOWN/NOT_RECORDED`，不得推測補填。沒有環境、版本或可觀察結果的「PASS」不可當成正式證據。若證據只支持未採用的未來契約候選，必須標為 `CANDIDATE_ONLY` 並只列入 Matrix 的 `candidate_evidenced_by`；不得混入現行契約證據。

## 2. V&V lifecycle and gates

![V&V lifecycle](diagrams/vv-v01-lifecycle.svg)

| Gate | Entry condition | Exit condition | Decision |
|---|---|---|---|
| G0 Specification readiness | PRD/SRS/SAD/SDD/DDS/ICD/UI 已標版本 | 需求可測、未決事項有狀態、追溯無斷鏈 | 可開始實作驗證 |
| G1 Model/static | 模型與 schema 可解析 | 型別、關係、不變量、生成物一致 | 抽象設計風險可控 |
| G2 Component/contract | 元件與交換契約固定 | 正反例、錯誤、版本及相容測例通過 | 可進整合 |
| G3 Integration/system | 真實 provider、DB、storage、client 可執行 | 端到端旅程及故障注入證據完成 | 可進候選驗收 |
| G4 Product validation | 真實使用者旅程及設計決策可測 | 使用者需要、可及性、負擔及產品價值有證據 | 提供人工裁決 |
| G5 Operational readiness | 部署、監控、備份、恢復、更新方案具體 | 演練與營運責任可執行 | 可考慮上線授權 |

G0–G5 是驗證成熟度的工程檢查點，不新增人工逐項批准流程；正式產品採用／發布權仍依既有治理決策。

## 3. Test levels and methods

| Level | Method | Primary objects | Typical oracle |
|---|---|---|---|
| L0 Requirement review | 需求可測性、衝突、範圍審查 | PRD/SRS | 明確條件、可觀察結果、來源 |
| L1 Model checking | 狀態機、決策表、約束、反例 | SDD/DDS/ICD | 不變量成立、反例可偵測 |
| L2 Static/schema | lint、schema validation、migration lint | JSON Schema、OpenAPI、SQL | 解析、型別、欄位及版本規則 |
| L3 Unit/component | 單元、屬性、邊界測試 | Use Case、repository、UI state | 結果、狀態、錯誤 |
| L4 Contract/consumer | Provider/Consumer contract tests | ICD、schema、operation catalog | 相容交換、錯誤 envelope、未知欄位策略 |
| L5 Integration | 真 DB/Auth/Storage/Android integration | transaction, RLS, media, widget | 實際授權、原子性、資產生命週期 |
| L6 System/E2E | 完整旅程、裝置、跨帳號 | UI + API + DB + Storage | Given/When/Then |
| L7 Non-functional | security, accessibility, performance, resilience | Q01–Q12 | 量測與門檻，不以平均值掩蓋尾端 |
| L8 Acceptance/field | 人工文件審查及自願使用者試用 | 產品全貌 | 使用者需要與核可決定 |
| L9 Operational rehearsal | deploy, rollback/forward-fix, backup/restore | OPS | 可恢復、可觀測、權責明確 |

## 4. Traceability model

The single current row-per-requirement control is [requirement-verification-matrix-R4.csv](../management/document-control-remediation-R1/requirement-verification-matrix-R4.csv); R3 is historical. It expands every relationship into full stable IDs and separates architecture allocation, current-contract test design (`verified_by`), next-version candidate test design (`candidate_verified_by`), current-scope evidence (`evidenced_by`), candidate-only evidence (`candidate_evidenced_by`), validation, current-gate N/A and inherited Feature references. Candidate-only tests/evidence never count as current MVP coverage or draft.1 acceptance. The matrix field `feature_obligation_refs` is a trace reference; the Control Register defines whether each referenced obligation is retained, pending or superseded. This matrix is authoritative for coverage accounting; this catalogue remains the test-case definition.

![Traceability chain](diagrams/vv-v02-traceability.svg)

每項需求可對應多個設計物件、測試案例與證據；測試案例必須反向指向需求或風險。追溯關係不是「有連結就算覆蓋」：

- `specifiedBy` 表示有設計規格。
- `verifiedBy` 表示有測試設計。
- `evidencedBy` 表示有實際證據。
- `validatedBy` 表示有使用者／情境確認。
- `notApplicableBecause` 必須記錄不適用理由及範圍。

覆蓋統計需分開計算：需求有規格覆蓋、需求有測試設計、測試已執行、證據通過、人工採用。不能將五者合併為一個百分比。

## 5. Test case catalogue

### 5.1 Identity, group scope and governance

| Test ID | Requirement | Setup / action | Expected result | Level |
|---|---|---|---|---|
| VV-AUTH-001 | REQ-AUTH, REQ-SECURITY | 無效、過期或冒用 actor 身分讀寫 | 拒絕；不得回傳私有內容 | L4–L6 |
| VV-GROUP-001 | REQ-GROUP | G1、G2 兩群切換；G1 舊回應晚到 | 畫面只接受當前 query generation 及有效 scope 的回應 | L3–L6 |
| VV-GROUP-002 | REQ-GROUP-CREATE | 建群交易中途故障 | Group 與初始 Membership 同時存在或同時不存在 | L3–L5 |
| VV-INV-001 | REQ-INV | 邀請預覽後不接受；再以兩帳號競爭接受同一一次性邀請 | 預覽不授權；最多一個加入成功 | L4–L6 |
| VV-GOV-001 | REQ-GOV, REQ-OWNER | 提名者退出、候選拒絕／失權、候選接受 | 未接受不變更唯一群主；接受時角色及世代原子轉移 | L1–L6 |
| VV-LEAVE-001 | REQ-LEAVE, REQ-CACHE | 退出後重放舊 epoch 請求及舊回應 | 新讀寫拒絕；舊回應不得重新顯示 | L3–L6 |

### 5.2 Content, rights and media

| Test ID | Requirement | Setup / action | Expected result | Level |
|---|---|---|---|---|
| VV-PHOTO-001 | REQ-PHOTO | A 在 G1 發布；合法 B 觀看；G2 非成員讀取 | G1 合法可讀；G2 拒絕 | L4–L6 |
| VV-RIGHTS-001 | REQ-HIDE | A 隱藏 P1，B 同時讀取 P1 | A 的跨裝置及重入仍隱藏；B 不受影響 | L3–L6 |
| VV-RIGHTS-002 | REQ-WITHDRAW | 作者撤回後讀取原文、縮圖、媒體 URL | 新受控讀取拒絕；不得由快取／縮圖復活 | L4–L7 |
| VV-MEDIA-001 | REQ-RETENTION | 媒體自然過期但合法貼文紀錄仍存在 | 顯示不可讀狀態；不得混淆撤回或失權 | L3–L6 |
| VV-MEDIA-002 | REQ-RETENTION, REQ-RELIABILITY; SDD-DDS media lifecycle | 上傳完成、附著、重試、清理及晚到請求競爭 | 不可覆寫已附著資產；清理不能刪除仍有效資產 | L1–L6 |

### 5.3 Operation reliability and synchronization

| Test ID | Requirement | Setup / action | Expected result | Level |
|---|---|---|---|---|
| VV-OP-001 | REQ-PHOTO, REQ-RELIABILITY; BR-07/08 | 提交已成功但丟棄 HTTP response | 同 operationId 查回原結果；只有一項領域效果 | L1–L6 |
| VV-OP-002 | REQ-RELIABILITY; BR-07/08 | 回執缺失、超時或服務端未知 | 不可宣稱失敗／成功；不允許新替代意圖 | L1–L6 |
| VV-SYNC-001 | REQ-SYNC, REQ-CACHE | 換帳、離群、重入、跨裝置同步 | 只恢復當前合法持久資料；不恢復失權快取或未提交暫態 | L3–L6 |

### 5.4 UI, Widget and accessibility

| Test ID | Requirement | Setup / action | Expected result | Level |
|---|---|---|---|---|
| VV-UI-001 | REQ-UX; UI-V01 | 空群、切群、錯誤、失權及舊回應 | 群組標題與內容一致；空／錯誤／失權分離 | L3、L6 |
| VV-UI-002 | REQ-PHOTO, REQ-UX; UI-V02 | 查看照片卡與互動貼文卡 | 圖片在上、文字在下；不出現未採用的 Like、留言數、收藏、Tag、聊天入口 | L6、L8 |
| VV-UI-003 | REQ-RELIABILITY; UI-V03 | 模擬成功、已知失敗及未知提交 | 只在可信提交後顯示成功；未知提供原操作查核 | L3、L6 |
| VV-WIDGET-001 | REQ-WIDGET, REQ-WIDGET-SET, REQ-WIDGET-VIEW | 綁定 G1，App 切到 G2，Widget 重啟／刷新 | Widget 仍依自身綁定 G1；每次讀取重新驗權 | L5–L7 |
| VV-WIDGET-002 | REQ-WIDGET-VIEW, REQ-CACHE, REQ-PRIVACY | 撤權、離線、OS 延遲更新 | 已知失權不再發新受控讀；記錄 OS 舊畫面殘留時間，不承諾即時清除 | L6–L7 |
| VV-A11Y-001 | REQ-UX, REQ-SETTINGS, Q11 | 字體放大、TalkBack、焦點、窄螢幕 | 必要確認資訊不截斷；操作可被讀屏辨識；焦點順序合理 | L6–L8 |

### 5.5 Quality, release and operations

| Test ID | Requirement / Design / Quality ID | Action | Expected result | Level |
|---|---|---|---|---|
| VV-Q01 | REQ-PRIVACY, REQ-SECURITY; Q01 | 跨帳、跨群、舊媒體 URL 讀寫攻擊 | 零非法成功、零私有內容外洩 | L5–L7 |
| VV-Q02 | REQ-CACHE, REQ-PRIVACY; Q02 | 背景、休眠、離線、撤權後重新啟動 | 新請求拒絕；裝置殘留單獨量測 | L6–L7 |
| VV-Q03 | REQ-RELIABILITY; Q03 | DB commit 後丟失 response | 單一領域效果及可查核結果 | L5–L7 |
| VV-Q04 | REQ-SPEED; Q04 | 冷／暖啟、受控 RTT/bandwidth、資料量分組 | 報告 p50/p95、樣本數及失敗，不先宣稱 SLA | L7 |
| VV-Q05 | REQ-RELIABILITY; Q05 | 低頻寬、斷線、取消、程序終止 | 不誤發；提交後查結果 | L6–L7 |
| VV-Q06 | REQ-WIDGET; Q06 | 不同 OS、省電、Widget 排程 | 記錄 event→render age 及未執行比例 | L7 |
| VV-Q07 | REQ-RELIABILITY, REQ-SECURITY; Q07 | DB、Storage、網路逐項故障 | 明確降級；不降權、不重複寫入 | L5–L7 |
| VV-Q08 | REQ-RETENTION, REQ-WITHDRAW; Q08 | 清理與晚到上傳競爭 | tombstone／保留政策有效；不復活不應顯示內容 | L5–L7 |
| VV-Q09 | REQ-SYNC, REQ-ACCOUNT; Q09 | DB 與 Object Storage 成對恢復 | 權利狀態及媒體資產對帳後才恢復服務 | L9 |
| VV-Q10 | REQ-COMPAT; Q10 | 舊／新 App、API、DB migration 交叉測試 | 相容矩陣符合核可政策；不相容安全拒絕 | L5–L7 |
| VV-Q11 | REQ-UX, REQ-SETTINGS; Q11 | 放大字體、讀屏、錯誤及空狀態 | 可操作且不遺失重要資訊 | L6–L8 |
| VV-Q12 | REQ-SPEED; Q12 | 漸進負載與異常流量 | 資源有界、可觀測、成本警示；授權不降級 | L7 |


### 5.6 Missing MVP trace and inherited Feature 001 test designs

The following are **test designs only**. They are not executed evidence. Cases that depend on a still-open product decision remain blocked until the corresponding authority is resolved.

| Test ID | Requirement / obligation | Setup / action | Expected result | Level / status |
|---|---|---|---|---|
| VV-OWNER-001 | REQ-GOV, REQ-OWNER; F001-OBL-07 | Test transfer with target acceptance/rejection, group dissolution, invalidated invitations, ordinary-member history closure and author-only own-content access | No transfer before acceptance; after dissolution ordinary group history is unavailable; author-only path exposes only the caller's own still-valid works. Policy-dependent branches use T02/T03 authority and must not be generalized from old v0.8 alone | L1–L6; design only, policy alignment required |
| VV-HISTORY-001 | REQ-HISTORY; F001-OBL-09 | Compare current-member query, pre-join history, invite-before-accept, leave/rejoin, withdrawal, personal hide and media expiry under an explicitly selected history profile | Return only content permitted by the selected approved profile; no read before acceptance; no withdrawn/expired/hidden resurrection. Pre-join and post-leave access remain blocked from implementation until joint profile decision | L1–L6; design only, joint decision required |
| VV-PRIVACY-001 | REQ-PRIVACY, REQ-SECURITY | Use valid IDs, media references, stale credentials, another group membership and Widget projection to attempt cross-account/cross-group reads | Every path re-evaluates current actor, scope, membership epoch and content state; no protected metadata or bytes leak | L2–L7; design only, provider integration absent |
| VV-SETTINGS-001 | REQ-SETTINGS, REQ-WIDGET-SET | Change App current group, independently configure Widget source, switch account, revoke membership and reopen Widget settings | App group switch does not silently rewrite independent Widget binding; configuration cannot grant authorization; unavailable groups are removed or shown unavailable without leaking content | L3–L7; design only |
| VV-VAL-001 | REQ-VALUE | Execute the T14 voluntary small-group field-validation protocol; capture participant context, baseline expectation, natural exposure, perceived companionship and burden without requiring daily posting/reply | Product-value conclusion is based on participant evidence and counterexamples; activity counts alone cannot establish value. No field result is claimed until actual participants and consented observations exist | L8; protocol design only, field evidence absent |
| VV-ARCH-001 | REQ-APPLICATION-BOUNDARY | Review domain model and use-case dependencies for Life Feed/Post, Mood and Activity; challenge any universal Work/Artifact aggregate or cross-domain write authority | Each application retains its own business meaning and data authority; shared infrastructure is introduced only where an actual shared invariant/consumer exists | L0–L1; architecture review design only |
| VV-F001-EDITOR-001 | REQ-TOOLS; F001-OBL-01 | Exercise freehand drawing, brush selection, colour selection, canvas/background, eraser and undo/redo; verify tool changes never publish | Required drawing operations remain available and predictable; no accidental publish; detailed visual affordances are checked against the approved Feature source | L3, L6, L8; design only, no drawing implementation |
| VV-F001-DRAFT-001 | REQ-DRAFT; F001-OBL-02 | Draw, background/kill process/restart, switch accounts, fail publish, leave result unknown, then confirm success and delete account | Draft is private and account-isolated; interruption restores last durable draft; fail/unknown preserves it; only trusted success clears it; deleted account draft cannot be restored by app | L3–L6; design only |
| VV-F001-PUBLISH-001 | REQ-DRAW-POST, REQ-RELIABILITY; F001-OBL-03 | Select group destination, confirm, submit; lose response; reconcile same operation; attempt destination switch during in-flight request | Fixed confirmed destination is preserved; one logical message effect; no implicit target expansion or duplicate; unknown only reconciles original operation | L1–L6; design only |
| VV-F001-WITHDRAW-001 | REQ-WITHDRAW; F001-OBL-04 | Author withdraws own work; attempt ordinary read, history, thumbnail, media and Widget fetch as author and recipients | All new controlled content reads are denied after authoritative withdrawal; external copies/previously rendered pixels are not falsely claimed erased | L1–L7; design only |
| VV-F001-AUTHOR-001 | REQ-ACCOUNT; F001-OBL-05 | Author leaves or group dissolves; invoke author-specific management entry; try to enumerate/read another author's work | Author can manage/withdraw only their own still-valid works; no general group membership/history access and no access to other authors' content | L1–L6; design only, policy details require reconciliation |
| VV-F001-ACCOUNT-001 | REQ-ACCOUNT, REQ-DRAFT; F001-OBL-06 | Delete account with works across groups and private local drafts; inject failure between lifecycle steps; retry recovery | Account lifecycle does not report completion early; all authored works become unreadable after completion; other authors' works remain governed by their rights; deleted account drafts cannot be restored | L1–L7; design only, real provider/DB proof absent |

### 5.7 Candidate next-version contract tests (not MVP-C01-draft.1)

| Test ID | Requirement | Setup / action | Expected result | Level / effect |
|---|---|---|---|---|
| VV-OP-003 | REQ-RELIABILITY; next-version terminal-fence candidate (ICD G2-01 / DC-07) | Candidate seal/terminal proof races a late PublishPost write under one durable serialization key | If durable no-effect seal commits first, every late write with the original operation is permanently rejected; if publication commits first, seal cannot report no-effect | L1, L5; CANDIDATE_ONLY — not a test of MVP-C01-draft.1 and not counted in current MVP test-design coverage |

This case is retained for future-version design traceability only. `MVP-C01-draft.1` has no seal/terminal-fence operation or no-effect proof; its `ResolveOperation` outcomes remain `committed`, `unknown`, or `retry_same`. `retry_same`, timeout, missing receipt, and client-side elapsed time do not establish safe termination. The candidate test must not be executed or reported as a current-contract acceptance test until a separately versioned contract is jointly adopted and implemented.

## 6. Existing evidence inventory

逐筆 Evidence Record、來源快照 digest、執行時綁定狀態、環境、oracle、輸出、限制及 reviewer，唯一詳見 [Evidence Register R1](../management/document-control-remediation-R1/evidence-register-R1.md)。本節為索引：

| Evidence ID | Source / record | Class | Observed result / status |
|---|---|---|---|
| `EV-PROT-01`（alias `EV-MVP-P01`） | MVP-P01 local HTTP/SQLite prototype | OBSERVED / component | 66/66 assertions；80/80 HTTP JSON exchanges；21/21 operations |
| `EV-MVP-EXCHANGE` | MVP-C01 C07 Python/Node fixture consumer | OBSERVED / synthetic | Python、Node 各 67/67 |
| `EV-MVP-CONSUME` | MVP-D01 E01 response-consumption oracle | OBSERVED / synthetic | 28/28 |
| `EV-B1-MODEL` | B1 governance model | MODEL_ONLY | 22/22 bounded checks |
| `EV-B2-MODEL` | B2 publication model | MODEL_ONLY | 21/21 checks |
| `EV-R6-TERM` | SDD-V02 terminal-fence candidate | CANDIDATE_ONLY / MODEL_ONLY | 32 length-5 write/seal sequences; unsafe late-write mutation detected |
| `EV-R6-BR07-08` | SE-RC01 R6-E reliability model | MODEL_ONLY | 15 states、27 transitions、4 predicates、5 mutations |
| `EV-UI-RESEARCH` | experience / HGR-03 frontend | DESIGN_ONLY | journey and UI candidates documented |
| `EV-OPS-DESIGN` | release / HGR-04 quality-cloud | DESIGN_ONLY | update and cloud operation candidates documented |
| `EV-02` | BC-02-draft.1 | REPORTED_ONLY / synthetic | 17/17 |
| `EV-05` | BC-05 | REPORTED_ONLY / synthetic SQLite | 256/256 |
| `EV-06` | BC-06 | REPORTED_ONLY / synthetic SQLite | 98/98 |
| `EV-07` | BC-07 | REPORTED_ONLY / synthetic SQLite | 59/59 |
| `EV-08` | BC-08 | REPORTED_ONLY / synthetic SQLite | 56/56 |
| `EV-PG01-MODEL` | PG-01 | OBSERVED / MODEL_ONLY | 13/13; 38 states; 83 transitions |
| `EV-BC01-SEMANTIC` | BC-01 | REPORTED_ONLY / synthetic | 38/38 |
| `EV-BC03-EXCHANGE` | BC-03-draft.1 | REPORTED_ONLY / synthetic cross-language | 40/40 |
| `EV-BC04-PUBLISH` | BC-04 | REPORTED_ONLY / sequential model | 21/21 |
| `EV-01` | architecture evolution / NSD structural review | REPORTED_ONLY / design-structure | 11/11 EV checks; related structural suites reported separately |

`EV-PROT-01` 與 NSD graph `EV-MVP-P01` 是同一原型證據，不重複計數。NSD graph 其餘 7 個 evidence nodes、Matrix R3 既有映射、HGR docket 的 PG-01／EV-01 引用，均在 Evidence Register 的交叉表中逐一對應。Register-only IDs 不會因此自動成為 NSD graph nodes 或 Matrix current evidence。

## 7. Coverage and exit criteria

No overall “test pass percentage” is published until the denominators and status are explicit. The R2 trace matrix contains 48 SRS requirements: 25 MVP, 19 extension, 2 exploration and 2 deferred. The catalogue contains 44 current-contract test designs plus one separately classified next-version candidate test (45 total); all 25 MVP requirements have at least one current-contract test design ID. Candidate-only `VV-OP-003` is excluded from current MVP coverage. This is design coverage only, not test execution or acceptance. The 10 F001 inherited obligations are independently mapped; extension labels do not make them N/A. Eighteen rows are marked N/A for the current gate with explicit reasons, while history, governance, value and legacy compatibility retain their specific decision/validation blocks.

Report separate values:

1. `Specified`: requirement has a stable ID and verifiable acceptance criteria.
2. `Designed`: at least one test case maps to the requirement.
3. `Executed`: test ran on a named revision and environment.
4. `Passed`: expected oracle matched observed result.
5. `Accepted`: product/architecture authority explicitly accepted the evidence.

A test suite may pass while a requirement remains untested; a requirement may have test design but no execution; a model pass cannot close an integration test.

### Minimum exit for HGR-01 readiness

- Every MVP SRS requirement is mapped to design objects and one or more explicit test cases; extension/exploration/deferred items have a justified current-gate N/A only where no inherited Feature obligation remains.
- All blocking open product / rights / governance / API decisions (including REQ-HISTORY, REQ-OWNER and F001 dyadic compatibility) are visible and not silently assumed.
- Critical security and reliability invariants have both abstract model evidence and a plan for real integration verification.
- UI has reviewable screen/state models and known owner decisions.
- OPS has an environment/deployment/backup/restore/incident design, with unresolved numeric objectives clearly marked.
- All executed evidence is reproducible and carries environment/version/limitations; test designs without execution remain `NOT_EXECUTED`.

## 8. Open issues

| ID | Issue | Blocking effect |
|---|---|---|
| VV-OPEN-01 | Production Auth/PostgreSQL/RLS/Storage provider not selected or exercised | Cannot claim real security or transaction acceptance |
| VV-OPEN-02 | Candidate next-version terminal fence has no real DB concurrency proof | Cannot claim the candidate no-effect terminal proof is safe; MVP-C01-draft.1 remains unknown/retry_same and cannot infer no-effect |
| VV-OPEN-03 | Android App/Widget not implemented or device-tested | Cannot claim UI, accessibility, refresh, or cache acceptance |
| VV-OPEN-04 | HGR-01 product/rights/API decisions remain open | Cannot declare product baseline accepted |
| VV-OPEN-05 | Performance SLO, capacity and budget not approved | Cannot claim Q04/Q12 acceptance |
| VV-OPEN-06 | DB + media backup/restore not rehearsed | Cannot claim operational recovery readiness |

## 9. Revision

R2 established explicit requirement IDs, test designs for previously unmapped MVP/F001 obligations, and the row-per-requirement traceability matrix. R3 repairs reverse traceability, separates current draft.1 tests from next-version candidate tests/evidence, and aligns the matrix/control-register references. All test cases remain design-only unless an Evidence ID explicitly records execution. R3 does not execute tests, approve product decisions, authorize deployment, or close HGR-01.

## 10. C10-G3／G4 R1｜設計反例與後續驗證（未執行）
以下是既有 REQ／OPS-AC 的局部驗證設計，不新增正式 Task/Check 或 current draft.1 測試覆蓋；G3 屬未共同採用候選。用於 G5 查充分性及後續授權工程，證據仍需登錄；本輪沒有真實產品測試。

| 局部情境 | 相關需求/控制 | 可觀察 oracle／必要環境 |
|---|---|---|
| M1 個人更新心情、兩窩讀取 | REQ-MOOD | 合法共用個人來源、G1 群互動不進 G2；離群拒新群讀；需真 DB/Auth 及兩群 consumer |
| M2 退出、更新、重入及撤回 | REQ-MOOD-HISTORY, REQ-REVIEW | 已成立有效貢獻不因退出後修改改寫、同日不重複；撤回/刪帳按共同政策；未採用政策前不判產品通過 |
| A1 兩裝置同活動提交、過期 | REQ-TOPIC | 同槽最多一有效 Post，失敗無孤立參與，逾時/跨窩拒絕；真 PG 並行及 server time |
| A2 活動撤回、重放、生活集查詢 | REQ-TOPIC, REQ-FEED-ACTIVITY | tombstone 不復活、重放不新建、普通生活集不混活動；重發政策待裁決 |
| F1 同人多次 Emoji／整份回饋 | REQ-COMMENT, REQ-DECOR-ACTOR | 一份回饋、既有 Emoji 移至末位、原圖不變、無二層聊天；FE/BE consumer |
| F2 離線回饋重送、兩機衝突、離群 | REQ-FEEDBACK-DELIVERY, REQ-CACHE | 同 operation 不重複；舊 revision 不覆蓋；失權拒絕/停止 queue；未知不當未提交 |
| F3 舊文實質新回饋、no-op／純調序 | REQ-FEED-ACTIVITY | 按採用政策 bump activityOrder，原 createdAt 不變；候選 no-op/純調序不 bump；history 與 activity cursor 分離 |
| P1 兩群偏好、群主覆寫及重入 | REQ-PREF, REQ-SYNC | 本人獨立設定，群主不可寫；失權不投遞；重入不自行恢復投遞；跨機合法恢復 |
| R1 跨群回顧、舊快取及個人移除 | REQ-AUTHOR, REQ-REVIEW, REQ-CACHE | 無全域公開牆；已失權/隱藏資料不從回顧復活；現行 source 合法性重驗 |
| O1 本機 token 送隔離/正式環境 | OPS-AC-01 | issuer/audience/secret 或資源不符拒絕；角色越權負例；正式資源未授權不操作 |
| O2 migration 中斷／新舊 consumer | OPS-AC-04, REQ-COMPAT | checksum 追溯、可重入、單 writer、未支援版本拒絕，舊義務保留 |
| O3 commit 後連線失效／晚到 Resolve | OPS-AC-06, REQ-RELIABILITY | 同 slot 得真實結果，無 Guard 不等於 no effect；失權僅適用最小結果 |
| O4 DB／Storage 時點不一致、缺獨立水位 | OPS-AC-05, OPS-AC-06 | 無法證明有效負面事實則 quarantine；舊 cursor/ref/epoch 拒絕、已撤回不復活 |
| O5 Widget 重綁、無更新、失權 | REQ-WIDGET, REQ-CACHE | 只保留合法舊畫面、晚回應拒收；真 Android/Glance 量測 OS 殘餘窗口 |
| O6 代表負載及費用 | OPS-AC-07, REQ-SPEED | 記錄 sample/network/bytes/latency/失敗/成本；沒有核可閾值時只報觀測，非 PASS |

既有 Requirement Verification Matrix R3 與 Evidence Register R1 為歷史現行驗證責任來源，本節是待 G5 整合的候選設計增量，非新增證據或驗收認列。

## 11. C10-G5 R1｜候選測試追溯與證據界線
Matrix R4 保留 48 REQ、原 verified_by/evidenced_by/validated_by、F001 義務及狀態，candidate_verified_by 增加下列具名設計情境。G12-R3-V01～18 來源 NSD G1/G2 R3 §8；G34-M1/M2/A1/A2/F1/F2/F3/P1/R1/O1～O6 即本文件 §10 的 15 情境（加前綴避免局部 ID 衝突）。全部為候選設計，非現行 draft.1 測試數、正式 Task/Check 或已通過產品測試；candidate_evidenced_by 原值不變，未把新的 shape 測試冒充領域證據。

| ID | 具體情境與 oracle | 未來證據 |
|---|---|---|
| G5-V01 | 作者離群/解散後列本人 works 並撤回；嘗試他人作品與舊普通 ref 必拒；本人 metadata 不等於讀媒體權 | 真 DB/Auth/API、UI-ST-20；F001-OBL-04/05 |
| G5-V02 | 刪帳 fence commit 後競爭發布/讀取/舊 session/草稿恢復；遍歷本人作品不代撤他人，未對帳不能回 complete，外部 Auth absent 不作產品證明 | 真 PG 多連線、Auth、Android、故障注入；F001-OBL-06 |
| G5-V03 | 刪帳回應遺失且普通 fence 已 closed；僅核可 restricted status 可查本人；猜 operationId、舊 token、跨帳、未知事件拒絕 | 真可信身份/權利/恢復機制；無安全機制保持 unknown |
| G5-V04 | 停用某心情表達候選而生活集持續合法，活動只經實際 Post 契約；不要求通用作品/逐窩外掛 | 靜態責任與後續真組件，未採用 G3 前不算產品通過 |
| G5-V05 | 舊新 adapter、錯誤版本/未知欄位、四維互斥、舊 parser 不誤認；T16 C35/C37 需真正獨立 FE/BE 消費 | schema shape 局部已測（176/176）；實際 adapter/parser/雙向消費未測 |
| G5-V06 | 先發 credential 回應遺失、查 state、明示 CAS replacement；同 op replay credential=null；舊 token/key 不再有效，已 verified/attached/consumed 不重建 | 真 DB/Storage/Auth + consumer，不能由 nullable schema 欄位證明秘密未重播 |

候選 schema 形狀驗證：Python jsonschema Draft202012Validator/FormatChecker，176 cases（68 accept、108 reject）預期全數相符；舊 schema 對 68 合法候選 envelope 全拒絕。fixture 是合成資料，沒有 provider、前端、DB、Auth、Storage、Android 實測。這是本輪獨立可重現形狀檢查，不另造 Evidence Register 的產品 evidence；正式 evidence 仍須依原 schema、執行環境、結果/來源登錄。R3 的 25 MVP current design coverage 與歷史 19 EV 不提高。必要審查只要求明確方案與真實後續驗證責任，不以全部產品測試先完成作 HGR gate。
