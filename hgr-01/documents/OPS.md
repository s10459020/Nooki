# OPS Specification｜Nooki 部署、運行與維護規格
> Document ID: `OPS-NOOKI-001`
> Revision: `R5`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 部署、運行、更新、復原、監測及事故處理設計
> Decision Authority: OPS 維護運行設計；候選拓撲不等於供應商選定、部署授權或已演練。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-13`

## 1. Purpose and operating boundary

OPS 描述如何建置、部署、更新、觀測、備份、恢復及處理故障。它不決定產品功能，也不授權建立正式雲端資源。所有環境、供應商、發布通道、預算與服務目標仍需相應責任人裁決。

### 1.1 Status vocabulary

| Label | Meaning |
|---|---|
| `DESIGN-CANDIDATE` | 已有可研究的運行設計，未獲正式環境採用 |
| `REQUIRED-CONTROL` | 不因供應商選擇而可省略的安全／一致性責任 |
| `OPEN-DECISION` | 必須由產品／工程權責人決定 |
| `OBSERVED` | 已有具體原型或測試證據，須限定環境 |
| `NOT-DEPLOYED` | 尚未開通或部署 |

## 2. Deployment topology

![Candidate deployment topology](diagrams/ops-v01-topology.svg)

### 2.1 Logical deployment units

| Unit | Responsibility | Deployment / lifecycle |
|---|---|---|
| Android App | UI、local session、read/write client、Widget provider | 由合法 Android application package 更新；App 與 Widget 同安裝單位 |
| Widget | 自願群組綁定及近期活動投影 | 隨 App package 發布；OS 管理刷新，非獨立後端服務 |
| API runtime | 認證後業務操作、授權、交易協調 | 託管容器／服務或 VM，選型未決 |
| PostgreSQL | 業務資料、交易、約束、migration | 託管或自管候選；runtime 使用受限身分 |
| Private object storage | 原始媒體、衍生媒體及版本化資產 | 私有桶／物件權限；每次新受控讀取驗權 |
| Migration job | Schema expand/migrate/contract | 與 API 版本相容；不得與普通請求任意混用特權 |
| Maintenance/reconciliation | 媒體孤件、tombstone、備份對帳及清理 | 受限維護身分、可重入、可觀測 |
| Release artifact/manifest | APK、版本、digest、channel、相容範圍 | 由核可發布流程產生；簽章私鑰不可入 repo |

### 2.2 Hosting options (not selected)

| Option | Composition | Trade-off | Status |
|---|---|---|---|
| CL-01 | Managed Auth/DB/Storage + managed API service/container | 維運負擔較低；需驗證連線、冷啟、交易上下文、流量及完整備份 | Preferred comparison candidate, not approved |
| CL-02 | Managed Auth/DB/Storage + self-managed API VM | API 控制度較高；主機修補、監控、故障轉移責任增加 | Alternative |
| CL-03 | Self-managed API/Auth/DB/Storage | 控制較高但維運及復原責任最大 | Only if justified by actual constraints |

不得因原型採 SQLite 或本機 HTTP 就推定正式資料庫、Auth、Storage 或雲端架構已選定。

## 3. Environment model

| Environment | Purpose | Data | Access |
|---|---|---|---|
| Local development | 單元、模型、UI 開發 | 合成資料 | 開發者本機 |
| Shared test | 真實整合與契約測試 | 合成／明確授權測試資料 | 最小測試權限 |
| Staging | 發布前整合、遷移、恢復演練 | 非生產資料或核可去識別資料 | 限定工程責任人 |
| Production | 正式使用者服務 | 真實使用者資料 | 最小權限、審計及正式授權 |

以上是環境分離設計，不代表目前四個環境都已建立。正式資料不得複製至本機原型；測試資料、密鑰及媒體需依環境隔離。

## 4. Build, release and deployment pipeline

![Build and release pipeline](diagrams/ops-v02-pipeline.svg)

| Stage | Required checks | Artifact / record |
|---|---|---|
| Source review | 受控分支、變更審查、依賴與秘密掃描 | commit and review reference |
| Build | 固定工具鏈、可重現版本資訊 | build artifact |
| Static/model | schema、migration、model and documentation checks | machine-readable reports |
| Automated tests | unit/component/contract/security regression | test report with environment |
| Package | applicationId、versionCode、signing identity、digest | signed APK / server image |
| Staging deploy | 相容遷移、健康檢查、smoke/E2E | deployment record |
| Release approval | 通道、版本、相容範圍、證據及責任人 | explicit release authorization |
| Production deploy | expand-before-contract、分批或可控發布 | deployed digest and timestamp |
| Post-deploy | health, error, auth, storage and cost observation | release verification record |

自動化測試成功不等於自動取得正式發布授權。Codex 或 CI 不得自行開通正式雲端資源、發布正式版本或改變發布通道。

## 5. Android distribution and update

### 5.1 Channel separation

| Channel | Candidate mechanism | Restrictions |
|---|---|---|
| Private/direct test | 授權 GitHub Release APK + signed manifest + Android PackageInstaller | 必須驗證來源、包名、簽署連續性、版本、digest；可能需要使用者確認 |
| Google Play | Play track + Play In-App Updates | 遵守 Play 政策；不帶入店外 APK 自我更新路徑 |
| Channel migration | 明確遷移規劃 | 不假設 Direct APK 與 Play 包可互相覆蓋 |

正式通道、applicationId、簽署策略及通道轉換仍 OPEN。簽署私鑰與憑證不得放在公開 repository、App 或一般日誌。

### 5.2 Update state model

![Android update state](diagrams/ops-v03-update.svg)

| State | Required behavior |
|---|---|
| Check | 查詢失敗不得阻止仍合法可用的舊版 |
| Download | 可取消／重試；限制大小與來源 |
| Verify | 檢查 manifest、channel、package、version、digest、簽署連續性與相容性 |
| Install pending | 尊重 OS 安裝確認；處理 `STATUS_PENDING_USER_ACTION` |
| Reconcile | 重新讀取實際安裝版本，不以提交安裝請求當成成功 |
| Migrate | 可恢復資料遷移；不恢復已失權資料 |
| Health check | 核對必要本機資料、登入及 Widget 綁定狀態 |
| Cleanup | 只清除確認可清理的更新暫存 |
| Failure/unknown | 保留原可用版本及使用者資料；未知時先對帳，不盲目重裝或降版 |

Android 一般不保證降版或雙 APK 即時回滾。已安裝新版有問題時，修復通常使用同簽署且更高 `versionCode` 的修正版；具體策略須以選定通道及 Android 平台限制驗證。

## 6. Database and API evolution

採用候選的 expand → migrate → contract 流程：

1. **Expand:** 新增向後相容欄位／表／索引；舊版 API/App 仍可運作。
2. **Deploy compatible code:** 新舊格式並存，必要時雙讀／單寫須有明確退出條件。
3. **Migrate:** 可重入、可分批、可觀測；保留進度與錯誤。
4. **Verify:** 數量、約束、權利、資料與媒體引用對帳。
5. **Contract:** 只有舊版相容窗口結束且獲核可後才移除舊欄位／路徑。

| Migration property | Required rule |
|---|---|
| Identity | 每個 migration 有穩定 ID、版本及 checksum |
| Idempotency | 重跑不重複產生資料或副作用 |
| Transaction | 可原子操作時使用交易；大型工作明確分批 |
| Lock / availability | 記錄鎖影響、預估時間及中止方式 |
| Compatibility | API/App 相容矩陣有版本依據 |
| Roll-forward | 不可逆 migration 預先定義修復／向前修正 |
| Evidence | 前後計數、constraint check、失敗紀錄 |

## 7. Backup, restore and data reconciliation

資料庫與 Object Storage 必須視為一組相互引用的復原範圍。單獨還原 DB 不能證明媒體完整；單獨還原 Storage 也不能證明權利、撤回及 tombstone 正確。

### 7.1 Recovery sequence

1. 宣告事故並限制受影響寫入；保留現場及版本。
2. 確認 DB backup/snapshot 與 storage object version/backup 時點。
3. 在隔離環境還原 DB 與媒體。
4. 驗證 schema revision、資料筆數、object key/version/digest、Post↔Media 關係。
5. 對帳撤回、隱藏、失權、刪除與 tombstone；不得讓舊備份復活不合法內容。
6. 執行跨群授權負例、媒體讀取及操作回執查核。
7. 由責任人核准恢復服務；記錄缺失、資料時間差與補救措施。

### 7.2 Recovery objectives

| Objective | Meaning | Status |
|---|---|---|
| RPO-DB | 可接受的資料庫時間差 | OPEN; no numeric target approved |
| RPO-MEDIA | 可接受的媒體資產時間差 | OPEN; independent from DB |
| RTO-READ | 恢復合法唯讀服務時間 | OPEN |
| RTO-WRITE | 恢復安全寫入時間 | OPEN |
| Retention | 備份保留與刪除窗口 | OPEN; must respect rights and legal requirements |

不得自行填入數字或以供應商預設值當成產品承諾。

## 8. Observability and privacy

| Signal | Examples | Privacy constraints |
|---|---|---|
| Logs | request ID, operation ID, outcome class, service revision, error code | 不記 access token、invite bearer、原始照片、私密文字 |
| Metrics | latency p50/p95, error rate, request/bytes, DB pool, storage usage, update failures | 優先聚合及去識別 |
| Traces | API→DB→Storage spans, migration/reconciliation steps | 移除憑據及內容 payload |
| Audit events | 權限變更、群組治理、作者撤回、部署、管理操作 | 最小必要欄位、存取控制及保留期 |
| Cost | compute, DB, storage, egress, backup, logging | 分環境及服務歸因，不以成本理由降低授權 |

所有觀測資料需能關聯 `requestId/operationId/releaseDigest`，但不可讓識別碼本身成為授權憑據。

## 9. Incident handling and runbooks

| Runbook ID | Trigger | First safe action | Recovery / closure evidence |
|---|---|---|---|
| OPS-RB-01 Auth/security incident | 憑據外洩、跨群非法讀取 | 限制受影響憑據／路徑；保留審計證據 | 撤銷／輪替、負例回歸、範圍確認 |
| OPS-RB-02 DB outage/corruption | DB 不可用或資料異常 | 保守停止受影響寫入；不降權 | DB 恢復、schema/data 對帳、授權測試 |
| OPS-RB-03 Object storage outage | 媒體讀取／上傳異常 | 保留 metadata/tombstone，不盲目刪除 | object version/digest 對帳、讀取測試 |
| OPS-RB-04 Publish unknown/duplicate | 操作結果未知或疑似重複 | 固定原 operationId 查核；不新建替代意圖 | receipt、terminal fence、唯一效果證據 |
| OPS-RB-05 Failed deployment/migration | 健康檢查失敗或遷移中斷 | 停止後續 rollout；保留相容舊路徑 | 向前修復／核可復原、migration ledger |
| OPS-RB-06 Media reconciliation | orphan/missing object、清理競爭 | 隔離清理；先核對權利與 tombstone | object/post 對帳及抽樣讀取 |
| OPS-RB-07 Android update failure | hash/signature/channel/installer failure | 保留已安裝可用版本及使用者資料 | 實際 package/version/signature、更新紀錄 |
| OPS-RB-08 Restore exercise | DB/Storage 備份恢復 | 在隔離環境復原 | RPO/RTO 實測、權利及媒體對帳 |

## 10. Capacity, limits and cost

依 HGR-04 LOAD-01～03 使用實際帳號數、媒體新增量、讀取量、保存期、API 請求及備份量建模。每次量測需記錄資料集、併發、網路、區域、樣本數、p50/p95、失敗數及成本時間窗。

以下仍未核定：每群人數上限、照片尺寸／像素限制、API rate limits、容量告警、預算上限、SLO、RPO/RTO。不得將 HGR-04 的提議數值當成已採用門檻。

## 11. Operational acceptance

| ID | Acceptance condition | Evidence |
|---|---|---|
| OPS-AC-01 | Dev/test/staging/prod 權限及資料隔離 | environment and IAM review |
| OPS-AC-02 | Build artifact 可追溯到 commit、版本及 digest | build manifest |
| OPS-AC-03 | Release channel and signing continuity verified | package/signature test |
| OPS-AC-04 | DB migration 可重跑、相容且有修復路徑 | migration rehearsal |
| OPS-AC-05 | DB 與 Storage 可成對恢復 | restore exercise |
| OPS-AC-06 | 權限、操作未知、媒體撤回及晚到提交有監測與 runbook | injected incident evidence |
| OPS-AC-07 | 成本、容量、延遲、失敗率有可觀測指標 | load and cost report |
| OPS-AC-08 | 正式發布有明確批准及實際部署 digest | release record |

## 12. Open decisions

| ID | Decision | Blocks |
|---|---|---|
| OPS-OPEN-01 | CL-01/02/03 正式雲端配置與供應商 | Deployment baseline |
| OPS-OPEN-02 | Direct test / Play / future distribution channel | Android release design |
| OPS-OPEN-03 | applicationId、signing owner、key custody | First external release |
| OPS-OPEN-04 | Environment access and responsibility matrix | Shared environments |
| OPS-OPEN-05 | RPO/RTO, backup retention and restore window | Operational readiness |
| OPS-OPEN-06 | SLO, performance thresholds, capacity and budget | Production readiness |
| OPS-OPEN-07 | Log retention, incident owner and on-call expectation | Live operations |
| OPS-OPEN-08 | Migration compatibility window and supported App/API versions | Contract evolution |

## 13. Revision

R1 was the initial operational design candidate; R2 established the current operational-design workstream, and R3 aligns revision history and document-set references. This remains a WORKING_DRAFT. No cloud account, production environment, release channel, deployment, backup job, budget or SLA has been created or approved by this document.


## 14. 文件效力、Feature 繼承與運行授權

本 OPS R3 仍是運行設計工作草案。F001 v0.8 的刪帳撤回、作者撤回、作者專屬管理、私有本機草稿及資料清理義務，要求未來運行設計具備可恢復、可觀測及不誤報完成的處理方式；但不授權建立雲端專案、選定供應商、開啟帳單、部署或發布。

`REQ-UPDATE` 的產品能力目前為 `DEFERRED`；這不取消工程交付前必要的內部 build/test/rollback/recovery 控制。反過來，OPS 中存在 CI/CD 或更新流程候選，也不代表已核准一個面向使用者的自動更新功能。產品 Scope、Feature Obligation、Evidence 與 Implementation Authorization 必須分開，定義見 [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md)。

## 15. C10-G4 R1｜可運行技術配置、角色與復原證明（設計候選）
承接 §2–12、EV-01、AR-02、NSD G1/G2 R3、SAD R6、ICD R5 §3.2。單一模組化 API + PostgreSQL + 私有 Storage + Auth、App/Widget 同包為最小部署候選。選 CL-01 優先比較而非供應商採用；本機以核可 Supabase/PostgreSQL 路線驗證真實交易/角色/Storage/Auth，不以 SQLite 原型冒認。若平台不能提供同連線交易、鎖/一致讀、受限角色及可驗恢復，先替換 adapter 或調整 hosting，不能放鬆權利與 Guard。無新服務、帳單、部署或正式環境授權。

### 15.1 環境責任與資料流
| 環境 | 最小配置／責任 | 隔離及退出條件 |
|---|---|---|
| 本機 | 開發者：可重現建置、單元及合成資料；本機 PostgreSQL/Auth/Storage 的適用實際功能 | 無正式憑據/資料；T15 仍暫停，具備合法環境及實作授權才開始 |
| 隔離整合 | 工程責任人：固定版本的 API、真 PG/角色、兩合成帳號、私有媒體、Android/Glance 裝置測試 | 每環境獨立 issuer/audience/DB/bucket/key；跨環境 token 拒絕；CI 測試憑據最小、短期 |
| Staging | 發布及恢復責任人：候選 release manifest、遷移、故障/恢復演練 | 不使用未授權真實資料；與正式帳號/桶/密鑰隔離；可依實際需要建立，不為湊環境而租用 |
| Production | 具授權維運者：核可版本及真實使用者資料；操作、事故、備份、成本責任明確 | HGR 通過後仍需正式實作/資源/發布授權；監控及恢復證據必備；禁止測試角色或 Dev credential 連正式資源 |

責任角色是能力與權限，不等於指定人員：runtime role 只操作必要業務資料及私有媒體，不使用 owner/BYPASSRLS；migration role 獨立、有界命令及審計，不能作一般 API；maintenance role 僅對帳/清理/封存，不能隨意擴權；backup/restore role 獨立受控、不得繞過恢復隔離；release signer 與 CI builder 分離，簽署私鑰不進 repo/log，服務密鑰按環境輪替。事故責任人與替代聯絡人、批准及費用由後續實際工程核定，不設無授權 on-call。

### 15.2 版本與演進契約
release manifest 至少繫結 commit、API contract revision、DB migration checksum、App version/signature identity、artifact digest、可接受的 client/server 版本範圍及 rollback/roll-forward 條件；不將同 monorepo commit 當所有單元同步發布義務。MVP-C01-draft.1 保持；vNext 先有完整 schema/consumer 差異與接受條件，未支持版本安全拒絕。新增遠期資料採 expand→migrate→verify→contract；舊欄位/接口仍受原義務保護，dual-read 可按需但單一寫入權威；回填與唯一性、權限、防重放驗證通過且舊 consumer 退役才 contract。DB 已不可逆遷移時優先向前修復，不以回滾映像復活舊資料。Android 固定簽署連續性及資料遷移另承接 T18；不能假設自動安裝跳過 OS 確認。

### 15.3 恢復隔離及不可回退證據
G2 的 recoveryEpoch、Account fence、Membership epoch、withdrawal/hidden/credential generation、Guard 終態是恢復時必須保全的有效否定／防重放事實。推薦獨立故障域、受限且可核驗的持久恢復證據來源（候選為連續 DB 日誌/異地受控存檔＋必要可信事件證據，或具等價保證的 provider 機制）；同一被回滾 DB 的 ledger 不獨立。不可用普通雙寫冒稱原子跨 store；若最後已提交交易沒有獨立證據水位、無法證明缺口範圍或存在未證晚到事件，受影響 account/group/resource 保持 quarantine，必要時整個服務不開放。水位必能與實際 commit/原狀態對帳；不能只比較 wall-clock/備份時間。

復原序列：停止受影響流量與背景工作→固定 DB/Storage/可信證據來源及舊 epoch→隔離還原→補回已證不可回退事實並對帳引用、私有物件版本、缺件和撤回→逐 scope 判定安全性與結果知識（未知保持 unknown，不以新 operation 重播）→獨立持久產生不會隨舊備份回退的新 recoveryEpoch、使舊 cursor/ref/upload generation 失效→在受控服務中驗負例→按授權逐範圍恢復合法讀寫。若證據缺失不得用新 epoch 代替資料證明。DB 有記錄而 object 不存在，適用合法占位/不可用狀態，不補猜原圖；Storage 孤件不成可讀資源；清理須核對最新 tombstone/引用及 grace policy。資料保全與刪除權利優先於回復方便。

### 15.4 運行充分性與可延期事項
| 風險／品質 | 設計必要控制 | 正式工程證據（未執行） |
|---|---|---|
| 安全與隱私 | 分環境受限角色、可信 actor/fence、每次新讀重驗、拒跨群及復原復活 | 真 PG/Auth/RLS/Storage 負例、credential/epoch 失效測量 |
| 交易及重試 | 單一 UC/slot/鎖序、unknown 不假回 rollback、operation replay 不重複 | 同鍵競爭、離群/撤回並行、連線中斷與回執丟失注入 |
| 版本及更新 | manifest、相容拒絕、expand/migrate/contract、簽署連續 | 新舊 client matrix、migration rehearsal、App/Widget 更新實機 |
| 備份及復原 | 獨立水位、quarantine、資料/媒體對帳、epoch 防復活 | DB/Storage 不同時間 restore、證據缺失拒絕、舊 ref/cursor/operation 重放 |
| 資源及成本 | 記錄實際儲存/下載/DB 連線/請求/備份/更新負載；按合法保留策略 | 合成代表負載與真平台報價；未核可容量、SLO、RPO/RTO、保留期限，不能冒作通過 |
| 使用者體驗 | 弱網區分未提交與未知、失權/已知失效重驗、Widget 盡力刷新不虛承諾 | Android/Glance 實機、離線/重綁/換帳/弱網、可及性檢查 |

正式 hosting、後端語言、provider 功能選擇、地區、費用、SLO/RPO/RTO 數值、保存期限及商店渠道可依真實資料與權限延後裁決；不能延後的設計責任是可判定授權、持久化一致性、錯誤知識、版本相容與恢復隔離。尚未做任何真平台或恢復演練。

## 16. C10-G5 R1｜版本、刪帳及恢復責任整合
G5 wire R1 只供審查，未發布；正式 API adapter 的 version allowlist、schema hash、migration checksum、app build/signature/channel、compatible version range、環境及批准須同一 release manifest。先在本機/隔離整合驗證真實 transaction/lock/Storage/Auth、失敗注入及舊新交換；Staging 僅按真實發布/restore 需要建立，Production 不提前操作。不可用回退 schema 復活已失效權利；回退需對應 data migration、negative facts、guard、key generation 及支持窗，不能證明安全則受影響範圍停止讀寫。API adapter 只轉 wire，不能複製領域權威；舊 credential replay 若不能安全承接需明確拒絕/退出支持，不偽相容。

刪帳 lifecycle / cleanup：runtime UC 可信 fence close + durable deletion intent；maintenance 只在受限角色下經原 writer 重入處理本人作品撤回及 credential/qualification，不能繞過 domain/ownership；獨立證據記錄邏輯不可見與物理 cleanup 狀態；刪帳完成需對帳全部本人作品和負面事實，不以 Auth provider user absent 代替。restricted status mechanism 需有可驗本人的權限與期限、撤銷、事件／資料保存，不使用舊普通 session 或 operationId bearer；未證安全不發布該入口，保留核可人工處置。恢復時必驗 deletion fence、作者撤回、Guard 與資格水位；缺失 quarantine。日誌不含 bearer、原圖、私有草稿；事故角色/密鑰/保留期/清理窗口/恢復目標仍待實際責任與證據。F001 作者權利與刪帳承諾未取消。RPO/RTO、hosting、供應商、預算、上線時程等仍可依 HGR-R06/R07 延期；真實安全與恢復驗收不可免除。
