# SRS｜Nooki 軟體需求規格
> Document ID: `SRS-NOOKI-001`
> Revision: `R5`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 軟體需求、業務規則及接受條件
> Decision Authority: SRS 是需求與業務規則的主要工程規格入口；不自行提升來源決策效力。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1
> Document Set: `NCK-DOCSET-R8-20261213`（工作文件快照，不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-13`

## 1. 範圍與需求用語
依 [PRD R4](PRD.md)；MVP 是照片 App＋自願 Widget 的完整閉環。需求識別延續 NSD。範圍 mvp/extension/exploration/deferred 分別為首版設計範圍/擴充/探索/延期，並非實作授權。共同方向 J、個人方向 P、設計候選 C；已核可 Feature 的特例仍有效，不被 P 或 C 覆蓋。表列為可審查工作規格；接受條件 AC-<需求尾碼> 是本輪設計驗收識別，不是既有 TEST 或實際產品測試；§5 的有限模型檢查只驗抽象規則。表內「J+P」「P+既有」「C+P」分開共同方向、個人方向、候選及已採用 Feature 義務；不將整列一律核可。

### 1.1 狀態維度及繼承義務

本文件舊欄位「範圍/效力」保留歷史 J/P/C 來源標記；它不能作為單一採用狀態。所有 48 項需求的 `Scope / Authority / Adoption / Evidence / Implementation Authorization` 已逐項拆分於 [Requirement Verification Matrix R2](../management/document-control-remediation-R1/requirement-verification-matrix-R2.csv)，定義以 [Engineering Control Register R2](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1 為準。Scope 不代表採用或實作許可；P 不等於共同採用；C 不等於正式契約。

`F001-DRAWING-v0.8` 的已核可繼承義務以獨立 `Inherited Obligation` 欄位管理。`REQ-TOOLS`、`REQ-DRAFT`、`REQ-ACCOUNT` 等雖列為 Extension，仍須保留 F001 對應義務；不得因目前 MVP 不包含完整畫板而標為永久 N/A。F001 舊雙人分享及舊 Widget 全來源選擇則依 T03 分別列為相容審查／已取代，不得自動恢復。

## 2. 通用業務及安全規則
帳號為可信身分，小窩為私人群組作用域，資格不是知道 ID 或持有邀請；已結束資格不得復活。具體授權以操作、資源、當前帳號及資格判定。個人隱藏、作者撤回、媒體過期、成員退出、群組解散、帳號刪除互不等同。伺服端停止後續合法讀取與客戶端可控資料清理、外部已取得副本分開。使用者意圖須固定作用域，切群不得改寫目的地。發布成功與現在可見、同步完成分開。所有遠期需求不提前擴張首版。

## 3. 功能與品質需求

### 3.1 身分、群組、治理與權利

| 需求 ID | 範圍/效力 | 觸發／作用域 | 規格（應達效果） | 接受條件（未實測） | 限制／未決及既有候選 | 來源能力／既有驗證 ID |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-AUTH | mvp / C | 每次需驗身分的操作 | 服務端從已認證會話確定帳號；不得接受冒用作者。 | AC-AUTH：缺有效 token 或冒用 actor 時拒絕；有效 token 對應可信 actor。 | 可信 actor；session 撤銷窗口待測 | CAP-AUTH, TEST-GROUP-E2E |
| REQ-GROUP | mvp / P | 登入後選擇／建立小窩或送出 | 可建立或加入群組；顯示當前群組並固定發布目的地。 | AC-GROUP：選 G1 後切 G2 不改已確認 G1 的意圖；只顯示合法群。 | 明確當前群，固定意圖 | CAP-GROUP, TEST-GROUP-E2E |
| REQ-GROUP-CREATE | mvp / C | 有效帳號建立新群組 | 建立有效群組並取得建立者的合法資格；唯一群主政策仍待共同確認。 | AC-GROUP-CREATE：成功同時取得群與初始資格；故障回滾時兩者皆不存在。 | 群與初始資格同交易；治理待共同確認 | CAP-GROUP, TEST-GROUP-E2E |
| REQ-INV | mvp / P | 產生／接受邀請 | 現任有權成員可產生一次性免審核邀請；已驗身分者明示接受後加入；邀請不授予讀取權。 | AC-INV：預覽不授權；同一有效一次性邀請兩個非成員競爭接受，最多一個成功（個人政策）。 | INV-D01；期限、撤銷及重取待共同確認。接受後至多一次有效資格。 | CAP-INV, TEST-INV, TEST-GROUP-E2E |
| REQ-GOV | mvp / P | 現任成員退出、交接或解散 | 成員可退出；唯一群主交接或確認解散為個人方向，永久失效細節未定。 | AC-GOV：非群主可退出；未接受交接不改角色；永久失效例外不得假稱已定。 | B1；永久失效政策及查詢待決 | CAP-GOV, TEST-GOV |
| REQ-LEAVE | mvp / P | 成員成功退出 | 退出後失去群組操作資格，不需同意；作者既有有效貼文不自動撤回。 | AC-LEAVE：新一般群組讀寫拒絕；退出前有效貼文不因此撤回。 | 離群立即拒新合法操作，不自動撤文 | CAP-GOV, TEST-GROUP-E2E |
| REQ-OWNER | mvp / P | 有效群組角色轉移（G-B 個人政策） | 個人 G-B：有效群唯一群主、主動移交須目標接受、群主不可普通退出，解散需明示確認。 | AC-OWNER：目標未接受，舊群主仍為唯一群主；接受後原子交換，世代不重用。 | GJ-D03 永久失效暫行隨機接任方向保留，合格及同意集合/無候選隔離是候選，未共同核可。 | CAP-OWNER, TEST-GROUP-E2E |
| REQ-HISTORY | mvp / P；既有 Feature 義務優先 | 現任成員查詢歷史 | 依現行合法資格取得有效歷史；完整有效歷史（含入群前）是 DW-D01 個人方向。 | AC-HISTORY：按有效政策 profile 回傳歷史；未入群者拒絕；撤回/本人隱藏不可復活；入群前 PHOTO 權利保留兩案。 | PHOTO 舊限制與 F001 完整有效歷史不同；共同裁決前不得合併。離群、撤回、隱藏、過期各自生效。 | CAP-HISTORY, TEST-HIST, TEST-RIGHTS-E2E |
| REQ-PRIVACY | mvp / P | 以別群或別帳號的 ID 讀受保護資源 | 群組隔離、自願退出、撤回與個人控制不同；不得承諾回收外部已下載資料。 | AC-PRIVACY：不回傳受保護資料；撤回後新讀拒絕；外部已下載副本不保證消除。 | 隔離與撤回；不可回收外部下載 | CAP-CONTROL, TEST-SYNC, TEST-RIGHTS-E2E |
| REQ-HIDE | mvp / P | 合法接收者隱藏貼文 | 只改本人可見狀態，跨裝置及重入保持；不得修改他人內容。 | AC-HIDE：A 隱藏後 A 其他裝置與重入仍不見；B 不受影響，原貼文狀態不變。 | 個人狀態跨世代；單一寫入 | CAP-HIDE, TEST-RIGHTS-E2E |
| REQ-WITHDRAW | mvp / P | 具撤回權之作者撤回 | 撤回停止受控讀取；不能保證回收外部已下載副本。 | AC-WITHDRAW：之後新受控媒體讀取拒絕；原作者也不得透過一般讀取復活內容。 | 停止受控讀，保留與清理政策分開 | CAP-WITHDRAW, TEST-RIGHTS-E2E |
| REQ-ACCOUNT | extension / C；既有 Feature 義務優先 | F001 刪帳或解散特殊權利情境 | 保留 F001 刪帳撤回本人全部作品、解散後作者專屬管理及原關係歷史等已核可義務；通用帳號刪除政策須與之相容。 | AC-ACCOUNT：刪帳完成後本人全部作品不可再讀，其他作者權利不被代撤；解散作者專屬權依原義務。 | 不得藉 Auth 刪除聲稱完整資料清理；離群作者撤回與特殊存取仍需裁決；非已完成。 | CAP-ACCOUNT, TEST-DRAW-E2E |
| REQ-SECURITY | mvp / C | 每次新的受控群組資源讀寫 | 貼文、留言、媒體、投影及作者檢視均驗當前資格。 | AC-SECURITY：無當前合法資格、資源錯群或已撤回時拒絕；舊回應不可重入顯示。 | 可信事實、每次新讀重驗、RLS 真實驗證 | CAP-CONTROL, TEST-RIGHTS-E2E |

### 3.2 內容、互動與媒體

| 需求 ID | 範圍/效力 | 觸發／作用域 | 規格（應達效果） | 接受條件（未實測） | 限制／未決及既有候選 | 來源能力／既有驗證 ID |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-PHOTO | mvp / J | 首版端到端分享 | Android 私人群組照片發布、觀看及自願 Widget 是首個完整交付方向。 | AC-PHOTO：A 在 G1 成功發布，合法 B 在 App 和自願 Widget 可觀看；G2 非成員不可讀。 | B2；真實媒體與交易待驗 | CAP-PHOTO, TEST-PHOTO, TEST-PHOTO-E2E |
| REQ-RELIABILITY | mvp / C+P（DM-D07，候選機制） | 提交、網路中斷或回應遺失 | P：已知失敗取消本次、不自動補發；未知不假稱成功或失敗（DM-D07）。C：只有可信提交結果才顯示已發布；只有可信無效果且不可晚提交才取消；未知只查核原意圖。 | AC-RELIABILITY：已提交丟回應只查原 op；缺回執不能取消；可信終止才取消，無自動新發。 | DM-D07 個人方向、B2 R2 候選；draft.1 無可信終止證明，retry_same 不等於可新發。低負擔回饋可排隊但須重新驗權。 | CAP-PHOTO, TEST-PHOTO-E2E |
| REQ-RETENTION | mvp / P | 合法媒體自然過期 | 合法生活紀錄與媒體生命週期分開；自然過期明確顯示不可讀；可依成本降質、保縮圖或清理，但不可復活撤回/失權內容。 | AC-RETENTION：合法紀錄依政策顯示不可讀媒體；撤回/失權不能透過縮圖復活。 | DM-D08；保留期限、媒體類型級距、縮圖政策未核可。 | CAP-RETENTION, TEST-RIGHTS-E2E |
| REQ-MEDIA | extension / J | 擴充媒體種類已核可且上線 | 允許照片／GIF／影片／畫作方向；實際媒體限制、錄音與分類未定。 | AC-MEDIA：合法支援種類能呈現；未核可種類不顯示假入口；具體限制待定。 | 類型、容量和限制未定 | CAP-VIDEO, TEST-DRAW-E2E |
| REQ-DRAW-POST | extension / P | 畫作發布功能上線 | 可創作並發布畫作貼文；目的群組明確。 | AC-DRAW-POST：畫作發布確認目的地，合法群觀看；未確認不宣稱發布。 | 專屬創作，沿發布契約 | CAP-DRAW-POST, TEST-DRAW-E2E |
| REQ-DRAW-REPLY | extension / P | 繪畫回覆功能上線 | 繪畫作父貼文的獨立回覆，非頂層貼文；遵父貼文權限。 | AC-DRAW-REPLY：繪畫回覆只依附合法父貼文，不成頂層貼文或聊天鏈。 | DM-D09 整合語意待核對 | CAP-DRAW-REPLY, TEST-DRAW-E2E |
| REQ-TOOLS | extension / J | 畫板功能上線 | 粉筆／實心／螢光；固定色、自由色、滴管；黑板、白板、白紙。 | AC-TOOLS：可選已列筆刷、顏色與畫布；細部視覺及操作由 UI 規格。 | 工具和畫布由前端設計 | CAP-TOOLS, TEST-DRAW-E2E |
| REQ-DRAFT | extension / P；既有 Feature 義務優先 | F001 專屬創作失敗／未知或重啟 | 保留 F001 已核可的帳號隔離、本機畫板草稿自動保存、恢復、成功清除、失敗/未知保護義務。 | AC-DRAFT：本帳草稿可恢復，其他帳不能讀；確認發布才清除；一般發布不據此自動補發。 | DM-D07 一般發布不建立通用草稿或自動補發；不取消專屬畫板創作義務。 | CAP-TOOLS, TEST-DRAW-E2E |
| REQ-COMMENT | extension / J+P（僅明示個人增量） | 已上線的生活集回饋 | J：留言依附父貼文，不設 Like 或獨立聊天。P（DM-D09）：每人一份可編輯回饋，多次表達整合，既有 Emoji 再點調序。 | AC-COMMENT：共同基準下留言有父貼文；P 候選同一人多次表達只一份，重點 Emoji 往右。 | 共同裁決待定；不得形成二層聊天或跨窩互動；並行、容量及元素 ID 待規格化。 | CAP-COMMENT, TEST-COMMENT-E2E |
| REQ-DECOR | extension / J | 合法已上線附加裝飾 | 共同方向允許媒體繪畫及 Emoji 補充；原作品、他人編輯和遮蔽規則需另定。 | AC-DECOR：附加層可與原內容區分；不得用裝飾繞過父貼文權利。 | 原圖/附加層與遮蔽權；待裁決 | CAP-DECOR, TEST-DRAW-E2E |
| REQ-DECOR-ACTOR | extension / P | 具互動權成員加註記 | 具該貼文互動權者含作者可附加塗鴉/Emoji；不得改寫原圖或恢復發布前遮蔽的內容。 | AC-DECOR-ACTOR：原發布內容不變；遮蔽顯示不恢復發布前已遮蔽資訊。 | DW-D02 個人方向；觀看者隱藏附加層與刪除不同；修改/移除權及可視偏好待定。 | CAP-DECOR, TEST-DRAW-E2E |

### 3.3 心情、活動、回顧與遠期

| 需求 ID | 範圍/效力 | 觸發／作用域 | 規格（應達效果） | 接受條件（未實測） | 限制／未決及既有候選 | 來源能力／既有驗證 ID |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-MOOD | extension / P | 個人日別心情及當前合法小窩 | 個人方向：獨立心情系統，每人每日一筆（表情及一段話，文字必填待定）；預設分享全部合法小窩，即時引用，群組互動彼此隔離。合法日曆可讀入群前後有效歷史。 | AC-MOOD：P 候選每人每天最多一筆；更新引用一致，G1 互動不進 G2；不把心情當貼文。 | DM-D01/02/04 取代個人 EX-D01 M1 貼文索引；共同 R1 貼文限定留言仍有效，心情互動待共同裁決。時區、補登、分享例外、刪除及貢獻規則待定。 | CAP-MOOD, TEST-DAILY-E2E |
| REQ-TOPIC | extension / P | P 候選有效 24h 活動 | 個人方向：每日主題即活動，24h 主題貼文集合，每人每活動一筆，自願參與，獨立分類不混一般生活集；無簽到。 | AC-TOPIC：同人同活動最多一筆參與內容，活動作品不混一般生活集；重發政策待定。 | DM-D05 取代個人 EX-D01 T1；發起權、撤回後重發、結束後留言、成員牆納入待定；非首版。 | CAP-TOPIC, TEST-DAILY-E2E |
| REQ-SUG | extension / J | 主題意見功能上線 | 提供主題意見／蒐集按鈕；提交流程與頻率未定。 | AC-SUG：存在可提交意見的入口；具體提交成功/失敗契約待定。 | 意見入口仍待產品確認 | CAP-TOPIC-SUG, TEST-DAILY-E2E |
| REQ-AUTHOR | extension / P | 現任成員檢視同窩成員牆 | 個人方向：成員牆只呈現當前小窩中特定現任成員的合法有效貼文；退出牆消失，重入重新驗權承接合法歷史。 | AC-AUTHOR：只回當前合法該成員作品；目標離群牆消失，重入重驗；非全域牆。 | DM-D03；歷史成員資料不授權、不建立全域公開個人牆；F001 作者專屬入口另保留。 | CAP-AUTHOR, TEST-DAILY-E2E |
| REQ-GAME | exploration / C | 探索 | 可考慮每週或成員發起；尚未定機制與固定週期。 | AC-GAME：無實作驗收義務；只保留未定範圍。 | 探索，無規格；不創造元件 | CAP-GAME |
| REQ-SPACE | deferred / J | 延期 | 概念一群一窩；不做個人或同群多窩，不列目前工程。 | AC-SPACE：首版不要求房間/空間；不因未實作判首版失敗。 | 延期，保留現有範圍 | CAP-SPACE |
| REQ-LIVE-DRAW | exploration / C | 探索 | 僅保留早期構想，不當現階段必做。 | AC-LIVE-DRAW：無實作驗收義務；不承諾即時共編。 | 探索，無現行義務 | CAP-LIVE-DRAW |

### 3.4 客戶端、同步、品質及維護

| 需求 ID | 範圍/效力 | 觸發／作用域 | 規格（應達效果） | 接受條件（未實測） | 限制／未決及既有候選 | 來源能力／既有驗證 ID |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-WIDGET | mvp / J+P（僅明示個人增量） | 本人自願綁定合法小窩 | J：自願 Widget 呈現有權小窩最近活動，非固定成員欄位。P（DM-D10）：無新資訊可保留合法舊畫面。 | AC-WIDGET：有更新可見最近活動；無新資訊合法舊投影可留；失權拒新讀；不保證立即刷新。 | 共同 R1 排序；失權/撤回例外，不能承諾立即更新或清除 OS 像素。 | CAP-WIDGET, TEST-WIDGET, TEST-WIDGET-E2E |
| REQ-WIDGET-SET | mvp / C | 本人配置 Widget | 使用者自行選擇是否安裝及群組，非全員固定欄位。 | AC-WIDGET-SET：App 切群不隱式修改 Widget 獨立選群；失權不得靠設定授權。 | 自主配置，跨機能力待驗 | CAP-WIDGET-SET, TEST-WIDGET-E2E |
| REQ-WIDGET-VIEW | mvp / C | Widget 空白／過期／已知失權 | 近期活動內容、空／過期／已知失權狀態；不承諾即時更新。 | AC-WIDGET-VIEW：已知失權停止受控呈現；空與過期可區分；OS 殘留單列實測。 | 空、過期、失權；時效不保證 | CAP-WIDGET-VIEW, TEST-WIDGET-E2E |
| REQ-SYNC | mvp / P | 同帳換機／重新登入 | 同帳號重新登入/換機後同步當前合法持久群組、內容與個人狀態；個人隱藏跨機、重入有效。 | AC-SYNC：重驗後恢復合法持久內容和個人狀態；不恢復失權/已清理媒體/未提交暫態。 | LP-D01/DM-D07；不恢復失權資料、清理原媒體或未提交暫態；OS Widget 位置不保證。 | CAP-SYNC, TEST-SYNC, TEST-RIGHTS-E2E, TEST-MVP-CONSUME |
| REQ-CACHE | mvp / P | 帳號或群資格失效、延遲回應 | 合法快取可用；已知失權不能再次呈現，恢復重新驗權。 | AC-CACHE：已知失權清除受控分區，舊世代回應拒絕，重入不沿用舊快取。 | 作用域失效與重入重驗 | CAP-LIFECYCLE, TEST-RIGHTS-E2E, TEST-MVP-CONSUME |
| REQ-UX | mvp / C | 切群、無內容、錯誤或失權 | 辨識目前群組，正常、空白、錯誤、失權狀態分離。 | AC-UX：當前群清楚；正常空白與錯誤可區分；未授權資料不顯示。 | 清楚群組與狀態，果子核對 | CAP-UX, TEST-PHOTO-E2E |
| REQ-SETTINGS | mvp / C | 使用帳號、群組與 Widget 設定 | 提供清楚的帳號/群組設定及自願 Widget 入口，基本可及。 | AC-SETTINGS：自願入口可達；設定不可授權內容；可及性具體判準待定。 | 逐窩通知及未讀偏好另見 REQ-PREF；不以設定授權內容。 | CAP-SETTINGS, TEST-QUALITY-UX |
| REQ-VALUE | mvp / P | 自願小群真實試用 | 不強迫每日登入或回覆；陪伴價值須真實試用，不以活躍度冒充。 | AC-VALUE：參與者能描述自然接觸的生活資訊並評估負擔；不可用活躍度代替。 | 低負擔；真實價值須 T14 實證 | CAP-NOOKI, TEST-VALUE-FIELD |
| REQ-SPEED | mvp / C | 代表裝置與網路、受控負載 | 不承諾即時；容量、更新延遲和成本目標待量測裁決。 | AC-SPEED：記錄延遲/容量/成本與更新；門檻未核定，不宣稱通過。 | 資源/延遲/成本未量測 | CAP-PRESENCE, TEST-QUALITY-RESOURCE |
| REQ-COMPAT | mvp / P | 前後端版本不相容 | 版本化介面、獨立工程建置；具體相容窗、版本協商未定。 | AC-COMPAT：拒絕不相容契約且不盲降級；相容窗待裁決。 | 版本/建置/遷移；正式窗口未定 | CAP-CLIENT, TEST-COMPAT-E2E |
| REQ-UPDATE | deferred / P | 延期的正式更新工程 | 固定入口和簽署連續性；正常更新不手動重裝，具體渠道未核可。 | AC-UPDATE：簽署與固定入口連續，正常更新保留資料；渠道和平台限制待定，非首版前置。 | 延後；簽署及相容窗口未決 | CAP-UPDATE, TEST-UPDATE-E2E |

### 3.5 最新方向的增量需求
以下六個 REQ 為既有工作稿新增識別；G5 R1 已同步入 graph R12，仍為個人方向候選，非共同核可。

| 需求 ID | 範圍/效力 | 觸發／作用域 | 規格（應達效果） | 接受條件（未實測） | 限制／未決及既有候選 | 來源 |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-MOOD-HISTORY | extension / P | P 候選情緒瓶／離群重入 | 個人及小窩情緒瓶；退出者已形成的群組貢獻保留，退出後不再參與，重入承接。歷史觀看與共同貢獻不同。 | AC-MOOD-HISTORY：退出前已形成的小窩貢獻保留，退出後無新貢獻；不可用歷史讀權推導貢獻。 | 同日進退、入群前統計、修改、撤回、時區及快照待定；禁止以全歷史觀看推導全歷史貢獻。 | DM-D04 |
| REQ-REVIEW | extension / P | P 候選應用回顧 | 各應用特化回顧及個人綜合回顧以合法資料形成；小窩綜合回顧延期。 | AC-REVIEW：應用及個人回顧僅消費合法資料；無小窩綜合回顧仍可有小窩情緒瓶。 | 回顧不得擴張權限或引入通用作品權威；統計窗及保存待定。 | DM-D06 |
| REQ-PREF | extension / P | P 候選本人設定兩個小窩 | 本人可設定逐小窩通知與未讀提示，含回饋不通知；設定不得由群主強制或授予讀取權。 | AC-PREF：G1 允許通知、G2 禁止可同時成立；群主不可改本人設定；換機依法恢復。 | 兩窩不同偏好；跨機合法設定恢復；重入承接、事件集合、預設及兩類偏好關係待定。 | DM-D10 |
| REQ-FEED-ACTIVITY | extension / P | P 候選生活集獲新回饋 | 生活集新貼文置頂；舊貼文獲新回饋後升至最前，原發布時間不變；不混活動集合。 | AC-FEED-ACTIVITY：P1 較 P2 舊，P1 新回饋後先於 P2，P1 原時間不變；活動仍獨立。 | P1 舊於 P2，P1 新回饋後排前；無實質變更、刪除及並列分頁待定；共同 Widget 排序不變。 | DM-D11 |
| REQ-FEEDBACK-DELIVERY | extension / P | P 候選回饋離線／恢復連線 | 低負擔回饋可待連線自動送出，與一般貼文發布分離；不虛報成功、不繞過權限。 | AC-FEEDBACK-DELIVERY：有權可自動送出；失權或父貼文撤回不送、不冒稱成功。 | 待送時失權或父貼文撤回須停止；同回饋跨機衝突待設計。 | DM-D07/09 |
| REQ-APPLICATION-BOUNDARY | extension / P | P 候選獨立應用演進 | 各應用依自身語意維護規則；全域統一提供功能，自願參與，不設逐窩外掛或強制通用作品。 | AC-APPLICATION-BOUNDARY：移除心情的某種表達不迫使生活集失效；無逐窩啟用平台。 | 移除心情某項表達能力不得迫使生活集失效；活動按實際需要依貼文。 | DM-D01/02/06 |

## 4. 首版端到端接受條件（設計規格，未執行）
| 情境 | 預期可觀察結果 |
|---|---|
| 首次登入、建窩、邀請加入 | 建立者取得合法資格；未接受邀請者不能讀；重複接受不建立第二資格 |
| 發布與觀看 | 指定 G1，成功後只在合法 G1 可取得；G2、無資格、舊世代拒絕；Widget 自願選群 |
| 回應遺失 | 原 op 查核，不重複發布；終止證明缺失仍待確認；不能用 UI 清除判定服務端無效果 |
| 退出、重入、撤回 | 退出停止新群組讀寫；重入新資格，個人隱藏保留；撤回不能以快取或媒體直取復活 |
| 媒體自然過期 | 依政策保留合法紀錄，清楚標示媒體不可用；不承諾外部已下載資料撤回 |
| 換機、Widget 失權 | 重驗後恢復持久合法資料與設定；已知失權清理受控資料，已渲染像素需實機量測 |
| 版本不相容 | 不消費錯誤版本；不偷偷降級；部署相容窗及復原後撤權待驗 |
| 真實價值 | 自願小群可自然感知日常，不把發文量當陪伴結果 |

## 5. 標準模型、業務約束與可驗證規格
以下圖形及約束是 R2 的具體工作規格；共同權威仍依 §1。用例圖只描述使用者可觀察目的，領域模型只描述語意關聯。局部名稱不構成資料表或新增部署。

### SRS-V01｜角色與首版用例
**關注點：** 界定首版各角色與可觀察的操作，不描述 UI 路徑或實作呼叫  **版本：** R2 工作候選。 **表達：** UML 用例風格的角色關聯圖（非完整 UML metamodel）；無箭頭實線=角色參與；角色可由同一帳號兼任，不宣稱 UML 角色泛化；局部 UC 識別只用於本圖。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SRS-V01)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"ACT-M" [label="一般成員\n[ACT-M]", shape=box, fillcolor="#f8fafc"];
"ACT-O" [label="群主（G-B 個人政策）\n[ACT-O]", shape=box, fillcolor="#f8fafc"];
"ACT-A" [label="內容作者\n[ACT-A]", shape=box, fillcolor="#f8fafc"];
"ACT-W" [label="自願 Widget 使用者\n[ACT-W]", shape=box, fillcolor="#f8fafc"];
"UC-AUTH" [label="登入\nREQ-AUTH", shape=ellipse, fillcolor="#e0efff"];
"UC-REL" [label="建窩／接受邀請\nREQ-GROUP / REQ-INV", shape=ellipse, fillcolor="#e0efff"];
"UC-PUB" [label="發布照片\nREQ-PHOTO / REQ-RELIABILITY", shape=ellipse, fillcolor="#e0efff"];
"UC-VIEW" [label="合法觀看／本人隱藏\nREQ-HISTORY / REQ-HIDE", shape=ellipse, fillcolor="#e0efff"];
"UC-LEAVE" [label="退出\nREQ-LEAVE", shape=ellipse, fillcolor="#e0efff"];
"UC-GOV" [label="移交／解散\nREQ-OWNER / REQ-GOV", shape=ellipse, fillcolor="#e0efff"];
"UC-WITHDRAW" [label="撤回本人貼文\nREQ-WITHDRAW", shape=ellipse, fillcolor="#e0efff"];
"UC-WIDGET" [label="選群／桌面觀看\nREQ-WIDGET", shape=ellipse, fillcolor="#e0efff"];
subgraph cluster_0 { style="rounded,dashed"; color="#94a3b8"; fontname="Noto Sans CJK TC"; label="Nooki 首版用例"; "UC-AUTH"; "UC-REL"; "UC-PUB"; "UC-VIEW"; "UC-LEAVE"; "UC-GOV"; "UC-WITHDRAW"; "UC-WIDGET"; }
"ACT-M" -> "UC-AUTH" [label="association", dir=none];
"ACT-M" -> "UC-REL" [label="association", dir=none];
"ACT-M" -> "UC-PUB" [label="association", dir=none];
"ACT-M" -> "UC-VIEW" [label="association", dir=none];
"ACT-M" -> "UC-LEAVE" [label="association", dir=none];
"ACT-O" -> "UC-GOV" [label="association", dir=none];
"ACT-A" -> "UC-WITHDRAW" [label="association", dir=none];
"ACT-W" -> "UC-WIDGET" [label="association", dir=none];
}
```

</details>

### SRS-V02｜首版概念領域模型
**關注點：** 明示群組、資格、貼文、媒體及隱藏的關係，非物理 schema  **版本：** R2 工作候選。 **表達：** ER 概念關聯圖（數字基數）；無方向關聯；標籤左/右基數對應 DOT source/target，媒體未附著時無貼文，已發布首版照片有一個邏輯媒體 ID（bytes 可過期）；基數不等於當前授權；完整鍵/欄位由 DDS。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SRS-V02)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"DATA-ACCOUNT" [label="帳號\n[DATA-ACCOUNT]", shape=box, fillcolor="#e0efff"];
"DATA-GROUP" [label="小窩\n[DATA-GROUP]", shape=box, fillcolor="#e0efff"];
"DATA-MEMBER" [label="成員資格\n歷史 epoch\n[DATA-MEMBER]", shape=box, fillcolor="#e0efff"];
"DATA-POST" [label="貼文\n[DATA-POST]", shape=box, fillcolor="#e0efff"];
"DATA-MEDIA" [label="媒體\n[DATA-MEDIA]", shape=box, fillcolor="#e0efff"];
"DATA-STATE" [label="本人隱藏狀態\n[DATA-STATE]", shape=box, fillcolor="#e0efff"];
"DATA-INV" [label="邀請\n[DATA-INV]", shape=box, fillcolor="#e0efff"];
"DATA-ACCOUNT" -> "DATA-MEMBER" [label="1 : 0..*｜取得", dir=none];
"DATA-GROUP" -> "DATA-MEMBER" [label="1 : 0..*｜包含", dir=none];
"DATA-ACCOUNT" -> "DATA-POST" [label="1 : 0..*｜作者", dir=none];
"DATA-GROUP" -> "DATA-POST" [label="1 : 0..*｜歸屬", dir=none];
"DATA-POST" -> "DATA-MEDIA" [label="0..1 : 1｜首版照片附著", dir=none];
"DATA-ACCOUNT" -> "DATA-STATE" [label="1 : 0..*｜本人", dir=none];
"DATA-POST" -> "DATA-STATE" [label="1 : 0..*｜隱藏目標", dir=none];
"DATA-GROUP" -> "DATA-INV" [label="1 : 0..*｜目標", dir=none];
}
```

</details>

### SRS-V03｜擴充領域關係
**關注點：** 個人心情與群組貼文分開；活動消費貼文，不構建通用作品模型  **版本：** R2 工作候選。 **表達：** ER 概念關聯圖（個人方向候選）；數字基數為候選概念；projection 是衍生而非持久關聯。活動與群歸屬、跨群分享及互動細節待共同裁決；MoodRecord 等局部名稱非新正式 DATA ID。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#SRS-V03)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=LR, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"DATA-ACCOUNT" [label="帳號\n[DATA-ACCOUNT]", shape=box, fillcolor="#e0efff"];
"DATA-GROUP" [label="小窩\n[DATA-GROUP]", shape=box, fillcolor="#e0efff"];
"DATA-POST" [label="貼文\n[DATA-POST]", shape=box, fillcolor="#e0efff"];
"MoodRecord" [label="每日心情\n個人權威", shape=box, fillcolor="#dcfce7"];
"MoodInteraction" [label="群組心情互動\n獨立責任", shape=box, fillcolor="#dcfce7"];
"Activity" [label="24h 活動", shape=box, fillcolor="#dcfce7"];
"Feedback" [label="生活集回饋\n每人一份候選", shape=box, fillcolor="#dcfce7"];
"MoodCalendar" [label="日曆\n衍生檢視", shape=box, fillcolor="#f1f5f9"];
"DATA-ACCOUNT" -> "MoodRecord" [label="1 : 0..*｜每人每日≤1", dir=none];
"MoodRecord" -> "MoodInteraction" [label="1 : 0..*｜參照", dir=none];
"DATA-GROUP" -> "MoodInteraction" [label="1 : 0..*｜分窩", dir=none];
"DATA-GROUP" -> "Activity" [label="1 : 0..*｜群內活動候選", dir=none];
"Activity" -> "DATA-POST" [label="0..1 : 0..*｜主題分類候選", dir=none];
"DATA-POST" -> "Feedback" [label="1 : 0..*｜父貼文", dir=none];
"DATA-ACCOUNT" -> "Feedback" [label="1 : 0..*｜作者", dir=none];
"MoodRecord" -> "MoodCalendar" [label="projection｜合法引用", style=dashed];
}
```

</details>

### 5.4 可核對的形式化業務規則
記號：card(S) 為集合元素數；a/b=帳號，g=小窩，e=資格世代，p=貼文，m=媒體或依上下文成員記錄，d=日別，t=活動，op=固定操作識別；∀/⇒/∧/¬/≤/□/⇏ 分別表示全稱、蘊含、合取、否定、上限、後續始終、不蘊含。Current 表示未終止的資料列；EffectiveGroup、ActiveAccount、PolicyAllows 是待 DDS/SDD/ICD 精確實現的可信事實/政策函式。此為型別域與數學述詞規格，不宣稱 OCL/TLA+ 語法或全域形式證明。所有 P 規則均僅依適用個人政策，未改共同基準。

| 規則 ID | 需求引用 | 作用域 | 邏輯述詞／約束 | 限制／效力 |
|---|---|---|---|---|
| BR-01 | REQ-SECURITY, REQ-LEAVE | 普通群組新讀寫 | AllowGroup(a,g,e,p) ⇒ ActiveAccount(a) ∧ EffectiveGroup(g) ∧ CurrentMembership(a,g,e) ∧ Scope(p)=g ∧ PolicyAllows(a,p) | 群組一般操作；不取消 F001 作者專屬入口 |
| BR-02 | REQ-GROUP-CREATE, REQ-INV | 資格唯一性 | ∀a,g: card({m : m.account=a ∧ m.group=g ∧ m.endedAt=null}) ≤ 1 | 不宣稱 PostgreSQL 已實現 |
| BR-03 | REQ-OWNER | 唯一群主（P） | EffectiveGroup(g) ⇒ card({m : Current(m,g) ∧ m.role=owner ∧ ActiveAccount(m.account)})=1 | 永久失效政策待裁決；有效群與 persisted state 分開 |
| BR-04 | REQ-LEAVE, REQ-CACHE | 資格世代 | Ended(a,g,e) ⇒ ¬CurrentMembership(a,g,e)；Rejoin(a,g) ⇒ e_new ≠ all prior e | 舊資格不授權；角色移交不必換 epoch |
| BR-05 | REQ-HIDE, REQ-SYNC | 本人隱藏 | HiddenKey=(accountId,groupId,postId)；Hide(a,p) ⇒ Post_after(p)=Post_before(p) ∧ ∀b≠a: Hidden_after(b,p)=Hidden_before(b,p) | 個人方向；鍵不含 epoch |
| BR-06 | REQ-WITHDRAW, REQ-SECURITY | 撤回與新讀 | Withdrawn(p) ⇒ ¬AllowNewOrdinaryContentRead(a,p)；AllowNewMediaRead(a,p,m) ⇒ AllowPostRead(a,p) ∧ AttachedTo(m,p) ∧ MediaReadable(m) | 自然過期與撤回不同；作者特殊管理及已開始 bytes 另處理 |
| BR-07 | REQ-RELIABILITY | 結果認知（P/C） | ShownCommitted ⇒ TrustedCommittedEvidence ∧ ScopeValid；ShownCancelled ⇒ TrustedTerminalNoEffect；NewReplacementAllowed ⇒ TrustedTerminalNoEffect | 缺回執、timeout、retry_same 均非終止證明；僅同一原意圖，不限制使用者正常新貼文 |
| BR-08 | REQ-RELIABILITY, REQ-PHOTO | 效果唯一性 | ∀a,op: card(CommittedPostEffects(a,op)) ≤ 1；TerminalNoEffect(op) ⇒ □¬LaterCommit(op) | □ 表示其後始終；終止 fence/回執保留尚未設計完成 |
| BR-09 | REQ-MOOD | 每日心情（P） | ∀a,d: card(MoodRecord(a,d)) ≤ 1；MoodInteraction(g1,record) 不可作 g2 的互動資料 | d=尚待政策定義的日別；不決定時區及歷史保留 |
| BR-10 | REQ-TOPIC | 活動（P） | ∀a,t: card(CurrentParticipation(a,t))≤1；ActivityPost(p) ⇒ ¬OrdinaryLifeFeed(p) | 24h；撤回後重發政策未決，不以此限定永久一筆 |
| BR-11 | REQ-COMMENT, REQ-DECOR-ACTOR | 回饋（P） | ∀a,p: card(CurrentFeedback(a,p))≤1；Decorate(a,p) ⇒ OriginalContent_after(p)=OriginalContent_before(p) | 共同 J 仍為父貼文依附；P 尚未共同裁決 |
| BR-12 | REQ-FEED-ACTIVITY | 排序（P） | AcceptedNewFeedback(p) ⇒ createdAt_after(p)=createdAt_before(p) ∧ activityOrder_after(p)>activityOrder_before(p) | 嚴格排序序列候選；並列/刪除/無實質變更待定 |
| BR-13 | REQ-FEEDBACK-DELIVERY | 離線回饋（P） | SendQueuedFeedback(a,p,e) ⇒ CurrentMembership(a,group(p),e) ∧ PolicyAllows(a,p) ∧ ¬Withdrawn(p) | 提交前再次驗權；跨裝置併發待設計 |
| BR-14 | REQ-CACHE, REQ-SYNC, REQ-WIDGET | 回應消費 | AcceptResponse(r,c) ⇒ account(r)=account(c) ∧ sessionGeneration(r)=sessionGeneration(c) ∧ scope(r)=scope(c) ∧ epoch(r)=epoch(c) ∧ queryGeneration(r)=queryGeneration(c) | 只適用對應群組投影；Widget 獨立 context；OS 已渲染像素不在述詞內 |
| BR-15 | REQ-PREF, REQ-REVIEW, REQ-MOOD-HISTORY | 偏好及衍生資料（P） | WritePreference(actor,owner,g) ⇒ actor=owner；ReadProjection(a,x) ⇒ AuthorizedInputs(a,x)；HistoryReadRight(a,g,d) ⇏ ContributionEligibility(a,g,d) | 設定只由本人控制（群主也可為本人），情緒瓶貢獻政策未決 |
### 5.5 發布結果決策表（BR-07/08；DM-D07、B2 R2）
按上到下優先順序，輸入 E=原操作可信效果證據（C 已提交 / N 無效果且不可晚提交 / U 未知），V=原作用域仍有效。可見性拒絕不更改歷史效果；N 需可信 fence，不是「沒有找到」。

| 規則 | V | E | 使用者可見結果 | 允許同意圖替代新 op | 系統處置 |
|---|---|---|---|---|---|
| DR-01 | false | 任意 | Unavailable | 否 | 丟棄失權回應；不披露舊效果 |
| DR-02 | true | C | Committed | 否 | 依當前權限呈現結果 |
| DR-03 | true | N | Cancelled | 由本人明示 | 不自動補發；不可晚提交 |
| DR-04 | true | U | Unknown | 否 | 查核原 op；retry_same 不改證據 |

所有 case 為規格，有限抽象檢查見 §8；非 wire enum 新增。服務端能否提供 N 仍是 G2 缺口。

## 6. 共用基準差異與未決
須共同裁決：完整有效歷史與 PHOTO 舊政策、F001 雙人與作者特例、心情互動非貼文例外、活動與回饋新語意、生活集排序、通知設定；首版前須收斂必要權利、邀請治理及發布結果。架構可獨立推進，不把未決假裝已核可。數值品質門檻（效能、成本、保留、Widget 更新與撤權時間、相容窗）缺實測，後續 V&V/OPS 形成可測判準。

## 7. 下游與來源
[SAD](SAD.md) 配置責任；SDD+DDS、ICD、UI、V&V、OPS 均已建立為現行工程入口，版本由本文件集 R3 固定。各文件仍是 WORKING_DRAFT，並非已共同採用。現階段消費 [NSD](nsd/NSD.md) LA-C04～10、[MVP Contract](nsd/mvp-contract.md) draft.1、[B1](nsd/b1-membership-governance.md)、[B2](nsd/b2-photo-publication.md)（含 R2），保留原契約不變。來源 [product](product.md) v17、[photo](photo.md) v4、[drawing](drawing.md) v6、[experience](experience.md) v14、[model](nsd/nsd-model.json) v11。既有 TEST ID 是追溯，不是測試通過。

## 8. R2 規格一致性及有限模型證據（2026-12-12）
本輪檢查 48 個需求 ID 唯一且都有 PRD 能力引用及 SAD 責任列（探索/延期可明示無分派，偏好等仍有缺責）；48 條 AC 是設計驗收規格，**不是已通過測試**。15 條 BR 為精確述詞/不變量；未全部可執行。實際執行 DR 表 2×3=6 種輸入全覆蓋；BR-01 6 筆正反例、BR-02/09/10/11 各 2 筆唯一性抽象正反例；皆符合預期。BR-07/08 重跑 SE-RC01 R6 的既有 Python 有限狀態檢查（15 states/27 transitions、4 述詞無反例、5 個 mutation 被偵測）。未重新設計可信 N fence，未模擬第二次真發布；非資料庫或 Android 實測。其他 BR 僅有邏輯規格與人工對照，後續 SDD/DDS/ICD/V&V 仍須消費。


## 9. F001 繼承義務與需求映射

F001 v0.8 曾核可需求、驗收邊界、技術方向及驗證責任，但沒有實作或測試證據。以下只列目前仍需承接的義務，不把舊 Feature 的每一項歷史行為全部恢復為現行產品功能。

| F001 obligation | SRS requirement | 本文件必須保留的規格責任 | 採用／相容狀態 |
|---|---|---|---|
| F001-OBL-01 畫板工具 | REQ-TOOLS | 自由繪製、工具、色彩、畫布、橡皮擦、復原／重做 | 已核可 Feature 義務；Extension 範圍不取消 |
| F001-OBL-02 私有草稿 | REQ-DRAFT | 本機自動保存、恢復、帳號隔離、成功清除、失敗／未知保護 | 已核可 Feature 義務；不得泛化成所有一般貼文草稿 |
| F001-OBL-03 目標確認與唯一發布 | REQ-DRAW-POST、REQ-RELIABILITY | 明確目標、單一邏輯效果、原操作查核與防重複 | 群組畫作依 T03；舊雙人目標另行相容審查 |
| F001-OBL-04 作者撤回 | REQ-WITHDRAW | 作者撤回後停止所有新的受控內容讀取 | 已核可 Feature 義務 |
| F001-OBL-05 作者專屬管理 | REQ-ACCOUNT | 離群／解散後只可由作者本人入口管理自己的有效作品 | 保留窄權限；不等於群組成員牆或一般歷史讀取 |
| F001-OBL-06 刪帳撤回 | REQ-ACCOUNT、REQ-DRAFT | 刪帳撤回該帳號全部作品，不能影響其他作者；草稿不可恢復 | 已核可 Feature 義務；技術清理與可見性分開 |
| F001-OBL-07 群組轉交／解散 | REQ-GOV、REQ-OWNER、REQ-ACCOUNT | 接任須接受；解散後普通群組歷史關閉；作者自有內容權利分離 | 與 T02/T03 整合；細節仍需設計 |
| F001-OBL-08 舊雙人分享 | REQ-DRAW-POST（相容追溯） | 保留舊 Feature 與新產品基準差異供正式相容裁決 | 待相容裁決；目前不得實作獨立雙人分享 |
| F001-OBL-09 完整有效歷史 | REQ-HISTORY | 歷史可讀性須按明確權限 profile 測試 | DW-D01 為產品負責人方向；共同確認待完成 |
| F001-OBL-10 舊 Widget 全來源選擇 | REQ-WIDGET（歷史追溯） | 不把舊選源模式重新帶回現行群組 Widget | 已由 T03 取代 |

48 項需求的唯一追溯列、設計配置、測試設計、證據與 N/A 理由見管理矩陣；V&V 測試設計不得以縮寫取代完整需求 ID。

## C10-G5 R1 追溯註記
48 項 REQ 與其接受條件、Scope、共同 R1、F001-OBL-01～10 內容不改；Matrix R4 對齊原位設計與候選驗證。G5 wire R1 中作者控制/刪帳候選只細化 REQ-ACCOUNT、REQ-WITHDRAW、REQ-DRAFT 的安全交換與實現責任，不自動擴首版或取消延後 Feature。必要權利決策於 HGR-R02/R04；遠期 G3 PolicyDay、貢獻形成點、撤回/重入、活動/回饋、偏好仍屬未共同採用候選。具體候選責任由 SAD R7 §12、SDD+DDS R6 §11、ICD R6 §8 維護；本 SRS 不引入新 REQ/AC。
