# NSD｜Nooki Software Design

**0.3 研究候選｜2026-12-11｜未正式共同採用**

本版接續 v0.2 全域設計，新增 [MVP-D01 首版使用閉環](mvp-design.md) 及旅程逐需求追溯視圖；下文 0.1/0.2 章節保留歷史與既有規格。現行模型及檢查結果見末節。

本規格描述 Nooki 軟體本身的設計物件、組成、細化、資料及行為、模組責任、介面、實作和驗證的記錄方式。不是 AI 行為規則、軟體生命週期強制流程、TWINMOD 替代框架或新的產品基準。設計文件與工程視圖是實質成果；不因減少文件數而省略必要設計。只消除重複權威、無用途的文件及重複手工繪圖。

## 1. 來源、權威與研究取捨

- arc42 Building Block View：保留黑箱/白箱及遞迴分解，未採固定文件模板：<https://docs.arc42.org/section-5/>。
- ISO/IEC/IEEE 42010:2022：以關注事項、架構視角及模型種類組織描述：<https://www.iso.org/standard/74393.html>；只參考公開摘要，未做逐條符合性審查。
- C4：選取適當的系統、容器、元件及程式抽象，僅用於適合的軟體結構視角：<https://c4model.com/abstractions>。不將其固定抽象類別當作所有設計階層。
- NASA SWE-052/059：雙向追溯、設計與需求及測試的關係：<https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695427/SWE-052%2B-%2BBidirectional%2BTraceability>、<https://swehb.nasa.gov/pages/viewpage.action?pageId=16455138>。借用實務，不宣稱 NASA 合規。
- UML、ERD、適用的 JSON Schema / OpenAPI 可作本體的具體模型或交換格式，未要求全部採用；NSD 不重新發明這些文法。
- 共同產品決議 NCK-20261210-R1、既有正式 Feature 規格及其核可效力、個人產品決議 DW-D01、LP-D01、EX-D01、INV-D01 等不變。TWINMOD config/research/management/tasks/record/planning 維持唯一專案管理權威。既有 Spec Kit Lean / Living Spec 作工程方法，不另建平行任務清單；NSD 為設計內容組織方式。
- 現行知識來源以 `knowledge/product.md`、`knowledge/backend.md`、`knowledge/experience.md` 等有效內容及各正式規格為準。0.2 索引已擴展至現行六份知識、planning/record/research 三份管理來源、共同基準、公開前端標題及隔離骨架 README。`source_snapshots` 記錄九份取得 raw 的來源 SHA-256 與 file_id，另外保存 Git blob 及文字來源資格；舊 FA 文件仍以 0.1 的文字結果承接。不讀果子私人研究。不冒稱全庫遷移或舊規格完整差異審查。

### SE-RP01 橫向驗證切片維護入口（現行，@3）

以下原件是可持續深化的局部候選，補足 HGR-02–05；不是另立正式模型或取代共同基準。更新時依 SE-01@3 原位修訂主來源、版本、狀態及必要引用，不按每次對話另存一份設計。共同採用後才更新原產品／NSD graph／介面契約及相關投影，保持唯一有效規格。此索引不代表既有 `nsd-model.json`、`nsd-view.html` 已消費新切片。

| Slice | 主要設計來源／證據 | 狀態及消費關係 |
|---|---|---|
| SE-RP01-B1 | [資格、邀請與治理](b1-membership-governance.md)；[有限模型](b1-governance-model.py) | 局部候選，B1-D01–05 未共同核可；B2/B3/B4 消費資格、epoch、權利及治理例外；22/22 抽象檢驗，非真實實作 |
| SE-RP01-B2 | [照片分享與可靠發布](b2-photo-publication.md)；[有限模型](b2-publication-model.py) | r1 局部候選，B2-D01–05 待共同確認；B3 消費合法已提交 Post 與讀取語意，B4 消費重放、fence、失權及復原責任；21/21 抽象檢驗，非真實實作 |

| SE-RP01-B3 | 本節 §1.2 合法檢視候選 | 前輪聊天推導已補存，未完成有限模型／真機；不宣稱原 wire 或 graph 已採用 |
| SE-RP01-B4/B5 | planning SE-RP01 §5、HGR-04/05、product.md | 保留同步／安全／復原及擴充驗證義務；按領域實際缺口取用 |

### 1.1 SE-K｜全域工程領域視圖與領域概念（2026-12-12）

角色是成果責任，以下識別是知識索引而非新 Task、Target 或 NSD model node。各行主要來源為現存原件；成熟度只表示已有設計種類，非完成率或本輪全部重驗。既有 219/556 graph 未重新生成；該圖不冒稱消費新個人決議。後續由有效原件逐步修訂對應模型與必要視圖；共同契約不因候選變更。

| 領域 | 現有來源／深度與缺口 |
|---|---|
| SE-K-P01 定位願景；P02 使用者情境；P03 價值與概念；P04 能力與範圍；P05 演進與價值驗證 | product.md、experience.md、R1、T14：已有方向及試用設計；DM-D01 最新個人方向；真實價值證據待條件 |
| SE-K-M01 需求；M02 功能架構；M03 領域模型；M04 行為規則；M05 品質與接受條件 | product/photo/drawing/experience.md、NSD、HGR-02、HGR-04/05、B1/B2：L1–L4 不均；優先 M03 全域概念及 M02 能力關係，再按實際政策與消費需求深化；B3 補存見下 |
| SE-K-F01 UX；F02 IA；F03 視覺語言；F04 介面互動；F05 客戶端；F06 品質驗證 | experience.md、HGR-03、release.md、公開原型：已有旅程與候選；果子私人設計未核實；真機與責任人確認未證 |
| SE-K-B01 系統；B02 領域模組；B03 資料；B04 契約；B05 動態一致性；B06 安全；B07 基礎設施運行 | NSD、architecture-ar02.md、backend.md、MVP-C01-draft.1、PG-01、HGR-02–05、EV-01、B1/B2：已有 L3/L4 候選及部分合成證據；共同權利、契約、實際環境與故障證據未完成 |

#### 全域概念模型（M03，L1；DM-D01 為 product.md 唯一個人產品決議）

小窩 Group 是共同生活核心；Account 經 Membership 與 Group 建立資格，邀請與治理改變該關係。小窩中的應用服務互動價值，但不由小窩模組包辦其行為。Post 是獨立的生活分享；MoodRecord 屬獨立心情系統，Calendar 是其檢視而非另立業務權威。Activity 目前依賴 Post 能力以提供共同參與；每日主題 T1 自願一般貼文與活動不自動合併。Media、Comment、Annotation、Tag 為適用的表達或互動概念，不強制每個應用支援；僅共同 R1 許可的貼文留言關係現行有效，心情回覆待裁決。Projection（生活集、個人版、日曆、Widget）消費合法資訊而非建立新權利。身分、授權、資料生命週期與同步是跨領域約束。區分 dependency（缺少對方不能成立）、reuse（實際共用能力）、reference（借鑑而無程式相依）；不把領域概念直接映射成資料表、部署單位或通用引擎。

概念關係：Account—Membership—Group；Group 為各應用的共同交流範圍；Post 與 MoodRecord 各自獨立；Activity→Post（當前依賴）；Calendar→MoodRecord（檢視消費）；Widget→合法內容投影（首版照片）。目前尚未裁決應用設定是否逐窩獨立、參與貼文是否與一般貼文共享實體及其跨檢視生命週期、跨群心情、可用互動種類、刪除/保存及具體 UI。這些不應從核心概念自動推定。保留一群一窩、不復活空間工程及首版照片＋自願 Widget。

設計接受情境（尚未實測）：移除心情應用或心情照片能力不破壞一般貼文；活動規則改變不改寫一般貼文規則；活動依賴不可用時不得假稱參與成功；不同小窩不得混用資料；共用繪畫改進不強迫所有應用開放；Widget 點入重新驗權。B1/B2/B3 驗證身分、發布、合法讀取；B4 驗證失效與恢復；B5 驗證擴充及應用獨立性。M03 下一主題為小窩與應用的適用／配置關係，先比較統一供應與逐窩啟用，不能從小窩中心推定每窩可安裝應用。相關舊 EX-D01 M1 心情貼文依賴已由 DM-D01 局部取代，原共同 R1 和 draft.1 不改。

#### M03｜應用作用域與生命週期深化（2026-12-12）
產品權威見 ../product.md Product Goals、DM-D01/D02。以下為工程候選，不是新共同決議或資料庫規格。
| 概念 | 寫入責任 | 作用域與依賴 |
|---|---|---|
| MoodRecord | 個人作者 | 個人內容，群組合法引用最新版本；不依賴 Post |
| MoodInteraction | 心情應用 | 群組與心情引用的組合；留言及交互選項不得跨群混用 |
| Post | 貼文應用 | 群組發布、作者管理、既有撤回與有效歷史 |
| Activity | 活動應用 | 依賴合法 Post；活動結束不自動等於撤回 Post，具體規則待裁決 |
| Calendar / Widget | 檢視責任 | 讀取合法來源，不獨立授權或改寫內容 |
| EmotionBottle | 回顧責任候選 | 依賴心情有效來源；歸屬、快照與分享待裁決 |
| MemberWall | 貼文檢視 | 同群有效成員及其合法作品；不跨群、不獨立保存 |
心情預設全部合法群組不等於所有群組歷史無條件可讀。候選讀取條件：有效會員資格 AND 內容有效 AND 該群分享資格；互動另須群組互動資格。更新個人心情只改內容，不搬移群組留言；離群停止該群讀寫，不推導刪除個人紀錄或他群互動。重新加入、刪除、歷史可見及分享例外需另定。驗收反例：A/B 群留言隔離；更新心情不建立 Post；失權群不得藉日曆或 Widget 重新讀取；回顧功能不得繞過來源權利。僅桌面設計推導，未執行測試。下一主題：內容生命週期與回顧權利，並消費 B3 既有合法檢視設計。

#### M03-LC01｜群組與個人生命週期（2026-12-12，工程候選）
權威：product.md DM-D01–03、LP-D01、DW-D01；承接 B1 membershipEpoch、B2 發布、B3 合法檢視。區分資料存在、現行權利、檢視存在；不等同物理刪除。GroupMember 為穩定的群組內歷史作者身分候選，Membership 為可終止且重入換世代的資格；不要求兩張實體表。GroupMember 不可用於授權。

| 事件 | 群組資料 | 個人資料 | 權利及檢視 |
|---|---|---|---|
| 首次加入 | 建立群內身分及資格 | 帳號不變 | 可讀合法有效歷史；成員牆可見 |
| 退出 | 歷史身分、有效貼文保留；心情互動保存細則未決 | 不因單群退出刪個人心情 | 終止該群資格；該成員牆消失；本人受控群組快取清理 |
| 重入 | 沿用歷史身分，新資格世代 | 個人資料不重建 | 重新驗權並恢復有效作品檢視；舊世代寫入及晚回應拒絕 |
| 撤回貼文 | 貼文不再合法可見；依附互動不得繞過來源 | 不影響獨立心情 | 所有受控貼文投影失效；實體清理另定 |
| 個人移除 | 不改其他成員內容 | 本人隱藏狀態持續 | 本人各合法投影過濾，重入不復活 |
| 更新心情 | 各群互動不搬移 | 修改個人心情內容 | 合法群即時引用；不保證舊留言語境 |
| 群解散 | 終止群組服務及所有資格；保留/清理期限另定 | 不連帶刪獨立心情及他群資料 | 群組投影消失；已知失權不再取用 |
| 帳號刪除 | 歷史作者表示、內容處置與治理接任待既有 T09/B1 裁決 | 刪除義務及期限待定 | 終止會話及資格；不得藉歷史身分恢復權利 |
| 媒體過期 | 不等於作者撤回；依原有效性規則 | 不連帶刪其他內容 | 不恢復過期媒體；空態/不可用依 B3 |

候選不變式 LC-I01：MemberWall(g,a,v) 僅在 g 有效且作者 a、觀看者 v 具當前合法成員資格時存在；內容為同群同作者且對 v 合法可見的有效作品。LC-I02：歷史作者識別不等於資格；重入沿用作者關聯但不得沿用 epoch。LC-I03：任何投影不能增加來源權利；退出者舊作品可留在生活集而其成員牆不存在。LC-I04：個人心情更新不改群組互動的作用域；預設全部分享只指合法群組，入群前有效心情歷史依 DM-D04 可見；共同貢獻範圍另定。LC-I05：活動依賴貼文，但活動到期、撤回及參與紀錄的連鎖需按活動產品規則裁決，不假定等同普通貼文。LC-I06：群組刪除不連帶刪個人獨立資料；帳號刪除不得由歷史保留推導永久個資保存。

桌面反例義務 LC-V01–08：退出仍有歷史作品但無牆；重入只恢復合法作品；跨群同作者不得混入；舊 epoch 寫入不得成功；撤回及個人移除不得由牆復活；更新心情不改他群留言；解散 A 不影響 B 及個人心情；帳號刪除不藉歷史識別授權。尚未執行模型或產品測試。FE 消費檢視存在/失效與空態，BE 消費身分/資格/來源權利分離，PM 消費 DM-D04 心情歷史及情緒瓶雙作用域，活動終止仍未決。現行 draft.1、graph、共同 R1 不改；首版不擴張。下一主題為心情日曆與情緒瓶的歷史可見性及回顧生命週期。

#### M03-LC02｜心情及共同歷史（2026-12-12，工程候選）
來源 product.md DM-D02–04；承接 LC01。MoodRecord 以個人及邏輯日期唯一，內容為表情與文字；日期規則未決，不將 UTC 日期當成產品日。MoodInteraction 以 group、record、互動者關聯，群間隔離。MoodCalendar/MoodBoard 為合法檢視，PersonalMoodBottle/GroupMoodBottle 為衍生回顧；非六張實體表。現任成員可看合法有效的入群前心情，不按 membershipEpoch 截斷歷史；離群終止存取及後續貢獻，不抹除既有小窩貢獻。

區分三種關係：原始紀錄歸屬、當前觀看授權、歷史貢獻資格。候選 Contribution(group,record,member,participation interval) 表示已成立的共同歷史，不授予觀看權，不複製文字為預設。可由有效參與區間與紀錄事件推導或保存最小關聯；前者簡單但補登/改期/區間清理可能改寫歷史，後者穩定但需一致性與撤回處置。不得直接以現任成員清單重算歷史，也不得將所有可見歷史自動計入共同貢獻。退出後修改舊紀錄是否改變歷史總結、原始撤回如何影響衍生值、同日進退與補登歸屬待裁決。即時計算與固定快照保留比較，不採用不可撤回快照。

候選不變式 LC-I07 每人每邏輯日最多一筆有效心情；I08 同一紀錄跨群引用而互動隔離；I09 觀看授權與歷史貢獻獨立；I10 退出不消除已成立貢獻且不得新增退出期間貢獻；I11 衍生檢視不得繞過來源撤回與合法權利，具體刪除政策待定。反例 LC-V09–15：同日並行更新、跨群留言隔離、新人讀舊心情但不自動改寫共同歷史、退出保留舊貢獻且拒絕新貢獻、重入不重複計數、來源撤回不由衍生檢視復活、群解散不刪個人瓶。尚未執行測試。

跨角色：PM 維護日期與貢獻語意；FE 提供簡化表情/文字、日期總覽與雙作用域瓶，無填寫義務；BE 維護唯一性、群隔離、授權與衍生失效。下一主題為活動的貼文依賴、期限與歷史參與，沿用三關係區分但不強制共用模型。共同 R1、draft.1、graph、首版不變。

#### M03-LC03｜活動與貼文發布情境（2026-12-12，工程候選）
來源 product.md DM-D05；取代每日主題與活動分離的候選。Activity 為群組主題及 24h 期限；Post 保留既有內容權威，發布情境候選為 ordinary 或 activity(activityId)，後者須同群且每作者每活動最多一筆有效作品；是否允許撤回重發待裁決。ActivityView 依合法來源聚合，不另建作品或報名權威。活動參與由已提交作品推導，不由草稿、上傳或點擊推導。發起來源與權限未決。

候選發布流程：既有 B2 準備媒體及提交，活動情境與 group/epoch 一起凍結；提交時以可信服務端時間、現行資格、同群活動、唯一性及內容有效性原子裁決。期限候選為 [start,end)，逾期拒絕新參與；不得自動轉一般貼文或更換目的地。已成功提交的重試應返回原結果而非再次參與。活動結束不等於作品撤回；歷史讀取重驗權，結束後留言及更新未決。一般發布不依賴 Activity；心情不依賴 Post。分類不是新的媒體類型，不強制通用應用引擎。活動作品是否納入成員牆及 Widget 尚待裁決，普通生活集排除活動作品。

候選反例 ACT-V01–08：截止邊界與晚提交；同作者並行發布；跨群活動 ID；退出及重入舊 epoch；成功提交後逾期重試；撤回不得由歷史復活；活動分類不得混入普通生活集；未啟用活動功能不阻礙一般發布。尚未執行測試。PM 消費分類與期限，FE 沿用發布旅程並辨識活動目的地，BE 消費原子裁決及合法檢視。共同 R1、draft.1、graph、首版不改。下一主題：跨應用發布情境、資訊投影及共用能力的最小邊界。

#### M03-LC04｜資訊作用域及跨端狀態（工程候選）
承接 LC01–03、B1/B2/B3、experience.md LP-D01。IA 分個人、當前小窩、情境操作；不固定底部導覽。AccountContext（帳號/session incarnation）、NookContext（目前群組）、ViewContext（查詢及 generation）、OperationContext（凍結 actor/group/epoch/目的地/opId）、WidgetContext（獨立實例綁定）分離。個人心情不因切群改歸屬；活動沿用貼文發布但凍結活動 ID。切群不等於失權。Widget 是衍生投影，不是內容權威。

#### M03-LC05｜跨端同步與一致性（工程候選）
權威服務維護提交內容、資格、個人隱藏與互動；裝置維護暫態編輯、當前檢視及可失效快取；DM-D07 已否定一般發布草稿系統，LC07 承接新方向。同步候選：登入/恢復先重驗 session 與有效群組，再按作用域取得版本化快照或增量；通知僅提示重查，不是授權或內容權威。增量需有連續游標及撤回/失權標記，缺口或版本不相容改取合法快照；不能將舊快取與新資格直接合併。首版可先用既有 SyncGroupState 與合法查詢，無需新增通用事件平台。個人心情並行更新候選使用服務端 revision 條件寫入，衝突取得最新內容再由本人決定，不靜默覆寫或增加第二筆；不將此擴充塞入 draft.1。

狀態分軸：資格 unknown/valid/revoked；資料 absent/current/stale/unavailable；操作 editing/pending/committed/rejected/unknown-result（候選；editing 為暫態，非持久發布草稿）。網路失敗不等於失權，未知提交不等於失敗；重試同一意圖依 B2 回執，禁止自動改目的地。收到已知失權時清理相關受控快取及 Widget 投影，拒絕晚回應；不承諾離線遠端抹除。離線可讀期限仍未決。回應消費核對帳號/session、group/epoch、view generation、requestId；Widget 另核對實例及綁定世代。歷史與衍生值重驗來源合法性，不能由同步復活撤回內容。

反例 SY-V01–08：換帳晚回應、切群晚回應、重入舊 epoch、增量缺口、提交成功但回應遺失、跨裝置隱藏同步、同日心情並行更新、Widget 重綁與失權。待模型與實機驗證。FE 負責狀態呈現與消費閘門，BE 負責權威提交及同步語意，PM 負責合法性與例外行為，Product 核對低負擔；責任不綁人員。共同 R1、draft.1、graph、首版與 HGR-01 不改。

#### M03-LC06｜安全、離線、失效與恢復（工程候選）
承接 LC01–05、B1–B3、AR02、HGR-04 Q01–03/Q05–10、HGR-05 DC07/08/10、EV01。安全責任分裝置憑據與快取、身分、領域授權、資料與媒體、運行；不新增部署單元。服務端從可信 session 推導 actor，每次操作重驗資源作用域及資格；媒體私有，短期存取憑據的剩餘有效期須納入撤權風險，不宣稱即時收回。營運紀錄排除正文、憑據與媒體內容。

離線創作與正式提交分離：先前「草稿本機保留」候選已被 DM-D07 的一般發布無草稿方向取代；不自動補發貼文或改投一般貼文。低負擔回饋待連線送出須重驗原目的地、epoch、期限及版本；未知提交保留最小對帳資訊，不能演變成一般發布草稿。見 LC07。治理需服務端確認。離線觀看比較禁止、有限期限快取、直到得知失權三案，有限期限為研究推薦而非採用；App/Widget 可不同，期限與可信時間及重啟策略未決，已知失權優先於期限，OS 未排程殘留不可承諾即時抹除。未知資格不等同退出。登出與失權清理受控範圍，暫態編輯／待處理回饋及最小對帳資訊的處置與跨帳隔離另驗；切群僅失效檢視，不撤權。所有晚回應含媒體與背景工作在寫入及呈現前核對 session、group/epoch、generation，Widget 另核對綁定世代。撤回失效全部引用；媒體不可用不等同撤回；活動結束只終止新參與；心情更新不跨群複製互動。

恢復：程序死亡保留原意圖及未知結果；依 B2 回執對帳，同 ID 同參數重試須在有效防重播條件內，不能由回執缺失推論未提交。服務局部故障有界退避、不降權、不虛報成功。備份恢復先隔離受影響讀寫及維護程序，建立恢復 fence，對帳 DB/Storage、獨立撤權/撤回/邀請及回執證據；證據不足維持隔離，不復活舊權利或重放意圖。RPO/RTO、保存期限、離線期限及正式容量待裁決。沿用 EV01 相容發布及向前修復策略。

候選驗證 SEC-V01–10：跨群 ID/媒體拒絕；登出後晚回應；離群後媒體晚到；離線期限及時鐘回撥/重啟；Widget 未排程與重綁；逾期活動發布及待處理回饋；提交成功回應遺失及回執過期；DB/Storage 局部故障；還原舊撤回/資格及回執；維護工作跨恢復 fence。量測依 Q02/Q06/Q09 分離服務端拒絕、裝置可執行後清理、未排程殘留、RPO/RTO；尚未執行測試。首版只承接照片與 Widget 必要義務，擴充不前置；共同 R1、draft.1、graph、HGR-01 不改。

#### M03-LC07｜近期產品需求恢復與下游設計修訂（SE-RC01 R3，候選）

來源 `../product.md` DM-D06～D11、`../experience.md` UX-R3-01～05，個人產品方向與工程候選分離；本輪不改共同 R1、draft.1、graph、正式 API/SQL、網站及 HGR-01。下列是可被下游消費的設計約束及問題，不重新定義產品需求。LC04–06/B3 相容的資格、作用域、失效、可信服務確認、同步與恢復安全責任保留；被取代的普通發布草稿/生活集只按發布時間候選不得繼續使用。

| 需求 Ref | 工程候選／必要責任 | 下一設計及驗收缺口 |
|---|---|---|
| DM-D06 | Post、MoodRecord、各應用自己的交互/回顧保持領域邊界；Activity 引用貼文；個人綜合回顧是合法來源衍生檢視，不建通用 Work/Feedback 資料模型；小窩情緒瓶保留 | 消費 LC01–03，個人回顧的來源、視窗、權限與成本；無需新應用前置首版 |
| DM-D07 | 發布服務端提交與確認；已知失敗取消且不入自動發文佇列。未知結果保留最小 opId/作用域/指紋與必要對帳證據，按 B2 回執條件查明，不自動以新 ID 重發；不保存整份投稿作長期草稿。低負擔回饋的待連線送出是不同作用域，重驗資格與內容可用性，候選以成員回饋當前狀態/版本合併 | SYS.BEHAVIOR/DD.CONTRACT 深化已知失敗與未知提交、可重試/不可重試、並行及失效；F001 專屬創作草稿需原規格對照；不直接改 B2 正式 wire |
| DM-D07/10 | 服務權威持久內容、合法成員偏好與個人狀態；換機先驗權同步，裝置暫態與 OS Widget 位置不冒稱可還原；通知事件不作內容/權限權威 | ARCH/UX 驗證換機、不同裝置權限、重入偏好與已清理內容；保留舊 session/epoch 反例 |
| DM-D08 | 媒體可用性與紀錄存在性分離；依保留政策及實際資源降級或清理，原件/縮圖同樣驗權；撤回不能經衍生投影復活。服務與資料初本機後租雲 | ARCH.QUALITY 粗估群數×媒體量×大小×保存期與讀取成本，分原件/衍生/備份；策略期限、失效語意、匯出和 restore fence 未定 |
| DM-D09 | 貼文回饋每成員一份當前狀態（候選 scope = group/post/member）；多元素可編輯、排序最近操作往右；元素識別與版本合併待設計，不能由歷史操作次數製造多份留言；附加註記不覆寫原貼文 | SYS.DOMAIN/BEHAVIOR/UX/DD 研究並行更新、撤回/離群/重入、容量、實際回饋集合彈性排版；不為未參與者建實體槽位 |
| DM-D10 | 每小窩成員接收偏好屬個人狀態（候選保存鍵不綁 OS 安裝）；通知與未讀可各自投影，預設及細項不改內容權利；Widget 只取合法最近投影，無新資訊保留 | UX/ARCH/DD 比較偏好粒度與重入承接、通知事件辨識、背景更新/撤權實證；不預定通知矩陣 |
| DM-D11 | 生活集近期活動排序候選與 Widget 可共用活動時間的語意，不等於共用畫面或歷史檢視；原 createdAt 不變；以服務權威更新結果決定排序，不依本機操作時間；活動分類隔離 | B3/DD 檢查動態排序與游標/重複漏項；何種修改觸發上升、並列及失效規則未定；首版無回饋不擴契約 |

設計驗收候選 LC7-V01～08：① 已知離線發布取消且無自動補發；② 提交成功回應遺失不重複發文；③ 待送回饋遇失權不提交；④ 換機恢復合法資料與偏好；⑤ 媒體過期仍有適用紀錄而撤回不復活；⑥ 同成員多次回饋一份、重新點選排序改變；⑦ 不同小窩通知偏好隔離、無新 Widget 保留合法內容；⑧ 舊貼文新回饋上升、原時間不變且動態翻頁不混群。僅已建立驗收條件，未執行產品/DB/Android 測試。已核對文本層的需求/設計連結；後續按實際工程缺口深化，不回到無目的產品訪談。

### 1.2 SE-RP01-B3｜合法檢視、歷史與 Widget（補存前輪候選）

來源：MVP-C01 C02/C05、HGR-03 FE-J04/06–09、FE-F03–06、HGR-04 Q02/Q06、HGR-05 DC-04/05/08、HX-03/04/08，承接 B1 資格及 B2 已提交 Post。Product：生活集主動觀看、歷史與詳情回顧、Widget 自願低負擔接觸；首版僅照片。PM：同一合法內容判定，按當前身分、group/epoch、已提交、有效/未撤回、本人隱藏、媒體可用性形成各檢視；媒體過期不等於撤回，退出不自動撤回有效作品，重入新世代，切群不是失權；DW-D01/LP-D01 為既有個人方向。FE：App 與每 Widget 實例獨立選群候選；正常／合法空／離線待更新／媒體不可用／未配置／失權分開，點入重驗，移除 Widget 不退出群組；離線持久化與期限未決。BE：ListGroups、ListGroupPosts、GetPost、GetMedia、GetActiveGroupFeed、SyncGroupState、HideForSelf、WithdrawPost 沿用 draft.1；不另建 Widget 貼文權威。

候選 B3-D01 共用合法來源；D02 歷史 createdAt/postId 降序候選、生活集及 Widget 近期 lastActivityAt/postId 降序候選（DM-D11；首版無回饋時兩時間相等，未來回饋不改發布時間）；D03 群提交單調序列作首屏 watermark、仍以原 createdAt/postId 作展示排序，游標綁 actor/group/epoch/query/version/order/upperBoundary/lastKey/expiry、每頁重驗權，拒絕時鐘回撥新提交混入，不保證靜態快照。比較 offset、時間 keyset、序列上界、長期 snapshot；需證明交易內可見提交序列而非單純先分配號碼、並行提交及成本。D04 每 Widget 獨立綁定；D05 account/session incarnation/projection key/group/epoch/query generation/requestId 消費閘門、失效分級；draft.1 group NOT_AVAILABLE 保守失效該群並重查，不把新細粒度語意偷塞舊版；D06 有界、盡力刷新，不承諾 OS 即時或離線像素遠端抹除。驗證反例待執行：同時發布及時鐘回撥、撤回與翻頁、跨群游標、重入舊 epoch、換帳晚回應、Widget 重綁／移除、媒體過期與群失權、離線與恢復。無有限模型執行、真機、DB、網路或共同採用證據；本節僅補存前輪結論，後續按 SE-K 相關領域深化。離線政策不由本次決定。

## 2. 設計物件規格

一個 Design Object 是可被穩定引用的軟體設計單位，不等於文件、段落、任務或物理部署單元。抽象深度由相對關係及視圖根節點決定；不具絕對 Level 欄位。每個物件應有可理解的外部責任；需要時才展開內部細節。文件可保存多個物件，複雜物件也可由多個文件/標準模型共同表述，但必須有單一有效定義位置。視圖不是額外的產品決議權威。

最小欄位（`nsd-model.json` 例示）：
- `id`：穩定且唯一識別，不從階層位置生成，移動與重命名不改 ID；拆分/合併保留前後身分關係，不能重用退役 ID。初版模型使用可讀助記 ID，非正式凍結命名。`type`：capability, requirement, module, interface, entity, behavior, implementation, test, evidence, decision；類型不是深度。`title` / `definition`：可理解的主張與責任；本輪 definition 是來源摘要/候選配置，不取代原來源。
- `revision`：物件定義版本，語意改變需修訂；顯示名稱微調是否改版依相容性判定。`source`：來源 key + anchor，指向唯一權威定義或研究原件；`source_snapshots` 鎖定被索引的資料版本，來源變更是回查訊號而非自動覆蓋。正式採用時應支援精確章節/ID/commit 及內容指紋，0.1/0.2 只驗證可取得 raw 原件的 anchor 字串存在及檔案 SHA，未逐句自動證明 entailment。
- `authority`：candidate / personal / joint_direction / approved / historical / reported。共同方向不等於工程核可；reported 僅指既有資料記載的證據；此 prototype 未檢查完整核可簽章及授權來源鏈。物件有索引、已採用、實作存在、驗證通過是獨立事實，不能混用單一「完成」欄。
- `scope`：mvp / extension / exploration / deferred / excluded；本輪 mvp 表示首版相關候選，不表示所有群組治理細節或內容政策均已核可。父節點的 scope 不自動傳到全部子物件。requirement `category` 區分功能或品質/約束；需進一步描述可觀察行為、量化品質門檻、條件及例外。未定即未定，不自動填入數字或預設政策。
- `test`：定義驗證目標、條件、方法、預期結果及驗證層級；`evidence`：結果、層級、來源資格（source_report 或 observed）、可追溯 execution_ref（observed 必須有），以 supports 連接被執行的 test 版本。真實證據還需環境、輸入、工具版本、原始紀錄與適用範圍；prototype 尚未自動解析這些原件，不能憑填入 observed 自動授予驗收資格。

### 2.1 物件的黑箱/白箱表述

任意可分解物件的黑箱記錄目的、邊界、外部輸入/輸出、責任與約束；白箱記錄子物件及其互動。Capability 的分解不等於 Module 的分解。模組可依複雜度展開到資料及操作；資料實體可依需要展開為資料結構，但應依 allocatedTo、uses 等關係連到其責任模組，而非混入同類 partOf 樹。要求的黑箱/白箱細節由風險及設計問題決定，無強制葉節點深度。

### 2.2 關係契約（方向不可混淆）

| Relation | From -> To | 意義 |
|---|---|---|
| partOf | 子 -> 同類整體 | 組成；本候選單一結構樹中每物件至多一個直接父，無循環 |
| refines | 具體 -> 同類抽象 | 精化，不等於組成；可多對多，無循環；與 partOf 混合亦不得造成抽象循環 |
| specifies | requirement -> capability | 定義能力所需行為或品質 |
| realizes | module/interface/behavior/entity -> requirement | 配置設計責任，不表示滿足已證明 |
| allocatedTo | interface/behavior/entity -> module | 責任歸屬 |
| consumes | module -> interface | 操作使用關係；不預設 HTTP、同步呼叫或獨立部署 |
| uses | interface/behavior/module -> entity | 設計所使用的資訊 |
| dependsOn | module/interface/behavior -> module/interface/behavior | 軟體設計相依；循環作架構審查而非直接判錯；不等於 Task 的前置依賴 |
| constrains | requirement/decision -> design/requirement | 約束適用範圍 |
| implements | implementation -> module/interface/behavior/entity | 具體程式、遷移、設定等承接關係 |
| checks | test -> requirement/design/implementation | 測試定義的對象 |
| supports | evidence -> test | 執行證據對應特定測試版本及層級 |
| conflictsWith | design/requirement/etc -> design/requirement/etc | 具明確理由的衝突，關係本質對稱，正反查詢即可；不由系統自行裁決 |

關係欄位：type/source/target/reason/source_rev/target_rev。端點不得缺失、同物件自連、型別錯誤、重複；版本不一致標記 stale，不消費舊連結為現行覆蓋。不同視圖可引用同一物件及同一關係，不複製定義。真正的替代、歷史版本、跨基準相容與多視角結構父的表述需再研究；本輪先採單一組成父＋多重非組成關係以降低歧義。

## 3. 工程文件與視圖契約

Requirements / Functional Design / Architecture / Data Design / Interface Design / Detailed Design / Verification 是內容分類，不是必需一套目錄，也不要求每個功能都製造七個檔。既有 product/experience/photo/drawing/backend/release 及正式 Feature 規格按實質責任承接；新設計若可原位延續便原位維護，若內部複雜度或責任分離有實質價值才分檔。重要設計決策保留取捨、來源、影響及替代方案。原件可用 Markdown、標準 UML/ERD、機器可讀契約、原始碼或測試；同一主張只有一個有效定義。模型索引承接或引用既有文件，不另立與共同基準競爭的產品規格。

每種視圖描述觀察目的、焦點/根物件、選取條件、適用關係、展開範圍、版本、排除/未盤點範圍及判讀限制。視圖可縮放；不同視圖的深度不必相同。圖表應有文字語意和關係類型，避免單憑位置推斷責任、執行順序或資料流。

| 視圖 | 來源與目的 | v0.1 歷史實證 |
|---|---|---|
| 結構 | 以 partOf/refines 形成可展開功能或模組視圖 | 兩棵結構樹，任意相對深度 |
| 操作/責任 | consumes/allocatedTo/realizes/uses；找未配置操作、消費端、資料 | 4 項操作表 |
| 執行行為 | 指定情境、時序、正常/例外/狀態及不變量；由正式狀態/序列模型表述 | 尚未建立通用狀態機或序列語法 |
| 資訊 | 實體、基數、所有權、資料生命週期、讀寫邊界 | 操作-資料關係及實體索引；未形成完整 ERD |
| 相依 | 設計依賴及影響範圍；循環須審查原因，不等於 Task 依賴 | 顯式 dependsOn 循環測試；樣本未登錄完整實際依賴圖 |
| 追溯 | 對每物件顯示入/出連結、來源及版本 | 全部 70 個物件可雙向跳轉 |
| 覆蓋 | 以指定能力、範圍與義務檢查需求、設計、介面、實作、驗證 | 6 個已取樣能力、1 未盤點對照 |

顯示設計關係不是只畫樹，也不是自動產生圖就證明設計正確。對重要行為未來應由原始設計模型產生 State Machine / Sequence / Activity 等視圖，保留實際資料權限與例外，不以自由文字反推成已完成正式模型。

### 3.1 SE-VR01｜四領域網站渲染架構（研究候選，2026-12-11）

承接 SE-01@2 的 SE-P03/04/08/10、SE-OP02/06/07/09 與 SE-V01–08。此為網站設計資產的候選生成架構，不是新模組、共同產品規格或已核可建置流程。既有四頁及 R6.1 修復、T19/C41/C42、HGR-01 保持。目的：將工程設計結論、公開選材、閱讀編排及實際渲染分離；讓設計變更在唯一來源維護後，可重新生成受影響頁面，不直接重寫生成後 HTML。不是把知識庫全部公開，也不以頁面順序取代設計物件關係。

#### 3.1.1 基線與問題

本輪讀取 GitHub `s10459020/Nooki` main 的五個資產：index.html 7,204 字元、7 section、6 SVG；functions.html 10,170 字元、7 section、2 SVG；frontend.html 31,453 字元、12 section、20 SVG、3 段腳本；backend.html 155,482 字元、8 section、4 SVG、55 pre、33 details、37,046 字元內嵌 JSON；design.css 22,066 字元。blob 依序 `7e5a94b27c2e29d968a8dc18323f82ce3622956c`, `4baf289fbf0a9fff32d4fbe43f4ffa555a249821`, `dc1ae8000d1a1cb8b0a41ef1abaad5b3749558b0`, `88c6b1a40615faa8707522c1be7cb2afc8045785`, `78015de3826190231458b080f65cab5283b33e94`。計數是來源靜態觀察，非公開部署及瀏覽器實測。現有 HTML 同時承擔語意、資料投影、版面、圖形與互動，後端已局部具有契約投影，但顯示與匯出依賴同頁副本；前端原型及腳本彼此透過 DOM ID 綁定。B1/B2 已有主要原件及 NSD 索引，尚未完整進入 graph 或共同契約。不可把切片標題當成新的功能分類、頁面必然章節或自動發布權。

#### 3.1.2 責任分層及資料流

| 層 | 主責與資料 | 產出／限制 |
|---|---|---|
| Design source | 既有 product/experience/photo/backend 等領域原件、共同 R1、NSD graph、B1/B2、版本化 schema、合法前端原型 | 每項主張唯一維護位置；權威與候選狀態不變；不得由頁面倒推共同決議 |
| Publication input | 管理員當次允許公開的最小摘錄、結構化模型、契約、媒體與原型固定版本；引用原件 revision/anchor/hash | 只進入可公開輸入；內部路徑、管理紀錄、秘密及私有研究不進公開 build、靜態資產、HTML 註解或隱藏 JSON |
| Page composition | 四份獨立 page map；主題、前提、閱讀順序、具體設計、資料引用、需要的表現型別 | 形成領域閱讀主線；導讀與說明是編輯性投影，不變成第二份設計權威 |
| Renderer | 共用 shell/navigation、安全文字／Markdown、表格、圖表、spec；四領域自己的 layout 及適用 component | 生成 HTML/CSS/SVG/必要互動 JS；不自行推導新技術規格、候選結論、產品狀態或批准 |
| Validation/release | 固定來源集合、靜態結構、引用、規格一致性、實際瀏覽器及發布驗證 | 失敗停止發布而保留上次有效輸出；相同來源與工具產出可重現；公開部署結果另驗 |

資料流：已確認／候選的設計原件 → 授權選材及版本鎖定 → 領域 page map → typed blocks + 版型 → build-time 靜態輸出 → 驗證 → 授權發布。研究迭代不等於自動重建／公開。發布來源是明示可公開副本或合法投影，不能直接讓公開 GitHub Pages 讀取整個 Library。果子私有來源保持隔離。共同採用、公開資格、實作狀態、證據層級分別判定；產品頁僅展示已共同確認的方向與清楚標示的公開願景／開發狀態；三設計頁可呈現獲准的候選及替代，但不可冒充共同核可。R1、已核可方案及個人方向遇衝突，先 SE-OP04，不以新研究自動替換。

#### 3.1.3 組合與渲染契約

最小 page map 候選（不是新的 NSD 物件文法）：`pageKey`、`audience`、`layout`、`sections[]`；每個 section 有穩定 `anchor`、`purpose`、`prerequisites[]`（同頁已建立的閱讀前提或明示的跨頁入口）、`blocks[]`；block 有 `key`（渲染實例 ID）、`kind`、公開 `sourceRef`/`sourceRevision` 或編輯性 `lead`、必要 `viewOptions`；主張的 authority/scope 由來源取得，不在模板擅自升級。閱讀導入、銜接及摘要可由編輯者按領域撰寫，標為衍生呈現，不將長段規格複製成另一份真值。來源版本／指紋核對在非公開 build inputs；公開 HTML 僅含適當的設計名稱、版本與可公開引用。必要時 `consumes`/`uses` 等 NSD 關係支援選取及追溯；page map 不新增語意關係、不要求 graph 全庫完整才能呈現合法 Markdown 候選。

例如「成員資格」可在 PM 的小窩/權利章節引用 B1 行為；FE 在退出／重新加入旅程引用可觀察狀態；BE 在 ERD、交易與安全各自引用對應資料/不變量；產品頁只在授權產品方向內表達自由參與。這些不是四份成員資格規格。B2 按同理原位補入 PM 貼文行為、FE 發布旅程、BE 媒體/交易/同步，而非新增 B2 頁或將整份研究報告貼上。需要的前提可被同頁介紹，也可提供短導入＋連往其他頁，不強迫讀者在四頁之間反覆跳轉。設計圖/詳細表格應和正在閱讀的主題放在一起，概念、因果、資料依賴及取捨構成相鄰關係；拓撲排序只檢查前提，不自動決定敘事。

#### 3.1.4 四頁具體組合

| 頁面 | 領域 page map 的主線 | 專屬渲染能力 |
|---|---|---|
| Product | 陪伴需求 → 小窩 → 分享 → 桌面 → 自願及未來願景 → 真實推出狀態 | Hero、故事/生活情境、產品示意；不得出現內部候選比較、工程代號或技術目錄 |
| PM | 功能全貌 → 小窩及資格 → 生活內容 → 互動與參與 → 合法檢視與控制 | 功能結構、行為規則、權利矩陣、流程、具體候選與取捨；以功能責任而非研究時間排列 |
| Frontend | 體驗方向 → App shell/導航 → 畫面 → 操作 → 共用元件 → Widget/例外 | 保留合法原型及互動行為，獨立 component、裝置框、狀態對照及流程；實例隔離 DOM ID、CSS、事件及本機資料 |
| Backend | 系統邊界 → 資料 → 服務 → 介面 → 動態流程 → 狀態/同步 → 安全 → 基礎設施 | 獨立技術文件版型、中文導入、C4/ERD/sequence/state、資料字典、ACL、JSON Schema；機器規格原文與閱讀投影一致，未定路由/DDL 不虛構 |

共用僅導覽、基本字體/可及性、連結、anchor、公共內容元件及必要版本一致性。四頁不強制相同卡片、同數量章節、同一深度或配色。版本色保留網站識別，不替代 App 品牌。每種 block 有具名 renderer，而非無限制的 HTML 注入：`lead/text`、`diagram`、`ruleTable`、`comparison`、`prototype`、`spec`、`journey`、`media` 等按實際所需選用，不強制固定模板。具體推薦、未決前提及限制就地表達，不用開放問題充當成果。

#### 3.1.5 技術選擇候選與生成方式

| 方式 | 裁決 |
|---|---|
| 繼續手工維護整頁 HTML | 保留作遷移基線；不推薦長期方法，因規格與頁面內容互相漂移 |
| Build-time 生成靜態 HTML（推薦） | 沿用 GitHub Pages、固定根 URL；正常閱讀不依賴 JS 或私有 API；按需載入互動、圖表及規格；可在發布前驗證完整輸出。優先以既有 Python 工具鏈及小型模板實證，實際模板引擎、依賴、版本待實證選擇 |
| 全頁 client-side SPA / live Library access | 目前無需求；增加讀取失敗、依賴、公開資料風險與 JS 負擔；不建置後端服務供網站取知識 |

候選原始碼責任結構 `site/`：`content/`（僅可公開且固定版本輸入及四份 page map）、`templates/`（shell 與各領域 layout）、`components/`（型別渲染及可獨立測試原型）、`assets/`（圖形/樣式/腳本等）、`build`（固定來源解析、驗證、生成）；輸出目錄與來源分離、生成後仍維持 index.html/functions.html/frontend.html/backend.html 及既有相容 anchor。命名與實際目錄尚未採用；不變更產品 Monorepo 或正式 App/BE build。後端 JSON Schema 與 operation catalog 使用同一固定公開來源生成表格/展開區/可下載原件，避免再手寫第二份 21 操作/54 定義。圖表優先由適合的原始資料或標準 diagram 定義於 build-time 生成固定 SVG；不從自然語言自動臆測關係。既有手繪原型或具實質視覺設計的 SVG 可原樣封裝，不要求全轉換。圖形引擎比較及工具版本需實證後選擇；不使用必須連外才能顯示的 CDN 作必要渲染。互動逐元件局部啟動、獨立 namespace；保持靜態替代內容及真實操作語意，不將全部頁面改成 JS 生成。既有 localStorage 備註保留相容讀取與下載，不上傳或刪除使用者資料。文字及資料輸出必須安全 escaping；互動原件及自訂圖形先審查，避免不受信任的腳本/HTML。

#### 3.1.6 變更、驗證及遷移路線（候選）

來源變更先定位對應主張與實際受影響頁面/blocks；確認授權、原位編輯設計與來源版本，更新相應公開投影/編排；build 檢驗引用與狀態相符，必要時人工檢查語意（hash 只能證明來源一致，不能證明語意正確）；重新生成全套一致的發布快照，必要時只做受影響的編輯。不可因生成成功便自動發布或共同採用。未授權來源一律不進輸出；來源過期、缺錨點、未決衝突、必要資產缺失、重複 DOM ID/marker、圖形資料錯誤、契約版本不一致或渲染測試失敗均禁止將該快照宣稱驗收成功。已知缺證依 SE-OP07 原義務明示；不能靠假造 fallback 遮蔽錯誤。

- 驗證 1：同一固定來源重建一致；版本/hash 與 operation catalog/schema 完全相容；既有 anchor、跨頁連結、HTML/SVG 結構有效；無未允許的私有檔案、源路徑、憑據、管理日誌進公開輸出。
- 驗證 2：各頁人工依閱讀順序檢驗前提及具體設計；主張權威/候選狀態與來源一致；比較 B1 權利、B2 發布/未知結果等跨頁關係，不要求相同章節。
- 驗證 3：真實桌面／窄屏（候選測試寬 1440/390px）、鍵盤及主要互動，確認 SVG 文字/箭頭、scroll、裁切、影像載入、瀏覽器錯誤、圓弧選單、註記切換、Widget 排序、契約展開/下載及舊備註。靜態檢查不等於以上證據。
- 驗證 4：正式分支、發布輸出及實際公開頁一致，保留上次有效版本。推薦發布整體快照而非逐檔暴露過渡狀態；使用現行合法 GitHub 流程，具體原子發布方式待實證。失敗不聲稱已上線。
- A：固定 R6.1 基線及公開輸入，分離 page map、shell、共用樣式、前端原型；驗收現行內容、anchor、互動和舊資料不退化。
- B：以 BE 一個現有契約區塊（PublishPost）與 PM/FE 對應的 B2 候選主題驗證跨來源選材與生成；B2 未共同核可的差異不寫進原 draft.1。BE 原件匯出與規格閱讀一致，原型局部渲染相容。此為未來獲授權的最小測試切片，尚未執行。
- C：依實證結果選定工具鏈，逐頁完成四個獨立 page map 與版型，保留全部有效內容及相容 URL；實測上述品質。D：管理員另授權後才生成發布快照、部署與線上驗收；再以實際 B1/B2/B3 變更檢驗可維護性，不以大改版作研究目標。

範圍裁決：本輪只規劃並保存 SE-VR01 候選，不修改 SE-01@2、共同 R1、NSD graph、draft.1、GitHub 網站、T19/C41/C42、原 SE-RP01 B1–B5 研究義務或正式產品工程閘門。現行頁面繼續使用；無新增自動化、Task、部署或實作授權。待使用者確認方向後，在原 T19 合法範圍內進行最小生成與渲染實證。

#### 3.1.7 SE-VR01-R2｜最小生成架構實證（2026-12-11，候選）

本輪完成 §3.1.6 B 的局部生成樣本，不表示 A 全站資產遷移完成、C 完整四頁或 D 發布通過。R6.1 網站、共同 R1、draft.1、B1/B2 原件、SE-01@2、HGR-01、T19/C41/C42 原樣保持。原型僅可在本機研究環境消費，不授權公開。本輪選取 R1 兩段已核對摘錄（main blob `17d0f160650663e9c436c4a905fecc45cf28a07d`，摘錄不是完整基準）、B2 r1、原 schema/catalog；來源 SHA-256 固定在 Page Map，實際構建只輸出指定片段，不把私有源文件放入發布目錄。

**組合契約：** `vr01/vr01-page-map.json` 的四個 pageKey 各自具有 audience/layout/intro；section 有 anchor/purpose/lead/prerequisites/blocks；block 有穩定 key、kind、authority、source/anchor，來源 revision/hash/use 在 sources 共同表。閱讀前提必須先出現；同頁非首節必須有前提。這只檢查結構連通與前後順序，不證明人類閱讀順暢。PM 直接消費 B2-F01/03/05/06/07 行；FE 消費明確 flowchart 與 UI state table；BE 消費資料模型、PublishPost 定義及契約差異；產品只消費共同 R1 摘錄，不取候選。文本由模板安全 escaping；source/kind/authority 不符、缺來源、hash 失效、錨點重複或不支援的圖法等拒絕。來源變更需重新人工選材和核對，不因 hash 更新自動授權或證明語意。Prototype 行為是另行編寫的本機示意，僅核對指定來源含 Unknown 狀態，不是自動從狀態規格生成的 App；B2 改變時仍須人工核查相關原型。

**渲染器與工具鏈：** Python 3.13.5 + Jinja2 3.1.6（實際 Python 版本以 results 為準）；六種 block `text/rule/table/diagram/spec/prototype`（另有獨立頁面 shell）；Graphviz dot 2.42.4 將 B2 明確 Mermaid TD 的受限子語法轉為 10 節點／12 邊 SVG，其他語法拒絕，不宣稱支援完整 Mermaid 或 C4/ERD/sequence。四個獨立版型角色、共用導覽與樣式，輸出 4 HTML、1 SVG、1 CSS、1 JS、2 原件 JSON 共 9 檔；相同工具與來源輸出逐位元可重現。BE Request/Response 從原始 schema/catalog 提取，顯示 JSON 與正式草案定義等價，下載原件位元相同；21 操作/54 definitions 保留，僅渲染一個操作，沒有新 API/DDL。生成前檢查，寫入新 staging 目錄，再 rename 至不存在的輸出目錄；既有輸出不可覆寫。這是本機快照保護，不宣稱正式 GitHub 原子部署。

**實證：** `vr01/vr01-check.py` 執行 25/25：16 組結構、來源、語意投影及反例（含固定來源重建、原契約相等、拒絕舊 hash、私有路徑、非本機作用域、錯誤順序、重複錨點、缺引用、權威升級、產品候選、非允許 renderer、合成來源變更及保留前次快照、escaping）；8 組 Chromium 1440/390px 隔離 DOM 測試（四頁各兩寬度，無全頁水平溢位、SVG 成功解碼、FE 模擬送出/回應遺失/查核/重置、BE 鍵盤展開）；1 組停用 JS 閱讀。HTTP loopback 及 file:// navigation 均 `ERR_BLOCKED_BY_ADMINISTRATOR`；隔離 fixture 用同一生成 HTML、原 CSS/JS 及 SVG bytes 內嵌，未測真實 URL/資源載入、下載點擊、跨頁導覽執行、完整視覺逐圖人工檢閱、原 R6.1 互動遷移及部署。靜態下載原件相等不等於下載測試成功。合成 B2-F06 修改觸發 stale 拒絕，人工確認測試 hash 後 PM 自動變更，R1 產品及契約原件不變；dependency set 提示 PM/FE/BE 須評估，非三頁均自動變更。原 B2 未改。安全檢查只覆蓋測試白名單、特定內部字串及 escaping，非完整公開資料／安全審查。

**可維護原件**（均在 `knowledge/nsd/vr01/`；不另立設計權威）：`vr01-page-map.json`、`vr01-build.py`、`vr01-check.py`、`vr01-results.json`、`r1-product-excerpt.txt`。原 B2、`mvp-contract.schema.json`、`mvp-operations.json` 從上層 NSD 原位取得；摘錄由同目錄取用，集中到本機 input。`python vr01-build.py --input INPUT --map vr01-page-map.json --output NEW_DIR`；`python vr01-check.py --input INPUT --map vr01-page-map.json --report RESULT.json`。results 保存實際工具版本、源和輸出 SHA、檢查名。生成輸出可重建，不另存第二權威。後續原位維護這五份資產與本節。推薦繼續小型靜態生成，尚不正式採用工具鏈；先完成 A 的 R6.1 完整遷移及原型隔離、保留舊 anchor/notes，再以實際瀏覽器驗證完整 C/D，需當次管理員發布授權。若新增 renderer 先由真實來源及閱讀需求驅動，不能因一個樣本要求全站改寫。

#### 3.1.8 SE-VR01-R3｜完整頁面無損遷移準備（候選，2026-12-11）

範圍：接續 R2 實證與 A/C 的現有資產承接，不進 D 發布。透過 GitHub connector 重新取得 main 及 gh-pages 的五個實際公開網站資產，逐檔文字完全一致；blob 固定於 `vr01/vr01-migration-baseline.json`。在 connector 執行原件的 section、script、style 拆分與遞迴 slot 重組：產品 7/1/0、功能 7/1/0、前端 12/3/1、後端 8/2/1；34 sections、7 script elements（含 contractData JSON）、2 styles，共 43 slots，4/4 原頁逐字重組一致。現有 legacy notes key `nooki-coordination-q12-20261210-v1`、圓弧、註記、Widget 等 DOM/script 原樣保全，不把保留程式碼當執行通過。

後端取原 `mvp-contract.schema.json`、`mvp-operations.json`，核對內嵌原件內容等價；從原 schema 的 54 defs（21 對 request/response 加 12 共用型別）重建 33 details，從 catalog 重建 21 表列，重組後端全部文字一致。此為真實來源在 connector 的記憶體測試；不是本機 Python 已完成完整 R6.1 遷移或瀏覽器驗收。保留現有中文導讀、操作名、顯示順序及其他架構圖。現行草案不變。

`vr01/vr01-migrate.py` 是 A 階段最小無損遷移工具，而非取代 R2 typed renderer。輸入由管理員取得的固定 Git checkout 五原件與 Library 兩契約原件；以 Git blob 與 SHA-256 拒絕 stale，分出 `templates/` 頁 shell、`components/<page>/` 章節與 script/style fragments、`contracts/` 唯一 JSON 來源、`assets/design.css`、`page-map.json`（遷移順序及引用，不是新語意權威）。重建以明確 slot 讀取，保留完整 HTML/腳本語意，不自動猜測章節或將內嵌 SVG 全轉換。BE defs、catalog rows 與嵌入 JSON 由同一來源生成，其他現有圖形和敘事作為已公開遷移資產。新的 operation descriptor 或型別集合須先核對頁面編排，不因 hash 變更便自動認可；同型別欄位修訂仍須人工審查所有使用該欄位的敘事與原型。完整遷移後再逐個必要主題改用 R2 typed block / 原位設計來源；不將遷移片段變為永續第二權威，也不直接重寫生成 HTML。

命令（Python 標準庫）：`python vr01-migrate.py migrate --baseline vr01-migration-baseline.json --legacy CHECKOUT --schema SCHEMA --catalog CATALOG --output NEW_INPUT`；`python vr01-migrate.py build --input NEW_INPUT --output NEW_SITE`。兩次皆只寫不存在的目錄；原正式網站不變。工具僅適用已核對的固定快照及受信任的 HTML/JS，非任意 HTML sanitizer，不支援任意巢狀 section 或其他未知規格。舊頁 inline scripts/styles 雖從維護來源分離，build 仍在原位置重組，以降低遷移風險，不等同已實現通用元件 namespace 或 CSP。

實證：本機 `selftest --baseline ... --schema ... --catalog ... --sample R2_PREVIEW` 使用 R2 樣本與原 21 操作/54 defs 建構的合成後端完整 fixture，16/16：五資產位元無損、重建確定性、保留前快照、stale source、循環／重複／缺失／未用 slot、只修改 hash 不足以採用改變的 operation descriptor；合成 Schema 欄位說明修訂使 BE 改變而其他頁不變。R2 回歸原 checker 25/25，隔離 Chromium 1440/390px DOM 與無 JS 閱讀，證據上限與 R2 相同。`vr01/vr01-migration-results.json` 保存來源實測、工具自測、回歸與阻礙，`vr01-migration-baseline.json` 固定原件。實際本機 DNS 無法解析 github.io/raw.githubusercontent.com，未取得完整四頁原件至容器；不可宣稱完整 Python 遷移、原型實測、公開部署或下載通過。以真實 checkout 執行一次遷移、核對原件、原型/舊備註/圖表與實際 URL 驗收仍未完成。可由使用者核可之 Codex 本機協作取得原件，無自動派工。若未取得實際來源，不再加建 renderer 能力或假稱 C 完成；維持 B3 可獨立研究，網站下一次授權統整再完成必要驗收。未修改原四頁、共同 R1、B1/B2、draft.1、SE-01@2、Task/Check、HGR-01 或 SE-RP01 研究義務。



#### 3.1.9 SE-VR01-R4｜R7 實際遷移、設計投影及發布來源（2026-12-12）

承接責任人明示完成 R7 四頁渲染架構遷移、B1/B2 整合及驗證部署的當次授權。R7 以現行 R6.1 五原件為基線，確認 develop/main/gh-pages 網站來源一致；不變更共同 R1、B1/B2 原件權威、果子公開 PR29、draft.1、正式產品工程、SE-01@2、HGR-01、Task/Check、權重或依賴。以 GitHub connector 的真實原件執行渲染核心；選擇無外部依賴的 Node.js ESM 靜態生成器，而非直接採用 R2 Jinja2 或 R3 Python 遷移工具作正式網站建置，理由為現有 HTML 可無損拆分、直接執行同一 JS 核心、降低依賴。R2/R3 原件仍為歷史實證，不與 R7 並行維護現行網站。

- 現行工程來源 `s10459020/Nooki` main 的 `site/`：`build.mjs`、`page-map.json`、`publication.json`、四個 `templates/*.html`、四個 `components/*.json`、`assets/design.css`、兩個 `contracts/*.json`、`README.md`，15 檔。維護各角色的具名章節片段、原型/腳本及頁面閱讀順序；renderSite 檢查引用、閱讀順序、候選狀態、operation descriptor 與定義集合。`node site/build.mjs --check` 比較提交的 7 檔，`--output NEW_DIR` 產出隔離快照；本輪執行讀回後的同一核心，未在完整本機 checkout 執行 Node CLI wrapper。只發布七個生成檔，禁止直接修改生成 HTML、將完整私有研究或未授權候選帶入站點。設計來源變更須人工回核 `publication.json` 的來源引用及公開授權，不宣稱 Library 自動同步、hash 自動證明語意、全域 Page Map 自動推理、任意新 renderer 已支援。實際 B1/B2 不變量群組以原件 B2-I01 段落為錨點，不誤把簡寫 I04 等當成獨立完整 ID。
- Product 只改善分享情境敘事。功能原位更新成員資格、邀請、治理、照片生命週期及本人作品權利；前端新增小窩資訊／管理、送出前後與完整發布狀態候選；後端深化資格/憑據世代、媒體 attempt、交易競爭、契約缺口及受限權利。十個具名公開候選 blocks 對應 B1/B2 原件引用，候選保留未共同採用狀態；不增頁面主章節，不新造正式路由/DDL/enum。不讀果子私有資料。現行站點色 #526f60「霧松版」僅版本呈現，不是 App 品牌決議。
- 原 34 section、32 SVG 原字串保留；index/functions/frontend 原腳本逐字保留（包括備註 localStorage key、圓弧修復與互動）。BE 54 definitions、21 operation rows 由原始契約生成，原 JSON 內嵌副本 `contractData` 及 Blob 下載腳本移除，改成原件 `download` 連結；保留其他原 ID 及 hash 展開。兩個契約下載檔與 Library 原始位元 Git blob 相同（schema `5ccd26fd847a7c1fe499cb798757b470eddb4a3b`，catalog `c7b60fbf19c38b1c912d444e95db55ce29ba3c7c`）；不是新版契約。
- 真實驗證：34 section、32 SVG、67 本地 href、22 固定 DOM 引用、標籤堆疊及 ID 檢查；重建兩次一致，GitHub 寫入後讀回 `build.mjs` 的 renderSite 核心並執行：5 個 HTML/CSS 字串與提交輸出一致，2 個 JSON 原件及來源一致。四組反例（升級候選、產品頁放入候選、缺片段、catalog scope 漂移）拒絕。首次來源錨點檢查因不變量簡寫失敗，修正引用整段後才生成；首次讀回批次超出 tool call 上限，拆批重跑成功。這些是結構、來源及有限反例驗收，不證明閱讀脈絡或實際渲染品質。
- Git：feature commit `c867a7c8447554cd25dafaf78fb8b597e588e966`；PR48 合併 develop `e822a71c7ad329e328ee6912fde25eae151dbc01`；PR49 合併 main `0a1f12aacd7eba89f83d6ca4e0adbe6235d69cb9`；gh-pages 使用單一 tree/commit（七檔），由 `f898eb944bd78170a4b39cf36946ad4a8e03ff63` 更新至 `f7fb219313eb6e54661e4315ce726f729c2009c1`，以 expected_sha 保護，更新成功及分支 head 讀回確認，七檔與 main 逐字/blob 一致。未提交 site/ 私有知識或管理文件至 gh-pages。網站發布來源已更新，並非已證實 GitHub Pages 線上部署成功。
- 限制：本機 DNS 無法解析公開網站，web 四頁皆不可讀，push workflow runs 空集合；無完整 R7 原件本機 checkout，無全站桌面/窄屏、圖形、互動、直接下載及線上版本實測。未宣稱通過 C41/C42 或 HGR-01，亦未把 R2 的局部 Chromium 結果計入 R7。依使用者本輪明示部署授權，以已驗證靜態快照同步發布來源，完整線上驗收缺證保留。後續在合法可達環境驗證 `node site/build.mjs --check`、四頁 1440/390px、圖線/裁切、既有互動、舊備註、跨頁與原件下載；若實際缺陷先按 SE-OP09 修復。無需再另開渲染工具研究，B3 可獨立推進。

## 4. 缺口辨識與判定限制

缺口必須有期待（Requirement / Concern / 目標範圍中的明確 coverage profile）。缺少連結不等於缺少程式；尚未盤點、來源不可讀、局部索引不完整時，不判整個專案不存在。只有在範圍經確認且有完整搜尋/盤點證據，才可認定缺少對應資產；否則輸出「樣本未連結」或「未盤點」。不要求每個需求都具獨立 API、每個模組都具獨立部署、每個功能都具所有圖法。可重用共用設計；找到正確承接連結即可，不因缺一列要求新增元件。

0.1 profiles 原先指定六個首版相關能力樣本及一個未盤點擴充項；0.2 已擴大至 36 個直接需求/葉節點 profiles；interface 是研究上需要找出承接介面或共用契約的期望，不代表每項功能必須另設 API。`nsd-check.py` 檢查:
- 物件與關係結構（ID、類型、端點、同類階層、循環、重複、組成父）；版本失效連結不參與覆蓋。對顯式軟體相依循環提供 review helper，非全域相依分析。
- 覆蓋透過 specifies <- realizes <- implements、checks <- supports 推導。測試定義不等於執行；歷史合成/記載證據不計為目標 integration 驗證。所有已登錄目標層測試及需求需有相應合格證據才顯示「具目標層證據（仍需驗收）」。是否滿足整體規格與驗收仍需正式裁決，不自動算 TWINMOD 進度。
- 未盤點列永遠顯示未盤點；不適用的期望不判缺口。候選需求/設計、共同方向及產品實作狀態獨立；不設統一百分比。將來需要更嚴謹的 profile 版本、各需求獨立驗證判準、衝突及同一原件多版本的完整影響分析。

## 5. v0.2 實際應用與修正（本節取代 v0.1 的局部覆蓋結果）

**狀態：研究候選，非正式共同採用。** 使用者要求以 NSD 實際盤點 Nooki，未授權改寫共同決議、Feature Spec、TWINMOD Task/Check 或前端私有設計。模型是設計索引和候選架構，不是第二個有效規格權威。四領域是責任視角，不是抽象階層；深度仍取決於分解及細化關係。候選模組只定義邏輯責任，不要求微服務。各領域可藉同一設計 ID 追溯，但不因此取得對方的修改權。

### 5.1 盤點邊界與來源

以 NCK-20261210-R1（共同產品認知 Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）12 項共同方向為產品根；六份現行知識 product、experience、photo、drawing、backend、release 逐章核對；三份管理來源 planning、record、research 僅提供權威、研究與驗收義務的參照。已讀 main 公開 frontend.html 的標題清單及 feature/t15-local-backend/backend/README.md 文字。沒有讀取果子私人資料、變更任何 GitHub 檔案，未全面審查歷史 Spec/Plan/Tasks、未查驗所有程式原件；原 0.1 舊 FA 對照保留。原六份知識文件不另抄成 NSD 的獨立權威規格。

| 來源 | 盤點實質 | 效力界線 |
|---|---|---|
| 共同產品基準 | 12 項決議逐項對照 | 共同方向，不等於全部工程核可 |
| product / experience | 產品能力、群組、日常陪伴、互動及旅程 | 個人方向與候選須保留標示 |
| photo / drawing | 內容、媒體、權利及歷史義務 | F001 原已核可義務不暗中取消；個人裁決待共同確認 |
| backend | BC-01~08 領域、介面、資料及研究 | 合成研究或既有記載；未重跑歷史產品實驗 |
| release | 更新渠道、簽署、相容與驗收 | 方向已採用；實作延後 |
| planning/research/record | 工程責任、成果判準、已記載證據 | 不將 NSD 視圖變為任務制度 |
| 公開 frontend | 現有原型章節 | 只核對標題；未驗收排版/互動，非果子私有研究 |
| T15 本地骨架 README | 基礎設施入口及限制 | 文件存在證據，不是可運行產品或已驗證 DB |

### 5.2 全域產品能力與需求架構

完整現行方向的能力樹保留舊 ID；將畫作工具、獨立畫作、繪畫回覆、媒體擴充、Widget 設定與顯示、群主治理、帳號資料、撤回及保留等依實質責任展開。父節點可有自己的需求及子能力；不得以單一葉節點完成代表父能力完成。探索與暫緩保留在樹上，不自動成為首批工程。首個完整交付仍為 Android 私人群組照片 App + 自願 Widget，留言、畫作、心情等不自動前置；所有標為 mvp 的物件意指首版相關，實際首版政策及詳細規格仍需裁決。

| 領域 | 主要能力及責任 |
|---|---|
| 身分與群組 | 認證、建立、選群、邀請加入、資格及退出、必要治理 |
| 生活分享與觀看 | 照片、合法歷史、畫作與其他媒體 |
| 內容互動 | 父貼文留言、繪畫回覆、附加註記 |
| 日常陪伴 | 自願 Widget、成員檢視、群組心情、主題及建議、趣味活動探索 |
| 個人與資料控制 | 本人隱藏、作者撤回、保留與清理、合法同步、帳號權利 |
| 使用與維護 | App 旅程、設定、可及性、裝置及安全更新 |
| 空間延伸 | 保留一群一窩概念，暫緩工程 |

完整 40 個 capability、42 個 requirement 及各來源連結以同目錄模型及視圖讀取；本段不複製全部定義。具體產品需求仍以原件為準。

### 5.3 高階軟體架構候選

`MOD-SYSTEM` 的組成由客戶端、後端邏輯服務及平台支援構成。Kotlin/Compose/Glance + Supabase/PostgreSQL 本地優先為既有技術採用，未選正式雲端或部署拓撲。後端以模組化單一服務為候選；Group 與 Authorization 需要清楚的授權及生命週期責任，Content 管理貼文，Media 管理私有媒體，Interaction 支援留言及註記，Projection 提供合法投影，Synchronization 管理狀態收斂，Identity 負責身分會話，Topic 管理心情/主題擴充。客戶端 App、Widget、共用資料適配及更新責任可獨立細化，前端定稿由果子負責。資料投影不能作第二份真值；Widget 不直接繞過服務權限，實際 Auth/Storage/RLS/網路路由與客戶端架構需另驗證。平台的本地骨架文件不屬產品能力實作。

| 需求視角 | 實現責任候選 | 尚需設計 |
|---|---|---|
| 身分與群組 | Identity + Group + Authorization | 認證接入、CreateGroup、治理交換 |
| 照片及合法觀看 | Content + Media + Projection + Authorization | 產品交易/RLS、真實媒體及跨裝置整合 |
| 自願 Widget | Widget + Projection + Client Data | 實機更新、失權時序、消費者驗收 |
| 內容互動／心情主題 | Interaction + Topic + Projection | 不作首版前置，權限/資料契約待細化 |
| 同步與生命週期 | Synchronization + Client Data + Media | 版本、分頁、會話、清理及復原契約 |
| 交付與持續運行 | Platform + Updater | 實際環境、渠道、版本與品質門檻 |

附資訊實體關係表（10 組候選關係，14 實體索引），以及邀請、照片發布、Widget 三個候選行為視圖。多型 Media.ownerRef 不簡化為僅 Post 外鍵；基數未確立則標待定。不把候選行為圖當成完整 UML、執行時序或已測服務。

### 5.4 在使用中修正 NSD 的實際缺陷

- **部分承接誤判**：0.1 一項能力只要任一需求有設計就亮起；0.2 逐需求計算。CreateGroup 從既有建立與切換要求細化，ListGroups 不再冒充建立操作。原需求 ID 保留。
- **責任不等於詳細設計**：單有 Module realizes 只顯示「僅模組責任配置」；有 Behavior/Interface/Entity 才是詳細設計索引，仍非充分性。候選狀態保持。
- **不是所有需求都需要獨立 API**：profile 可指定實際需介面承接的 requirement ID；檢查這些 ID 屬該能力。可靠性約束、共同創作責任等可由既有介面與行為承接，不強制新增路由。
- **測試定義與執行證據分離**：有 Test 無 Evidence 顯示待執行；歷史合成/記載證據不冒認 integration。產品價值採 field 目標，不以技術測試取代。
- **來源適用與缺口分離**：公開原型、骨架文檔、來源文本與 raw 快照分別標記；共同基準12項索引、未決事項與資料關係可點選來源與物件。Source digest 鎖定被讀取的版本，管理文件追加不使過去快照改成新版本。
- **視圖按範圍呈現**：36 profiles 可篩選首版相關、擴充、探索及暫緩；需求追溯、行為、資訊、操作責任、共同基準及缺口表都由模型產出。不是官網或產品進度儀表板。

### 5.5 覆蓋與缺口實際結果

| 能力（直接需求視圖） | 範圍 | 設計索引 | 介面索引 | 產品驗證 |
|---|---|---|---|---|
| 邀請與加入 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 僅合成／已記載證據 |
| 合法歷史觀看 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 僅合成／已記載證據 |
| 照片發布 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 僅合成／已記載證據 |
| 自願 Widget | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 僅合成／已記載證據 |
| 退出與治理 | mvp | 有索引（非充分性證明） | 部分需求有索引 | 僅合成／已記載證據 |
| 同步、復原與帳號資料權利 | mvp | 有索引（非充分性證明） | 樣本未連結 | 僅合成／已記載證據 |
| Nooki 私人群組生活陪伴 | mvp | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 日常陪伴 | mvp | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 個人與資料控制 | mvp | 有索引（非充分性證明） | 不適用 | 僅合成／已記載證據 |
| 使用與持續維護 | mvp | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 身分登入 | mvp | 僅模組責任配置 | 樣本未連結 | 有測試定義／未見執行 |
| 群組建立與切換 | mvp | 部分需求有詳細設計索引 | 部分需求有索引 | 有測試定義／未見執行 |
| 留言 | extension | 有索引（非充分性證明） | 有索引（非充分性證明） | 有測試定義／未見執行 |
| 媒體註記 | extension | 有索引（非充分性證明） | 樣本未連結 | 有測試定義／未見執行 |
| 群組成員檢視 | extension | 有索引（非充分性證明） | 有索引（非充分性證明） | 有測試定義／未見執行 |
| 每日主題 | extension | 有索引（非充分性證明） | 樣本未連結 | 有測試定義／未見執行 |
| 趣味活動 | exploration | 不適用 | 不適用 | 不適用 |
| 空間延伸 | deferred | 不適用 | 不適用 | 不適用 |
| 個人隱藏與作者撤回 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 有測試定義／未見執行 |
| App 群組旅程與回饋 | mvp | 有索引（非充分性證明） | 不適用 | 有測試定義／未見執行 |
| 安裝及更新 | deferred | 有索引（非充分性證明） | 不適用 | 有測試定義／未見執行 |
| GIF／影片等媒體 | extension | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 畫板與創作工具 | extension | 有索引（非充分性證明） | 不適用 | 有測試定義／未見執行 |
| 獨立畫作發布 | extension | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 繪畫留言 | extension | 有索引（非充分性證明） | 不適用 | 有測試定義／未見執行 |
| 主題建議 | extension | 僅模組責任配置 | 樣本未連結 | 有測試定義／未見執行 |
| 自願設定與選群 | mvp | 有索引（非充分性證明） | 不適用 | 有測試定義／未見執行 |
| 桌面合法內容呈現 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 有測試定義／未見執行 |
| 作者撤回 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 有測試定義／未見執行 |
| 帳號與資料權利 | extension | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 媒體保留與清理 | mvp | 有索引（非充分性證明） | 有索引（非充分性證明） | 有測試定義／未見執行 |
| 裝置資料與合法快取 | mvp | 有索引（非充分性證明） | 不適用 | 有測試定義／未見執行 |
| 群主移交與解散 | mvp | 有索引（非充分性證明） | 樣本未連結 | 有測試定義／未見執行 |
| 設定、基本可及與裝置適配 | mvp | 僅模組責任配置 | 不適用 | 有測試定義／未見執行 |
| 即時共同畫板 | exploration | 不適用 | 不適用 | 不適用 |
| 心情日曆 | extension | 有索引（非充分性證明） | 樣本未連結 | 有測試定義／未見執行 |

所有需產品實作的 33 個 profiles 尚無被索引的產品實作；另 3 個探索或暫緩 profiles 不適用。僅 T15 本地骨架文件被索引為工程環境資產，沒有因此認列產品。接口共 9 個 profiles 尚未連結或部分承接，含登入、建立群組、治理、同步與擴充；23 個 profiles 有詳細設計索引（非充分性證明），9 個只有模組配置、1 個部分詳細設計、3 個不適用。7 個有合成/記載證據、26 個有測試定義但未見執行、3 個不適用。以上不是完成率或證明全 repo 不存在資產。

- **G-01 policy**：一次性免審核與完整有效歷史為個人採用；仍需共同確認受眾、撤銷、期限及邀請者離群效力。（REQ-INV, REQ-HISTORY, REQ-OWNER）
- **G-02 historical-obligation**：F001 原核可刪帳自動撤回及解散後作者專屬管理不可由通用離群規則默默取代；待 T09 明確整合。（REQ-ACCOUNT, REQ-WITHDRAW）
- **G-03 contract**：登入、建立群組、群主移交與解散完整交換契約未索引；不等於不存在。（REQ-AUTH, REQ-GROUP, REQ-OWNER）
- **G-04 contract**：同步游標、會話失效、延遲回應及完整版本相容仍需統一。（REQ-SYNC, REQ-CACHE）
- **G-05 design-evidence**：Widget 取用合法資料的契約與實機顯示不同；前端私有原件未盤點。留言活動排序是擴充，不是首版必要。（REQ-WIDGET-SET, REQ-WIDGET-VIEW, REQ-WIDGET）
- **G-06 quality**：延遲、成本、保留期限、可及及相容性量化門檻未定；不得猜測數字。（REQ-SPEED, REQ-RETENTION, REQ-SETTINGS, REQ-COMPAT）
- **G-07 deferred**：安全更新為既有延後責任；不提前啟動。（REQ-UPDATE）
- **G-08 policy**：個人採用不等於共同採用；具體編輯權、日別及個人版受眾待確認。（REQ-DECOR-ACTOR, REQ-MOOD, REQ-AUTHOR）
- **G-09 engineering-evidence**：隔離分支已有本地骨架說明，但未驗證實際啟動、版本鎖定或 PostgreSQL/RLS。此資產不承接任何產品能力的實作覆蓋。（MOD-LOCAL-ENV, IMP-T15-SCAFFOLD, MOD-PLATFORM）
- **G-10 partial-coverage**：列表契約不能承接建立群組；將建立要求獨立細化，缺少已索引的 CreateGroup 操作。（REQ-GROUP, REQ-GROUP-CREATE, IF-GROUP-LIST）

### 5.6 設計優先研究候選（不修改現有 Task）

現在應先以 MVP 端到端閉環檢查整體設計充分性：合法帳號與群組建立/邀請 → 照片發布/觀看 → 自願 Widget → 失權及恢復。優先補必要的共用契約與品質判準，不因架構圖中其他功能仍是空白便要求全部完成。群組治理的深階競爭反例保留 BC-08 等原有研究，但不無限深化；先證明缺口對首版或已核可義務有實際影響。T16/C35 既有契約義務與 BC-08 剩餘工作保留，T06/07/09/10/13 實作與驗收責任不改；T15 暫停，T18 延後，T19 僅主動要求才維護且不推薦。不更動共同基準、不觸碰果子資料或正式工程、不宣告任務進度增加。

## 6. 重現、測試及限制

```sh
python nsd-check.py nsd-model.json --html nsd-view.html
# 取得 source_snapshots 所記九份原件快照（非更新後的同名最新版本）時：
python nsd-check.py nsd-model.json --source-dir <snapshot-dir> --html nsd-view.html
```

本輪 Python 標準庫執行：167 物件、355 關係、36 profiles，27/27 模型案例 PASS、0 失效關係；原 70 物件與 110 關係逐項相等。HTML 靜態解析 168 唯一錨點、1170 內部連結均有目標、36 篩選列。source-dir 實際核對九份來源的 SHA/anchor（只有被節點引用的來源之 anchor 會測）；Git 文字來源保留 blob，不聲稱本地 raw SHA 或完整語意蘊涵。Chromium file:// 渲染測試遭 ERR_BLOCKED_BY_ADMINISTRATOR，不繞過，不聲稱排版及互動通過。NSD 的測試僅驗證模型與判定程式，未執行產品、真實 PostgreSQL 或 Android 測試。

## 7. 維護

原 0.1 規格、模型與程式的持久化歷史保留；0.2 是本輪應用研究候選，不冒稱共同核可。下一輪按實際產品問題修正軟體設計本身，必要時才補 NSD 表述能力。保留文件及視覺化資產，避免製造第二套管理系統或重複頁面發布。


## 6. v0.3 首版使用閉環應用（2026-12-11）

本輪新增 `mvp-design.md` 作缺少的跨模組操作與行為候選的唯一詳細定義入口；既有 product/backend/experience/photo/drawing/release 內容維持原權威，NSD 模型是索引。承接共同 PHOTO App + 自願 Widget，未將遠期留言、畫作、心情、主題、空間及延期自動更新變成 MVP 前置。T15/C34 暫停；T16/C35、C37 未結案；不改 Task、Check、依賴、共同決議或官網。

### 6.1 旅程視圖契約
`journeys` 每列 `id/title/requirements/design/tests` 定義特定使用情境的需求、設計、驗收引用；ID 不表示抽象深度、開發步驟或強制前置。模型檢查拒絕錯誤類型及重複旅程 ID。旅程覆蓋逐需求檢查所選設計的有效 realizes 關係、所選測試的有效 checks 關係；observed integration evidence 必須有有效 supports 關係及相應層級。此欄只表示找到觀測證據，不替代原有全需求、多測試、失敗裁決及 TWINMOD 驗收；不從孤立有證據推定全部需求滿足。設計缺鏈作視圖缺口而非破壞模型結構；未盤點不推斷不存在。尚未建立通用可執行序列或狀態機語法，所列行為視圖僅具候選時序與例外。

### 6.2 盤點及驗證
- 183 物件、419 關係；原 167 物件與 355 關係未移除、原物件 ID 未改。新增登入、建群、治理、未知提交、同步介面；會話/建群/分頁/回應消費/Widget 綁定/版本行為，回執、游標及投影 context，合成測試與證據。沒有新增正式產品實作資產。
- 7 旅程，17 項需求引用均有本旅程有效設計及測試定義連結，0 項有已觀測 integration 證據。不含全部首版品質或遠期治理；MV01–08 詳 MVP-D01。政策未決及量化品質仍保留。
- Python 3.13.5 實際執行 30/30 模型檢查（含 3 新增旅程案例）、28/28 固定資料回應消費 oracle；10 份已鎖定 raw 來源 SHA 與 anchor 檢查通過，無 stale relation。HTML 1456 個內部連結可解析、ID 無重複；重新生成與原件逐位元一致。未實際瀏覽器互動驗收。
- 觀測證據 EV-MVP-CONSUME 只支援 synthetic test，不證明資料庫/RLS、清理執行、SDK、真實分頁、HTTP、Android/Glance 或產品驗收。舊 BC 記載測試未重跑。新增會話/群組錯誤清理範圍區分、每個操作槽位請求關聯、Widget 獨立綁定皆候選；共同決議與前端具體實作權限不變。

### 6.3 剩餘設計責任
首版縱向路徑已具備候選設計及驗收定義，不等於可直接正式上線。下一步應將必要契約整理為可交換的逐操作 schema 與 fixtures，處理共同政策及具體版本相容（T16/C35,C37）；具授權可用環境後依 T15/C34、T06/T07/T09/T10/T13 既有依賴實作及驗收。現階段不新增泛用管理工具、不更新官網。T14 的價值實證不以 synthetic 代替。


## 8. MVP-C01-draft.1 首版交換契約（2026-12-11）

NSD 體系維持 0.3；本輪深化軟體設計而非擴張框架。新增 [mvp-contract.md](mvp-contract.md) 行為/邏輯資料模型，以及 `mvp-contract.schema.json`、`mvp-operations.json`、`mvp-fixtures.json`、`mvp-check.py`、`mvp-consumer.mjs`。21 個 operation 綁定既有介面 ID；`contract_binding` 是 catalog 的可檢查衍生索引，不重複定義。`nsd-check.py --source-dir` 驗證 catalog/schema/fixture SHA 及目錄一致，視圖新增可追溯操作表。原 0.3 物件與關係保留；新增移交提案實體、合成 test/evidence 並連結操作介面。兩端合成消費 67/67 各自通過，不計入產品實作或整合證據。版本、日期格式、封閉 schema、候選限制、二進位傳輸及未決政策見契約；不改共同基準或正式 Feature Spec。


## MVP-P01｜原型實作回饋
見 prototype.md（P01–P05）。實際 HTTP/SQLite 原型 66/66 斷言、80/80 JSON 交換、21/21 成功操作；prototype asset_kind 與 component evidence 不等於正式產品實作或 integration。保留原 186 物件與 435 關係；新增原型、測試及證據物件，明確標示 P-G01～05。交換契約未修改。


## AR-01 全域軟體架構審查（2026-12-11）
候選補充 [architecture-ar01.md](architecture-ar01.md)，同源 nsd-model.json architecture_review 與既有 graph。19 個原模組責任審查、30 個子元件、63 條候選呼叫依賴、21 個操作責任及逐操作路徑、18 個領域/暫態資料責任、9 個運行視圖及6類運行邊界。分離候選邏輯、已觀察原型單體及部署候選；owner 表是寫入/產生責任細化，不直接覆寫上層 allocatedTo（DATA-STATE 的 Projection 讀取配置與 Content 寫入候選明列）。依賴不等於 Task；前端內部候選不代表果子採用；PR29公開前端更新在途。新模型 219/556、原189/463不變，原型及共同基準不改。檢查器新增架構約束及衍生視圖；詳 architecture.md、record.md。

- 保存時 Library 出現同名 ARCH-R01 候選；保留原 architecture.md，AR-01 使用 architecture-ar01.md。兩候選對 Client、Recipient、Media、TX 與解散責任存在粒度/配置差異，未共同裁決，不互相替代。


## AR-02｜整合架構候選（2026-12-11）

[architecture-ar02.md](architecture-ar02.md) 為本次統整的目標架構入口。原 [ARCH-R01](architecture.md) 與 [AR-01](architecture-ar01.md) 保留為來源；兩份不作平行現行目標。本版模型 `architecture_convergence` 附加於原模型，保留 219 個物件、556 條關係及原 `architecture_review`，不重寫其語意。AR-02 包含九項候選裁決、十二項內部提供者接口、六個運行責任單位與七條信任通道、九項媒體狀態轉移、P-G01–05 處置及八項正式運行驗收義務。

候選部署採單一受控 API service、Supabase Auth/PostgreSQL/私有 Storage；維護命令共用服務程式，非獨立微服務。直接 SQL 的可信 actor/RLS、受限 runtime role、媒體每次新讀取重驗、跨 store 補償、交易與回執邊界需正式驗證。主機、語言及費用未定；不自動覆蓋 MVP-C01-draft.1 或共同產品決議。模型 `nsd-check.py` 可驗 `--convergence-base <AR-01原件及兩候選文件目錄>`；舊 `--source-dir` 保持鎖定來源。衍生 HTML 的 AR-02 區域是目標視角，AR-01 區域為來源。14 項新增結構檢查不是產品驗收。前端內部仍由果子獨立設計。


## PG-01（2026-12-11）
AR-02 後端工程切片：見 [pg01/pg01.md](pg01/pg01.md)，含九表、十一函式、11 組待執行 SQL 驗收、有限媒體模型及實際結果。13/13 Python 通過，38 states/83 transitions，unfenced deletion 反例已復現。未執行 PostgreSQL、Auth 或 Storage；不宣稱正式採用或完整 provider。現有模型與視圖不改，PG-01 為局部詳細設計來源，下一輪整合追溯。

## EV-01｜本機至雲端的架構演進（2026-12-11）
依 ENG-D02，NSD 以軟體設計為主，不承擔正式產品實作維護；[architecture-evolution.md](architecture-evolution.md) 是 AR-02 的環境、部署、版本演進及復原候選視圖，引用既有運行單位與 A01–A08。`nsd-model.json` 的 `evolution` 提供同源設計資料與人工審查準備視圖；不新增固定階層或平行任務管理。HGR-01 的通過與授權唯一管理依 config/planning/record，模型中的審查標記僅反映當前待決狀態，不是採用權威。MVP-C01-draft.1、AR-02、PG-01 原件保留；原型及 SQL 僅研究證據，正式實作由 Codex 承接。


## HGR-02 權利與契約充分性切片
見 [hgr-rights-contract.md](hgr-rights-contract.md)：12 權利情境、8 契約候選、8 故障義務、7 人工議題；不改現行 graph 或 draft.1；HGR-R02/R04/R05 仍 OPEN。


## HGR-03～05｜人工大審查整合候選（2026-12-11）
[前端與跨端情境](hgr-frontend.md)、[品質與雲端](hgr-quality-cloud.md)、[跨層契約裁決](hgr-contract-decisions.md) 與 HGR-02 統一進入正式知識目錄的 `nsd-model.json` review_slices，由 `nsd-check.py` 產生 `nsd-view.html`。保留全部既有模型欄位（219 nodes/556 edges）；切片為來源文件逐節投影，非新增 graph 或正式 wire contract。使用 `--review-source-dir` 驗證來源 SHA 與投影；未指定時不宣稱來源已核對。HGR-05 新增 HX-07～09，分別處置回執可見性、分頁排序上界及復原證據故障域。仍為候選，HGR-01 OPEN。

## HGR-05｜完整產品運行閉環與決策連鎖（2026-12-11）
[跨層契約裁決](hgr-contract-decisions.md) §5–8 承接 CLP-01–08、DC-07–10、HX-10–15 與 HGR-R01–07 可裁決性矩陣。包含回執保存與防重放、跨程序世代、群主永久失效例外及災難復原；明示 draft.1 NOT_AVAILABLE 語意差異和 Resolve/同意圖 write replay 的界線。仍僅架構候選，舊 schema、共同基準與 graph 不變；首版閉環覆蓋不等於遠期全產品充分或實作驗收。HGR-01 OPEN。


## LA-D01｜業務語意與工程元件分離（2026-12-12，個人架構方向）

來源：本輪 R4-RC1 全域邏輯架構互動，責任人明示「功能保留業務語義，後續共用底層工程能力」為偏好方向；先前所談生活集、心情日記、活動等功能區分主要是業務層面的討論便利，不必直接做成軟體模組。承接 M03-LC07 / DM-D06，不改共同 NCK-20261210-R1 或既有已核可技術方向。

架構推導原則：業務功能視角與工程元件視角分離；功能與元件不預設一對一、獨立部署或獨立資料庫。保持各功能自身語意、行為與必要不變條件；依真實責任、資訊所有權、生命週期、依賴及重用需要辨識工程元件；共用能力不要求統一所有業務模型。上述判準為協作架構師提出的推導方法，非新增人工裁決。既有 AR-02 及 MOD.* 候選仍可消費，不因本次澄清直接拆分、合併或廢除元件。

接續建議：先以既有業務情境映射 AR-02 的實際責任與資訊流，辨識真正共同與專屬責任（例如貼文/心情紀錄與媒體儲存、權限的關係），再共同決定適當工程邊界。角色：責任人主架構師、AI 協作架構師；建議維持 Medium 共同討論區段，無新委託或模式切換要求。尚無具體元件邊界裁決；不改 graph、正式契約、共同基準、HGR-01、Task 或實作授權。


## LA-C01｜業務行為至全域工程能力映射（2026-12-12，互動設計候選）

承接 LA-D01、product.md DM-D04～D11、LP-D01、DW-D01、NSD §5.2/5.3、M03-LC07 與 AR-02；本輪依責任人要求共同推導。以下為 AI 初步分析，未經人工採用，不是元件清冊、實作或新的共同產品裁決。

| 業務行為 | 必要工程能力候選 | 既有責任參照（非新分配） |
|---|---|---|
| 登入、換機 | 身分認證、會話、合法同步與恢復 | Identity、Client Session/Auth、Sync |
| 建立／加入／退出小窩 | 群組與資格生命週期、存取判定、失效及清理 | Group、Authorization、Sync、Client Data |
| 發布／撤回貼文 | 業務資料寫入、媒體、提交確認、回執及一致性 | Content、Media、API/Receipt/Store；B2/LC07 |
| 觀看生活集、歷史 | 合法查詢、排序、分頁、個人隱藏 | Projection、Content、Authorization；B3/DM-D11 |
| 回饋、繪畫註記 | 關聯、當前狀態、修改與並行控制 | Interaction 候選、Content/Media；DM-D09 |
| 每日心情、情緒瓶 | 日別紀錄、分享範圍、合法統計 | Topic 候選須依 DM-D02/04/06 重新審查；不強制 Post 模型 |
| 活動 | 時間條件、每人一筆限制及貼文關聯 | Topic/Content 候選；DM-D05，非首版前置 |
| 個人回顧 | 合法來源查詢、統計與衍生視圖 | Projection 候選；不擴張權限或建通用作品 |
| Widget、通知與未讀 | 合法投影、快取、更新、個人偏好、事件辨識 | Widget、Client Data、Projection、Sync；DM-D10，通知具體邊界未定 |
| 系統運行 | 持久化、交易、網路、安全、備份復原及發布 | Platform/Store/Updater、EV-01 |

暫以業務規則、共用工程、客戶端、基礎運行四個能力視角組織認知；分類並非固定層級，允許重疊視角，不作一能力一元件。共用工程能力（認證、存取控制、媒體、查詢、資料交換、事件傳遞）與業務專屬規則分離：同樣能儲存／上傳／查詢不意味資料模型、授權或生命週期應統一。媒體、權限的共用必須保留用途特有政策、真實資料所有權與不變量。事件傳遞為需求候選而非事件匯流排、推播服務或新模組採用；查詢亦不必形成萬用查詢引擎。既有 AR-02 元件可重用、調整或合併，待實際責任分析。

共同設計下一問題：以資料處理與權限為例，區分業務決定「什麼可以做」與共用能力「如何可靠完成」；再依相同語意、變更原因、依賴與責任邊界，檢查哪些能力值得共用。先比較工程責任，不預設服務數、套件、資料庫或技術重選。角色維持主架構師／協作架構師，Medium 建議不變，無新增授權。覆蓋為初步代表性行為映射，未逐條驗證 40 capability/42 requirement 或 graph，亦未執行測試。保留共同 R1、正式 wire、HGR-01、Task、AR-02 與全部既有成果。

## LA-C02｜操作流程與邏輯責任分離（2026-12-12，互動設計候選）

承接 LA-D01、LA-C01、AR-02 RC-03/06/08/09、INT-01–05、B2 Revision 2、B3/LC07、product.md DM-D02/04/07/10/11。以下是協作架構師依使用者要求提出的流程走查，不是新增人工裁決或實機驗證。

| 情境 | 呈現與客戶端應用責任 | 服務端操作協調 | 業務規則及資料責任 | 技術支援 |
|---|---|---|---|---|
| 生活貼文發布 | 選圖、固定目的小窩及意圖、上傳狀態、提交結果、未知對帳；已知未提交終止、不自動補發 | 驗證可信身分，協調媒體校驗、發布交易及回執，回傳真實結果 | 貼文歸屬、資格、發布狀態、媒體關聯及可見性；不把上傳當發布 | 私有物件儲存、網路、交易與資料持久化 |
| 每日心情更新（遠期個人方向） | 日別編輯、提交狀態；對外發布遵 DM-D07 | 協調身分、日期與紀錄更新，不強制複用 PublishPost | 個人日別紀錄及合法小窩即時引用；群組互動獨立；日期/分享例外/保留未定 | 認證、交換、必要並行控制、交易與查詢 |
| Widget 讀取更新 | 獨立綁定、發起合法查詢、核對上下文、快取與呈現；無新資訊保留仍合法內容 | 讀取協調與可信身分，不由 Widget 直接操作後端資料庫 | 成員資格、有效內容及近期活動排序；投影不是第二權威；失權/撤回例外 | 網路、合法查詢、快取、OS 排程；不保證即時刷新 |

分層候選：呈現（使用者操作與顯示）、應用（協調用例及結果）、業務（規則及權威資料責任）、基礎設施（外部技術機制）。這是責任視角，非固定呼叫鏈、四個物理服務或前後端四層對應。客戶端與服務端皆可能有應用協調；客戶端可做即時預檢、暫態狀態與體驗規則，服務端仍是共享業務結果及權限的可信裁決者。API 是交換入口，不必持有全部業務規則；現 AR-02 MOD-API/RECEIPT/STORE 交易分工保持，未決定新用例元件或移動交易邊界。基礎設施可受業務/應用契約調用，不意味每次請求必依四層線性走完。

共用判準候選：相同工程機制與穩定契約可共用；業務規則、資料所有權、生命周期與權利仍須各自辨識。同一套認證/交易/交換不等於同一個通用資料寫入或作品模型。Widget 與 App 可共享合法查詢及客戶端資料適配，不預設同一畫面/投影、共用所有快取或 App 選群控制 Widget。業務規則分離也不要求獨立部署、套件或資料庫。

接續共同設計：討論應用協調責任的組織粒度（由各用例持有自己的協調邏輯並共用技術機制，或僅在穩定的共同流程出現時抽出共用協調元件）；保留具體候選與取捨，不提前裁決。主架構師／協作架構師、建議維持 Medium；無新增委託或模式切換。三情境為代表性桌面走查，未完成全域覆蓋或正式測試；保留共同 R1、draft.1、AR-02、graph、Task 與 HGR-01 不變。

## LA-D02～D07｜互動架構裁決補存（2026-12-12，菇菇雞個人架構方向）

來源：LA-C02 後本對話的明示回答及接續指令；補存先前容器工作階段失效造成的持久化缺口。以下方向與具體元件候選分離；不冒認共同產品裁決或實作授權。

| ID | 已確認方向 | 設計限制及承接 |
|---|---|---|
| LA-D02 | 初期 B：獨立業務操作協調；後期重構規劃演進至 C：組合式協調 | 共用必要工程機制；待重複流程、穩定契約與維護效益有實際證據才提取協調元件；不預建通用流程引擎，不以版本號觸發重構。 |
| LA-D03 | 業務層獨立於其他層並能獨立驗證 | 不依賴 UI、網路、應用層或具體資料庫；由呼叫者提供必要業務事實；獨立規則驗證不替代可信來源、競爭、授權及整合測試。 |
| LA-D04 | 業務對象維護自身狀態與不變條件；跨對象／集合規則及業務推導獨立處理 | 應用層協調，基礎設施保障實際一致性；Entity/Value Object/Policy/Domain Service 為可選設計手法，不強制每項獨立類別或全面 DDD。 |
| LA-D05 | 明確資料所有權及最小一致性邊界 | 業務歸屬、工程寫入權威、存取權分離；每項業務狀態有主要寫入責任，衍生投影非第二權威；必要跨責任不變條件可共交易，不建巨大 Group aggregate；衍生延遲不放寬服務端授權。 |
| LA-D06 | 選擇性依賴反轉 | 只為隔離、驗證、替換、演進有實際價值的外部能力設契約；區分程式依賴、控制流、資料流；應用層依業務及所需能力契約，基礎設施實現契約，業務層不反向依賴；不全面介面化。 |
| LA-D07 | 混合式工程組織，初期保持接近水平分層的簡單程度 | 以呈現、應用、業務、基礎設施的責任視角組織；內部按實際責任及變更原因安排，不強制業務功能一對一模組。邏輯分層不等於前後端、套件或部署邊界；客戶端與服務端皆可能有應用責任。 |

LA-D02 的 B/C 與 LA-D07 的 A/B/C 是不同決策維度，不能混為一談。上述補存不決定具體類別、套件、資料表或 API，不改共同 R1、draft.1、graph、HGR-01、Task、正式技術或工程授權。

## LA-C03｜全域元件責任映射（2026-12-12，互動設計候選）

承接 LA-D01～D07、LA-C01～02，沿 AR-02 RC-01～09 / INT-01～12 的既有責任作候選映射。表中名稱為責任視角，不新增 MOD ID 或強制實體元件；同一現有 MOD 可含數種邏輯責任，必要時才分離。前端內部分包仍由果子負責。

| 責任視角 | 現有元件或來源 | 持有責任 | 不持有責任 |
|---|---|---|---|
| 呈現 | MOD-APP-NAV/VIEW/SHARE、MOD-WIDGET-BIND/RENDER（部分） | 操作入口、視圖、可理解狀態；Widget 獨立選群 | 共享業務提交、權限最終裁決 |
| 客戶端應用 | MOD-CLIENT-READ/WRITE/SESSION、APP-SHARE 等 | 請求意圖、上下文核對、回執恢復、合法快取更新 | 服務端資料權威；不因逾時自行重發貼文 |
| 服務端應用／交換 | MOD-API、各現有操作責任 | 入口認證、路由、用例協調、交易邊界與結果 | 不集中所有業務規則；初期各用例獨立協調，仍保留單一交易主控 |
| 身分與資格業務 | MOD-GROUP-MEM/INV/GOV、MOD-AUTHZ-RULE、Identity | 群組及資格寫入、治理轉移、可信事實上的授權判定 | 不直接依賴外部 I/O；不複製資格權威 |
| 內容業務 | MOD-CONTENT-POST/HIDE、Interaction 候選 | 貼文生命週期、個人隱藏、回饋及註記的專屬規則 | 不接管所有媒體技術或通用作品模型 |
| 其他業務 | Topic/心情/活動及偏好候選 | 各自業務語意；心情個人日別、群組互動分離，活動依實際貼文關聯 | 不強制 Topic 舊模型或首版前置 |
| 合法查詢與同步 | MOD-PROJ-QUERY、MOD-SYNC-STATE | 合法投影、排序、分頁、失效與重新取得 | 不擁有 Post 或隱藏狀態第二寫入權威 |
| 可靠操作機制 | MOD-RECEIPT、MOD-STORE、MOD-API 的交易責任 | 意圖指紋、回執、交易機制及提交結果 | 不將所有操作錯誤策略統一；不設第二交易協調器 |
| 技術與媒體支援 | MOD-CLIENT-TRANSPORT/AUTH、MOD-AUTH-SDK、MOD-MEDIA-PREP/READ、MOD-STORE | 網路、認證接入、資料存取、私有媒體、校驗及清理機制；媒體業務政策另辨識 | 不由 storage/RLS/SDK 自行改業務權利；不持有跨功能通用業務模型 |
| 運行與交付 | Platform、Updater、EV-01 | 設定、日誌、備份復原、更新與部署支援 | 不承接未授權正式工程或雲端發布 |

代表性走查：發布與離群競爭須在可信交易內決定資格與提交先後；媒體上傳外部 I/O 與貼文提交分離；回執及領域寫入同交易；Widget 讀取不寫內容，失權不靠背景更新完成服務端撤權。心情更新共享認證/交易機制但不共享 Post 業務語意；Topic 舊配置及情緒瓶歷史貢獻仍需細化。不把這些桌面推導當作測試。現有 AR-02 的 MOD-API 同時承擔交換與交易入口，候選先保留單一入口，將個別用例協調與業務判斷辨識為邏輯責任，不立即拆成新元件；是否實體分離待人工共同設計。AR-02 INT-05/06 的既有技術呼叫須在後續對照 LA-D03/06，區分 pure domain 與協調／存取部分，避免直接將現有 MOD 整體標成純業務層。

接續問題：是否先採用「少量可部署單位、內部明確責任、按必要契約隔離」的粒度，而非把每項責任變成獨立工程元件；再逐一檢查現有元件的合併、保留、分離與缺失。角色主架構師／協作架構師，Medium 不切換。此為全域責任初步映射，未完成 40 capability/42 requirement/graph 的逐項一致性，未更改 AR-02、正式 wire、共同產品基準或 HGR-01。


## LA-D08～D09｜互動架構裁決補存（2026-12-12，菇菇雞個人架構方向）

| ID | 裁決 | 影響及限制 |
|---|---|---|
| LA-D08 | 最小充分元件粒度 | System、部署單位、Component、內部實作單元分離；依責任、所有權、依賴、生命週期及獨立驗證需求分組；不以功能數強迫元件數。 |
| LA-D09 | 交換入口與業務操作分離 | API 負責交換、可信身分入口、格式驗證、分派及結果適配；Use Case 負責完整操作及必要交易協調。保留單一交易主控、領域寫入與回執同原子邊界。AR-02 RC-06/INT-05/09 原為 API 定義交易邊界，現須在後續候選修訂中明確內部移交，不能同時維持兩個主控；尚未改原契約、MOD ID 或部署。 |

## 全域架構工程組織 R1｜架構地圖與人工核對（2026-12-12，責任人採用）

來源：責任人明示採用前輪 AV-01～10、L0～L5、人工核對矩陣與統一元件規格。這是 NSD 的檢視與設計入口，承接 config ENG-D02/HGR-01；不另建 Task、平行權威或固定審查節點。全域設計深度為主軸，允許按變更及風險交錯深化；個人裁決不等於共同採用。

### 架構視角與來源

| ID | 視角 | 既有資產 | 核對範圍 |
|---|---|---|---|
| AV-01 | 系統情境 | product.md；NSD 產品範圍與共同 R1 | 目的／參與者／系統邊界；共同首版範圍與遠期分離 |
| AV-02 | 功能與業務 | product.md；NSD capability/requirement；B1/B2 | 業務對象、生命週期、規則；個人與共同裁決分離 |
| AV-03 | 邏輯架構 | AR-02；LA-D01～09、LA-C01～03 | 分層、元件、依賴、責任及演進 |
| AV-04 | 資訊架構 | backend.md；NSD entity/information_relations；B1/B2 | 所有權、基數、交易、保留；投影與權威分離 |
| AV-05 | 行為架構 | NSD behavior_views/journeys；B1/B2 | 操作、狀態、失敗、競爭與恢復 |
| AV-06 | 介面架構 | MVP-C01-draft.1；AR-02 INT-01～12；HGR 契約 | 提供消費、交換語意、錯誤與版本 |
| AV-07 | 安全架構 | hgr-rights-contract.md；AR-02；B1/B2 | 身分、權限、可信事實、隔離、撤權及隱私 |
| AV-08 | 技術架構 | AR-02；prototype.md；原型與實證 | 選型、技術適配、相容與可行性 |
| AV-09 | 運行與部署 | architecture-evolution.md；hgr-quality-cloud.md | 本機、雲端、部署與版本復原 |
| AV-10 | 品質與維護 | hgr-quality-cloud.md；NSD test/evidence；nsd-check.py | 品質需求、驗證方法、證據、診斷與維護 |

### 設計深度與人工核對

L0 情境（目的與問題）；L1 概念（主要組成）；L2 邏輯（責任及關係）；L3 元件（具體邊界）；L4 契約（操作、不變條件及驗證要求）；L5 實現設計（技術實現及交付規格，不是正式實作）。

| 視角 | L0 | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|---|
| AV-01 系統情境 | ◐ | ◐ | ◐ | — | — | — |
| AV-02 功能與業務 | ◐ | ◐ | ◐ | ◐ | ◐ | ○ |
| AV-03 邏輯架構 | ◐ | ◐ | ◐ | ◉ | ◐ | ○ |
| AV-04 資訊架構 | ◐ | ◐ | ◐ | ◐ | ◐ | ○ |
| AV-05 行為架構 | ◐ | ◐ | ◐ | ◐ | ◐ | ○ |
| AV-06 介面架構 | ◐ | ◐ | ◐ | ◐ | ◐ | ○ |
| AV-07 安全架構 | ◐ | ◐ | ◐ | ◐ | ◐ | ○ |
| AV-08 技術架構 | ◐ | ◐ | ◐ | ◐ | ○ | ○ |
| AV-09 運行與部署 | ◐ | ◐ | ◐ | ◐ | ○ | ○ |
| AV-10 品質與維護 | ◐ | ◐ | ◐ | ◐ | ○ | ○ |

○ 尚待充分設計；◐ 有材料待完整核對；◉ 當前主要工程位置（AV-03×L3，亦已有材料）；● 必要設計核對已完成；— 不適用。以上承接已採用的初始矩陣，不以索引存在推論成熟度。設計材料充分性、個人裁決、共同採用及執行驗證分別記錄；後續逐項校正，不把 L5 歷史原型視為正式實現設計完成。

元件核對欄位：識別、核心目的、持有／排除責任、輸入／輸出、必要依賴、資料所有權、不變條件、驗證方式、演進條件、人工裁決（範圍／來源版本／明示結果／未決／前提）。按相關項目批次呈現；人工可逐項修正、整批核對或明示委託。

### 既有結構化物件索引（初步全量定位，不等於語意驗收）

來源 `nsd-model.json`，SHA-256 `eeade366a02f012ec1c891b87dd9062fec7e7365b292fc34f7323e8131d1a67f`；219 物件、556 關係。依既有物件型別及少數明確語意例外為每個 ID 建立一個主要 AV/L 定位；其他視角可引用同一 ID。L 表示預定核對位置，不代表深度已完成。以下涵蓋全部既有物件；未逐一驗證關係、需求充分性、來源新鮮度或個別物件採用狀態。沒有把來源 graph 改成新的權威。

| 主要定位 | 數量 | 既有 ID |
|---|---:|---|
| AV-01 / L1 | 8 | CAP-NOOKI, CAP-REL, CAP-SHARE, CAP-INTERACT, CAP-PRESENCE, CAP-CONTROL, CAP-CLIENT, REQ-VALUE |
| AV-02 / L1 | 32 | CAP-AUTH, CAP-GROUP, CAP-INV, CAP-GOV, CAP-PHOTO, CAP-HISTORY, CAP-DRAW, CAP-COMMENT, CAP-DECOR, CAP-WIDGET, CAP-AUTHOR, CAP-MOOD, CAP-TOPIC, CAP-GAME, CAP-SPACE, CAP-HIDE, CAP-SYNC, CAP-UX, CAP-VIDEO, CAP-TOOLS, CAP-DRAW-POST, CAP-DRAW-REPLY, CAP-TOPIC-SUG, CAP-WIDGET-SET, CAP-WIDGET-VIEW, CAP-WITHDRAW, CAP-ACCOUNT, CAP-RETENTION, CAP-LIFECYCLE, CAP-OWNER, CAP-SETTINGS, CAP-LIVE-DRAW |
| AV-02 / L2 | 33 | REQ-INV, REQ-HISTORY, REQ-PHOTO, REQ-WIDGET, REQ-GOV, REQ-SYNC, REQ-GROUP, REQ-LEAVE, REQ-OWNER, REQ-WIDGET-SET, REQ-WIDGET-VIEW, REQ-COMMENT, REQ-DECOR, REQ-DECOR-ACTOR, REQ-DRAW-POST, REQ-DRAW-REPLY, REQ-TOOLS, REQ-DRAFT, REQ-MEDIA, REQ-AUTHOR, REQ-MOOD, REQ-TOPIC, REQ-SUG, REQ-GAME, REQ-SPACE, REQ-LIVE-DRAW, REQ-HIDE, REQ-WITHDRAW, REQ-ACCOUNT, REQ-RETENTION, REQ-CACHE, REQ-UX, REQ-GROUP-CREATE |
| AV-03 / L2 | 3 | MOD-SYSTEM, MOD-CLIENT, MOD-BACKEND |
| AV-03 / L3 | 40 | MOD-APP, MOD-WIDGET, MOD-GROUP, MOD-CONTENT, MOD-PROJECTION, MOD-IDENTITY, MOD-MEDIA, MOD-INTERACTION, MOD-SYNC, MOD-TOPIC, MOD-CLIENT-DATA, MOD-DRAW, MOD-APP-NAV, MOD-APP-SHARE, MOD-APP-VIEW, MOD-WIDGET-BIND, MOD-WIDGET-RENDER, MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-CLIENT-WRITE, MOD-CLIENT-TRANSPORT, MOD-CLIENT-AUTH, MOD-API, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-GROUP-GOV, MOD-CONTENT-POST, MOD-CONTENT-HIDE, MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-SYNC-STATE, MOD-RECEIPT, MOD-STORE, MOD-AUTH-SDK, MOD-DRAW-EDITOR, MOD-INTERACT-COMMENT, MOD-INTERACT-DECOR, MOD-TOPIC-MOOD, MOD-TOPIC-DAILY |
| AV-04 / L3 | 17 | DATA-GROUP, DATA-MEMBER, DATA-INV, DATA-POST, DATA-MEDIA, DATA-STATE, DATA-FEED, DATA-ACCOUNT, DATA-COMMENT, DATA-TOPIC, DATA-MOOD, DATA-DRAFT, DATA-DECOR, DATA-OP-RECEIPT, DATA-PROJECTION-CTX, DATA-CURSOR, DATA-TRANSFER-PROPOSAL |
| AV-05 / L3 | 21 | BEH-INV, BEH-EPOCH, BEH-PUBLISH, BEH-GOV, BEH-SYNC, BEH-COMMENT, BEH-MOOD, BEH-DECOR, BEH-DRAFT, BEH-VIEW, BEH-SEND, BEH-WIDGET, BEH-RETENTION, BEH-PUBLIC-UX, BEH-PUBLIC-EXT, BEH-SESSION, BEH-GROUP-CREATE, BEH-PAGING, BEH-CONSUME, BEH-WIDGET-BIND, BEH-VERSION |
| AV-06 / L4 | 16 | IF-INV, IF-HISTORY, IF-PHOTO, IF-FEED, IF-GROUP-LIST, IF-LEAVE, IF-GET-MEDIA, IF-COMMENTS, IF-HIDE, IF-WITHDRAW, IF-AUTHOR, IF-SESSION, IF-GROUP-CREATE, IF-GOV, IF-RESOLVE, IF-SYNC |
| AV-07 / L2 | 3 | REQ-PRIVACY, REQ-AUTH, REQ-SECURITY |
| AV-07 / L3 | 3 | MOD-AUTHZ, BEH-AUTHZ, MOD-AUTHZ-RULE |
| AV-08 / L5 | 2 | IMP-T15-SCAFFOLD, IMP-MVP-P01 |
| AV-09 / L1 | 1 | CAP-UPDATE |
| AV-09 / L2 | 1 | REQ-UPDATE |
| AV-09 / L3 | 6 | MOD-PLATFORM, MOD-UPDATER, DATA-UPDATE, BEH-UPDATE, MOD-LOCAL-ENV, MOD-UPDATE-INSTALL |
| AV-10 / L2 | 4 | REQ-SETTINGS, REQ-RELIABILITY, REQ-SPEED, REQ-COMPAT |
| AV-10 / L4 | 21 | TEST-INV, TEST-HIST, TEST-PHOTO, TEST-WIDGET, TEST-GOV, TEST-SYNC, TEST-GROUP-E2E, TEST-PHOTO-E2E, TEST-WIDGET-E2E, TEST-RIGHTS-E2E, TEST-DRAW-E2E, TEST-DAILY-E2E, TEST-UPDATE-E2E, TEST-VALUE-FIELD, TEST-COMMENT-E2E, TEST-QUALITY-UX, TEST-QUALITY-RESOURCE, TEST-COMPAT-E2E, TEST-MVP-CONSUME, TEST-MVP-EXCHANGE, TEST-MVP-P01 |
| AV-10 / L5 | 8 | EV-06, EV-08, EV-05, EV-02, EV-07, EV-MVP-CONSUME, EV-MVP-EXCHANGE, EV-MVP-P01 |

交叉核對入口：AV-07 消費 `MOD-AUTHZ-RULE`、`DATA-MEMBER`、`BEH-EPOCH`、`MOD-MEDIA-READ`、`MOD-PROJ-QUERY`、`TEST-RIGHTS-E2E`；AV-04/05/06 共同核對 `MOD-API`、`MOD-STORE`、`MOD-RECEIPT`、`DATA-OP-RECEIPT`、`BEH-PUBLISH`、`IF-RESOLVE`；AV-09/10 消費 `REQ-COMPAT`、`BEH-VERSION`、`TEST-COMPAT-E2E`、EV-01。上述為必要初步關聯，完整交叉依賴仍由來源 556 edges、AR-02、HGR 專項及後續語意核對取得。

### 已知不一致及後續核對入口

- `MOD-TOPIC-MOOD` / `DATA-MOOD` / `BEH-MOOD` / `REQ-MOOD` / `CAP-MOOD` 仍有舊群組心情貼文索引語意；依個人 DM-D02/04/06 重新審查為個人日別紀錄、群組獨立互動及合法檢視，不默默覆寫共同基準或舊 graph。
- `MOD-TOPIC-DAILY` / `DATA-TOPIC` / `REQ-TOPIC` / `REQ-SUG` 對照 DM-D05 的 24 小時活動與貼文集合、每人一筆；未定政策不得自動成為規格。
- `MOD-INTERACT-COMMENT` / `MOD-INTERACT-DECOR` / `DATA-COMMENT` / `DATA-DECOR` 對照 DM-D09 一人一份可編輯回饋方向；非首版前置，既有共同範圍未改。
- LA-D09 與 AR-02 RC-06/INT-05/09 的交易責任重新定位；LA-D03/06 要求把現有業務 MOD 內的技術 I/O 分辨為協調／適配，而非宣稱現有 MOD 已純化。
- 果子前端內部架構、共同交換採用、治理及保留政策、主機／語言、真實 App/Widget/安全與雲端證據仍需原有 HGR 裁決。

| 設計入口 | 核對範圍 | 狀態 |
|---|---|---|
| LA-C04 | 全域具體元件清冊（沿用既有 MOD ID，保留／合併／分離／新增的理由） | 有 AR-02 與 LA-C03 候選，待語意核對 |
| LA-C05 | 元件責任與需求覆蓋 | 待完整映射 |
| LA-C06 | 直接依賴及循環 | 待重整候選驗證 |
| LA-C07 | 元件內部組成 | 待設計 |
| LA-C08 | 跨元件協作及失效情境 | 有 B1/B2、AR-02 等材料，待核對 |
| LA-C09 | 演進及重構邊界 | 有 LA-D02、EV-01 材料，待核對 |
| LA-C10 | 全域邏輯架構充分性 | 待核對 |

下一工程區段：AV-03×L3 的集中整合，以 LA-C04～06 為首批，先核對 49 個既有 MOD 節點（含系統及群組節點，非 49 個部署元件）與 40 capability／42 requirement，形成清楚的保留、調整、未決及來源映射；依 LA-D08/09 與近期個人產品方向處理矛盾。建議責任人手動切換 High 後執行，回到 Medium 進行批次人工核對。HGR-01 OPEN；不改共同 R1、AR-02、正式 wire、graph、HTML、Task 或實作授權。HTML 與結構化模型的 AV/L 專屬呈現待後續依實際需求衍生；本輪原位索引在 NSD.md，不另建權威。


## LA-C04～06｜具體元件、責任覆蓋與依賴整合候選 R1（2026-12-12）
責任人授權集中設計，未授權共同採用或正式實作。承接 LA-D01～09、全域架構工程組織 R1、AR-02、AR-01、B1/B2、product.md DM-D02～11。保留來源 graph、wire、共同 R1、HGR-01、Task 及前端責任。以下角色後綴、UC/PORT 為本節局部設計索引，不分配新正式 MOD ID，不是程式套件或部署承諾。

### LA-C04｜既有元件逐項處置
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

新增必要責任候選（非新模組清冊）：UC.<operation>（各用例獨立協調，不建立通用流程引擎）；PORT.TX/DATA/OBJECT（交易、用途受限資料、外部物件 I/O 的契約角色，按必要性實作，不設萬用 CRUD）；持久個人接收偏好與帳號權利協調尚需設計；心情紀錄/群組互動分別寫入責任，活動與貼文保留各自所有權。回饋和註記是否同一一致性邊界待 LA-C07/08，不能因一份回饋視圖直接合併資料模型。

### LA-C05｜逐需求責任映射
「候選映射」只表示有設計責任入口，不表示全部需求已實現或已核可。舊 graph 中明列 MOD realizes 關係和本輪具體候選並列，不改來源。REQ-GAME/SPACE/LIVE-DRAW 保持探索/延期。

| REQ | 範圍 | 舊直接 MOD | 候選責任 | 缺口／驗證要點 |
|---|---|---|---|---|
| REQ-INV | mvp | MOD-GROUP, MOD-APP | MOD-GROUP-INV, MOD-GROUP-MEM, MOD-AUTHZ-RULE, MOD-APP-NAV | 邀請消耗與加入同交易；憑據恢復/期限未決 |
| REQ-HISTORY | mvp | MOD-PROJECTION, MOD-AUTHZ, MOD-APP | MOD-PROJ-QUERY, MOD-AUTHZ-RULE, MOD-MEDIA-READ, MOD-CONTENT-HIDE, MOD-CLIENT-READ | 完整有效歷史、撤權、隱藏、過期分開 |
| REQ-PHOTO | mvp | MOD-CONTENT, MOD-APP | MOD-APP-SHARE, MOD-CLIENT-WRITE, MOD-CONTENT-POST, MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-RECEIPT | B2；真實媒體與交易待驗 |
| REQ-WIDGET | mvp | MOD-WIDGET, MOD-PROJECTION | MOD-WIDGET-BIND, MOD-WIDGET-RENDER, MOD-CLIENT-READ, MOD-PROJ-QUERY | 自願、獨立選群、合法近期內容 |
| REQ-GOV | mvp | MOD-GROUP | MOD-GROUP-GOV, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-AUTHZ-RULE | B1；永久失效政策及查詢待決 |
| REQ-PRIVACY | mvp | MOD-AUTHZ | MOD-AUTHZ-RULE, MOD-GROUP-MEM, MOD-CONTENT-POST, MOD-CONTENT-HIDE, MOD-MEDIA-READ, MOD-CLIENT-SESSION | 隔離與撤回；不可回收外部下載 |
| REQ-SYNC | mvp | MOD-PROJECTION, MOD-CLIENT | MOD-SYNC-STATE, MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-CLIENT-WRITE, MOD-CONTENT-HIDE | 重驗、失效、恢復；粒度待版本 |
| REQ-AUTH | mvp | MOD-IDENTITY | MOD-CLIENT-AUTH, MOD-AUTH-SDK, MOD-API, MOD-CLIENT-SESSION | 可信 actor；session 撤銷窗口待測 |
| REQ-GROUP | mvp | MOD-GROUP, MOD-APP | MOD-APP-NAV, MOD-GROUP-MEM, MOD-GROUP-INV, MOD-CLIENT-SESSION | 明確當前群，固定意圖 |
| REQ-LEAVE | mvp | MOD-GROUP, MOD-AUTHZ | MOD-GROUP-MEM, MOD-AUTHZ-RULE, MOD-SYNC-STATE, MOD-CLIENT-SESSION | 離群立即拒新合法操作，不自動撤文 |
| REQ-OWNER | mvp | MOD-GROUP | MOD-GROUP-GOV, MOD-GROUP-MEM, MOD-RECEIPT | 轉移/解散原子；永久失效未決 |
| REQ-WIDGET-SET | mvp | MOD-WIDGET | MOD-WIDGET-BIND, MOD-CLIENT-SESSION | 自主配置，跨機能力待驗 |
| REQ-WIDGET-VIEW | mvp | MOD-WIDGET, MOD-PROJECTION | MOD-WIDGET-RENDER, MOD-CLIENT-READ, MOD-PROJ-QUERY, MOD-MEDIA-READ | 空、過期、失權；時效不保證 |
| REQ-COMMENT | extension | MOD-INTERACTION, MOD-PROJECTION | MOD-INTERACT-COMMENT, MOD-PROJ-QUERY, MOD-CONTENT-POST, MOD-CLIENT-WRITE | DM-D09/11 修訂候選；非共同採用 |
| REQ-DECOR | extension | MOD-INTERACTION | MOD-INTERACT-DECOR, MOD-MEDIA-READ, MOD-APP-VIEW | 原圖/附加層與遮蔽權；待裁決 |
| REQ-DECOR-ACTOR | extension | MOD-INTERACTION, MOD-AUTHZ | MOD-INTERACT-DECOR, MOD-AUTHZ-RULE, MOD-CONTENT-POST | 可信資格/父貼文、原圖不可改 |
| REQ-DRAW-POST | extension | MOD-DRAW, MOD-CONTENT | MOD-DRAW-EDITOR, MOD-APP-SHARE, MOD-CONTENT-POST, MOD-MEDIA-PREP | 專屬創作，沿發布契約 |
| REQ-DRAW-REPLY | extension | MOD-DRAW, MOD-INTERACTION | MOD-DRAW-EDITOR, MOD-INTERACT-COMMENT, MOD-MEDIA-PREP, MOD-AUTHZ-RULE | DM-D09 整合語意待核對 |
| REQ-TOOLS | extension | MOD-DRAW | MOD-DRAW-EDITOR | 工具和畫布由前端設計 |
| REQ-DRAFT | extension | MOD-DRAW, MOD-CLIENT-DATA | MOD-DRAW-EDITOR, MOD-CLIENT-WRITE | F001 專屬草稿 vs 一般發布取消；差異待核 |
| REQ-MEDIA | extension | MOD-MEDIA, MOD-CONTENT | MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-CONTENT-POST | 類型、容量和限制未定 |
| REQ-AUTHOR | extension | MOD-PROJECTION | MOD-PROJ-QUERY, MOD-GROUP-MEM, MOD-AUTHZ-RULE | DM-D03 群組成員牆；無全域牆 |
| REQ-MOOD | extension | MOD-TOPIC, MOD-PROJECTION | MOD-TOPIC-MOOD, MOD-PROJ-QUERY, MOD-AUTHZ-RULE | DM-D02/04；舊索引失效於個人方向；日別/貢獻未決 |
| REQ-TOPIC | extension | MOD-TOPIC | MOD-TOPIC-DAILY, MOD-CONTENT-POST, MOD-PROJ-QUERY | DM-D05 活動集合；每人一筆，非共同採用 |
| REQ-SUG | extension | MOD-TOPIC | MOD-TOPIC-DAILY, MOD-APP-VIEW | 意見入口仍待產品確認 |
| REQ-GAME | exploration | 無 | 不分派 | 探索，無規格；不創造元件 |
| REQ-SPACE | deferred | 無 | 不分派 | 延期，保留現有範圍 |
| REQ-LIVE-DRAW | exploration | 無 | 不分派 | 探索，無現行義務 |
| REQ-HIDE | mvp | MOD-AUTHZ, MOD-SYNC | MOD-CONTENT-HIDE, MOD-PROJ-QUERY, MOD-SYNC-STATE, MOD-CLIENT-READ | 個人狀態跨世代；單一寫入 |
| REQ-WITHDRAW | mvp | MOD-CONTENT, MOD-AUTHZ | MOD-CONTENT-POST, MOD-AUTHZ-RULE, MOD-MEDIA-READ, MOD-PROJ-QUERY | 停止受控讀，保留與清理政策分開 |
| REQ-ACCOUNT | extension | MOD-IDENTITY, MOD-CONTENT | MOD-IDENTITY, MOD-CONTENT-POST, MOD-AUTHZ-RULE, MOD-SYNC-STATE | 產品刪帳/特殊作者權利缺協調設計，不等於 Auth 刪帳 |
| REQ-RETENTION | mvp | MOD-MEDIA | MOD-MEDIA-PREP, MOD-MEDIA-READ, MOD-CONTENT-POST, MOD-STORE | 過期/撤回分離；期限與補償未驗 |
| REQ-CACHE | mvp | MOD-CLIENT-DATA, MOD-SYNC | MOD-CLIENT-SESSION, MOD-CLIENT-READ, MOD-SYNC-STATE | 作用域失效與重入重驗 |
| REQ-UX | mvp | MOD-APP | MOD-APP-NAV, MOD-APP-SHARE, MOD-APP-VIEW, MOD-WIDGET-RENDER | 清楚群組與狀態，果子核對 |
| REQ-SETTINGS | mvp | MOD-APP, MOD-WIDGET | MOD-APP-NAV, MOD-WIDGET-BIND, MOD-CLIENT-SESSION | 基本入口可及；DM-D10 持久偏好缺寫入責任 |
| REQ-UPDATE | deferred | MOD-UPDATER | MOD-UPDATE-INSTALL, MOD-PLATFORM | 延後；簽署及相容窗口未決 |
| REQ-VALUE | mvp | MOD-APP, MOD-WIDGET | MOD-APP, MOD-WIDGET | 低負擔；真實價值須 T14 實證 |
| REQ-RELIABILITY | mvp | MOD-CONTENT | MOD-CLIENT-WRITE, MOD-RECEIPT, MOD-CONTENT-POST, MOD-STORE | 同意圖對帳、原子提交；draft.1 無效應證明未決 |
| REQ-SPEED | mvp | MOD-PLATFORM, MOD-PROJECTION | MOD-PLATFORM, MOD-PROJ-QUERY, MOD-MEDIA-PREP, MOD-CLIENT-READ, MOD-WIDGET-RENDER | 資源/延遲/成本未量測 |
| REQ-COMPAT | mvp | MOD-PLATFORM | MOD-API, MOD-CLIENT-TRANSPORT, MOD-PLATFORM, MOD-UPDATE-INSTALL | 版本/建置/遷移；正式窗口未定 |
| REQ-SECURITY | mvp | MOD-AUTHZ | MOD-AUTH-SDK, MOD-AUTHZ-RULE, MOD-STORE, MOD-MEDIA-READ, MOD-PROJ-QUERY, MOD-CLIENT-SESSION | 可信事實、每次新讀重驗、RLS 真實驗證 |
| REQ-GROUP-CREATE | mvp | MOD-GROUP | MOD-GROUP-MEM, MOD-RECEIPT, MOD-STORE, MOD-APP-NAV | 群與初始資格同交易；治理待共同確認 |

#### 40 capability → 需求入口（依 graph specifies / partOf 遞迴）
上層能力透過子能力承接需求，不因存在父層 ID 新增元件；下表每項能力均可追至需求表，包括探索/延期。

| CAP | 直接需求 | 子能力 | 遞迴需求數 |
|---|---|---|---|
| CAP-NOOKI | REQ-VALUE | CAP-REL, CAP-SHARE, CAP-INTERACT, CAP-PRESENCE, CAP-CONTROL, CAP-CLIENT | 42 |
| CAP-REL | — | CAP-AUTH, CAP-GROUP, CAP-INV, CAP-GOV | 7 |
| CAP-SHARE | — | CAP-PHOTO, CAP-HISTORY, CAP-DRAW | 8 |
| CAP-INTERACT | — | CAP-COMMENT, CAP-DECOR | 4 |
| CAP-PRESENCE | REQ-SPEED | CAP-WIDGET, CAP-AUTHOR, CAP-MOOD, CAP-TOPIC, CAP-GAME, CAP-SPACE | 10 |
| CAP-CONTROL | REQ-PRIVACY, REQ-SECURITY | CAP-HIDE, CAP-SYNC, CAP-RETENTION | 8 |
| CAP-CLIENT | REQ-COMPAT | CAP-UX, CAP-UPDATE, CAP-SETTINGS | 4 |
| CAP-AUTH | REQ-AUTH | — | 1 |
| CAP-GROUP | REQ-GROUP, REQ-GROUP-CREATE | — | 2 |
| CAP-INV | REQ-INV | — | 1 |
| CAP-GOV | REQ-GOV, REQ-LEAVE | CAP-OWNER | 3 |
| CAP-PHOTO | REQ-PHOTO, REQ-RELIABILITY | — | 2 |
| CAP-HISTORY | REQ-HISTORY | — | 1 |
| CAP-DRAW | — | CAP-VIDEO, CAP-TOOLS, CAP-DRAW-POST, CAP-LIVE-DRAW | 5 |
| CAP-COMMENT | REQ-COMMENT | CAP-DRAW-REPLY | 2 |
| CAP-DECOR | REQ-DECOR, REQ-DECOR-ACTOR | — | 2 |
| CAP-WIDGET | REQ-WIDGET | CAP-WIDGET-SET, CAP-WIDGET-VIEW | 3 |
| CAP-AUTHOR | REQ-AUTHOR | — | 1 |
| CAP-MOOD | REQ-MOOD | — | 1 |
| CAP-TOPIC | REQ-TOPIC | CAP-TOPIC-SUG | 2 |
| CAP-GAME | REQ-GAME | — | 1 |
| CAP-SPACE | REQ-SPACE | — | 1 |
| CAP-HIDE | REQ-HIDE | CAP-WITHDRAW | 2 |
| CAP-SYNC | REQ-SYNC | CAP-ACCOUNT, CAP-LIFECYCLE | 3 |
| CAP-UX | REQ-UX | — | 1 |
| CAP-UPDATE | REQ-UPDATE | — | 1 |
| CAP-VIDEO | REQ-MEDIA | — | 1 |
| CAP-TOOLS | REQ-TOOLS, REQ-DRAFT | — | 2 |
| CAP-DRAW-POST | REQ-DRAW-POST | — | 1 |
| CAP-DRAW-REPLY | REQ-DRAW-REPLY | — | 1 |
| CAP-TOPIC-SUG | REQ-SUG | — | 1 |
| CAP-WIDGET-SET | REQ-WIDGET-SET | — | 1 |
| CAP-WIDGET-VIEW | REQ-WIDGET-VIEW | — | 1 |
| CAP-WITHDRAW | REQ-WITHDRAW | — | 1 |
| CAP-ACCOUNT | REQ-ACCOUNT | — | 1 |
| CAP-RETENTION | REQ-RETENTION | — | 1 |
| CAP-LIFECYCLE | REQ-CACHE | — | 1 |
| CAP-OWNER | REQ-OWNER | — | 1 |
| CAP-SETTINGS | REQ-SETTINGS | — | 1 |
| CAP-LIVE-DRAW | REQ-LIVE-DRAW | — | 1 |

#### 最新產品差異（不以舊 42 REQ 為完整現行需求宇宙）
DM-D02/04：個人心情日別資料及群組互動獨立、即時引用、退出歷史貢獻；補日別時區、統計與權利。DM-D03/06：成員牆/個人及應用特化回顧為合法衍生，無全域個人牆、無通用作品；小窩綜合回顧延期。DM-D05：活動獨立分類、24h、每人一筆；發起、重發、結束後互動待決。DM-D07：已知失敗取消、未知對帳、低負擔回饋允許排隊但需重驗權與意圖；跨機合法持久資料與設定恢復。DM-D08：保留/媒體清理及回顧差異仍由產品權威核對，不能藉讀取投影許諾永久保存。DM-D09：一人一份回饋、Emoji 最近操作順序、原圖不改、非聊天。DM-D10：每群個人通知及未讀偏好，需要個人設定權威，尚未分派正式 ID。DM-D11：新回饋使舊貼文上升，原時間不變；觸發、刪除、並行、分頁未決。這些是個人方向，不能直接擴張共同首版；後續 AV-02/04/05/06/07 補規格及索引，未宣告新需求完整驗收。

### LA-C06｜依賴候選
來源 63 條 dependsOn 為既有直接呼叫/使用視圖，不等同編譯依賴。候選將 API 交換、UC 各操作、純規則、受限 port 分開。API→UC 的箭頭表示入口消費操作契約；各 UC 可同套件、無需一操作一 class。`.D` 只接值及可信事實並產生判斷/狀態轉移；`.R` 為可獨立測試的技術規則（媒體狀態等），不直接 I/O。資料寫入由 UC 經各權威責任的 scoped port 實現；不把資料表所有權交給 STORE。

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

`@UploadBytes/@ReadBytes/@CleanupMedia` 為既有二進位通道及維護責任的局部標籤，不是新增 wire operation；CleanupMedia 不由公開 API 分派。ReadBytes/GetMedia 分別對新二進位讀取與取得 ref，具體方法依 INT-11；外部 bytes I/O 只能在 DB transaction 外，先建立受控授權快照/票證並明確競爭窗。PrepareMedia 先登記；UploadBytes 由前後交易校驗，不在交易中持有遠端 I/O。

| 其他直接呼叫 | 提供者 |
|---|---|
| MOD-API | MOD-AUTH-SDK, UC.@ReadBytes, UC.@UploadBytes, UC.AcceptInvite, UC.AcceptTransfer, UC.CancelTransfer, UC.CreateGroup, UC.CreateInvite, UC.DissolveGroup, UC.GetActiveGroupFeed, UC.GetMedia, UC.GetPost, UC.HideForSelf, UC.LeaveGroup, UC.ListGroupPosts, UC.ListGroups, UC.PrepareMedia, UC.PreviewInvite, UC.ProposeTransfer, UC.PublishPost, UC.ResolveOperation, UC.RevokeInvite, UC.SyncGroupState, UC.WithdrawPost |
| MOD-APP-NAV | MOD-CLIENT-READ, MOD-CLIENT-SESSION, MOD-CLIENT-WRITE |
| MOD-APP-SHARE | MOD-CLIENT-WRITE |
| MOD-APP-VIEW | MOD-CLIENT-READ, MOD-CLIENT-WRITE |
| MOD-CLIENT-READ | MOD-CLIENT-SESSION, MOD-CLIENT-TRANSPORT |
| MOD-CLIENT-SESSION | MOD-CLIENT-AUTH |
| MOD-CLIENT-TRANSPORT | MOD-API, MOD-CLIENT-AUTH |
| MOD-CLIENT-WRITE | MOD-CLIENT-SESSION, MOD-CLIENT-TRANSPORT |
| MOD-MEDIA-READ | MOD-AUTHZ-RULE, PORT.DATA, PORT.OBJECT |
| MOD-PROJ-QUERY | MOD-AUTHZ-RULE, PORT.DATA |
| MOD-RECEIPT | MOD-AUTHZ-RULE, PORT.DATA |
| MOD-SYNC-STATE | MOD-AUTHZ-RULE, PORT.DATA |
| MOD-WIDGET-BIND | MOD-CLIENT-READ, MOD-CLIENT-SESSION |
| MOD-WIDGET-RENDER | MOD-CLIENT-READ |
| PORT.DATA | MOD-STORE |
| PORT.OBJECT | MOD-STORE |
| PORT.TX | MOD-STORE |

編譯/原始碼依賴視圖：跨程序 MOD-CLIENT-TRANSPORT→MOD-API 是 wire 消費，不是 import；應用 port 契約由消費方定義，MOD-STORE→PORT.* 為實現依賴（反轉 runtime port→STORE）；組裝點注入具體 adapter，未指定容器或語言。API 不依賴 STORE/RECEIPT 或純域以外的交易主控；不預設 API 直接 import 每個 UC 實作，分派可在同服務組裝。

| 遠期候選（非 wire） | 協調呼叫 |
|---|---|
| Feedback | MOD-INTERACT-COMMENT.D, MOD-INTERACT-DECOR.D, MOD-CONTENT-POST.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| MoodUpdate | MOD-TOPIC-MOOD.Record.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| MoodInteraction | MOD-TOPIC-MOOD.Interaction.D, MOD-TOPIC-MOOD.Record.D, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |
| ActivityPost | MOD-TOPIC-DAILY.D, MOD-CONTENT-POST.D, MOD-MEDIA-PREP.R, MOD-AUTHZ-RULE, MOD-RECEIPT, PORT.DATA, PORT.TX |

遠期偏好與個人回顧沒有完整操作/依賴契約，不列成虛假的可執行元件；MoodUpdate/MoodInteraction 無 Post 依賴；活動用例協調 Post，不由活動規則自行存取 Post。回饋候選的兩個規則責任按實際表達型態使用，並非每次均寫兩份資料。

#### 交易與直接依賴差異
AR-02 RC-06/INT-05/09：API opens transaction → 個別 UC 為唯一主控。每個需交易的操作以 PORT.TX 開啟一次一致快照/交易（媒體多階段每階段各自短交易，不嵌套）；RECEIPT 預約、可信資格/資源鎖、領域資料及 receipt 結果同一 command 提交，回應 commit 後；讀取重驗，Resolve 不等同重做。既有鎖序與 B2 未知/已知失敗、憑據安全、RLS、媒體租約/清理補償保留。INT-06 純規則的可信事實由 UC/查詢供給；INT-07/08 的跨責任呼叫改由 UC 協調，維持唯一寫入權；INT-10/11/12 消費者由 API 交換改為 UC；INT-01～04 不變。這是候選差異，AR-02 原件與 draft.1 未改。

#### 結構驗證（本輪實際 Python 資料檢查，非實作測試）
- 既有 MOD 全量：19 分類/環境 + 30 具體候選 = 49，無遺漏/重疊；REQ 42 全量映射，39 有責任候選、3 明確探索/延期；CAP 40 遞迴有需求入口，合併覆蓋 42 REQ。
- 原 63 dependsOn DAG（28 個相連角色）；候選 runtime 邊 155 條、51 個相連角色，拓撲排序通過；加入遠期 25 條邊仍無循環（60 角色）；反轉 port 並移除跨程序直接依賴後的 source-role 圖仍無循環（60 角色）。所有 .D 及 AUTHZ-RULE 無外部呼叫邊；API 直接目標限 Auth 與 UC；心情候選不依賴 Post；21 個既有 wire 名稱對照無遺漏。僅為列舉候選邊的結構檢查，未證明未列邊、實際實作、端到端授權或交易語意。
- 來源 graph 219 nodes/556 edges 原樣保留，沒有將舊模型矛盾藏在新數字下。LA-C04～06 候選待人工核對；未完成 LA-C07～10 或 HGR。

#### 人工核對批次（回 Medium）
| 核對 | 候選決定 | 未決／責任 |
|---|---|---|
| C46-R01 | 保留 49 既有 ID，分類/環境與 30 責任候選區分；混合責任內部分工 | 不強迫新增類別或部署 |
| C46-R02 | API 不主控交易；各 UC 為唯一交易主控，按需 port | 驗證交易、回執、鎖序及錯誤；AR-02 差異待確認 |
| C46-R03 | Group/Content/Media 等資料寫入權及純規則分離 | LA-C07/08 具體資料契約，安全政策不變 |
| C46-R04 | 心情/活動/回饋的遠期方向依 DM-D02～11 修訂候選 | 共同產品裁決及具體生命週期待確認，不提前首版 |
| C46-R05 | 前端、設定/帳號、運行與品質缺口保留 | 果子核對、HGR、真實測試；不能當已完成 |

下一步：人工批次核對 LA-C04～06 候選後，接續 LA-C07～08；不重複已裁決 LA-D01～09。建議 Medium；實作與共同採用仍未授權。

## LA-C07～08｜元件內部組成與跨元件協作 R1（2026-12-12，自主架構候選）
承接 LA-D01～09、LA-C04～06、AR-02 INT-01～12、B1 §4、B2 §4/7、B3、M03-LC07 與 product DM-D02～11。責任人最新指示為先自主完善、架構明確後 HGR-01 大審查；C46-R01～05 仍是待審候選，不再逐項停頓。本文是設計增量，不改共同 R1、draft.1、既有 graph、前端責任、Task、部署及正式實作授權。後綴、內部角色與操作標籤為設計識別，非新增正式 MOD、類別或服務。

### LA-C07｜內部單元與交換邊界
各列對應 C04 的 30 個具體責任；「內部」表示可同套件的責任，純規則接受值及可信事實，不查 DB；IO/協調可依必要性使用 port。寫入權表示唯一業務責任，非只允許該類別執行 SQL；由 UC 持有交易，受限 repository 保存經責任規則產生的變更。測試欄是後續驗證義務，不是已執行證據。

| 既有 ID | 內部組成（候選） | 輸入→輸出／權威 | 主要失效反例與驗證 |
|---|---|---|---|
| MOD-APP-NAV | route state、scope selection、失效回退 | 合法群列表/使用者意圖→當前頁面上下文；非授權 | 切群不撤權；離群回退；晚回應不改當前頁 |
| MOD-APP-SHARE | composer、frozen intent、publication status view | 選圖/目的群→發布意圖及結果呈現；暫態非 Post | 換群不改目的地；已知失敗取消、未知不顯示成功 |
| MOD-APP-VIEW | view state、interaction entry、空態/不可用 | 合法投影→呈現；不從 UI 判定權利 | 過期媒體非撤回；隱藏不影響別人 |
| MOD-WIDGET-BIND | instance config、binding generation、重綁/移除 | instanceId/合法群→綁定；本機配置 | App 切群不改綁定；移除後不接受晚結果 |
| MOD-WIDGET-RENDER | refresh request、render model、點入映射 | 綁定及合法投影→Widget frame；非原文權威 | 重綁/換帳拒舊回應；OS 延遲不宣稱已清除像素 |
| MOD-CLIENT-SESSION | account incarnation、scope epoch、query generation gate | 認證/合法 scope/請求標記→接受或拒絕結果；本機暫態 | 同帳號重登舊結果仍拒；帳號/群/查詢分級失效 |
| MOD-CLIENT-READ | projection query、partition cache、cursor state、invalidate | scope/query→合法資料或失效；只寫受控投影 | 分頁撤權、跨群游標、快取水位缺口；不復活舊資料 |
| MOD-CLIENT-WRITE | intent freeze、dispatch state、receipt reconciliation、遠期 feedback queue | actor scope/opId/intent→confirmed/failed/unknown；最小本機對帳 | timeout 不等於無效果；發文不自動重送；回饋重驗原 scope/version |
| MOD-CLIENT-TRANSPORT | request codec、binary channel、transport error mapping | typed request/token→response 或傳輸失敗；非業務結果權威 | 回應遺失後未知；版本不相容拒絕；不記 token |
| MOD-CLIENT-AUTH | SDK session、refresh、secure token adapter | SDK session→token/失效訊號；秘密受控 | refresh/登出競爭；舊 token 不跨帳注入 |
| MOD-API | auth boundary、allowlist/schema codec、dispatcher、response mapper | wire request→可信 actor + typed intent→wire result；不開 TX | 偽造 actor、未知操作、錯誤格式；不回傳內部秘密 |
| MOD-GROUP-MEM | Group/Membership 純規則、資格讀取契約、狀態 delta | 可信 group/account/epoch→資格及 group/member 變更；DATA-GROUP/MEMBER | 一有效 owner、epoch 不重用；普通 owner 退出拒絕 |
| MOD-GROUP-INV | invite policy、generation/digest 狀態、憑據發行適配 | 可信 inviter/expiry/generation→邀請 delta；DATA-INV | 已消耗不可重啟；現任成員接受不消耗；秘密不在回執 |
| MOD-GROUP-GOV | transfer policy、proposal state、治理確認規則 | owner/target/revision→proposal delta + 資格變更意圖；DATA-TRANSFER-PROPOSAL | target 失權/舊 revision 拒絕；MEM 唯一寫角色 |
| MOD-CONTENT-POST | Post state、author/scope invariant、activity update rule | 可信 actor/媒體附著結果→Post delta；DATA-POST | createdAt 不變、撤回不復活；活動時間更新規則遠期 |
| MOD-CONTENT-HIDE | self-hide policy、recipient state | actor/group/post→個人隱藏 delta；DATA-STATE | 不改 Post、不依 epoch 重置；重入仍有效 |
| MOD-MEDIA-PREP | media lifecycle .R、attempt generation、verify/claim coordinator、cleanup/reconcile | 可信 scope/bytes evidence→metadata delta/受限 ref；DATA-MEDIA/attempt 細化 | stale attempt、cleanup/attach 互斥；租約到期非 writer fence |
| MOD-MEDIA-READ | ref validation、lawful parent check、stream adapter | actor/ref/current facts→受控串流或拒絕；不寫 media 生命週期 | 舊 ref、新請求失權、父內容隱藏；已開始傳輸窗另驗 |
| MOD-PROJ-QUERY | scoped selection、ordering/cursor、projection mapper | actor/scope/query→合法 snapshot/page；FEED/CURSOR 衍生 | 每頁重驗；排序移動/漏項需明確更新策略；不擁有 Post |
| MOD-AUTHZ-RULE | action policy、fact shape validation、deny-by-default | actor/action/trusted facts→allow/deny；無 IO/寫入 | 資料不全、scope/epoch 不符拒絕；初始加入與一般讀取不同 |
| MOD-SYNC-STATE | qualification recheck、reset decision、scope status | 可信當前資料→resetRequired/拒絕；非第二投影 | draft.1 group NOT_AVAILABLE 不偷換為資源失效 |
| MOD-RECEIPT | canonical intent、reservation/outcome policy、scoped lookup | actor/op/intent/scope→new/replay/conflict/knowledge；DATA-OP-RECEIPT | 同意圖不重複效果、異意圖拒絕、明細清除不丟 guard、重驗披露 |
| MOD-STORE | scoped repositories、TX runner、migration role、object adapter | scoped commands→commit/rollback 或 bytes outcome；技術保障 | 不嵌套 commit、pool actor 不殘留、無任意 CRUD/跨權限寫入 |
| MOD-AUTH-SDK | token verification、trusted actor adapter、account fence integration | verified credential→actor 或拒絕；外部身份不等於產品刪帳權威 | issuer/audience/expiry/revocation；永久失效 fence 與 DB 協調待實測 |
| MOD-DRAW-EDITOR | drawing session、render/export、專屬復原草稿 | 筆畫/畫布→創作輸出；DATA-DRAFT 候選 | 不擴張成通用發布草稿；首版不前置 |
| MOD-INTERACT-COMMENT | feedback aggregate semantics、element order/revision | actor/parent/current feedback→單份回饋 delta；DATA-COMMENT 語意候選 | 同人多次不生成聊天串；並行合併/衝突未裁決 |
| MOD-INTERACT-DECOR | annotation anchor、overlay ownership、原圖保護 | actor/parent/original ref→overlay delta；DATA-DECOR 候選 | 不改原圖；刪除及可視度權利待決；與 feedback 共同邊界待細化 |
| MOD-TOPIC-MOOD | Record.D（日別/值）、Interaction.D（群作用域）、contribution rule、calendar projection | account/day→個人紀錄；group/record/actor→群互動；DATA-MOOD 舊索引語意待改 | 不跨群複製 mood；退出不自動刪歷史貢獻；時區/修改及分享例外未決 |
| MOD-TOPIC-DAILY | activity window、participation rule、activity classification | group/activity/time/actor→活動及參與 delta；DATA-TOPIC 候選 | 24h 及每人一筆；不混入生活集；重發/發起權未決 |
| MOD-UPDATE-INSTALL | trusted release manifest、OS install adapter、recovery | 核可 release→安裝交接/實際版本；DATA-UPDATE 候選 | 不繞 OS 授權；失敗保留舊安裝與資料；延期 |

### LA-C08｜協作結構：21 個既有對外操作及三個非 wire 工作
依 C06 角色分派，將交易主控落在獨立 UC；讀取使用必要一致快照而非一律寫交易。統一欄位為 guard→效果→可觀察結果/失效；以下為設計走查，既有 wire 仍依 draft.1。所有需防重放的命令由 UC 開 TX、預約 receipt、可信資格/資源重查、寫入效果及 receipt、commit 後回應；錯誤回滾不等於傳輸端已知無效果。披露回執結果前再驗權，不能把舊成功 payload 當當前合法資料。

| 操作 | 協作／原子效果 | 異常與邊界 |
|---|---|---|
| ListGroups | API→UC→資格及合法群查詢→投影 | 不使用本機群列表授權；非全域成員目錄 |
| CreateGroup | MEM 產生 group+初始 owner/epoch；receipt 同提交 | 回應遺失查原 op；不建第二群 |
| LeaveGroup | MEM 終止普通成員 epoch；INV/GOV 有效性隨之失效；receipt | owner 普通退出拒絕；不撤回貼文或清除個人 hidden |
| CreateInvite | INV 驗當前 inviter；登記 digest/generation+receipt；受限憑據回應 | 遺失憑據不新建；recover 未入 wire |
| PreviewInvite | INV 驗憑據、期限與 inviter；唯讀可用性 | 不消耗、不揭露私有群資料 |
| AcceptInvite | INV+MEM 同 TX；非成員 consume+新 epoch+receipt | 已是成員保留 epoch、不消耗；競爭只允許合法提交 |
| RevokeInvite | INV 終止目前有效邀請+receipt | 不重新活化；與 accept 序列化 |
| ProposeTransfer | GOV 驗 owner/target/revision；pending proposal+receipt | 舊 pending 處置依 B1 候選；未核可政策留待審查 |
| AcceptTransfer | GOV 確認 proposal；MEM 原子換角色、revision++；終態+receipt | target 失權/舊 revision 無變更；epoch 不換 |
| CancelTransfer | GOV 驗合法操作人與 pending；終態+receipt | 不能終止無關提案；decline 政策待共同確認 |
| DissolveGroup | GOV 確認；MEM 終止一般群運行，INV/提案邏輯失效+receipt | 不等於實體刪除；作者控制獨立政策 |
| PrepareMedia | PREP 登記 media/attempt + receipt；commit 後發受限 ref | 發 ref 失敗不另建 media；draft.1 恢復缺口 |
| PublishPost | PREP verified current/unclaimed；POST 建立+附著+receipt 同 TX | leave/cleanup/rotate 競爭重驗；未知查原 op 不背景補發 |
| WithdrawPost | POST 驗合法作者/狀態、撤回+receipt | 新讀立即重驗；離群作者特殊入口未採用；非直接物理刪除 |
| ListGroupPosts | PROJ 在 scope snapshot 篩有效/hidden/order，發 scope-bound cursor | 每頁重驗；動態排序需補可見水位及更新語意 |
| GetPost | PROJ 重驗父內容及個人狀態 | draft.1 group NOT_AVAILABLE 保守清理重查 |
| GetActiveGroupFeed | PROJ 近期活動查詢，回 Widget 的獨立 scope | 不以 App 當前選群替換 Widget；投影非權威 |
| GetMedia | MEDIA-READ 重驗 scope/parent/hidden/state，發受限 ref | ref 不等於永久授權，不回傳可轉傳永久 URL |
| HideForSelf | HIDE 只寫本人狀態+receipt | 不改其他成員或 Post；舊快取/媒體 ref 重驗 |
| SyncGroupState | SYNC 重新讀資格、回 resetRequired 或拒絕 | 不偷增增量事件；缺口重取合法快照 |
| ResolveOperation | RECEIPT 查原 actor/op/原 scope，重驗後回知識 | committed 非內容可見權；retry_same 不足證明無效果且無在途 |
| @UploadBytes | PREP 短 TX 預約，交易外 immutable write/verify，短 TX CAS current attempt | 舊 writer 晚到不能 verified；不信 client bytes 宣稱 |
| @ReadBytes | MEDIA-READ 新請求重驗，交易外受控串流 | 既有已傳位元不可回收；競爭窗口及 ref 期限待實測 |
| @CleanupMedia | PREP 短 TX claim 非附著、交易外 delete、短 TX finalize 或 reconcile | lease 到期非 fence；tombstone/key 不重用；保留/合法引用優先 |

#### 跨元件協作的必要補正
C08-X01：C06 只列 runtime 依賴，不保證實際鎖序或授權線性化。B1 §4.2 account fence 候選須與 AR-02 receipt→group→resource 合併：命令先預約 actor/op，再依穩定 ID 鎖涉及帳號，鎖 group 後重查參與者集合/owner/epoch，再按穩定序鎖資源；集合變更時退出並重取，不反序補鎖。內部永久失效事件無一般公開 op，但需要可信 event id 防重及同一帳號→group 鎖序；不得在持鎖中等待外部 Auth/Storage。Account fence 持久來源與 Auth 事件可信性、事件延遲及多群鎖代價仍是 AV-07/09 的必要研究，不能以資料庫欄位名稱宣稱解決。讀取同樣需可論證的一致快照及 revocation ordering；已下載/已開始串流的限制保留。

C08-X02：準備媒體、正式發布與回執披露是三個不同結果。B2 R2 對 known-no-effect（含無在途寫入）與 unknown 明確區分；draft.1 沒有終止證明、RecoverUpload 及查 current generation，仍需 AV-06 新版本候選，不自動改 schema。內部 canonical intent 以可信 parsed args 計算，非客戶端自報 digest；receipt guard 的持久保留及明細披露分開。

C08-X03：投影更新不可只依賴通知。權限失效→服務端新請求重驗→客戶端 scope gate 拒晚結果→受控 cache 失效→合法重取；OS Widget 刷新盡力、有界快取政策仍待決。服務端提交的變化水位不能直接使用先分配序號（未提交交易可逆序）；歷史 createdAt 不變，活動排序使用 lastActivityAt 的已提交值，並列穩定鍵；分頁究竟是穩定 snapshot 還是 refresh/reconcile 要在 AV-04/06 裁決。

#### 遠期協作候選（不擴首版）
| 情境 | 權威與協調 | 必要未決 |
|---|---|---|
| MoodUpdate / MoodInteraction | Record 擁有 account/day 唯一性；Interaction 擁有 group/record/actor；合法讀取即時引用；更新個人紀錄不逐群寫副本 | date zone、share 例外、退出歷史貢獻與修改/撤回；統計資料不可從當前即時值盲目重算歷史 |
| ActivityPost | Activity 判斷窗與參與基數，POST 擁有貼文，UC 協調每人每活動唯一性及附件同 TX；生活集查詢排除 activity 類別 | 起始/結束與伺服器時間邊界、重發、活動到期後互動、成員牆權利 |
| Feedback | 每人每貼文一份邏輯回饋；各元素與 overlay 有各自規則；若一次更新同時改回饋、附加層及活動時間，UC 保障可觀察結果一致，原 Post bytes 不改 | 合併/衝突政策、刪除是否上升、元素識別與原圖可見度、附加層是否必須同 TX |
| Preference / Review | 個人接收設定需唯一寫入責任（尚未派正式 MOD）；通知僅提示；合法回顧/情緒瓶衍生、不擴權 | 重入、刪帳、預設值、貢獻保存與 snapshot；不得以通用作品或全域個人牆填補 |

### 跨元件反例走查（設計推演，非執行測試）
| 反例 | 預期處置 | 殘留義務 |
|---|---|---|
| AcceptInvite 與 RevokeInvite 同時 | 同 group/邀請世代重驗，先提交者決定可用性 | 真 DB lock/CAS 競爭驗證 |
| Publish 與 Leave 同時 | group/epoch fence；先提交有效者決定結果；離群不撤回 | account/group 鎖順序及可觀察錯誤 |
| Publish 與 Cleanup 同時 | attachment/claim 互斥，已 attached 不刪 | Storage late writer 補償 |
| Publish 成功後網路斷線 | Unknown→Resolve 原 op；非自動再發 | 終止證明及合法結果引用 |
| 群主永久失效與 transfer 競爭 | 可信 fence 生效，新操作重驗；不可留可用無主群 | 接任政策、人工作用域、跨群 fence |
| Widget 重綁時舊查詢返回 | binding generation + account/session/epoch gate，拒舊結果 | 真機 OS 排程與快取窗口 |
| 回饋使舊貼文上升時正在翻頁 | 不改 createdAt；可接受重查，但不可宣稱無漏項 | cursor/watermark 與動態排序契約 |
| 心情更新後先前群組留言語境改變 | 依 DM-D02 即時引用，群互動不跨群搬移 | 歷史貢獻與個人撤回/分享例外 |

接續 LA-C09～10：依上述差異整理可逆演進、變更影響、真正必要的 port/元件邊界及全域充分性；同步補 AV-04/05/06/07 的首版必要候選與遠期未決。C46-R01～05 不作中途核可點；HGR-01 OPEN，仍須共同審查及具體授權後才進正式工程。

## LA-C09～10｜架構演進、重構與全域充分性 R1（2026-12-12，自主研究候選）

依 config ENG-D02 2026-12-12 補充，C46-R01～05 保留待 HGR-01，不作中途停點。承接 LA-D01～09、C04～08、EV-01、HGR-04、現有 nsd-model.json v11。本段提供可審查的架構演進契約及充分性差距，不改共同 R1、draft.1、舊 graph、Task/Check 或正式工程授權；不以研究候選替換共同決議。前端責任由果子確認，無替代核可。

### LA-C09｜演進的穩定核心與可變邊界

| 邊界 | 必須保持的語意 | 可變部分 | 變更判準及驗證 |
|---|---|---|---|
| Domain | 身分/作用域、合法狀態轉移、資料唯一權威、業務不變量 | 純規則的函式、類別、內部組織 | 同一有效事實輸入的結果不因抽取或部署位置改變；規則反例須保持 |
| Use Case | 完整操作意圖、唯一交易主控、效果與回執關聯、失敗語意 | 單獨協調或組合共同流程 | B→C 不改交易/防重/授權次序；原操作故障及並行矩陣保持 |
| Interface | 已採用 wire 版本、錯誤語意、可信 actor、消費者能力 | HTTP/RPC 適配、路由或序列化內部實作 | 舊新 consumer/provider 矩陣；不可把新增必要欄位當相容擴充 |
| Persistence | 資料權威、約束、提交原子性、撤權與 tombstone | repository、索引、schema migration、部署方式 | 遷移前後合法視圖及拒絕結果一致；禁止兩份獨立寫入權威 |
| Media | 私有物件、目前 attempt fence、附件原子性、清理與復原 | Storage adapter、格式處理與衍生資產 | 舊 key/ref 不被重新賦權；晚到寫入、孤件、恢復測試 |
| Client | 使用者意圖、合法 scope、拒絕晚回應、Widget 獨立配置 | UI 元件、快取技術、背景排程 | App/Widget 舊新版本與切群/換帳/離線/程序死亡情境；果子決定內部實作 |
| Runtime | 受控 API、環境隔離、最小權限、可追溯發布、失效不降權 | 主機、容量、供應商與部署方式 | ENV-LOCAL/STAGE/PROD 等價語意；真實 Auth/DB/Storage 及回復驗證 |

#### B→C 重構規格候選（LA-D02，不另設固定重構週期）

初期 B：每個 Use Case 擁有自己的業務操作流程；交易 runner、受限 repository、可信認證及 receipt 儲存等必要機制可直接共用，不把重用機制誤判為提前採用 C。後期 C：當實際維護中出現重複且穩定的協調責任，抽出可組合的流程能力，操作仍保留自身目的與主控權。抽取單位應是已知輸入/輸出/前置及後置條件的子流程，而非通用任務引擎。

| 候選抽取 | 先維持 B 的理由 | C 可成立的證據 | 禁止合併的差異 |
|---|---|---|---|
| 可信 scope 取得 | 初始入群、一般操作、特殊作者權不同 | 多用例有相同可信事實形狀與重驗要求；反例可共用 | 邀請不是資格；離群作者不能冒充成員；不可用快取授權 |
| 命令防重與回執 | 讀取、上傳、發布、治理各有不同效果 | 穩定的原意圖辨識、交易內 reservation/outcome 及回執查核契約 | 不將已知無效果、未知、成功後失權合為錯誤；不自動重發 Post |
| 資源狀態變更 | 貼文、媒體、資格擁有不同生命週期 | 有相同且不侵害權威的技術寫入/版本比較機制 | 不抽通用業務狀態機取代領域規則；不跨權威任意 CRUD |
| 查詢組合 | Feed、成員牆、心情日曆有不同篩選及排序 | 共用合法 scope/分頁技術契約已穩定，差異可由顯式策略表示 | 不建立全域作品模型或萬用查詢授權；歷史貢獻≠當前觀看權 |
| 媒體準備 | 照片/畫作/回饋不同生命週期及重送策略 | 已觀察相同私有資產驗證、不可變 key、清理機制 | 不讓外部 I/O 進入業務 TX；不把創作草稿變成發文自動補發 |

C 的採用依真實變更紀錄、重複流程差異、受影響操作、測試與維護收益判定；不憑行數或固定次數門檻。抽取後由原 UC 或明確代理持有同一交易主控，子流程不能自行 commit。先以單一操作替換內部協調、保留原契約測試，再擴展到其他符合前置條件的操作；未能證明等價時退回原協調。不得並行兩套持久寫入引擎。現階段沒有真實產品工程證據，不宣稱已達 C 重構條件。

#### 演進路徑與相容性（EV-01 延伸，不新增部署責任）

| 變更 | 安全切換方式 | 失敗處置 | 需要的證據 |
|---|---|---|---|
| 本機→隔離雲端 | 同邏輯 UC、port、規則與 wire；切換設定/adapter，隔離 secrets 與資料；先用合成帳號 | 保留本機及隔離環境，不回退至 client 直連或共享正式 DB | 相同契約/拒絕矩陣、RLS 與 pool actor、Storage、恢復 |
| API 內部重構 | 不改已採用操作語意；新舊 API 對相同測試輸入比較，不雙寫 | 可回退 API artifact，前提是 schema 相容 | 操作結果、交易故障、授權及回執等價 |
| wire 破壞性差異 | 先定義版本與錯誤映射；相容版本並行服務或明確阻斷舊版受影響操作，皆重驗權 | 舊版只能在仍滿足必要安全及資料約束時保留；不能降權恢復 | 新舊 App/API 交叉矩陣、未識別欄位/enum、未知提交恢復 |
| 資料 schema 調整 | expand→可重入 backfill→核對→切換唯一權威→淘汰；回填期間每筆仍由單一責任協調 | 切換前可撤回讀路徑；不可逆或舊版不再相容時隔離寫入並採已驗證 roll-forward/restore | 基數、參照、合法可見性、回執 guard、撤回/過期及歷史重入差異為零或有明示政策裁決 |
| Object Storage 遷移 | 複製並核對內容 digest/metadata；授權仍由服務端；切換 active reference，保留清理/tombstone | 不回退至已失效 key；有遺漏即停止切換，對帳後再清理 | 附件引用、晚到上傳、過期票證及合法讀、復原演練 |
| 模組或部署拆分 | 僅在真實資源/故障隔離/維護需要時評估；首先檢查是否破壞現有原子邊界 | 優先維持單體；跨服務一致性方案未驗證前不得拆分核心交易 | 可重現瓶頸、成本/故障改善、分散式一致性與安全驗收 |

破壞性契約例：draft.1 `retry_same` 不等於 B2 R2 已知無效果且無在途寫入，不能只修改文案。候選下一版本應能表達已提交、確證無效果（且已封住所有在途提交）、未知及披露受限；可能需終止/查核操作與 generation 契約，實際欄位和操作仍需 AV-06 深化。舊客戶端遇到不能安全解釋的結果須維持未知/禁止自動新意圖，不把服務端新狀態默默折疊成已失敗。原 wire 不變。

#### 變更影響範例（不是新管理機制）

| 變更候選 | 受影響的既有設計與證據 | 不受影響及保留義務 |
|---|---|---|
| API→UC 交易主控 | LA-D09/C06/C08；AR-02 RC-06、INT-05/09；MOD-API/STORE/RECEIPT、所有寫入 UC、TEST-PHOTO-E2E/GROUP-E2E/RIGHTS-E2E/COMPAT-E2E | wire 操作名、產品權利不自動改；仍需同交易回執、唯一主控、鎖序與真 DB 驗收 |
| 個人心情從 Post 索引分離 | DM-D02/04、REQ-MOOD、MOD-TOPIC-MOOD、DATA-MOOD、歷史依賴 MOD-CONTENT-POST、TEST-DAILY-E2E；新增日別及群互動責任 | 不改 Post/首版；不自動遷移歷史資料或擴大跨群分享；待共同採用 |
| 回饋造成 Feed 排序移動 | DM-D09/11、REQ-COMMENT、MOD-INTERACT-COMMENT/DECOR、MOD-CONTENT-POST、MOD-PROJ-QUERY、DATA-CURSOR、TEST-COMMENT-E2E | createdAt、原始媒體、群作用域與授權保持；動態分頁語意需契約核對 |

同一變更只修正主要權威及受影響引用，不重審無關資產。人工大審查前依候選差異整合一份明確可採用版本；未選定之差異保持具名替代項，不交由 Codex 自行選擇互斥權利/交換規格。

### LA-C10｜全域充分性與需求／證據核對

本輪按 AV-01～10、HGR-R01～07 及 C04～08 的實際成果判斷，不以已建立圖或候選表等同於充分。程式檢查只讀 v11 JSON，驗證 node ID、edge 端點、重複 triple 及 REQ→TEST（checks 反向）→EV（supports 反向）的直接連結；沒有執行歷史測試。統計見下方實際結果。

| 視角 | 可消費成果／主要深度 | 目前必要缺口 | 下一步與充分判準 |
|---|---|---|---|
| AV-01 系統情境 | R1、NSD CAP 根、EV-01；L0–2 | 共同首版版本與近期個人方向分離；外部平台/前端實際邊界未獲雙方確認 | 整合一張系統情境圖、共同首版與遠期明確分欄；不自行批准擴充 |
| AV-02 功能業務 | C05、B1/B2、DM-D01～11；L1–4 | 舊42 REQ 不涵蓋最新個人方向；群主永久失效/作者/刪帳權利及保存規則 | 首版必要權利有可裁決方案、遠期語意有明確差異與假設；不以模型重用強加功能 |
| AV-03 邏輯 | C04～09、AR-02；L2–4 | API→UC 等差異尚未整合進唯一候選 graph/INT；資料及偏好缺口影響元件 | 同一 ID 權責、依賴與運行/編譯視圖可核對；各必要 UC 有邊界，無重複主控 |
| AV-04 資訊 | B1/B2、DATA-*、C08；L2–4 | account fence、operation 終止證明、媒體世代、游標一致性；遠期心情及偏好權威 | 型別/識別、基數、權威、約束、交易、生命週期及遷移明確；派生資訊非第二真值 |
| AV-05 行為 | C08 24 操作、B1/B2；L2–4 | 未知結果、撤權競爭、永久失效、動態分頁的閉環及反例 | 每必要操作有 guard、效果、失敗知識、重試/恢復與可觀察結果；保留實測義務 |
| AV-06 介面 | draft.1、INT-01～12、HGR-05；L2–4 | 新舊候選尚未收束：終止證明、上傳憑據恢復、治理查詢、失效粒度、分頁；前端消費確認 | 可審查的單一候選版本、差異及相容矩陣；不提前改正式 wire |
| AV-07 安全 | AUTHZ、HGR Rights、B1/B2、Q01～03/08；L2–4 | account fence 的可信來源與延遲、RLS 及新媒體讀取重驗、離線可見窗口、刪帳/作者權 | 信任通道、拒絕條件、有效撤權窗口及故障不降權；安全不可延期成無規格 |
| AV-08 技術 | AR-02、歷史原型；L1–3 | 目標語言、適配方式與真實 provider 限制；SQLite 不等於 PostgreSQL | 技術比較及必要約束；若不影響權利/契約的低階選型可交 Codex，明確記錄 |
| AV-09 運行部署 | EV-01、HGR-04、C09；L2–4 | 雲端優先方案、實際資源、環境配置/復原與發布權限 | 本機到雲端演進、故障復原與隔離可審查，付費/正式上線另行授權 |
| AV-10 品質維護 | Q01～12、TEST/EV、C09；L2–4 | 實測輪廓、版本相容、容量、備份、實際驗證證據未取得 | 明確可量測接受條件及負例；真實測試、SLO/RPO/RTO 數值可依既有 HGR 邊界延至相應實作/上線前 |

以上深度是已存在材料的範圍，不代表整格完成或人工確認；未逐條驗證遠期需求宇宙，亦未宣告各 AV 的 L5 完成。

#### 必要收束優先（非新 Task/固定 Gate）

| 收束組 | 具體研究輸出 | 影響視角 | 不得默認事項 |
|---|---|---|---|
| C10-G1 可信權威與一致性 | R3 已整合 Account／Identity／Session 權威分離、可信事件與 fence、Membership／Group／Resource 權威、交易鎖序及撤權邊界；詳本節 C10-G1／G2 R3 | AV-04/05/07；HGR-R02/05 | 外部 Auth 事件與產品刪帳／群主接任政策仍須共同裁決；真實 DB/Auth/Storage 驗證未做 |
| C10-G2 交換與恢復 | R3 已整合結果知識／重試許可／披露分離、OperationSlot、憑據恢復、五種 scope reset、分頁及 vNext consumer 差異；draft.1 原樣保留 | AV-05/06/07；HGR-R03/04/05 | 完整 vNext schema、共同契約裁決及 T16 C35/C37 雙向實證未完成；不將查無回執解釋成未提交 |
| C10-G3 遠期業務覆蓋 | R1 候選：SAD §3.2、SDD+DDS §6.4、ICD §3.2；詳本檔 C10-G3/G4 R1 整合索引 | AV-02/03/04/05 | 個人方向非共同採用；政策/真實驗證仍待，不擴首版 |
| C10-G4 一致的技術與運行 | R1 候選：SAD §3.3、ICD §3.2、OPS §15；詳本檔 C10-G3/G4 R1 整合索引 | AV-03/08/09/10；HGR-R04/06/07 | 未驗真實平台、不提前部署；費用/政策/發布權不自動批准 |
| C10-G5 最終整合準備 | 將上述材料映射 HGR-R01～07，核對共同範圍及前端消費、提出差異方案、剩餘實作證據與唯一候選版本 | 全 AV | 不能以 AI 判斷替代雙方人工審查；HGR-01 未通過且未獲具體授權前不實作 |

研究選擇：G1 與 G2 優先、共同迭代，G3/G4 中不依賴未決政策的部分可並行設計。G1/G2 是因安全與操作結果語意會直接影響架構整合，不以功能先後或人工核對阻斷其他研究。G5 在候選足以理解、必要設計差異具備選項與後果、可延期邊界明確時準備，而非要求全功能做到 L5。HGR-01 現仍 OPEN，尚未達大審查材料收束條件。

#### 原始模型實際結構核對（本輪 Python，v11）

219 唯一物件、556 關係；無遺失端點、無重複 `(source,type,target)`。下列是既有 graph 的直接追溯，不是目前實作測試結果。

| 範圍 | REQ | 有 TEST 直接核對關係 | 有 TEST→EV 直接證據連結 | 無 TEST 的 REQ |
|---|---:|---:|---:|---|
| mvp | 25 | 25 | 8 | — |
| extension | 13 | 13 | 0 | — |
| exploration | 2 | 0 | 0 | REQ-GAME, REQ-LIVE-DRAW |
| deferred | 2 | 1 | 0 | REQ-SPACE |

首版25項均有測試規格連結，只有8項具上述直接證據連結；其餘17項不能因此判定完全沒有歷史證據（可能存在其他間接路徑），但不能當作直接證據已充分。全部直接連結也不意味真實產品驗收。三項無直接 TEST 連結的探索/延期需求不擴首版，另有延期更新 TEST。

| REQ | 既有直接測試 | 直接連結證據（非本輪執行） |
|---|---|---|
| REQ-ACCOUNT | TEST-DRAW-E2E | — |
| REQ-AUTH | TEST-GROUP-E2E | — |
| REQ-AUTHOR | TEST-DAILY-E2E | — |
| REQ-CACHE | TEST-MVP-CONSUME, TEST-RIGHTS-E2E | EV-MVP-CONSUME |
| REQ-COMMENT | TEST-COMMENT-E2E | — |
| REQ-COMPAT | TEST-COMPAT-E2E | — |
| REQ-DECOR | TEST-DRAW-E2E | — |
| REQ-DECOR-ACTOR | TEST-DRAW-E2E | — |
| REQ-DRAFT | TEST-DRAW-E2E | — |
| REQ-DRAW-POST | TEST-DRAW-E2E | — |
| REQ-DRAW-REPLY | TEST-DRAW-E2E | — |
| REQ-GAME | — | — |
| REQ-GOV | TEST-GOV | EV-07 |
| REQ-GROUP | TEST-GROUP-E2E | — |
| REQ-GROUP-CREATE | TEST-GROUP-E2E | — |
| REQ-HIDE | TEST-RIGHTS-E2E | — |
| REQ-HISTORY | TEST-HIST, TEST-RIGHTS-E2E | EV-08 |
| REQ-INV | TEST-GROUP-E2E, TEST-INV | EV-06 |
| REQ-LEAVE | TEST-GROUP-E2E | — |
| REQ-LIVE-DRAW | — | — |
| REQ-MEDIA | TEST-DRAW-E2E | — |
| REQ-MOOD | TEST-DAILY-E2E | — |
| REQ-OWNER | TEST-GROUP-E2E | — |
| REQ-PHOTO | TEST-PHOTO, TEST-PHOTO-E2E | EV-05 |
| REQ-PRIVACY | TEST-RIGHTS-E2E, TEST-SYNC | EV-02 |
| REQ-RELIABILITY | TEST-PHOTO-E2E | — |
| REQ-RETENTION | TEST-RIGHTS-E2E | — |
| REQ-SECURITY | TEST-RIGHTS-E2E | — |
| REQ-SETTINGS | TEST-QUALITY-UX | — |
| REQ-SPACE | — | — |
| REQ-SPEED | TEST-QUALITY-RESOURCE | — |
| REQ-SUG | TEST-DAILY-E2E | — |
| REQ-SYNC | TEST-MVP-CONSUME, TEST-RIGHTS-E2E, TEST-SYNC | EV-02, EV-MVP-CONSUME |
| REQ-TOOLS | TEST-DRAW-E2E | — |
| REQ-TOPIC | TEST-DAILY-E2E | — |
| REQ-UPDATE | TEST-UPDATE-E2E | — |
| REQ-UX | TEST-PHOTO-E2E | — |
| REQ-VALUE | TEST-VALUE-FIELD | — |
| REQ-WIDGET | TEST-WIDGET, TEST-WIDGET-E2E | EV-02 |
| REQ-WIDGET-SET | TEST-WIDGET-E2E | — |
| REQ-WIDGET-VIEW | TEST-WIDGET-E2E | — |
| REQ-WITHDRAW | TEST-RIGHTS-E2E | — |

本輪保留歷史原件。後續將新候選的明確差異整合至單一架構候選及衍生視圖，並依新契約補必要測試；未修改 JSON、HTML 或歷史原型。

接續：G1/G2 R3 已整合為現行架構候選；接續 C10-G5 全域整合，並行深化不依賴未決政策的 G3/G4。HGR-01 仍 OPEN，不啟動正式產品實作或局部人工核對。

## C10-G1／G2｜可信權威與交換恢復架構 R2（2026-12-12，自主架構候選）

**狀態：歷史候選 R2，已由本文件後續 R3 修訂；保留原始推導及未被 R3 取代的設計細節。不是正式採用、wire 發布或實作授權。**

承接 LA-C07／C08／C09／C10 R1、AR-02 INT-01～12、PG-01、MVP-C01-draft.1、SE-RP01-B1、B2 R2、HGR-02～05。R2 將先前分散於 B1/B2/AR-02 的資料權威、帳號 fence、交易鎖序、操作結果知識、媒體世代、憑據恢復、失效粒度及分頁語意整合為一套可共同審查的候選契約。

本節是跨領域整合權威；B1 維護資格／邀請／治理的產品與局部行為，B2 維護照片發布及媒體生命週期的局部行為，AR-02 維護運行拓撲與內部介面。若下列共通規則與舊切片的描述不同，以本節 R2 作為「最新架構候選」閱讀；不因此改變任何既有共同裁決或已核可契約。

**保全：**共同基準 NCK-20261210-R1 不變；MVP-C01-draft.1 的 21 個 operation、JSON Schema、enum、fixtures 不變；nsd-model.json v11 的 219 nodes／556 edges 不變；不修改產品程式、資料庫、網站、前端私人研究；不派 Codex；不新增 Task／Check／依賴／權重；不啟動正式工程。

### 1. R2 架構裁決摘要

| ID | 裁決候選 | 解決的實際缺口 | 不代表 |
|---|---|---|---|
| G1-D01 | 產品帳號權威與外部 Auth 身分分離；以 Account fenceRevision 作服務端即時拒絕依據 | JWT／登出／外部 Auth 帳號刪除不等於產品帳號永久失效 | 已決定刪帳、資料刪除或治理接任政策 |
| G1-D02 | Membership 是資格與角色的唯一權威；Group 的 owner 不另設第二寫入權威 | owner 欄位、成員資格與角色更新可能分裂 | 已核定 GJ-D03 接任方案 |
| G1-D03 | Post 作者權利與 Membership 讀寫資格分離；Post 保存建立時 epoch 作歷史證據 | 離群不撤回作品、重入不復活舊資格 | 已核定離群作者自助撤回入口 |
| G1-D04 | Media／UploadAttempt 分開建模；不可變 object key + generation fence | 上傳晚到、清理與附著競爭 | 已選定 Storage provider 或憑據方式 |
| G1-D05 | 所有跨帳號／群／資源命令使用單一明確鎖序及短交易 | account fence、owner 變更、邀請、發布競爭 | 已由真 PostgreSQL 驗證鎖序 |
| G2-D01 | OperationGuard 與可清理的結果明細分離；以 actor + operationId + canonical intent 防重 | 回執清理後重放、未知提交、參數被偷換 | 可任意刪除防重 guard |
| G2-D02 | Resolve 僅回操作結果知識；資源內容與 bearer 必須另行合法讀取／恢復 | committed 被誤解成可重新取得舊 payload | 已修改 draft.1 的回應 |
| G2-D03 | 上傳／邀請憑據遺失採「同資產／同邀請、替換世代」，不解密重發舊 bearer | Create/Prepare 回應遺失造成第二資產或憑據暴露 | 已決定最終 API 名稱 |
| G2-D04 | scope reset 指令、cursor、分頁均綁定原 account/group/epoch/query context | 跨帳晚回應、跨群游標、動態排序漏重 | 已決定所有離線快取期限 |
| G2-D05 | 新語意放入獨立封閉版本；draft.1 不做「向後相容」的靜默加欄位 | closed schema 與候選新語意衝突 | 已核定 vNext 完整 schema 或淘汰日期 |

---

### 2. G1｜權威資料字典與關係

#### 2.1 權威物件

| 物件 | 權威識別／核心欄位候選 | 唯一寫入責任 | 明確不承擔 |
|---|---|---|---|
| Account | `accountId`（內部不可重用）；`authSubject`（唯一映射）；`lifecycleState(active/terminated)`；`fenceRevision`；建立／終止時間 | 帳號生命週期用例經 MOD-API／MOD-STORE 寫入；MOD-AUTH-SDK 僅驗證外部身分 | 不把 JWT claims、App 本機帳號或 Auth provider 的使用者刪除直接當產品刪帳權威 |
| AccountLifecycleEvent | `eventId`、`accountId`、可信來源、事件類型、發生時間、證據摘要／引用、套用的 fenceRevision | 可信帳號生命週期用例 | 不作通用事件匯流排；不接收 client 自報永久失效 |
| Group | `groupId`、`lifecycleState(active/dissolved)`、`governanceRevision`、`feedRevision`（群內 feed 變更的提交序號）、建立時間 | MOD-GROUP-MEM 維護群資格與群狀態；MOD-GROUP-GOV 決定治理意圖並由 UC 協調 | 不另以 `ownerAccountId` 作第二角色權威；若為查詢效率冗餘保存，必須是同交易維護的衍生欄位 |
| Membership | `membershipId`、`groupId`、`accountId`、不可重用 `membershipEpoch`、`role(owner/member)`、`endedAt` | MOD-GROUP-MEM | 不由 INV/GOV/Projection/Client 直接寫入；不因角色移轉重建 epoch |
| Invitation | `inviteId`、`groupId`、inviter account+epoch、`credentialGeneration`、token digest、expiry、state、consumed/revoked/terminal metadata | MOD-GROUP-INV | 不保存 bearer 明文；不直接建立 Membership；generation 不等於 Membership epoch |
| TransferProposal | `proposalId`、group、proposer account+epoch、target account+epoch、`baseGovernanceRevision`、state、expiry／terminal metadata | MOD-GROUP-GOV；角色變更只由 MEM 在同一 UC 交易完成 | pending 不先改角色；proposal 不授予成員資格 |
| Post | `postId`、`groupId`、`authorId`、`authorMembershipEpoch`（建立時歷史證據）、`mediaId`、`createdAt`、`createdFeedRevision`、`lastActivityAt`、可選 `lastActivityRevision`、revision、content lifecycle state | MOD-CONTENT-POST | 不擁有 Media bytes；作者歷史 epoch 不授予當前群讀權；`createdAt` 不因回饋或重新排序改寫 |
| Media | `mediaId`、creator account/group/epoch、預期 digest/type/length、current attempt generation、lifecycle state、唯一 Post attachment 關係 | MOD-MEDIA-PREP | 不決定 Post 可見性／作者權利；不以 client 宣稱 bytes 已驗證 |
| UploadAttempt | `(mediaId,generation)`、不可重用 objectKey、writerFence、upload state、實際 bytes 驗證結果、provider object version/etag（若可得）、claim/tombstone/reconciliation metadata | MOD-MEDIA-PREP | 不成為第二 Media／Post；舊 generation 永遠不能附著 |
| OperationGuard | `(actorId,operationId)` 唯一鍵、operationName、contractVersion、canonicalizationVersion、canonicalArgsDigest、originalScope、terminal knowledge、必要 fencing/reference metadata | MOD-RECEIPT，受原 UC 交易主控 | 不含 token、uploadRef、完整照片或可繞過權限的舊 payload |
| OperationDetail | 可選的最小結果明細、resultRef、提交時間及可依法保留的回應資料 | MOD-RECEIPT | 不決定是否可重放；可依核可保存政策清理，不得連帶刪除仍必要的 Guard |
| RecipientState | `(accountId,groupId,postId)`、本人 hidden state | MOD-CONTENT-HIDE | 不修改 Post；不以 membershipEpoch 作鍵；不授予讀取權 |
| Cursor／Projection | actor、scope、epoch、query/sort/filter、watermark、last key、expiry 等衍生資訊 | MOD-PROJ-QUERY 產生；MOD-CLIENT-READ 僅保存投影 | 不作業務資料權威、不作授權憑證 |

#### 2.2 關係與唯一性

1. Account 1:N Membership；Group 1:N Membership。每個 `(groupId, accountId)` 最多一筆 current Membership；每次重新加入建立全新且永不重用的 epoch。Group.feedRevision 是同一 UC 交易內遞增的投影序號，不是治理 revision，也不形成第二個 Group 業務寫入權威。
2. 一個可供一般操作的 effective Group，必須有且僅有一筆 current owner Membership，且該 owner 的產品 Account 未被終止。`Group.lifecycleState=active` 本身不足以證明可用。
3. Group 的 owner 身分以 Membership.role 為唯一權威。移轉在同一交易內把原 owner 降為 member、目標升為 owner，`governanceRevision` 遞增；兩人的 Membership epoch 不變。
4. Invitation 參照建立邀請時的 inviter account+epoch；邀請只有在 generation 仍現行、未終止、未到期、群可用、inviter 當前資格有效時可接受。憑據替換只遞增 generation，不新增 inviteId、不改 Membership epoch。
5. TransferProposal 綁定提案時 owner／target 的 account+epoch 與治理 revision。接受時重新驗證兩人資格、當前角色、proposal 狀態及 revision；任何 epoch／治理基準不符均不得移轉。B1 的「每群最多一筆 pending proposal」仍是候選約束，是否納入正式資料唯一索引待共同裁決。
6. Post 參照 Group、作者 Account、作者建立時 Membership epoch 與 Media。`authorMembershipEpoch` 只證明當時的發布資格，不是作者目前仍可讀群的依據。離群不自動撤回 Post。
7. Media 最多附著一篇 PHOTO Post；Post+Media attachment+PublishPost 的 OperationGuard 必須同一資料庫交易提交。UploadAttempt 是 Media 之下的不可變上傳世代，不可被其他 Media 或 Post 共用。
8. RecipientState 的本人隱藏跨 Membership epoch 保留；它只在讀取者當前有權讀該群／貼文時作篩選，不能反向授權。
9. Cursor、Widget 投影、本機快取、回執明細均為衍生或操作資訊，不得成為 Account、Membership、Post、Media 或授權狀態的第二真值。

#### 2.3 狀態機與不可混用語意

| 物件 | 狀態候選 | 合法轉移／不可逆規則 |
|---|---|---|
| Account lifecycle | `active → terminated` | 終止先提高 fenceRevision 並阻斷服務端新操作；不得由登出、token 過期、離線、長期未使用推導。產品刪帳與外部 Auth user/session 清理是兩項不同工作 |
| Group | `active → dissolved` | dissolve 立即阻斷一般操作；不是物理刪除，也不決定作品資料刪除。若 owner Account 已終止，effectiveGroup 立即為 false，即使後續群治理整理尚未完成 |
| Membership | `current → ended` | ended epoch 永不復活；重新加入新 epoch；role transfer 不改 epoch |
| Invitation | `available → consumed / revoked / expired / invalidated` | 末態不可重開；替換憑據使舊 generation 立即失效，僅同一 inviteId 的新 generation 可用 |
| TransferProposal | `pending → accepted / cancelled / declined / expired / invalidated` | 末態不可復活；pending 不改 owner；是否採期限／拒絕及細部治理仍需共同裁決 |
| Post | `available → withdrawn`（內容權利狀態）；媒體顯示可另為 `available/expired` | withdrawn 不可因回執重放或資料庫回復復活；媒體 expired 不等於 Post 已撤回 |
| Media | `prepared → upload_pending → verified → attached → retired → cleanup_claimed → deleted`；例外可保留 `uncertain`／`quarantined` | attached 不可 rotate；retired 不等於已刪；未能證明 writer 終止或物件不存在時不可 finalize deleted |
| UploadAttempt | `reserved → uploading → verified`；或 `superseded/uncertain → cleanup_claimed → deleted` | generation/key 永不重用；舊 writer 晚到不得變成 current verified；lease 到期不是 writer fence |
| OperationGuard | `reserved/in_progress`（僅需跨外部 I/O 的分階段操作）→ `committed / terminal_no_effect / rejected / unknown` | DB-only 命令的 Guard 與效果同交易提交；未知不得推定失敗；終止知識不得由 timeout 或查無明細猜測 |

`current Membership` 是資料列狀態；`authorized` 還須同時滿足 Account fence、effective Group、epoch、資源關係及操作政策。`effectiveGroup` 是服務端可用性判斷，不是新的產品 UI 狀態，也不要求新增正式 Group enum。

#### 2.4 核心不變量

- **G1-I01 身分可信：**actor 只從已驗證的可信 token/session 映射至內部 accountId；request JSON 的 accountId、role、epoch、owner、writer 狀態都不是可信來源。
- **G1-I02 帳號 fence：**每個受保護命令與新媒體讀取都必須查核最新 Account lifecycle/fenceRevision；本機 session/cache 只能阻擋晚回應，不能替代服務端查核。
- **G1-I03 資格唯一：**同帳同群最多一筆 current Membership；epoch 不重用；角色變更不換 epoch。
- **G1-I04 群可用：**effective Group 必須 active、唯一 owner Membership current、owner Account 未 terminated；否則一般群讀寫一律 fail closed。
- **G1-I05 唯一寫入權：**每一資料權威只由上表一個領域責任維護；跨領域 UC 協調，不讓 INV/GOV/POST/MEDIA/PROJECTION 各自寫同一權威。
- **G1-I06 原子治理：**AcceptInvite 的 invite consume+新 Membership+receipt；AcceptTransfer 的 proposal terminal+兩角色更新+revision+receipt；Dissolve 的群狀態與相關授權失效，均為單一交易效果。
- **G1-I07 作者與成員分離：**作者身分與歷史 epoch 保留；退出不等於撤回；重新加入不復活舊 epoch、舊待送意圖或舊媒體授權。
- **G1-I08 媒體附著：**只有 current generation、可信驗證成功、未被 cleanup claim 且尚未附著的 Media attempt 可在 PublishPost 交易中 attach；一份 Media 至多一篇 Post。
- **G1-I09 回執分離：**操作曾提交、當前能讀取資源、當前能取得 bearer 是三件事；不得以 committed 回執授予資料讀權。
- **G1-I10 撤權：**每一新讀取／媒體請求重新驗證 Account、Membership、Group、Post、RecipientState、Media；已開始傳輸與已下載資料不能聲稱可遠端回收。
- **G1-I11 防重：**同 actor+operationId+同 canonical intent 最多一個邏輯效果；同 operationId 異參數必須拒絕；requestId 只識別傳輸請求，不是冪等鍵。
- **G1-I12 失敗關閉：**權威事實不足、事件來源不可信、鎖序未能穩定、資料回復證據不足或 writer 未被 fence 時，不得降級為一般可用。

---

### 3. G1｜Account 身分、永久失效與 fence

#### 3.1 外部 Auth 與產品 Account 的責任邊界

- 外部 Auth 只證明某個 credential/session 對應的外部 subject；MOD-AUTH-SDK 驗證 issuer、簽章、audience、expiry 及所需 session 狀態，MOD-API 將可信 subject 映射至內部 Account。
- Nooki Account 是產品權利與資料關係的權威。`authSubject` 唯一映射 `accountId`，不得因 Auth 帳號重建或 email 重用而重用 accountId。
- Access JWT 的有效期限、refresh token 撤銷、單一裝置登出、全域登出、Auth user deletion、產品帳號永久終止分屬不同語意。不得將「使用者登出／token 過期／裝置離線」當永久失效事件。
- 每個受保護請求必須讀取權威 Account fence；對高敏感操作是否額外查 session_id／Auth session table，依實際 provider 能力及風險驗證決定。不能只因 JWT 簽章有效就略過產品 Account fence，也不能假定 provider 能即時撤回已簽發 JWT。
- Auth provider 發出的 user/session 事件可作為可信流程的觸發或待核對訊號；除非來源、簽章、事件唯一性、重送與順序均已證明，否則 webhook 不可單獨充當永久失效的唯一證據。

#### 3.2 永久失效流程候選

1. 由可信產品帳號生命週期用例接收已驗證的本人刪帳意圖或有權管理者事件；建立唯一 `eventId`，確認作用對象與政策依據。一般 App client 不可直接呼叫「永久失效」或指定接任者。
2. 在主資料庫交易中鎖定 Account，確認事件尚未套用，將 lifecycleState 設為 terminated，`fenceRevision` 單調遞增，寫入 AccountLifecycleEvent 並提交。此提交是 Nooki 服務端拒絕新操作的 fence 線性化點。
3. fence 提交後，任何新請求即使仍持有未到期 JWT，也因 Account 已 terminated 而被拒絕；若 Account 是群主，該群 effectiveGroup 立即為 false，不等待跨群逐一清理。
4. 外部 Auth refresh/session revoke/user deletion 及相關清理作為後續可重試工作；失敗不回滾產品 fence，也不重新開放 Nooki 權限。
5. 依政策逐群處理 Membership／治理／內容權利。非 owner 的帳號被 fence 後不可再授權，但其歷史內容與 Membership 實體如何保存／終止依資料政策處理；owner 失效則普通群操作先停用，待核可治理處置，不可自動選人或自動解散。
6. 重複事件以 eventId 與 account fence revision 去重；較舊事件不得覆蓋新狀態。來源不明、事件順序衝突或無法確認 subject 映射時 fail closed 並留待受控處置。

**重要限制：**Account fence 能阻止提交後的新服務端請求，不會撤回 fence 前已取得的畫面、已下載照片、已開始的媒體串流或無法個別撤銷的外部 bearer。實際撤權窗口須在真實 Auth、API、Storage 與 Android 驗證中量測。

#### 3.3 Group owner 失效的即時語意

- `Group.lifecycleState=active` 不足以讓群可用；每次一般群操作還要確認唯一 current owner 的 Account 未 terminated。
- owner fence 先於後續群治理整理生效；此時群的普通讀寫、邀請接受、發布、一般成員管理與 Widget 新讀取均拒絕。
- 不把 token expired、sign-out、單一裝置離線或暫時 Auth 故障觸發成 owner loss。
- 不在本輪替換 GJ-D03 的暫行隨機接任方向；是否要求候選人事先同意、如何拒絕、無候選如何處理及作者權利入口仍屬 HGR-R02 共同政策。
- 不新增 `governance_unavailable` 作正式 wire enum；若需維運標記，僅作內部診斷／派生狀態，不向未授權使用者披露群存在性。

---

### 4. G1｜跨元件交易、鎖序與讀取一致性

#### 4.1 唯一鎖序候選（修正舊有不完整描述）

既有 AR-02 的「actor+operationId → group → membership → resource」未把 Account fence 與多參與者鎖定納入完整序列；B1 已指出 owner、inviter、target 的帳號狀態會影響同一交易。R2 將其統一為：

**可信身分驗證（交易外）→ OperationGuard key → Account rows（accountId 穩定排序）→ Group rows（groupId 穩定排序）→ Membership rows（groupId/accountId/epoch 穩定排序）→ Domain resource rows（固定類型及 ID 順序）→ domain effect + guard/detail 同交易提交。**

- OperationGuard 唯一鍵先以 `(actorId, operationId)` 協調同意圖並比對 canonical digest；不得先持有 Group lock 再回頭取得 operation key。
- 依非鎖定讀取先取得本次命令涉及的 actor、owner、inviter、target 等參與者集合；將 Account ID 去重並排序，再以共享鎖讀取有效 fence。帳號終止流程對同一 Account 取得衝突的排他鎖。
- Account lock 後取得 Group lock；再重新讀取 owner、membership、invitation、proposal 及 resource 的當前值。若參與者集合或 owner 已變，整筆交易 rollback，釋放全部鎖後重新讀取／重試；禁止在持有 Group lock 時逆向補鎖新 Account。
- 同一交易涉及多 Group 或多 Resource 時，依 ID 排序取得鎖；不得由不同 UC 各自發明順序。只需單群的命令不必鎖全域群表。
- 所有群內會改變資格、治理、邀請、貼文發布或媒體附著的命令，使用同一 Group serialization point（Group row lock 或經證明等價的機制）；純查詢不一律升級為寫鎖。
- Account lifecycle event 先排他鎖 Account 並提交 fence，再逐群執行治理整理；不在 Account lock 內等待外部 Auth／Storage。命令在 fence 前已持有共享鎖者可先完成，fence 交易等待其提交；fence 提交後開始的命令必須拒絕。
- 不在資料庫交易內等待人類輸入、網路、Auth provider、Storage 上傳／下載或長時間工作；交易只包住權威資料讀寫與狀態提交。

#### 4.2 參與者集合與競爭處理

| 命令 | 預讀後必須鎖定的 Account | 後續鎖定 | 重新驗證 |
|---|---|---|---|
| CreateGroup | actor | 新 Group／Membership | actor fence、意圖、名稱政策 |
| AcceptInvite | actor、inviter、當前 owner（去重排序） | Group、相關 Membership、Invitation、Guard | token digest/current generation、inviter epoch、owner 仍有效、actor 尚未加入 |
| LeaveGroup | actor、owner | Group、actor Membership、相關 Invitation／Proposal | actor epoch、普通 member／owner 治理條件、群可用 |
| ProposeTransfer | owner(actor)、target | Group、兩 Membership、Proposal | target 當前資格、owner role、revision、舊 pending 狀態 |
| AcceptTransfer | target(actor)、proposal owner、當前 owner（去重排序） | Group、兩 Membership、Proposal | proposer/target epochs、owner、revision、proposal terminal/expiry |
| PublishPost | actor、當前 owner | Group、Membership、Media、UploadAttempt、Post／Guard | account fence、epoch、current verified attempt、未附著／未 cleanup claim |
| HideForSelf／WithdrawPost | actor、當前 owner（若仍需群作用域） | Group、Membership、Post、RecipientState／Guard | 作者／本人關係、群權、當前狀態；離群作者特殊入口未採用 |
| PERMANENT_OWNER_LOSS | 被終止 Account | 先 Account fence；之後各 Group 依排序獨立處理 | eventId、account subject、目前 owner/epoch、已否被治理移轉 |

若預讀到的 owner／inviter／proposal participant 在取得 Group lock 後已改變，必須 rollback 後重試，不能持有 Group lock 再追加 Account lock。若某一操作確實無法預知完整參與者集合，需重新設計其交易分段或以資料庫可證明的另一種序列化方式處理，不能任意例外。

#### 4.3 交易原子性與重試

- **DB-only 命令：**operation key reservation、可信資料重驗、領域效果、OperationGuard terminal outcome 及必要 OperationDetail 在同一資料庫交易提交。交易 rollback 時不可留下「已提交」回執；commit 成功但 HTTP 回應遺失時可由 Guard 調和。
- **跨 Storage 的長操作：**不得持有 DB transaction 包住外部 I/O。先以短交易建立 Media／UploadAttempt reservation；外部 bytes I/O 在交易外執行；再以短交易檢驗 generation/fence 並 CAS verified；PublishPost 另以一個 DB-only 交易完成 Post+attachment+receipt。
- **交易重試：**deadlock、serialization failure 等可重試資料庫交易時，重跑完整交易、使用同一 operationId／canonical intent；不得產生新 operationId。重試區段不可含非交易外部副作用；已開始的外部 I/O 必須以 immutable key、generation fence 及對帳處理。
- **線性化點：**DB-only 命令以領域效果與 Guard 同一 commit 為線性化點；Media bytes 上傳不是 Post 發布線性化點；Post+attachment+receipt commit 才代表照片分享已發布。
- **隔離級別：**不預設單靠 READ COMMITTED 或 SERIALIZABLE 就足夠。需以實際 SQL、unique/partial constraints、row locks、CAS、snapshot 與競爭測試證明每一不變量；不得把研究模型 22/22、21/21 當成真實 PostgreSQL 驗收。

#### 4.4 讀取一致性與撤權

- ListGroups、ListGroupPosts、GetPost、GetMedia、GetActiveGroupFeed 等每個新讀取請求，均以同一一致性視圖取得 Account fence、Group、Membership、Post、RecipientState、Media 等授權事實；不可先用快取決定權限再讀資料。
- 若一個請求跨多 SQL statements，需選擇可證明同一授權決策的 snapshot／交易方式；否則合併為單一查詢。不能讓第一個 statement 讀到有效資格、第二個 statement 在撤權後仍回傳受保護內容。
- 新的媒體 byte request 重新驗證 actor、Account fence、group epoch、parent Post、本人隱藏、Post lifecycle 與 Media state。opaque resourceRef 只定位受控請求，不是永久讀權或可轉傳永久 URL。
- 授權查核必須使用主資料庫或具等價強一致保證的權威讀取；不得用延遲 replica／本機 cache 作 fence 判斷。
- fence／撤權提交前已開始的查詢或串流可存在有限競爭窗；已送達裝置的位元無法撤回。接受條件應量測新請求拒絕窗口及已開始串流的最長剩餘時間，不承諾遠端清除截圖或下載。

#### 4.5 主要競爭的裁決順序

| 競爭 | 同一序列化依據 | 可觀察結果 |
|---|---|---|
| Account termination vs any protected command | Account shared/exclusive fence lock | command 先取得有效共享鎖可先提交；termination 先提交則後續 command 拒絕 |
| owner termination vs member read/write | owner Account fence + Group effective check | fence 提交後群普通操作不可用，不等待背景群整理 |
| AcceptInvite vs RevokeInvite／credential replace | Account set → Group → Invitation generation | 先提交者決定；最多一次 consume；舊 generation 不可再用 |
| AcceptTransfer vs Leave／Decline／Dissolve | Account set → Group → Membership／Proposal | 先提交且所有 guard 有效者生效；末態不可復活 |
| Leave vs PublishPost | actor+owner Account → Group → Membership／Media | Publish 先勝則 Post 有效提交；Leave 先勝則舊 epoch 發布拒絕 |
| Upload late writer vs RecoverUpload／Cleanup | attempt generation + immutable key + writerFence + CAS | 舊 attempt 不可 verified/attach；不確定 writer 未終止時保留隔離，不宣稱刪除完成 |
| PublishPost vs CleanupMedia | Group → Media → Attempt | attach 與 cleanup claim 互斥；已 attached 不得被 cleanup |
| Hide／Withdraw vs GetMedia | 每次新讀取重新驗權 | 新請求拒絕或回合法 expired/withdrawn 狀態；已開始傳輸不宣稱可收回 |

---

### 5. G2｜操作意圖、結果知識與回執生命週期

#### 5.1 Canonical intent 與 OperationGuard

- 冪等鍵為 `(actorId, operationId)`；`requestId` 每次傳輸可不同，不能作為冪等鍵。
- `canonicalArgsDigest` 由可信 MOD-API 對完成結構驗證及正規化後的操作計算。摘要涵蓋 contractVersion、operationName、actorId、原始 scope（groupId/epoch 或明確 account scope）、全部業務參數及必要 binary digest；排除 access token、requestId、傳輸時間與非業務 header。
- 同一 operationId 再次抵達：同 operationName、canonicalizationVersion、digest 才是同意圖；任何差異均 `CONFLICT`，不可默默更新原參數。
- Guard 必須保留 originalScope，不因重新加入、切換群、重新登入或新 epoch 而改寫。新意圖必須有新 operationId。
- `canonicalizationVersion` 必須持久記錄，讓未來正規化規則變更時仍能用原演算法判斷重放；不得只比較新版本重新計算的 digest。
- 對 DB-only 命令，Guard 與 domain effect 同交易。對跨 Storage I/O 的操作，使用 Media／UploadAttempt 自身的持久狀態與 generation；不得以一個「正在處理」receipt 取代資產狀態機。

#### 5.2 OperationGuard 與 OperationDetail 分離

| 層 | 最小內容 | 保存原則 | 刪除後果 |
|---|---|---|---|
| Replay Guard | actorId、operationId、operationName、contractVersion、canonicalizationVersion、digest、originalScope、terminal knowledge、必要 generation/fence | 在仍可能收到同一 operationId 重放時不可刪；draft.1 沒有可驗證的 server-enforced replay expiry，因此不得任意按固定天數清除 | 若刪除而舊請求仍可到達，可能重新執行已提交效果，破壞冪等 |
| Result Detail | 最小 resultRef、提交時間、可安全回傳的結果摘要 | 可依核可的資料保存／隱私政策縮減或清除 | 清除後仍須由 Guard 阻止重放；不得為了補回 payload 而重做效果 |
| Bearer／secret | token、uploadRef、短效存取憑據 | 不存一般回執、不寫 log、不放入可讀歷史 | 遺失時以受控 generation replacement 恢復，不解密舊 secret |

目前沒有足夠的共同政策與 server-enforced request expiry，不能宣告某個固定 TTL 到期後舊 operationId 絕不會再送達。故候選選擇是：**保留最小 Replay Guard；可清理詳細回應，不以清理 detail 等同清除防重。**未來若要縮短 Guard 保存，必須先有可由 server 驗證的操作有效期限、舊版拒絕策略、客戶端離線／重送上界及遷移期證據，不能只用 client clock 或成本估算。

#### 5.3 結果知識模型

| 對外結果候選 | 伺服器必須具備的知識 | 同 operationId 可做什麼 | 禁止推論 |
|---|---|---|---|
| `committed` | Guard 證明領域效果已與 Guard 原子提交 | 只查同意圖狀態；資源需另外依當前權限讀取 | 不代表目前仍有群權、不代表 Post 仍存在／可見、不代表 bearer 可重發 |
| `rejected`（vNext 候選） | 已知 terminal no-effect，且已記錄明確拒絕原因 | 不重試同一意圖；使用者重新決定後建立新意圖 | 不把暫時性 timeout／查無回執當 rejected |
| `retry_same` | 能安全接受同一 operationId+digest 的再次執行／續作；同一 Guard 將序列化晚到及重送請求 | 只允許原 operationId、原參數及原 scope；必須重新驗權 | 不可換新 operationId、改 epoch、改目的群或改媒體 |
| `unknown` | 伺服器無法證明 committed、terminal rejection 或安全 retry；可能有在途／外部效果未對帳 | 只可繼續查核／等待可信對帳；維持待確認 | 不等於失敗、不等於未提交、不授權盲目重發 |

`retry_same` 不是「查不到資料」的別名。只有在同意圖 Guard 可序列化，且任何外部 side effect 已有 generation fence／可安全續作保證時才能回傳；若無法證明則回 `unknown`。若原交易尚未抵達 Guard，後續同 operationId 請求仍由唯一鍵序列化；不能讓兩個請求各自執行一份效果。

`committed` 的意義是「操作效果知識」，不是「資源讀取授權」。Resolve 不回傳 Post payload、照片 bytes、Invite token、uploadRef、舊 signed URL 或可跨 epoch 使用的資料。

#### 5.4 Resolve 的 scope 與結果披露

- 查詢必須由同一可信 actor 發起，並提供 operationId、originalOperation 與原始 scope；伺服器以 Guard 的 originalScope 再比對，不接受 caller 改填新 epoch 或其他群組。
- **vNext 候選允許最小 account-scoped outcome lookup：**即使 actor 已退出原群，只要其產品 Account 仍 active、操作確實屬於本人且輸入精確匹配原始操作，得回傳最小的 committed/rejected/unknown/retry_same 知識；不回群內容、成員資料、Post、Media 或 bearer。這讓 LeaveGroup／PublishPost 的未知結果不必靠恢復群讀權來查核。
- Account 已 terminated、actor 不匹配、Guard 不存在或原始欄位不符時，採保守拒絕／unknown；不提供可枚舉他人 operation 的查詢。
- `CreateGroup`／`AcceptInvite` 的未知 group scope 可使用 actor-scoped status，但任何 group summary 仍須重新驗證現行資格。
- `committed` 後的資源取得走 ListGroups、ListGroupPosts、GetPost、GetMedia 等合法讀取；若已離群或撤權，不得回放舊 payload。

#### 5.5 操作階段與跨系統恢復

| 工作 | 持久化權威階段 | 結果未知時的處置 |
|---|---|---|
| CreateGroup | Group+初始 Membership+Guard 同交易 | 查同 Guard；不得建第二群 |
| AcceptInvite | Invitation consume+新 Membership+Guard 同交易 | 查原 op；不得重用舊 epoch 或 token 建立第二資格 |
| CreateInvite | Invitation generation+Guard 同交易；bearer 只在成功回應一次供應 | 若已提交但 token 遺失，查本人邀請狀態後以新 generation 替換，不回放舊 token |
| PrepareMedia | Media+UploadAttempt reservation+Guard 同交易；bytes upload 另行 | 查 Media current generation；憑據遺失採 RecoverUpload 新 generation，不新建 Media |
| PublishPost | Post+Media attach+Guard 同交易 | 查原 op；committed 後獨立合法讀取，不重發第二 Post |
| LeaveGroup／DissolveGroup | 資格／群狀態變更+Guard 同交易 | actor-scoped minimal Resolve；不因查核而恢復原群讀權 |
| AcceptTransfer | Proposal terminal+兩 Membership role+revision+Guard 同交易 | 查原 op；不以舊 owner/target epoch 重送不同意圖 |

---

### 6. G2｜媒體與邀請憑據恢復契約

#### 6.1 RecoverUpload：恢復的是資產工作，不是重發 bearer

候選輸入：原 groupId／membershipEpoch、mediaId、expectedGeneration、原 Media digest/length/type 的必要匹配資訊、新 recovery operationId。輸出僅包含 current Media/Attempt state、current generation、是否需要重新上傳及一次性受限 uploadRef（若需要）。

1. 先驗證 actor Account fence、原 Membership epoch、effective Group、Media creator/group/epoch 與 expected bytes。
2. 若 Media 已 attached，拒絕 rotate；由 PublishPost 原 Guard 調和並走合法讀取。
3. 若 current attempt 已 verified 且未 claim，回報 verified，可繼續 PublishPost，不重新上傳。
4. 若舊 attempt 未知、憑據遺失或已過期，於同一 Media 下 CAS 建立新 generation、新 immutable objectKey、新 writerFence；舊 generation 立即失去附著資格。
5. 新 generation 的 uploadRef 不回寫 Guard、不以明文保存；若回應再次遺失，先查 current state，再由使用者明示新的 recovery intent 進行下一次 generation replacement。
6. 任何舊 writer 晚到都只能寫入舊 immutable key；其 generation 不再 current，永遠不可 verified/attached。清理舊物件需另行證明 writer 已終止及物件已不存在。
7. `RecoverUpload` 本身是可冪等命令：相同 recovery operationId+digest 只產生一個 generation；異參數衝突。狀態查詢與 generation replacement 必須分開，不能每次查詢都 rotate。

**Provider 能力限制：**若採用 provider signed upload URL，必須核對個別 URL 是否可撤銷、policy check 發生時點、有效期限及已開始請求能否在期限後完成。Supabase 官方文件目前說明 signed URL 建立時檢查 policy、不能單獨撤銷某一 signed URL，且到期前已開始的最後請求仍可能完成；故不能將 URL expiry 當 writer fence。無論選何種 adapter，真正安全邊界仍是 DB current generation + immutable key + attach CAS；無法排除晚到 writer 時，物件維持 uncertain/quarantined，不得宣稱已刪除或可附著。

#### 6.2 Invite credential replacement：恢復邀請，不恢復舊秘密

候選輸入：groupId／當前 inviter epoch、inviteId、expectedGeneration、獨立 recovery operationId。輸出同一 inviteId 的新 generation、新 token（只在成功回應一次）及 expiry。

- 只允許原邀請者且目前仍具該群資格；邀請仍 available、未 consumed、未 revoked、未 expired，群仍 effective。
- Replace 與 Accept 共用 Group／Invitation 序列化；Accept 先提交則 replacement 拒絕；replacement 先提交則舊 token 失效、新 token 可用一次。
- 不解密、不重新發送舊 token；舊 token digest 不回傳；不因憑據遺失建立第二個有效 inviteId。
- `GetMyInvitations` 只回原邀請者目前可管理的 inviteId、generation、state、expiry 等最小資料，不回 token；需有界分頁，不提供全群邀請或成員目錄。
- 若新 token 回應遺失，Resolve 只回 replacement 已提交的結果知識；再次 replacement 必須是新的明示操作並比對 currentGeneration。

#### 6.3 Media cleanup 與備份恢復的 fence

- cleanup claim、upload writer、verify、RecoverUpload、PublishPost 共用 attempt generation／writerFence；lease 到期只表示 lease 時間過去，不代表遠端 writer 已停止。
- objectKey 一經使用永不重用；物件刪除後仍保留必要 tombstone／generation 證據，避免晚到 writer 在相同 key 復活。
- `cleanup_claimed → deleted` 必須有可信 provider absence／writer termination 證據；若 provider 無法提供足夠證明，維持 quarantined／uncertain 並重掃，不得以本機 timeout 或 DB row 已刪宣告完成。
- DB 與 Storage 備份分開記錄時間、版本及 digest；還原後先隔離寫入，對帳 Post attachment、Media current generation、tombstone、撤回及 account/group fence。任何可能使已撤權資格、邀請、Post 或媒體重新可用的還原狀態，先由 fence／拒絕規則阻斷。
- 恢復時不可只用 DB 備份回滾 Account fence、OperationGuard 或 media tombstone；需另有單調保留的復原證據／generation 高水位。其實作儲存位置及災難復原程序屬 HGR-R05/R06 真實工程驗證，不在本輪假設已解決。

---

### 7. G2｜治理查詢、scope reset 與分頁契約

#### 7.1 治理查詢的最小消費面

| 語意操作候選 | 最小輸入 | 最小輸出 | 權限／相容邊界 |
|---|---|---|---|
| `GetGroupMembers` | groupId、current membershipEpoch、cursor、limit | 同群 current members 的 accountId、displayName、role、targetMembershipEpoch | 現任成員才可查；不回 authSubject/email/跨群資格；不是全域成員目錄 |
| `GetMyTransferProposals` | actor scope、cursor、limit | 本人提出或本人為 target 的 proposalId、群內必要摘要、雙方合法摘要、revision、state、expiry | 只限本人相關 proposal；通知不能是唯一入口；失權後不擴張群讀權 |
| `DeclineTransfer` | groupId、target epoch、proposalId、operationId | declined terminal state + minimal receipt | 只限提案目標本人；不同於 owner 的 CancelTransfer；需獨立操作語意 |
| `GetMyInvitations` | groupId、inviter epoch、cursor、limit | 本人 inviteId、generation、state、expiry、terminal summary | 不回 bearer；只供原邀請者目前合法管理 |
| `ReplaceInviteCredential`（舊切片索引 RECOVER_INVITE） | groupId、inviter epoch、inviteId、expectedGeneration、operationId | 同 inviteId 新 generation、一次性新 token、expiry | CAS；舊 token 立即失效；不是重發舊 token |

這些語意是 B1 的契約候選，不把新 operation 名稱當成已採用 wire。是否全部屬首版必要操作，仍由 HGR-R02/R04 共同裁決；若不採自助功能，必須提供可達、有證據且不擴權的替代處置，不能讓必要權利無入口。

#### 7.2 Scope reset：失效粒度與隱私

draft.1 的 `UNAUTHENTICATED`、`NOT_AVAILABLE` 與 `SyncGroupState.resetRequired` 依 C05 原義維持。vNext 候選增加可機器消費的 `resetDirective`，而不是重新解釋舊錯誤碼：

| reset scope | 觸發條件 | 客戶端處置 | 不可洩漏／不可做 |
|---|---|---|---|
| `account` | token/session 不可信、產品 Account fence 終止 | 清除該 account 的受控 session、projection、pending UI context；重新登入或顯示受控不可用 | 不影響其他帳號的資料槽；不得只靠 UI 清理而繼續用舊 token |
| `group` | 原 membership epoch 無效、群不可用或解散 | 清除該 group/epoch 的受控投影、cursor、widget 綁定快取；重新 ListGroups | 不揭露群是不存在、被解散或使用者失權的具體原因 |
| `resource` | 呼叫者已提供的 post/media ref 不可用、撤回或過期 | 移除該資源投影／媒體；必要時重新驗證 parent group | 不透露該資源是否存在於他人群或屬於其他作者 |
| `query` | cursor 不符 scope/query/sort/version、過期或 watermark 無法續接 | 丟棄該 cursor，從新查詢起點重新載入 | 不把 cursor conflict 當群失權；不沿用舊頁面補猜缺項 |

`resetDirective` 只告訴 consumer 要清哪個已知本機槽位及如何重新驗證，不揭露拒絕原因。回應必須由原 request context 綁定；客戶端仍須比對 account incarnation、group/epoch、widget binding generation、query generation 與 requestId，拒絕晚回應。

#### 7.3 Cursor 與分頁一致性

- Cursor 是服務端簽章／完整性保護的 opaque continuation token，不是授權憑證。其內部至少綁定 contractVersion、actorId、account fence revision、groupId、membershipEpoch、query/filter/sort hash、page limit、watermark、last key、expiry 及 cursor key version。
- 每一頁都重新驗證 Account、effective Group、Membership epoch、資源及本人 hidden state；持有 cursor 不代表仍有權。
- 首版照片生活集候選排序使用不可變 `(createdAt DESC, postId DESC)`；首頁建立 server-side upper watermark。為避免交易先取得時間、後提交而讓晚到資料穿入舊頁，watermark 必須是同一 Group 交易內遞增並隨 Post commit 的 `feedRevision`，Post 保存 `createdFeedRevision`；後續頁只讀 `createdFeedRevision <= upperFeedRevision`。新的 Post 不插入既有 traversal，使用者 refresh 後取得新 watermark。
- 不以 `OFFSET` 作深頁穩定性基礎；cursor 不只記最後一個時間戳，必須有穩定 tie-breaker。
- 目前首版照片 `lastActivityAt=createdAt`。若遠期留言／回饋會讓舊 Post 上浮，UC 在同一 Group serialization transaction 中遞增 feedRevision，並把該值寫入 Post.lastActivityRevision；cursor 固定 upperFeedRevision，並以 `(lastActivityRevision DESC, postId DESC)` keyset traversal。不可使用可能先分配、後提交逆序的普通資料庫 sequence 冒充 commit watermark。
- 動態內容變更、撤回、隱藏、重入可能讓既有 traversal 的可見集合改變。R2 選擇「每頁當下合法性 + 固定排序上界」而非承諾長時間資料庫 snapshot；因此可保證不重複跨頁及排除 watermark 之後的新活動，但不宣稱跨多頁的完全凍結快照。發生可見性變更時允許頁面變短／內容消失；refresh 建立新 traversal。
- Cursor 過期、簽章失敗、scope mismatch 或排序版本變更，回 query reset，不清除整群資料。數值 expiry、page size 預設與最大值沿用既有 schema 上限，正式數值與 UX 仍待核可。

---

### 8. G2｜MVP-C01-draft.1 差異、vNext 候選與消費者影響

#### 8.1 現行封閉契約基準

本輪對原始 `mvp-contract.schema.json` 實際解析：`Request_*` 共 **21 個 operation**。現行 contractVersion 固定為 `MVP-C01-draft.1`，相關 object 使用 `additionalProperties:false`；故不能以「加一個 optional 欄位」假稱向後相容。

**21 個現行 operation 原樣保留：**ListGroups、CreateGroup、CreateInvite、PreviewInvite、AcceptInvite、LeaveGroup、ProposeTransfer、AcceptTransfer、CancelTransfer、DissolveGroup、RevokeInvite、PrepareMedia、PublishPost、ListGroupPosts、GetPost、GetMedia、HideForSelf、WithdrawPost、GetActiveGroupFeed、SyncGroupState、ResolveOperation。

#### 8.2 vNext 語意差異索引（候選，不是 draft.2）

| 現有 operation／新語意 | vNext 候選差異 | Provider／資料責任 | Consumer 影響 |
|---|---|---|---|
| ResolveOperation | 增加明確 `rejected` terminal knowledge；正式定義 retry_same 的可安全重送條件；允許同一 active Account 查本人原 scope 的最小結果知識，不回 payload | MOD-RECEIPT + 原 UC；Guard/Detail 分離 | MOD-CLIENT-WRITE 必須保存原 operationId、原 scope、digest；離群後只取得結果知識，再走合法讀取 |
| SyncGroupState／錯誤 envelope | 新增 resetDirective 的 account/group/resource/query 粒度；draft.1 錯誤碼語意不變 | MOD-SYNC-STATE、MOD-API | MOD-CLIENT-SESSION/READ 清除正確槽位；App/Widget 不互相誤清 |
| RecoverUpload（新） | 指定 mediaId + expectedGeneration + original scope + recovery operationId；回同一 Media 的新 generation 或 current verified/attached 狀態 | MOD-MEDIA-PREP、MOD-RECEIPT | MOD-CLIENT-WRITE 區分查狀態、替換 generation、上傳 bytes、PublishPost；不建立第二 Media |
| GetMediaUploadState（新） | 唯讀查 current generation/state，不回舊 bearer | MOD-MEDIA-PREP query + MOD-API | 可在重啟／回應遺失後判斷 verified/attached/需要明示恢復 |
| GetGroupMembers（新） | 同群 current member 的最小有界摘要 | MOD-GROUP-MEM、MOD-AUTHZ-RULE | 前端治理目標選擇；不建立全域聯絡人／好友目錄 |
| GetMyTransferProposals（新） | 本人相關 proposal 的有界查詢 | MOD-GROUP-GOV、MOD-AUTHZ-RULE | 前端可主動查詢 pending，不依賴推播 |
| DeclineTransfer（新） | target 明確拒絕，與 owner CancelTransfer 分離 | MOD-GROUP-GOV；MEM 不改角色 | 需要新增前端拒絕狀態及終態呈現 |
| GetMyInvitations（新） | 本人可管理邀請的最小查詢，不含 token | MOD-GROUP-INV | 換機後仍可找到本人邀請並撤銷／替換 |
| ReplaceInviteCredential（新；B1 舊索引 RECOVER_INVITE） | expectedGeneration CAS；同 inviteId 新 token generation；舊 token 失效 | MOD-GROUP-INV、MOD-RECEIPT | 前端須明示「舊連結失效」；新 token 只展示／分享一次 |
| ListGroupPosts | cursor semantics 加入 query/scope/watermark/tie-breaker；wire 仍可維持 opaque string | MOD-PROJ-QUERY | MOD-CLIENT-READ 保存 query-bound cursor；每頁重新驗權；refresh 建新 traversal |
| GetMedia | resourceRef 必須受控、短效、不可當永久 signed URL；新請求重新驗權 | MOD-MEDIA-READ、MOD-AUTHZ-RULE | App/Widget 不保存可轉傳永久 URL；失權時清該資源槽位 |

`AUTHOR_OWN_QUERY / AUTHOR_WITHDRAW_OWN`、`ISOLATED_SELF_LEAVE` 仍依 HGR-R02 的作者權利／刪帳／失效治理政策決定，不列為本輪必要 vNext baseline。不得為了把表格補齊而假定它們已成首版要求；若不提供自助入口，需共同確認受控替代方式與可達性。

#### 8.3 版本與相容策略

1. draft.1 永遠按現有 schema／fixtures 解讀；vNext 使用不同 contractVersion 與完整封閉 schema，不在舊版塞新欄位、不改舊 enum、不改舊錯誤碼意義。
2. Provider 在過渡期可同時接受明確的 draft.1 與核可後的 vNext；每次 request 只使用單一版本。不得在版本不支援時自動降級並改變操作語意。
3. vNext 先完成 provider schema、operation catalog、錯誤／reset、cursor、fixtures、consumer parser 與舊新版本矩陣，再由前端／後端實際雙向消費；僅完成 JSON Schema 不等於相容。
4. 涉及 account-scope Resolve、RecoverUpload、ReplaceInviteCredential、治理查詢與 DeclineTransfer 的功能，draft.1 client 不得假裝支援。必要時保留保守拒絕或經核可的受控替代，不得回傳較寬權限結果。
5. 新舊版本共用同一領域 UC、資料權威及交易規則；版本 adapter 只轉換契約，不複製另一套授權、資料表或業務邏輯。
6. 最低支援版本、淘汰時間、客戶端更新窗口及正式 vNext 名稱在 HGR-R04/R06 核可前不決定。

---

### 9. G1／G2 可審查驗收矩陣與殘留證據

以下是設計驗收義務，不是已執行測試或新增 Check。

| ID | 驗證情境 | 必須證明的結果 | 後續證據來源 |
|---|---|---|---|
| G12-V01 | Auth JWT 尚未到期但 Account fence 已終止 | 新 API／媒體請求拒絕；舊 client/cache 不授權 | 真實 Auth+API+DB |
| G12-V02 | Auth logout／token refresh／離線，不是產品永久失效 | 不觸發 owner succession 或資料終止 | Auth/session 整合測試 |
| G12-V03 | owner fence 與任一成員命令競爭 | 依 Account lock 先後線性化；fence 後群一般操作 fail closed | PostgreSQL 多連線競爭 |
| G12-V04 | AcceptInvite／RevokeInvite／ReplaceInviteCredential 競爭 | 單一 generation 可消耗；舊 token 不復活；Membership 最多一筆 current | DB constraints + provider/consumer |
| G12-V05 | AcceptTransfer／Leave／Dissolve／Decline 競爭 | 唯一 owner 與 governanceRevision 一致；proposal terminal 不復活 | DB transaction/race |
| G12-V06 | 同 operationId 同參數並發、異參數重放 | 同意圖最多一效果；異參數 CONFLICT | Guard unique key + DB race |
| G12-V07 | commit 成功但 response 丟失，後來離群 | 只回本人最小 outcome knowledge；不回舊 Post/Media payload | vNext provider + Android |
| G12-V08 | Guard detail 清理後舊 operation 重送 | compact guard 阻止第二效果；可回最小 committed 或保守 unknown | retention/replay test |
| G12-V09 | PrepareMedia 回應／uploadRef 遺失，舊 writer 晚到 | RecoverUpload 同 Media 新 generation；舊 attempt 永不 attach | 真實 Storage writer/fence |
| G12-V10 | Signed upload capability 到期／撤銷與在途請求 | 不把 expiry 當 writer termination；舊 key 隔離，不能 attach | provider adapter 實測 |
| G12-V11 | PublishPost 與 cleanup／rotate 競爭 | attach 與 cleanup claim 互斥；Post+Media+Guard 原子 | DB + Storage |
| G12-V12 | DB restore 落後於 Storage／fence／tombstone | 還原後不復活舊資格、邀請、Post 或媒體引用 | 隔離環境 DB+Storage restore |
| G12-V13 | group cursor 換 account／epoch／query／sort version | cursor 拒絕並只 reset query，不錯誤清除其他群 | vNext fixtures + Android |
| G12-V14 | 分頁期間新增 Post、撤回、隱藏、重入 | watermark 與 keyset 行為符合明示語意；每頁重驗權 | provider/consumer test |
| G12-V15 | Widget 重綁／App 切群時舊結果晚到 | account/group/epoch/binding/query generation 不符即拒絕 | Android/Glance 真機 |
| G12-V16 | owner 永久失效但接任政策尚未核可 | 群不可一般使用；不擅自選人、解散或刪除作品 | 政策＋安全測試 |

#### 9.1 本輪可確認與不可宣稱

- 本輪已完成：既有 NSD／B1／B2／AR-02／draft.1 的語意交叉整理；Account／Membership／Group／Post／Media／Receipt 權威字典；Account fence 與 owner availability 關係；唯一鎖序及參與者集合重驗規則；OperationGuard／Detail 分離；結果知識；憑據 generation replacement；scope reset、cursor 及 vNext 差異矩陣。
- 本輪對現有 schema 的靜態解析確認 draft.1 有 21 個 Request operation；沒有修改 schema。既有 B1 22/22、B2 21/21 是先前有限模型的結果，沒有重跑，也不涵蓋本輪新增的帳號 fence／完整鎖序／真實 Storage／新契約。
- 本輪未執行 SQL、PostgreSQL、Supabase Auth、RLS、Storage、Android、Widget、負載、備份還原或跨版本 consumer 測試；不把設計推演、外部文件或模型檢查宣稱為產品證據。

#### 9.2 仍需 HGR 裁決或後續實證

| 類型 | 保留事項 | 審查／實作時點 |
|---|---|---|
| 共同產品／權利（R02） | owner 永久失效接任與無候選處置、邀請期限、離群作者撤回、刪帳與資料保存、隔離群本人權利入口 | 必要權利方案須在 HGR-01 裁決；具體保存數值可依政策延期 |
| 前端（R03） | 果子實際責任、治理入口、Unknown/Rejected/Retry 狀態、scope reset 呈現、App/Widget cursor 與 cache 清理 | 需前端責任人受領及確認；真機行為在實作時驗證 |
| 契約（R04） | vNext 完整 schema、operation 名稱與欄位、錯誤/reset envelope、cursor 具體編碼、版本支援窗口 | HGR-01 共同裁決後完成 T16 C35/C37 雙向消費 |
| 資料／安全（R05） | 真正 DB constraints、Account fence 交易、session 驗證策略、RLS、Storage writer fence、撤權窗口、restore fence | 本機隔離工程與真實 provider 驗證；不得使用正式／共用 DB |
| 環境／運行（R06） | Auth provider 選擇、signed/proxy upload adapter、備份與 Storage reconciliation、監測、容量及 RPO/RTO | 依真實平台和成本證據，正式資源另行授權 |

#### 9.3 G1／G2 收束判定

**C10-G1：架構設計候選已達可審查深度。**資料權威、物件關係、狀態、不變量、帳號 fence、owner 失效語意、交易主控、唯一鎖序及讀取撤權邊界已形成整合候選。仍待共同政策及真實 DB/Auth/Storage 驗證，不代表安全驗收完成。

**C10-G2：交換與恢復候選已達可審查深度。**結果知識、Guard/Detail 保存、憑據世代恢復、治理查詢、scope reset、cursor 與 vNext 版本差異已有明確候選及 consumer 影響。仍待完整 schema、共同契約裁決及 T16 C35/C37 雙向實證，不代表 draft.1 已升版。

**HGR-01 仍 OPEN；C10-G5 尚未完成。**G1/G2 的 R2 產出可交由 HGR-R02／R04／R05 與 G5 整合，不應再把 G1/G2 當成無內容的待研究標題；但不可因本輪完成候選設計就提前安排正式工程或宣告人工大審查已就緒。

#### 9.4 外部技術依據（僅支援技術限制，不構成平台採用）

- PostgreSQL 官方文件：Explicit Locking、deadlock 及一致鎖序；Transaction Isolation 與序列化失敗重試。這支持本節要求實際證明鎖序／隔離，不表示目前已選定隔離級別。
- Supabase 官方文件：Auth sessions／JWT 與登出後 access token 有效窗；刪除 Auth user 不能立即使已簽發 JWT 失效；Storage signed URL 的 policy check／撤銷／到期中在途請求限制。這些限制用來界定 adapter 驗證需求，不等於本案已正式選用 Supabase 服務方案。

來源：
- https://www.postgresql.org/docs/current/explicit-locking.html
- https://www.postgresql.org/docs/current/transaction-iso.html
- https://supabase.com/docs/guides/auth/sessions
- https://supabase.com/docs/guides/auth/managing-user-data
- https://supabase.com/docs/guides/storage/uploads/faq
- https://supabase.com/docs/guides/storage/security/access-control

---

**R2 歷史接續記錄：**原規劃將 R2 交由 HGR-R02／R04／R05 與 C10-G5 整合；現行候選已由本文件後續 R3 原位修訂。R2 保留作為推導歷史，不再作現行接續指令。

## C10-G1／G2｜可信權威與交換恢復架構 R3（2026-12-13，現行架構候選）

**狀態：G1／G2 架構深化完成，已整合進 canonical NSD；候選供 HGR-01 審查。不是共同採用、正式 wire 發布、資料庫 DDL 或產品實作授權。**

R3 承接 R2 的權威字典、Account fence、交易鎖序、OperationGuard／Detail、憑據世代恢復、scope reset、cursor 及 vNext 差異。R3 不重做 B1/B2 模型，也不重跑既有 22/22、21/21 有限模型；本版針對 R2 尚未充分分離的語意，完成信任層次、帳號生命週期、結果知識／重試／披露、operation-slot 競爭、恢復隔離及分頁一致性邊界。

**權威與保全：**本節為 NSD 現行 G1/G2 整合候選；B1 維護資格／邀請／治理局部行為，B2 維護照片發布／媒體生命週期，AR-02 維護運行拓撲與內部介面。若舊切片描述與本節衝突，以本節 R3 作最新架構候選解讀，但不因此修改既有共同裁決。NCK-20261210-R1、MVP-C01-draft.1 的 21 operations/schema/enums/fixtures、nsd-model.json v11（219 nodes／556 edges）、Task/Check/權重／依賴均不變；不修改產品程式、DB、網站或前端私人研究，不派 Codex、不部署。

### 1. R3 相對 R2 的必要修正

| ID | R2 尚未完全分離的語意 | R3 收斂 | 保留限制 |
|---|---|---|---|
| R3-D01 | Auth session、產品 Account 終止及外部身份永久失效容易被混為同一個 account state | 分離 `SessionValidity`、`IdentityBindingAvailability`、`ProductAccountLifecycle` 與 `AccessFence`；只有可信且符合產品政策的事件能推進持久 fence | 不裁決刪帳、外部 Auth user deletion 與群主接任政策 |
| R3-D02 | `committed/rejected/retry_same/unknown` 混合結果事實、終止原因與下一步 | 分離 `OutcomeKnowledge`、`TerminalReason`、`RetryDisposition`、`ResultDisclosure`；`retry_same` 不再是結果狀態 | draft.1 enum 不變；vNext 才可採用新 envelope |
| R3-D03 | 查無 Guard、原請求晚到、Resolve 先到的競爭未明確證明 | 所有 write 與 Resolve 共用同一 operation slot 序列化；無 Guard 不等於 no-effect proof | 不為了回覆明確而虛構終止證明 |
| R3-D04 | scope reset 未獨立表達憑據失效 | 增加 `credential` reset scope，與 account/group/resource/query 分開 | draft.1 `NOT_AVAILABLE`／`SyncGroupState` 原義保留 |
| R3-D05 | 歷史列表與動態活動排序的 cursor 保證容易混用 | 區分 immutable created-order traversal 與 dynamic activity traversal；只有前者可承諾固定插入上界下的穩定遍歷 | 不承諾跨頁完整資料快照或即時裝置清除 |
| R3-D06 | DB／Storage restore 的 fence 高水位尚停留在原則 | 明確定義 restore quarantine、獨立恢復證據水位及無法證明時的隔離行為 | 獨立證據儲存與供應商實作仍待 HGR-R05/R06 和正式工程 |

### 2. G1｜信任層次與權威來源

#### 2.1 八個不可互換的權威層

| ID | 權威層 | 可信來源 | 可以證明 | 不能證明 |
|---|---|---|---|---|
| AUTH-01 | 身分／會話 | 外部 Auth 的驗證結果：issuer、signature、audience、expiry 及適用 session 狀態 | 本次請求的 actor subject 可被信任 | 產品群組資格、owner 角色、作品權利、永久刪帳 |
| AUTH-02 | 產品帳號 | Nooki Account 與受控生命週期用例 | 產品帳號是否仍可參與 Nooki、內部 accountId 對應 | token 是否仍有效、群內當前資格 |
| AUTH-03 | 帳號存取 fence | Nooki 權威交易及可信生命週期事件 | 自某 fence revision 起，服務端新請求必須拒絕該帳號 | 已送達裝置的像素／bytes 可被遠端收回 |
| AUTH-04 | 群組資格與治理 | PostgreSQL 中 Group／Membership／Invitation／TransferProposal 的當前狀態 | actor 在特定 group／epoch 的資格、角色與治理狀態 | 其他群資格、歷史作者權利、媒體 bytes 是否存在 |
| AUTH-05 | 內容與個人狀態 | Post／Media／RecipientState 等領域權威 | 作品狀態、媒體附著、本人隱藏與合法關係 | 單靠資源存在即代表讀取者有權 |
| AUTH-06 | 媒體 bytes | 私有 Storage 中不可變 object key、可信驗證結果及 provider object version（若可得） | bytes 是否存在、digest/type/length 是否符合 | Nooki 使用者的讀取權或作品仍可見 |
| AUTH-07 | 操作結果 | OperationGuard 與必要 OperationDetail | 某 actor 的某 operationId 是否提交、終止或仍未知 | 目前仍有群權、可重新取得 payload／bearer |
| AUTH-08 | 用戶端投影 | App、Widget、cursor、cache、pending UI | 本機顯示與請求脈絡 | 任何服務端授權、提交結果或永久失效事實 |

任何單一層都不得跨層推導另一層的權利。尤其 `valid JWT ≠ active ProductAccount`、`current Membership row ≠ authorized`、`Media object exists ≠ readable`、`committed receipt ≠ current resource disclosure`、`client reset ≠ server revocation`。

#### 2.2 Account 的四種狀態事實

R2 的 Account 權威保留，但將下列事實分開表達，避免外部 Auth 事件被誤認為產品刪帳：

| 事實 | 候選值／來源 | 變更方式 | 對 Nooki 的影響 |
|---|---|---|---|
| `SessionValidity` | valid／expired／revoked／unverifiable；由本次可信 Auth 驗證得出 | 每次請求驗證，不寫成產品永久狀態 | 當前 actor 無法驗證即拒絕本次請求；不自動觸發群主接任 |
| `IdentityBindingAvailability` | available／unavailable／unknown；由可信 identity binding 與經核對的 provider 事件得出 | 可信事件／人工受控流程；事件不明或順序不明時不自行推論 | unavailable 可 fence 該帳號的新操作；不得直接等同產品資料刪除 |
| `ProductAccountLifecycle` | active／terminated；由 Nooki 產品帳號生命週期權威維護 | 本人刪帳意圖或已核可的管理事件，需有明確政策及事件證據 | terminated 不可因 Auth refresh、重新登入或資料回復自動復活 |
| `AccessFence` | open／closed + 單調 `fenceRevision` + reason/source event | 受控交易遞增；一般登入、登出、離線不改 fence | closed 後所有新受保護請求拒絕；解除 fence 需獨立核准的恢復事件，非一般登入流程 |

外部 Auth user deletion、token expiry、單裝置登出、全域登出、provider 暫時不可用及 Nooki ProductAccount termination 是不同事件。外部 provider webhook 可作為可信流程的輸入，但須先驗證來源、subject 映射、事件唯一性、重送及順序；不能單靠一則 webhook 直接刪除 Nooki 資料或決定接任者。

#### 2.3 TrustedAccountEvent 與 fence 流程

`TrustedAccountEvent` 是具名的領域證據，不是通用事件匯流排。最低欄位候選：`eventId`、`accountId`、`sourceAuthority`、`eventType`、`sourceVersion/sequence`（若來源提供）、`occurredAt`、`receivedAt`、`verificationEvidenceRef`、`appliedFenceRevision`。事件內容不得由 client 自報永久失效。

1. 驗證事件來源及 subject→accountId 唯一映射；若無可驗證的來源版本，先向權威來源重新查核當前狀態，不以到達順序當事件順序。
2. 以 eventId 去重，並比較 sourceVersion／內部 fenceRevision；重送冪等，較舊事件不得覆蓋新狀態或重新開啟帳號。
3. 由可信 Nooki 生命週期用例在 Account row lock 下寫入身份可用性／產品生命週期及單調 fenceRevision，與事件證據同交易提交。此 commit 是服務端拒絕新操作的線性化點。
4. 外部 Auth session revoke／user deletion、跨群治理整理及媒體／投影清理為後續可重試活動；其失敗不回滾已提交的 fence。
5. 若來源不可信、subject 對應不明、事件版本倒退或證據不足，保持 unknown／受限，不將 temporary unavailable 升格為 permanent termination。

#### 2.4 Effective Group 與作者權利

- `effectiveGroup(g)` 的候選定義：Group lifecycle active、恰有一筆 current owner Membership，且該 owner ProductAccount 未 terminated、AccessFence 未 closed。一般群讀寫另須 actor Account／Session 有效及 actor current Membership epoch 有效。
- 一般成員 Session 失效只影響該 actor；不能因群主單一裝置登出就令全群停用。
- 群主 ProductAccount 被可信 fence 後，該群一般操作 fail closed；此為安全邊界，不等於已決定 GJ-D03 接任政策、群解散或作品刪除。
- 若僅 provider 暫時不可用，無法完成當次 actor 身分驗證的請求拒絕；不持久改寫 ProductAccount／Group lifecycle。
- Post 保留作者 Account 與建立時 Membership epoch 作歷史證據；作者退出不自動撤回，重新加入不復活舊 epoch。離群作者撤回／刪帳入口仍待 HGR-R02 裁決。

### 3. G1｜一致性交易與唯一鎖序

#### 3.1 完整鎖序

**可信 actor 驗證（交易外）→ OperationSlot（write／Resolve 共用）→ Account rows（accountId 排序）→ Group rows（groupId 排序）→ Membership rows（groupId/accountId/epoch 排序）→ Domain resource rows（固定類型及 ID 排序）→ domain effect + Guard/Detail 同交易提交。**

- `OperationSlot` 是 `(actorId, operationId)` 的唯一序列化位置；可用 Guard row、transaction-scoped advisory lock 或經實測等價機制實現。具體機制未選定，但 write 與 Resolve 必須共用同一鎖序及相同 key canonicalization。
- Account fence 正常讀取／命令取得與 fence 更新衝突的共享鎖；終止／fence 更新取得排他鎖。Group 變更命令取得群序列化鎖；多群操作依 groupId 排序。Membership／資源只在確需變更或跨 statement 穩定判斷時鎖定。
- 先以非鎖定讀取收集 actor、owner、inviter、target 等參與者集合；取得 Account locks 後重新讀取。如果 owner／參與者集合變動，rollback、釋放鎖並重新取得完整集合；禁止持有 Group lock 後逆向補鎖新 Account。
- `ResolveOperation` 也先取得同一 OperationSlot，再查 actor Account fence；不能反向採 Account→OperationSlot，否則會與寫入路徑形成死鎖。Account termination 不取得 OperationSlot，也不在持有 Account lock 時等待外部服務。
- 讀取請求不需要 operationId，但需在同一主資料庫一致性視圖取得 Account fence、Group、Membership、Post、RecipientState、Media 的授權事實。多 statement 查詢使用短交易／一致 snapshot，或合併成單一查詢。
- 不在 DB transaction 內等待 Auth／Storage 網路 I/O、人類確認或長時間工作。媒體 bytes 先在交易外處理，之後用 generation fence + CAS 回寫狀態。

#### 3.2 線性化點與競爭

| 競爭 | 唯一序列化依據 | 結果 |
|---|---|---|
| Account fence vs protected command/read | Account shared/exclusive fence lock | 先完成有效共享鎖的短操作可先提交；fence commit 後新請求拒絕。已開始的長串流不宣稱可撤回 |
| Resolve vs original late request | 同一 OperationSlot | 只能觀察一個 Guard／效果；無 Guard 時不宣稱 no-effect proof，見 G2 結果模型 |
| AcceptInvite vs revoke／replace | Account→Group→Invitation generation | 先提交者勝；最多一次 consume；舊 generation 永不復活 |
| AcceptTransfer vs Leave／Decline／Dissolve | Account→Group→Membership／Proposal | 先提交且所有 guard 有效者勝；Proposal 終態不可復活 |
| Leave vs PublishPost | Account→Group→Membership／Media | Publish commit 先勝則作品已發布；Leave 先勝則舊 epoch 發布拒絕 |
| RecoverUpload／late writer／cleanup | Media attempt generation、immutable key、writerFence、CAS | 只有 current generation 可 verify/attach；舊 writer 只可能留下隔離物件 |
| PublishPost vs cleanup | Group→Media→Attempt | attach 與 cleanup claim 互斥；attached 不得清理 |
| Withdraw/Hide vs GetMedia | 每個新 media request 重新驗權 | 新請求按當前狀態拒絕或不回 bytes；已開始傳輸不宣稱遠端回收 |

#### 3.3 讀取與撤權界線

- 授權事實使用主資料庫或具等價強一致保證的權威來源；不得用延遲 replica／本機 cache 判斷 Account fence、Membership 或資源權利。
- 每個新 API／媒體請求重新驗證 actor、Account fence、effective Group、Membership epoch、資源父子關係、Post lifecycle、RecipientState 及 Media state。
- opaque `resourceRef` 只定位受控服務請求，不是永久授權。若 provider 只能提供有期限的 signed URL，必須將其剩餘有效窗列為明確殘餘風險，不可宣稱即時撤權。
- 媒體串流開始前完成授權檢查；不持有 DB row lock 跨越整段網路傳輸。Fence 前已授權／開始傳輸的 bytes 可能繼續到達，量測新請求拒絕窗口及在途剩餘時間，不承諾收回下載或截圖。

### 4. G2｜結果知識、重試許可與披露分離

#### 4.1 Canonical intent

冪等意圖固定為 `(actorId, operationId, operationName, contractVersion, canonicalizationVersion, originalScope, canonicalArgsDigest)`。digest 由可信 API 在 schema 驗證及正規化後計算，涵蓋所有業務參數及必要 binary digest；排除 requestId、傳輸時間、access token 與非業務 header。相同 operationId 異 operationName／scope／版本／digest 必須 CONFLICT；新意圖使用新 operationId。`originalScope` 永不因重新登入、換群或重入而改寫。

#### 4.2 四個獨立維度

| 維度 | 值 | 語意 |
|---|---|---|
| `OutcomeKnowledge` | `COMMITTED`／`NO_EFFECT_PROVEN`／`UNKNOWN` | 伺服器能證明的領域效果事實 |
| `TerminalReason` | `POLICY_REJECTED`／`INVALID_INPUT`／`CONFLICT`／`CANCELLED_BEFORE_EFFECT`／`EXPIRED`／`NONE` | 若已終止，為何終止；它不是重試權限 |
| `RetryDisposition` | `SAME_INTENT_SAFE`／`NEW_INTENT_REQUIRED`／`WAIT_AND_RECONCILE`／`NOT_RETRYABLE` | 用戶端下一步可否重試、須否等候或重新作決定 |
| `ResultDisclosure` | `CURRENT_SCOPE_ONLY`／`MINIMAL_ACTOR_ONLY`／`NONE` | 本次查詢可披露的資訊量，不改變原操作結果 |

`retry_same` 是 `RetryDisposition=SAME_INTENT_SAFE`，不是 OutcomeKnowledge。`rejected` 是 `NO_EFFECT_PROVEN + TerminalReason` 的一種結果，不是與 committed／unknown 同層的事實類型。

#### 4.3 結果矩陣與證明門檻

| OutcomeKnowledge | 何時可回傳 | RetryDisposition | ResultDisclosure | 禁止推論 |
|---|---|---|---|---|
| COMMITTED | 領域效果與 Guard 在同一 DB commit；或外部工作已有可核對完成證據 | NOT_RETRYABLE（原意圖不可再產生效果） | 依當前權限選 CURRENT_SCOPE_ONLY 或 MINIMAL_ACTOR_ONLY | 不代表目前仍有群權、資源仍可見或 bearer 可重發 |
| NO_EFFECT_PROVEN | 有持久 terminal Guard／tombstone，且同 operation slot 已 fence 所有晚到請求與外部 writer；已證明沒有領域效果 | 通常 NEW_INTENT_REQUIRED；只有契約明確允許續作時才可 SAME_INTENT_SAFE | MINIMAL_ACTOR_ONLY 或 NONE | 不能只靠 timeout、查無 detail、查無 Guard 或客戶端取消宣稱 |
| UNKNOWN | Guard／外部副作用尚未對帳，或無法證明是否提交 | DB-only 可在 operation slot 序列化下回 SAME_INTENT_SAFE；外部 I/O 未 fence 時回 WAIT_AND_RECONCILE；否則 NOT_RETRYABLE | 依當前權限最小披露或 NONE | 不等於失敗、不等於未提交、不授權新 operationId 盲目補發 |

**關鍵修正：查無 Guard 不等於 NO_EFFECT_PROVEN。**若原 request 尚未抵達、正在等待 OperationSlot，或已 rollback 而稍後有晚到重送，單純查無 Guard 不能證明此意圖永遠不會執行。Resolve 與 write 共用 OperationSlot 後：

1. 已有 terminal Guard：回傳其 OutcomeKnowledge／RetryDisposition。
2. 有 committed Guard：回傳 COMMITTED；若 Detail 已清除，仍可只回最小結果知識。
3. operation slot 取得後仍無 Guard：對 DB-only 命令回 `UNKNOWN + SAME_INTENT_SAFE`，允許同 operationId／同 digest 再次進入唯一 UC；不回 NO_EFFECT_PROVEN。晚到請求與重送仍由同一 slot 序列化，最多一個效果。
4. 若要永久終止一個尚無 Guard 的 operationId，必須有可驗證的明示 Close/Cancel intent 及 durable tombstone，確保之後任何晚到 request 都被拒絕。draft.1 沒有這個通用關閉契約，本輪不假稱已支援。
5. 跨 Storage 操作若 writer／object 尚未對帳，即使 DB 沒有 Post 也只能 UNKNOWN + WAIT_AND_RECONCILE；不能用 DB 查無資料宣稱整個工作沒有副作用。

#### 4.4 Guard／Detail 保存

- `OperationGuard` 最小保留 actorId、operationId、operationName、contractVersion、canonicalizationVersion、digest、originalScope、OutcomeKnowledge、TerminalReason、必要 generation/fence reference；不得含 token、uploadRef、照片 bytes 或可繞過權限的舊 payload。
- `OperationDetail` 保存最小 resultRef／提交時間／可安全回傳摘要；可按核可資料政策清理，但不能連帶刪除仍必要的 Replay Guard。
- 在沒有 server-enforced operation expiry、客戶端離線／重送上界與版本淘汰政策前，不設定任意固定 Guard TTL，也不宣稱某天後舊 operationId 不會再抵達。若未來需清理 Guard，須先建立服務端可驗證期限與舊版拒絕策略。
- Guard 的保留本身可能形成個人資料及成本責任；精確保存期限需 HGR-R02/R05 裁決。這不影響本輪先明確「Detail 可清、Replay Guard 不可無證據清」的架構分離。

#### 4.5 Resolve 的 scope 與披露

- Resolve 必須由同一可信 actor 查詢，使用原 operationId／originalOperation／originalScope；服務端用 Guard 的 originalScope 再比對，不接受 caller 改填新 epoch 或其他群。
- vNext 候選允許 active ProductAccount 查本人 operation 的 account-scoped minimal outcome，即使本人已退出原群；只回 OutcomeKnowledge、TerminalReason、RetryDisposition 及必要 operation identity，不回 GroupSummary、成員、Post、Media、Invite token 或 uploadRef。
- Account 已 terminated／AccessFence closed、actor 不符或查詢不可安全披露時，回 NONE／通用拒絕；不可用 Resolve 枚舉其他人的 operation。
- CreateGroup／AcceptInvite 等原 scope 未知的情況仍可作 actor-scoped status lookup；任何 GroupSummary 必須另行重新驗證現行資格。
- COMMITTED 後資源內容一律走 ListGroups／ListGroupPosts／GetPost／GetMedia 等合法讀取；Resolve 不恢復讀權。

### 5. G2｜憑據恢復與外部副作用

#### 5.1 Media／UploadAttempt

- `GetMediaUploadState` 是唯讀查詢：只回同一 Media 的 current generation、prepared/uploading/verified/attached/uncertain 狀態及必要時間；不回舊 bearer、storage key 或可轉傳 URL。
- `RecoverUpload` 是明示的新 recovery intent：輸入原 scope、mediaId、expectedGeneration、recovery operationId；若 current attempt verified 則不 rotate，可繼續 PublishPost；若 attached 則查原 PublishPost 結果；若憑據遺失／generation 已失效，CAS 建立同一 Media 的新 generation 與新 immutable key。
- 舊 generation 永遠不可 attach；晚到 bytes 可隔離但不可被 Post 引用。若 provider 不能證明 writer 已終止，不可宣稱舊物件已刪除，只能 quarantine／重掃。
- 查狀態不應自動 rotate；相同 recovery operationId/digest 最多建立一個 generation；再次替換須明示新意圖及當前 generation。

#### 5.2 Invitation credential

- `ListMyInvitations` 只回原邀請者目前可管理的 inviteId、generation、state、expiry 等最小資訊，不回 token。
- `ReplaceInviteCredential` 以 expectedGeneration CAS，同一 inviteId 新 generation；舊 token 原子失效，新 token 只在成功回應供應一次，不存一般 Guard／log。
- Accept 與 Replace 共用 Group／Invitation 序列化；Accept 先勝則不可替換已消耗邀請；Replace 先勝則舊 token 拒絕。
- 若新 token 回應遺失，Resolve 回傳替換已提交的結果知識；使用者可重新查狀態，再明示下一次 replacement。不得解密或重發舊 token，不得暗中建立第二 inviteId。

#### 5.3 Restore fence 與反復活

Restore 是跨資料來源恢復，不等同 operation retry：

1. 還原前／還原期間，服務進入 `RECOVERY_QUARANTINE`：停止受影響範圍的新寫入與新媒體引用，不以舊備份直接對外服務。
2. DB 與 Storage 各自確認 snapshot／PITR 時間、schema revision、object inventory／digest；另外取得位於兩者共同備份故障域之外的可信恢復證據水位，涵蓋至少 Account fence、Membership end／owner governance、Invitation consume/revoke/generation、Post withdrawal、Media tombstone／attempt generation 及 Replay Guard 的必要防重證據。
3. 將備份後的權利撤銷／防重事件補回，或建立等效單調 `recoveryEpoch`／fence 高水位；恢復後所有舊 session incarnation、cursor、resourceRef、uploadRef 及在途 client context 失效。
4. 對帳 Post↔Media attachment、current generation、object key/digest、撤回／清理 tombstone；孤件隔離，缺件不得以舊引用替代。
5. 若獨立證據不完整、無法確定是否有備份後撤權／提交，受影響 account/group/resource 保持 quarantine；若無法界定受影響範圍，維持全服務受限。不得從「備份裡沒有撤權紀錄」推論「沒有撤權」。
6. 僅在權威高水位、資料關係、合法可見集合與防重 guard 對帳完成後，才逐步恢復讀寫並重新簽發引用。

獨立恢復證據的儲存位置、寫入延遲、checkpoint 水位、RPO/RTO、供應商能力及實際演練尚未決定；本節定義 fail-closed 架構要求，不宣稱已完成災難復原方案實作。

### 6. G2｜Scope reset 與分頁契約

#### 6.1 五種 reset scope

| Scope | 觸發 | Consumer 最小處置 | 不可推論／不可做 |
|---|---|---|---|
| `account` | session／identity 不可信或 Product Account fence closed | 清該 account 的受控 session、projection、pending UI context；重新認證／顯示受控不可用 | 不清其他帳號；不推論產品資料已刪除 |
| `group` | 原 membership epoch 無效、effective Group 不可用或 dissolved | 清該 group／epoch 的 App projection、cursor、Widget 綁定快取；重新 ListGroups | 不揭露群不存在／解散／失權的具體原因；不影響其他群 |
| `resource` | 呼叫者已提供的 Post／Media ref 不可用、撤回或過期 | 移除該資源與其衍生媒體；必要時重新驗證 parent group | 不透露資源是否存在於他人群／作者 |
| `query` | cursor scope/query/sort/version mismatch、過期或 watermark 不可續接 | 丟棄該 cursor，從新 query 起點載入 | 不清整群、不把 query reset 當資格失效 |
| `credential` | invite token／uploadRef 過期、替換、撤銷或不可恢復 | 清除該憑據及相應 pending transfer/upload UI；依明示流程查詢或 replacement | 不清 group projection、不重建 Media／Invite、不重送舊 bearer |

`resetDirective` 只指定 consumer 已知的本機槽位與重新驗證方式，不披露拒絕原因。回應仍須綁 account incarnation、group/epoch、widget binding generation、query generation 及 requestId；不符的晚回應丟棄。OS 未排程 Widget 更新時，不能承諾立即清除裝置像素。

#### 6.2 兩種不同的分頁一致性

- **Chronological history（ListGroupPosts）：**按不可變發布序排序。候選使用同一 Group serialization transaction 內遞增的 `feedRevision`，Post 保存 `createdFeedRevision`；首頁取得 upperFeedRevision，後續頁只讀 `createdFeedRevision <= upperFeedRevision`，keyset 為 `(createdFeedRevision DESC, postId DESC)`。晚提交的新 Post 因 revision 較大，不插入舊 traversal；refresh 建立新 watermark。
- **Dynamic activity feed（GetActiveGroupFeed）：**未來留言／回饋可能改變舊 Post 排序。候選保存 `lastActivityRevision`，每次群內活動與 revision 同交易遞增；cursor 固定 upperFeedRevision 並按 `(lastActivityRevision DESC, postId DESC)`。活動更新可能令尚未讀到的項目移出當前 traversal，故採弱一致性、client 去重與 refresh，不宣稱完全 snapshot 或零遺漏。
- Cursor 為服務端簽章／完整性保護的 opaque continuation token，綁 `contractVersion`、actorId、account fence revision、groupId、membershipEpoch、query/filter/sort hash、page limit、watermark、last key、expiry 及 cursor key version。它不是授權憑證；每頁重新驗權及 hidden/withdrawn/media state。
- 不使用 OFFSET 作深頁穩定性基礎；不以一般 DB sequence（可能先分配、後提交逆序）冒充 commit watermark。`feedRevision` 需在 Group serialization transaction 中分配並隨同一交易提交。
- Hide／Withdraw／失權會使可見集合動態改變，允許當前 traversal 頁面變短或內容消失；不恢復已撤回內容。Cursor expiry／簽章錯誤／scope mismatch／sort version 變更只觸發 query reset。

### 7. G2｜vNext 差異與 Consumer 影響

#### 7.1 draft.1 保全

現行 `MVP-C01-draft.1` 為封閉 schema（`additionalProperties:false`），21 個 Request operation 及現有錯誤／enum 原樣保留。本節不改 draft.1，也不把新增欄位說成 optional 相容擴充。

#### 7.2 vNext 語意候選（名稱暫定，不是 draft.2）

| 候選介面／語意 | 主要責任 | Consumer 必須改變的行為 | 舊版處置 |
|---|---|---|---|
| ResolveOperation vNext | MOD-RECEIPT + 原 UC；OutcomeKnowledge／RetryDisposition／ResultDisclosure 分離 | 保留原 operationId／scope；理解 minimal outcome，不把 retry_same 當失敗或新意圖 | draft.1 保持原 ResolveResult，不可消費新 enum |
| `GetMediaUploadState` | MOD-MEDIA-PREP | 重啟後查 current generation／verified／attached；不保存舊 uploadRef | draft.1 無此 query，保守重新開始流程或受控拒絕 |
| `RecoverUpload` | MOD-MEDIA-PREP + RECEIPT | 區分查狀態、generation replacement、bytes upload、PublishPost | draft.1 不可假裝支援 |
| `ListGroupMembers` | MOD-GROUP-MEM + AUTHZ | 只在合法同群作用域取得最小成員摘要 | 不建立全域好友／聯絡人目錄 |
| `ListMyTransferProposals` | MOD-GROUP-GOV + AUTHZ | 主動查詢本人相關 pending proposal，不依賴通知 | draft.1 不可假裝支援 |
| `DeclineTransfer` | MOD-GROUP-GOV | 目標本人拒絕，與 owner `CancelTransfer` 分離 | 不可將 CancelTransfer 改義 |
| `ListMyInvitations` | MOD-GROUP-INV | 換機後查本人可管理邀請，不回 bearer | 不回放 CreateInvite token |
| `ReplaceInviteCredential` | MOD-GROUP-INV + RECEIPT | expectedGeneration CAS；同 inviteId 新 generation；舊 token 失效 | draft.1 CreateInvite 重試語意不變 |
| Scope reset envelope | MOD-SYNC-STATE／API | 依 account/group/resource/query/credential 清正確槽位 | draft.1 `NOT_AVAILABLE`／`UNAUTHENTICATED`／SyncGroupState 原義不變 |
| Cursor semantics | MOD-PROJ-QUERY | 保存 query-bound opaque cursor，每頁重驗權；區分 history/activity | 舊版 opaque cursor 不可套用新保證 |

#### 7.3 版本與相容

1. draft.1 永遠按原 schema／fixtures 解讀；vNext 使用獨立封閉 schema、operation catalog、錯誤／reset、cursor 及 fixtures。
2. Provider 可在核可後明確並行支援 draft.1 與 vNext；每次 request 只使用一個版本，回應版本一致；未知版本拒絕，不自動降級或改變權利。
3. 新舊 adapter 共用同一領域 UC、權威資料及交易規則；adapter 只轉換 wire，不複製授權／資料表／業務邏輯。
4. vNext schema、operation 名稱、錯誤／reset、cursor、consumer parser 及舊新矩陣完成後，仍需前後端實際雙向消費驗收，承接 T16 C35/C37；只通過 JSON Schema 不等於相容。
5. 最低支援版本、淘汰時間、客戶端更新窗口及正式版本號待 HGR-R04/R06 裁決，不在本輪指定。

### 8. 跨層反例與驗收矩陣（設計義務，非產品實測）

| ID | 情境 | 必須成立的結果 | 來源／後續證據 |
|---|---|---|---|
| G12-R3-V01 | JWT 尚有效但產品 Account fence 已 closed | 新 API／媒體請求拒絕；不以 JWT 有效覆蓋產品 fence | Auth + API + DB |
| G12-R3-V02 | logout／token expiry／provider 暫時不可用 | 不觸發永久帳號終止或 owner succession | Auth/session 整合 |
| G12-R3-V03 | 外部 Auth user deletion event 到達但無產品刪帳裁決 | 只依已核可信事件政策處理身份 fence；不自動刪產品資料／群組 | 事件驗證及 HGR-R02 |
| G12-R3-V04 | owner fence 與 member command/read 競爭 | 依 Account lock 線性化；fence commit 後新群操作 fail closed | PostgreSQL 多連線 |
| G12-R3-V05 | Resolve 先取得 operation slot，原 write 晚到 | Resolve 不回 NO_EFFECT_PROVEN；同 operationId 後續至多一效果 | Guard／OperationSlot 競爭測試 |
| G12-R3-V06 | 同 opId 同 digest 並發、異 digest 重放 | 同意圖至多一效果；異意圖 CONFLICT | DB unique／transaction race |
| G12-R3-V07 | Detail 已清、Guard 保留 | 不重做效果；可回最小結果知識或 UNKNOWN | Guard retention／replay test |
| G12-R3-V08 | commit 成功、回應遺失、actor 隨後離群 | 回 COMMITTED + MINIMAL_ACTOR_ONLY；不回舊 payload | vNext provider + Android |
| G12-R3-V09 | `retry_same` 與 `NO_EFFECT_PROVEN` 混用 | parser／state machine 分開處理 retry disposition 與 outcome fact | vNext fixtures／consumer |
| G12-R3-V10 | PrepareMedia／uploadRef 遺失，舊 writer 晚到 | 新 generation 同 Media；舊 attempt 永不可 attach | 真 Storage writer/fence |
| G12-R3-V11 | invite Accept 與 ReplaceCredential 競爭 | 只有一 generation 可消耗；舊 token 永不復活 | DB + provider/consumer |
| G12-R3-V12 | credential reset | 只清憑據／pending work，不清整個 group projection | vNext + App/Widget |
| G12-R3-V13 | history cursor 跨 account／epoch／query replay | 只 query reset；不誤清其他群 | vNext fixtures + Android |
| G12-R3-V14 | dynamic activity 在分頁中更新 | 依弱一致性規則可移出當前 traversal；refresh 後重新出現；不宣稱 snapshot | provider/consumer test |
| G12-R3-V15 | Widget rebind／App switch 後舊回應晚到 | account/group/epoch/binding/query generation 不符即拒絕 | Android／Glance 真機 |
| G12-R3-V16 | DB restore 落後於 fence／撤回／Replay Guard | quarantine；獨立水位補回；證據不完整則受影響範圍不恢復 | 隔離環境 DB+Storage restore |
| G12-R3-V17 | restore 後舊 cursor、resourceRef、uploadRef 再使用 | recoveryEpoch 不匹配，拒絕舊引用並重建合法投影 | Restore + API + Storage |
| G12-R3-V18 | owner permanent loss policy 尚未共同核可 | 群一般操作停用；不擅自選人、解散或刪作品 | HGR-R02 + security tests |

### 9. R3 收束與仍未完成的責任

**C10-G1：架構設計候選已達可審查深度。**權威層次、Account／Identity／Session 分離、可信事件與 fence、effective Group、唯一鎖序、參與者集合重驗、交易線性化點及撤權邊界已形成整合候選。仍待共同權利政策及真實 DB/Auth/RLS/Storage 驗證，不代表安全驗收完成。

**C10-G2：交換與恢復候選已達可審查深度。**結果知識／重試許可／披露分離、operation slot 競爭、Guard／Detail 保存、Upload／Invite generation recovery、五種 scope reset、history/activity cursor 分離、restore quarantine 及 vNext consumer 影響已形成可審查契約。仍待完整 vNext schema、共同契約裁決及 T16 C35/C37 雙向消費，不代表 draft.1 已升版。

| 尚未完成項 | 性質 | 何時處置 |
|---|---|---|
| owner 永久失效接任、無候選處置、離群作者撤回、刪帳與保存政策 | 共同產品／權利 | HGR-R02 必須裁決必要權利；不由架構自行決定 |
| vNext operation 名稱、欄位、錯誤／reset envelope、cursor wire、版本支援窗口 | 共同交換契約 | HGR-R04；之後 T16 C35/C37 真正雙向消費 |
| 果子前端實際受領、狀態 UI、Widget reset／刷新行為 | 前端責任 | HGR-R03／SE-X04；不跨讀寫私人研究 |
| PostgreSQL lock／constraint、RLS、Auth event／session、Storage writer fence、restore ledger | 真實技術證據 | 正式工程獲授權後於隔離環境驗證；不得使用正式／共用 DB |
| Guard 保存期、媒體期限、RPO/RTO、成本、撤權殘餘窗口 | 產品政策／運行量測 | HGR-R02/R05/R06 分別核可；數值不可由研究假設冒充實測 |

**整體界線：**R3 完成的是 G1/G2 的架構候選深化及 NSD 原位整合，不是 HGR-01 通過、T16 C35/C37 結案、vNext 發布、真實安全驗收或產品工程啟動。HGR-01 維持 OPEN；C10-G5 尚未完成。既有 Task/Check、權重、依賴、共同基準、T15 暫停、T14/T18/T19 原狀態不變。

## C10-G3／G4｜業務及運行架構 R1（2026-12-13，現行候選索引）
本次承接 G1/G2 R3，沿 SE-01 §4.1/4.2 專業流程及 v3.5.3 research-r3/cost-r3。G3/G4 的最新規格分別原位維護於 SAD R6 §3.2–3.3、SDD+DDS R5 §6.4、ICD R5 §3.2、OPS R4 §15、V&V R5 §10；NSD 僅保存父問題的整合裁決、來源與接續，不複製完整資料字典／契約權威。

| 問題 | 當前候選裁決及有效來源 | 仍未完成／影響 |
|---|---|---|
| G3-01 小窩/應用 | SAD §3.2：小窩是作用域，Post/Mood 獨立，Activity 經 UC 消費 Post，工程能力按需共享 | 不強制通用作品、逐窩外掛、聊天；DM 個人方向待共同裁決 |
| G3-02 心情與歷史 | SDD+DDS §6.4：個人 MoodRecord、群互動、最小群貢獻事實分離；推薦在合法參與期形成、離群凍結，退出後修改不回寫；日曆合法歷史觀看≠貢獻 | PolicyDay、分享例外、當時資格證據、同日進退與刪帳/撤回政策、具體 contribution 提交點尚待裁決；凍結不永久保留 |
| G3-03 活動／回饋 | SDD+DDS §6.4、ICD §3.2：活動參與槽+Post 原子提交，推薦撤回保留槽；回饋以 parent/actor 唯一、revision 控制、Emoji 調序、原圖不變；普通生活集不混活動 | 發起/重發/結束後互動、成員牆/Widget 納入、容量、觸發排序及舊留言遷移待裁決；不改 draft.1 |
| G3-04 偏好／回顧 | SAD §3.2、SDD+DDS §6.4：逐窩本人偏好，離群 dormant，重入不默認投遞；回顧合法可重建投影 | 事件、預設、重入、統計窗待定；小窩綜合回顧延期；無全域公開牆 |
| G4-01 內部契約 | ICD §3.2：INT-01～12 差異承接 G1/G2 slot、fence、trusted actor、scoped transaction、reset、結果知識；只一個 UC 交易主控 | 真 PG/SDK/Storage/Android 及完整 vNext schema/consumer 尚待 |
| G4-02 運行架構 | SAD §3.3、OPS §15：單一模組化 API，Kotlin/Compose/Glance + 本地優先 Supabase/PostgreSQL；分環境/角色，release manifest、相容遷移 | CL-01 優先比較非採用；hosting、語言、金鑰、實際環境、成本及渠道待授權/實證 |
| G4-03 安全恢復 | OPS §15：獨立不可回退證據水位、quarantine、資料/物件對帳及 recoveryEpoch；證據缺口不能恢復；不假設普通雙寫原子 | 真實故障域、commit 水位/事件來源、RPO/RTO、撤權窗口及操作責任待驗；不承諾實際恢復效果 |

**父問題充分性：**G3/G4 已形成可供 G5 消費的第一輪具體候選，而非正式共同採用、產品實作或完整 HGR 就緒。V&V §10 設計 15 個局部反例，未執行產品測試。既有 G1/G2 R3 仍為最新候選，SAD/SDD/ICD 尚非完整 R3 同步；G5 必須核對差異與唯一審查版、48 REQ/既有矩陣、前端/權利/交換選項、NSD graph v11 之歷史限制。無需重做已充分的 G1/G2；原共同 R1、F001、draft.1、正式義務、HGR-01 OPEN、T15 暫停保持。


## 2026-12-13｜C10-G5 R1 全域架構整合候選
G5 已形成八份工作文件 Manifest R8、NSD graph R12（225 nodes/580 edges/48 REQ）、Matrix R4、33 operation wire R1 及 Preparation R5。候選修正 UC 交易主責、四維結果、作者離群控制與刪帳 fence、G3 業務責任、環境恢復；39 候選情境映射 34 REQ，原證據欄位不變。176 形狀案例（68 accept/108 reject）通過，舊 schema 拒絕全部合法候選 envelope；graph 結構及原架構/收斂/演進/review 檢查通過，不證真實產品行為。
HGR-01 OPEN，候選材料可閱讀；共同範圍、權利、DC 選擇、前後端實際消費、F001 完整畫板/舊雙人 wire、真實平台與安全恢復仍有界限。既有共同基準、draft.1、F001、全部 Task/Check、Target、Mode、權重及暫停安排不變。不得由 AI 放行 HGR 或實作；舊 HTML/DOT 為歷史投影。不重開已充分候選，下一步依實際人工閱讀及必要補充。

現行原位設計以 SAD R7 §12、SDD+DDS R6 §11、ICD R6 §8、UI R5 §13、OPS R5 §16、V&V R6 §11 為 G5 候選；舊 NSD view v11、AR/LA 歷史切片不代表新版。
