# Nooki｜HGR-01 一次性人工大審查準備 R5

> HGR-01 OPEN / REVIEW_CANDIDATE_PREPARED_WITH_LIMITATIONS；RESEARCH_ONLY。非共同採用、非實作授權。R4 保留歷史；本文件為現行整合入口。共同 NCK-20261210-R1、F001-DRAWING-v0.8 十項義務、draft.1 21 操作均保留。此為單次審查材料，不增 Review Gate。

## 1. 唯一候選快照與審查順序
以 [Manifest R8](document-set-manifest-R8.md) 的八份文件及 companion pins 為準。G1/G2 R3、G3/G4 R1、G5 R1 的交叉責任與差異已整合到 SAD R7、SDD+DDS R6、ICD R6、UI R5、V&V R6、OPS R5、SRS R5；PRD R4 保持。Graph R12 225 nodes/580 edges，48 REQ；Matrix R4 保留原證據欄位、增候選追溯；19 筆歷史證據不提高。舊 HTML/DOT 與原 AR slices 為歷史投影，不據之判斷現行。33 操作 G5 wire R1 為獨立封閉形狀候選，非採用；176 合成形狀案例通過，不是產品語意或跨端實測。

| 原審查議題 | 直接閱讀與必要裁決 | 後續證據／可延後 |
|---|---|---|
| HGR-R01 範圍 | PRD R4、SRS R5；照片 App＋自願 Widget，F001 不因延期取消；G3 個人方向不擴首版 | 畫板／舊雙人 profile 完整 wire、遠期 G3 後續明確設計；若納入本次實作，先補契約 |
| HGR-R02 權利 | SAD §12、SDD+DDS §11、DC01/02/09；作者離群仍可依法管理本人作品、刪帳 fence、合格且自願接任、合法歷史 | 共同裁決作者入口、刪帳受限查詢與永久失效定義；真實 Auth/DB 驗證 |
| HGR-R03 介面 | UI §13：正常、取消、未知、失權、恢復、F001 作者入口、Widget 分離；DC05/08 | 雙方共同決定體驗；真實 Android、Widget、可及性，原始視覺資產高保真前固定 |
| HGR-R04 交換 | ICD §8，draft.1 與 wire R1 對照；12 新操作按實際需求選取，非必選全數；DC01–05/07/08 | T16 C35/C37 獨立前後端實際消費；adapter/transport 與最終 schema 待裁決；未決不發布 |
| HGR-R05 安全 | SAD §12、SDD+DDS §11、V&V §11；fence、唯一 UC、四維結果、媒體 generation、隔離恢復 | 真 PG 競爭、Storage 故障注入、Auth 信任事件、撤權窗口與獨立恢復證據 |
| HGR-R06 運行 | OPS §16：環境、簽署、遷移、復原、責任界線 | hosting、語言、預算、SLO/RPO/RTO 可依真實上線條件後決；安全角色及恢復責任不可省略 |
| HGR-R07 整體 | Manifest R8、Matrix R4、Evidence Register R1；記錄採用／保留／拒絕、影響責任、未決隔離、實作範圍 | 人工審查與實作授權分離；不因候選已保存自動派工 |

## 2. DC-01～10 共同裁決對照
以下推薦是 AI 設計候選，原 Docket R3 選項保留，不代表使用者決議。

| DC | 推薦及理由 | 替代與後果 |
|---|---|---|
| 01 | A：合法成員及本人提案查詢；不依賴通知 | B 通知-only 無獨立治理入口；C 取消移交須另證退出閉環 |
| 02 | B：明示 CAS replacement，舊憑據失效 | A 原 bearer 加密保留需額外威脅與留存裁決；C 重建邀請改變意圖 |
| 03 | B：新 attempt/key，封存舊 attempt，不覆寫 attached | A 同鍵須證不可覆寫及終止；C 重建發布需證舊意圖終止 |
| 04 | B：新版安全粒度，draft.1 保守重驗 | A 可保留舊版；C 全清不必要且不代表永久失權 |
| 05 | A：穩定 keyset＋上界、每頁重驗 | B snapshot 仍需撤權處理；C offset 易重漏 |
| 06 | A：獨立權利證據與 recovery fence | B 同點快照待供應商證實；C 只還原 DB 不充分 |
| 07 | B：有限 detail＋最小 Guard／可驗服務端期限 | A 完整永久留存有成本與隱私負擔；C 逾期當新操作有重放風險 |
| 08 | B：帳號／session incarnation／membership epoch／projection key 分離 | A 全清影響體驗；C groupId 不足以防跨帳或晚回應 |
| 09 | 保留既有 GJ-D03 個人方向 A 的合格自願條件；無人接受時推薦 B 受控非活躍 | C 只在有合法解散依據時選；永久失效不得推自暫時離線 |
| 10 | B：隔離＋獨立證據＋重驗及重建 | A 原樣 restore 可能復活權利；C 全員重入非默認 |

## 3. 不能隱藏的剩餘界線
作者 metadata/撤回不等於媒體讀取；刪帳狀態需受限可信身分（未驗安全則不用此入口）。候選 schema 只驗形狀，不證 transaction、密鑰、權利、領域一致性。未驗實際 provider、DB/Storage restore、Android、雙向 consumer；未完成 F001 畫板／舊雙人 profile 完整交換，G3 policy day/貢獻/偏好仍候選。共同範圍選擇可能要求補設計，不可宣稱 HGR 已通過。原 R4 §6 八項充分性要求中 1–7 已具材料與明示限制，但未實際由共同審查者確認閱讀充分性；第8具單一候選索引。保守維持 OPEN，準備狀態不冒稱已正式 READY_FOR_ONE_TIME_HUMAN_REVIEW_WITH_LIMITATIONS；可開始閱讀本卷宗及必要原件。一次人工審查可裁決、要求修正、延期，不能自動授權實作。
