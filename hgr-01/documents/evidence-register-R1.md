# Nooki｜Evidence Register R1（F-07）

> Register ID: `NCK-EVIDENCE-R1-20261212`  
> Revision: `R1`  
> Status: `AUDIT_REGISTER`（證據盤點與追溯原件；不是產品驗收或共同採用）  
> Governing document set: `NCK-DOCSET-R4-20261212`  
> Prepared: `2026-12-12`  
> F-07: `CLOSED_FOR_REGISTER_COMPLETENESS_WITH_LIMITATIONS`  
> HGR-01: `NOT_READY`（F-06 仍阻止進入一次性人工大審查）  
> Implementation authorization: `RESEARCH_ONLY`

## 1. 目的與效力

本登錄冊把 HGR-01 準備材料、V&V §6、Requirement Verification Matrix R3、NSD 0.3 graph、SRS／SDD 及既有研究記錄中可辨識的模型、原型、consumer 與設計研究，整理為可定位、可追溯的 Evidence Record。

本登錄冊不重新執行歷史測試；交叉查核時修正 Matrix R2 的 EV-R6-TERM current/candidate 重複標記，形成 Matrix R3；不把文件摘要提升為原始輸出，不把有限模型、合成 fixture、SQLite 原型或設計研究描述成 PostgreSQL、Auth/RLS、Storage、Android、Widget、正式雲端或產品驗收。凡歷史資料沒有記錄的欄位，一律保留 `UNKNOWN`、`NOT_RECORDED` 或 `NOT_APPLICABLE`，不依目前環境或程式推測補填。

**本輪共整理 19 筆唯一 Evidence Record。** `EV-PROT-01` 與 NSD graph 的 `EV-MVP-P01` 是同一 MVP-P01 原型證據的兩個既有識別，已合併為一筆，不重複計數。其他跨文件重複引用亦以同一筆原件交叉指向，不重複累計測試數。

## 2. Evidence Record 欄位契約

每筆記錄均使用以下欄位：

| 欄位 | 意義 |
|---|---|
| Evidence ID / Alias | 唯一記錄 ID；既有別名只作交叉引用，不另計一筆 |
| Class / Status | `OBSERVED`、`REPORTED_ONLY`、`MODEL_ONLY`、`DESIGN_ONLY` 或 `CANDIDATE_ONLY` |
| Requirement / Test / Review refs | 真正有來源支持的需求、測試、BR、NSD graph 或 HGR 議題；沒有直接映射時明示 |
| Source revision / commit | 執行當時版本若未綁定，明示 `NOT_RECORDED`；現行讀回版本另列 |
| Source / model digest | 區分「執行記錄明示的 digest」與「本次讀回計算的保存快照 digest」；後者不能倒推證明執行當時使用相同原件 |
| Environment | 僅記錄來源明示的語言、執行時、資料庫與套件版本 |
| Input / setup | 實際輸入、資料性質、隔離方式與執行設定 |
| Expected oracle | 測試或模型當時明示的預期結果；設計研究沒有 oracle 時標 `NOT_APPLICABLE` |
| Observed result | 原始記錄可支持的結果；未保留 stdout 時標示為報告結果 |
| Logs / artifacts | 可定位原件與 digest；沒有保存的輸出明示 `NOT_RECORDED` |
| Date | 實際記錄日期；只有文件日期時不冒稱精確執行時間 |
| Limitations | 證據可支持與不能支持的範圍 |
| Reviewer | 歷史 reviewer 未記錄時明示 `NOT_RECORDED` |

### 2.1 證據分類

- `OBSERVED`：來源保留可讀的實際輸出或執行結果；仍須遵守其環境與範圍限制。
- `REPORTED_ONLY`：原始研究文件記載執行結果，但沒有獨立原始 stdout／完整執行封存。
- `MODEL_ONLY`：有限狀態、合成資料或抽象模型結果，不等於實際服務或產品整合。
- `DESIGN_ONLY`：設計／架構研究原件，不存在可宣稱通過的執行測試。
- `CANDIDATE_ONLY`：只支持尚未共同採用的候選語意或未來契約版本。

`PASS` 只代表該記錄所列 oracle 在該次有限範圍內符合預期；不等於整體需求通過、產品接受、共同採用或正式發布。

## 3. 證據總覽

| Evidence ID | 既有別名／來源 | 類別 | 已記錄結果 | 主要追溯 |
|---|---|---|---|---|
| `EV-PROT-01` | `EV-MVP-P01`、MVP-P01 | OBSERVED / component | 66/66 assertions；80/80 HTTP JSON exchanges；21/21 operations；Node 80/80 實際回應 | `REQ-PHOTO`、`TEST-MVP-P01` |
| `EV-MVP-EXCHANGE` | MVP-C01 C07 | OBSERVED / synthetic | Python、Node 各 67/67 fixtures | `TEST-MVP-EXCHANGE` |
| `EV-MVP-CONSUME` | MVP-D01 E01 | OBSERVED / synthetic | 28/28 response-consumption oracle | `TEST-MVP-CONSUME`、`REQ-CACHE`、`REQ-SYNC` |
| `EV-B1-MODEL` | B1 governance model | MODEL_ONLY | 22/22 bounded checks | `REQ-GOV`、`REQ-OWNER` |
| `EV-B2-MODEL` | B2 publication model | MODEL_ONLY | 21/21 model checks | `REQ-RELIABILITY` |
| `EV-R6-TERM` | SDD-V02 terminal-fence model | CANDIDATE_ONLY / MODEL_ONLY | 32 個長度 5 的 write/seal 序列；unsafe late-write mutation 被偵測 | `REQ-RELIABILITY`、`VV-OP-003`（candidate） |
| `EV-R6-BR07-08` | SE-RC01 R6-E | MODEL_ONLY / CANDIDATE_ONLY | 15 states、27 transitions、4 predicates、5/5 mutations | SRS `BR-07/08`、`REQ-RELIABILITY` |
| `EV-UI-RESEARCH` | experience / HGR-03 frontend | DESIGN_ONLY | 使用旅程與 UI 候選有文件記錄 | `REQ-UX`、HGR-R03 |
| `EV-OPS-DESIGN` | release / HGR-04 quality-cloud | DESIGN_ONLY | 更新、環境與雲端營運候選有文件記錄 | HGR-R06 |
| `EV-02` | BC-02-draft.1 | REPORTED_ONLY / synthetic | 17/17 PASS | `TEST-WIDGET`、`TEST-SYNC` |
| `EV-05` | BC-05 | REPORTED_ONLY / synthetic SQLite | 256/256 PASS | `TEST-PHOTO` |
| `EV-06` | BC-06 | REPORTED_ONLY / synthetic SQLite | 98/98 PASS | `TEST-INV` |
| `EV-07` | BC-07 | REPORTED_ONLY / synthetic SQLite | 59/59 PASS | `TEST-GOV` |
| `EV-08` | BC-08 | REPORTED_ONLY / synthetic SQLite | 56/56 PASS | `TEST-HIST` |
| `EV-PG01-MODEL` | PG-01 | OBSERVED / MODEL_ONLY | 13/13 unit tests；38 reachable states；83 transitions | HGR-R05；候選資料／交易設計 |
| `EV-BC01-SEMANTIC` | BC-01 | REPORTED_ONLY / synthetic | 38/38 assertions | BC-01 語意模型 |
| `EV-BC03-EXCHANGE` | BC-03-draft.1 | REPORTED_ONLY / synthetic cross-language | 40/40 PASS | HGR-R04；候選交換模型 |
| `EV-BC04-PUBLISH` | BC-04 | REPORTED_ONLY / sequential model | 21/21 assertions | `REQ-PHOTO`、`REQ-RELIABILITY` 候選 |
| `EV-01` | architecture evolution / NSD structural review | REPORTED_ONLY / design-structure | 11/11 EV checks；另記載 14/14 convergence、12/12 architecture、30/30 model、28/28 consumption | HGR-R06、HGR-R07 |

## 4. 詳細 Evidence Records

### EV-PROT-01｜MVP-P01 本地 HTTP／SQLite 原型

- **Alias：** NSD graph `EV-MVP-P01`；兩者指向同一 MVP-P01 原型，不另計數。
- **Class / status：** `OBSERVED`、component prototype、研究候選。
- **Requirement / Test refs：** Matrix R3 `REQ-PHOTO`；NSD graph `TEST-MVP-P01`。V&V 的 21 操作與原型測試不等同全部 V&V test-design IDs 已執行。
- **Source revision / commit：** `prototype.md` 日期 2026-12-11；Git commit `NOT_RECORDED`。執行當時的 source commit／所有來源 digest 未與該次執行封存綁定。
- **Current preserved source snapshots：**
  - `/Nooki/knowledge/nsd/prototype.md` — SHA-256 `8433bd91a0efac68755e105a6c48ce8be2aaed4b846eba1b9369528b2e1589eb`（current preserved snapshot；execution-time binding NOT_RECORDED）
  - `/Nooki/knowledge/nsd/service.py` — `6506481e604adb2e61fa93d6181890448abc1ffda81b7f4954479c89650a343b`。
  - `/Nooki/knowledge/nsd/test_service.py` — `bc676e0e20a1772a8ee510d733ca69e651adaafd65887b4d083ffff8ba2e98bc`。
  - `/Nooki/knowledge/nsd/test-results.txt` — `4072c20441083b2b3067ead3d4ff688d1af75e775e018260040c57dc39e7153a`。
  - Supporting consumer / fixtures: `mvp-consumer.mjs` `d8bf8c8246b531633dff7398fef790b4b2661f3055993824121cb9a79d526d52`；`mvp-check.py` `b754a7ec735765a3344c4589aa7992c385c305d176ab941f9b3f47a963c26552`。
- **Build / model digest：** 上列為本輪重新讀回計算的保存快照；不得倒推為執行當時 digest。Execution-time digest binding `NOT_RECORDED`。
- **Environment：** Python 3.13.5；SQLite 3.46.1；Pillow 12.3.0；jsonschema 4.26.0；Node.js v22.16.0。
- **Input / setup：** 虛構帳號 a/b/c、程式生成 PNG、127.0.0.1 loopback HTTP、臨時 SQLite DB、固定測試 bearer；DB 隨測試清除。不是正式登入或公開服務。
- **Expected oracle：** 21 個 MVP-C01-draft.1 operations 的 request/response schema 與語意；本地 binary adapter、媒體讀取、縮圖、錯誤、重啟與故障注入均按 prototype.md 的測試條件判定。
- **Observed result：** 66/66 assertions；80 次完整 HTTP JSON exchanges 由 Python 與 Node 各 80/80 判別；21/21 operations 有成功回應；另有 binary upload/download、thumbnail、HTTP response drop、SQL trigger fault injection 與 restart。舊 fixture Node consumer 67/67，與 `EV-MVP-EXCHANGE` 共用該 fixture 測試，不重複計數。
- **Logs / artifacts：** `test-results.txt` 為已保存 stdout；prototype.md 記錄環境與測試範圍。
- **Date：** 2026-12-11。
- **Limitations：** 僅本地 Python/SQLite loopback；不是 PostgreSQL、RLS、正式 Auth、跨服務 Storage、Android、Glance Widget、雲端或正式部署證據。兩種競爭測試不代表廣泛壓測。
- **Reviewer：** 歷史 reviewer `NOT_RECORDED`；本輪僅做來源讀回與欄位整理，非獨立重驗。

### EV-MVP-EXCHANGE｜MVP-C01-draft.1 Python／Node fixture consumer

- **Class / status：** `OBSERVED`、synthetic contract consumer；契約仍為工作候選，非共同採用 API。
- **Requirement / Test refs：** NSD graph `TEST-MVP-EXCHANGE`；不直接代表 21 個 operation 的真實 server integration。
- **Source revision / commit：** `MVP-C01-draft.1`（2026-12-11）；Git commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/nsd/mvp-contract.md` SHA-256 `24fc5e8e9f2ed4744cbf7b73e44f3fdc301334d5b4df6162b2a973e8bd281f19`；`mvp-contract.schema.json` `8bffa2e360c583c753e8658b070d5802758fdc48cc9c9455b28d1a0fe39275ed`；`mvp-operations.json` `bc0613339be3078ced6a3fcf6e175180220911b1ad2ab0e628a5dddcf8e113cc`；`mvp-fixtures.json` `66dacc47481ace9941c6ecad3f387337cb3cbd50dd70d95c9c69c14faf831104`；`mvp-check.py` `b754a7ec735765a3344c4589aa7992c385c305d176ab941f9b3f47a963c26552`；`mvp-consumer.mjs` `d8bf8c8246b531633dff7398fef790b4b2661f3055993824121cb9a79d526d52`。
- **Execution-time source digest binding：** NSD graph 保存上述 consumer/checker digest；是否與當次 stdout 封存一一綁定 `NOT_RECORDED`。
- **Environment：** Python 與 Node；C07 未記錄精確版本，故版本為 `NOT_RECORDED`。jsonschema==4.26.0 為指定依賴。
- **Input / setup：** 67 fixtures（21 個基本正例及 46 個錯誤、變異與特殊結果）；Python Draft 2020-12 validator 與 Node 有限 schema 子集消費同一 fixtures。
- **Expected oracle：** 21 個 operation 的正例與錯誤／作用域／版本／排序／重複／未知提交案例應符合契約預期。
- **Observed result：** Python 67/67、Node 67/67；只支持合成交換及 consumer 判別。
- **Logs / artifacts：** C07 重現說明、schema、operation catalog、fixtures、兩個 consumer 原件；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** Node consumer 不是通用 JSON Schema 引擎；fixtures 不是服務端輸出；不證明授權、交易、網路、Android 或 UI。與 EV-PROT-01 的 67/67 fixture 結果有重疊，不可相加。
- **Reviewer：** `NOT_RECORDED`。

### EV-MVP-CONSUME｜NSD response-consumption oracle

- **Class / status：** `OBSERVED`、synthetic、candidate。
- **Requirement / Test refs：** NSD graph `TEST-MVP-CONSUME`；graph edges 指向 `REQ-CACHE`、`REQ-SYNC`；Matrix R3 未直接引用此 Evidence ID。
- **Source revision / commit：** MVP-D01 r1／NSD v0.3 candidate（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/nsd/mvp-design.md` SHA-256 `7e0ddbcd3b6e8c880d9aaef53b44feefc95bddcbdd012faf21aa8f17cede82f6`；`nsd-check.py` current snapshot `1a2fb02e4019934b3de6c851025b8bc9ed0cc79e97e6f25c48c8f6e400984b8c`；NSD graph 記錄 `mvp_selftest` function digest `ed17cf671a828331a625354dbbeefc2c7b1760d9e5312ae7cf8d4b8385ff3216`。
- **Environment：** Python 3.13.5。
- **Input / setup：** 固定合成 response 資料；測試合法／失效會話、帳號、群組、世代、request、刷新、未知版本、跨群／重複資料、互斥 envelope、錯誤、未知提交 pending 與 malformed payload。
- **Expected oracle：** 依 response scope、版本、request context、狀態及錯誤分類決定 accept/discard/clear/reconcile。
- **Observed result：** 28/28 response-consumption oracle PASS。
- **Logs / artifacts：** MVP-D01 E01 有執行日期、命令、範圍與結果；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 不實際清理快取、不連接 DB、Auth、RLS、HTTP、SDK、Android 或 Widget；不能當作產品整合。
- **Reviewer：** `NOT_RECORDED`。

### EV-B1-MODEL｜B1 membership governance bounded model

- **Class / status：** `MODEL_ONLY`；來源有明示執行 digest。
- **Requirement / Test refs：** Matrix R3 `REQ-GOV`、`REQ-OWNER`；B1 bounded governance scenarios。
- **Source revision / commit：** B1 research source dated 2026-12-11；明確 revision / commit `NOT_RECORDED`。
- **Source artifacts：** `b1-governance-model.py` execution-reported SHA-256 `27fe334f1e7fc7bd9fd383ae525c53dc3f9bdb262634eacdda5dd4cf2a2f5256`；current preserved B1 report `/Nooki/knowledge/nsd/b1-membership-governance.md` SHA-256 `c55361a22582aa71b6f32136fdef7d4b4e85a18725aee713f1ed3b6ca89eb9ed`。程式 digest 與本輪讀回程式一致。
- **Environment：** Python；精確版本與作業環境 `NOT_RECORDED`。
- **Input / setup：** 有界治理狀態、合格／願意接任候選、競爭序列及邊界情境；非真實使用者或服務。
- **Expected oracle：** 7 組競爭各兩個序列化順序，加 8 個情境，守衛與狀態轉移符合預期。
- **Observed result：** 22/22 PASS。
- **Logs / artifacts：** B1 report §7 記錄執行命令、script digest 與結果；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 有限抽象；不驗真實並行、SQL/Auth/Storage/Android、永久失效自助入口或隨機接任分布；不代表治理政策共同核可。
- **Reviewer：** `NOT_RECORDED`。

### EV-B2-MODEL｜B2 photo publication bounded model

- **Class / status：** `MODEL_ONLY`。
- **Requirement / Test refs：** Matrix R3 `REQ-RELIABILITY`；B2 publication scenarios。
- **Source revision / commit：** B2 Revision 2（2026-12-12）；commit `NOT_RECORDED`。
- **Source artifacts：** `b2-publication-model.py` execution-reported SHA-256 `51d80ab0c0f0a50304f4538455d2b70d0691d8512b29f47dc9272205f9d5af4a`；current preserved B2 report `/Nooki/knowledge/nsd/b2-photo-publication.md` SHA-256 `c7c7b0ab571f6225ff1381f5465ce293d84305bd76cf149ab2a1938c26c2997b`。程式 digest 與本輪讀回程式一致。
- **Environment：** Python；精確版本與作業環境 `NOT_RECORDED`。
- **Input / setup：** 19 個 test groups，含兩個競爭各兩個序列化順序；抽象媒體發布／狀態語意。
- **Expected oracle：** 每組模型條件符合 B2 的狀態／互斥效果預期。
- **Observed result：** 21/21 PASS。
- **Logs / artifacts：** B2 report 記錄執行命令、script digest 與結果；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11（原研究記錄）；文件 Revision 2 為 2026-12-12。
- **Limitations：** 非 SQL、Android、Storage、真實服務或跨服務原子性證據；不代表媒體政策已共同採用。
- **Reviewer：** `NOT_RECORDED`。

### EV-R6-TERM｜SDD-V02 write/seal terminal-fence candidate

- **Class / status：** `CANDIDATE_ONLY`、`MODEL_ONLY`。
- **Requirement / Test refs：** Matrix R3 `REQ-RELIABILITY` 的 `candidate_evidenced_by`；V&V `VV-OP-003`（candidate only）；SDD-V02 §4.2。
- **Source revision / commit：** 現行可讀來源為 SDD+DDS R3；執行當時來源 revision / commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/SDD-DDS.md` current snapshot SHA-256 `f364c56cf5109e5014efac289f7a01fa6d0bd982bfba4d3bccb749db3ec274b1`；§4.2 Python code block digest（本輪保存快照）`18d13ff83420f42d6c019d834e3b80d53433efcb8a9ad20706cd8e2eeb8f5fe3`（760 bytes）。
- **Environment：** Python，精確版本 `NOT_RECORDED`；無服務／資料庫。
- **Input / setup：** 對 `write`／`seal` 做長度 5 的全組合序列；另以 unsafe late-write mutation 檢查反例。
- **Expected oracle：** seal 成功後不得再提交；已提交與 sealed-no-effect 終態互斥；晚到 write 不得使終態復活。
- **Observed result：** 文件報告 32 個序列均符合抽象不變量；unsafe late-write mutation 被偵測。獨立執行輸出未保存。
- **Logs / artifacts：** 可重現 Python 程式內嵌 SDD+DDS R3 §4.2；stdout／獨立 result file `NOT_RECORDED`。
- **Date：** 文件日期 2026-12-12；精確執行時間 `NOT_RECORDED`。
- **Limitations：** 只是假設單鍵原子 fence 的抽象候選；不模擬真正交易鎖、雙連線、備份復原、過期或遠端 writer；`MVP-C01-draft.1` 沒有 seal／terminal-fence operation，不得當作 draft.1 驗收。
- **Reviewer：** `NOT_RECORDED`。

### EV-R6-BR07-08｜SE-RC01 R6-E reliability finite-state model

- **Class / status：** `MODEL_ONLY`；設計研究證據，不是產品測試。
- **Requirement / Test refs：** SRS R4 §8 的 `BR-07/08`；`REQ-RELIABILITY`；SE-RC01 R6-E。
- **Source revision / commit：** SE-01 Definition `Nooki.SE-01@4`；執行當時 commit / exact source revision `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/management/software-engineering.md` current Library source snapshot SHA-256 `8e833d4e98f44e80139aacfd9d1266a0c8691df10b0ae700819cb1dfc5e57f5a`；R6-E Python code block digest `34661c349e77bce2b3d234c7596ba11a06cab9cf6442eb5a2f9372a25a3054d9`（3771 bytes）；SRS R4 records 15 states / 27 transitions result.
- **Environment：** Python 3 + Graphviz `dot`；精確版本、OS 與執行環境 `NOT_RECORDED`。
- **Input / setup：** 有限抽象 state `(server, client, valid, sent, replacement)`；server A/C/N、client 狀態、有效作用域；不模擬 provider internals。
- **Expected oracle：** 4 項述詞無反例；5 個 mutation 均能產生反例；圖形投影邊數與 SVG edge 數一致。
- **Observed result：** 15 reachable states、27 transitions、4 predicates 無反例、5/5 mutations detected；11 個 SVG edges 核對；文件另記 PNG 人工視覺走查。
- **Logs / artifacts：** 可重現程式內嵌 SE-01 §8.11 R6-E；SVG／PNG 曾生成與檢查，但目前沒有獨立保存路徑或 digest；stdout `NOT_RECORDED`。
- **Date：** 2026-12-12（研究文件日期）；精確執行時間 `NOT_RECORDED`。
- **Limitations：** 不等於 PostgreSQL 線性化、durable fence、真實 Auth、Storage、客戶端實作或正式 OCL/UML/ISO 合規；只模擬舊資格失效，不模擬真實重新加入 epoch。
- **Reviewer：** `NOT_RECORDED`。

### EV-UI-RESEARCH｜體驗旅程與前端候選設計研究

- **Class / status：** `DESIGN_ONLY`。
- **Requirement / Test refs：** Matrix R3 `REQ-UX`；HGR-R03；不對應已執行 usability/device test。
- **Source revision / commit：** `experience.md`／`hgr-frontend.md` 2026-12-11 candidate；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/experience.md` SHA-256 `23a3886606a6f866b61fe3b9544bcc545773a679ff7bdfaef613793fe40bc79c`；`/Nooki/knowledge/nsd/hgr-frontend.md` SHA-256 `7f4540e9d3677d456fd13f7abfbe1ef0f8f4d8164243f3ee1d8bfd208adafdf6`。
- **Environment / build digest：** `NOT_APPLICABLE`（設計文件，沒有執行 build）。
- **Input / setup：** 既有產品方向、使用旅程、NSD／AR-02 候選與 UI 責任來源。
- **Expected oracle：** 設計研究能呈現旅程、狀態、錯誤、失權、Widget 與前端責任候選；不以文件存在本身當作使用者驗證。
- **Observed result：** 旅程與前端候選有文件記錄；沒有觀察到實際使用者或裝置測試結果。
- **Logs / artifacts：** 上述兩份設計文件；執行 log `NOT_APPLICABLE`。
- **Date：** 2026-12-11。
- **Limitations：** 非 usability study、Android/Widget 真機證據、共同 UI 核可或完整 F-06 畫面／狀態模型。
- **Reviewer：** `NOT_RECORDED`。

### EV-OPS-DESIGN｜發布與品質／雲端營運候選

- **Class / status：** `DESIGN_ONLY`。
- **Requirement / Test refs：** HGR-R06；OPS R3；無已執行 deployment / restore test ID。
- **Source revision / commit：** `release.md`、`hgr-quality-cloud.md` dated 2026-12-11 candidate；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/release.md` SHA-256 `0e331cb1f995725de0597d4a8e80ca415df8b4b4923da5916e99fcc7a86624da`；`/Nooki/knowledge/nsd/hgr-quality-cloud.md` SHA-256 `1311f4198384d1b26944e9a2a4fb2ba7d6b95b5d562f02583f2ea3fa7368fb88`。
- **Environment / build digest：** `NOT_APPLICABLE`（設計研究，未部署）。
- **Input / setup：** Android update channels、local/shared/staging/production、quality scenarios、backup/recovery and cloud candidate requirements.
- **Expected oracle：** 設計應分離候選方案、責任、待決條件及後續真實驗證；無部署通過 oracle。
- **Observed result：** 更新與品質／雲端營運候選有文件記錄；沒有部署或復原演練結果。
- **Logs / artifacts：** 上述兩份設計文件；deployment log `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 非供應商選型核定、雲端部署、帳單、SLO/RPO/RTO 量測、備份還原或事故演練。
- **Reviewer：** `NOT_RECORDED`。

### EV-02｜BC-02-draft.1 synthetic Feed consumer

- **Class / status：** `REPORTED_ONLY`、synthetic、candidate。
- **Requirement / Test refs：** NSD graph `TEST-WIDGET`、`TEST-SYNC`；圖邊指向 Feed／同步及快取需求；不是 Matrix 的 current evidence。
- **Source revision / commit：** BC-02-draft.1（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-02 section digest `b5feee85e97b32288a4b1e61024eda228dd8655794a7ae51e3c8c819982ba9bd`。
- **Environment：** Python；精確版本 `NOT_RECORDED`；無 credentials 或服務。
- **Input / setup：** 合成 Feed replies、group/session/request context、錯誤碼與版本。
- **Expected oracle：** 檢查空集合與錯誤分離、版本／request／群組作用域、過時回應丟棄及錯誤分類。
- **Observed result：** 17/17 PASS（原文件報告）。
- **Logs / artifacts：** Python 模型程式與結果摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 同一研究者的服務／消費端模型；不是真實服務授權、RLS、Android、交易或獨立協作者驗收。
- **Reviewer：** `NOT_RECORDED`。

### EV-05｜BC-05 SQLite transaction competition model

- **Class / status：** `REPORTED_ONLY`、synthetic SQLite model。
- **Requirement / Test refs：** NSD graph `TEST-PHOTO`；照片發布與交易候選；不代表 PostgreSQL 驗收。
- **Source revision / commit：** BC-05（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-05 section digest `f70315e61b95e82ba2205fb8d4777928fd502600a0922415dbd8780dbacf5806`。
- **Environment：** SQLite 3.46.1；Python version `NOT_RECORDED`。
- **Input / setup：** 單群合成資料、獨立 SQLite connections、雙執行緒 barrier、`BEGIN IMMEDIATE`；8 類各 32 輪。
- **Expected oracle：** 發布／撤回／讀取／回執／rollback 等情境維持唯一效果、權利與交易狀態一致。
- **Observed result：** 256/256 PASS（原文件報告）。
- **Logs / artifacts：** 模型程式及摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 合成單群 SQLite；未證明 PostgreSQL MVCC/RLS、跨服務 Storage、程序崩潰、真實持久化部署或所有競爭順序。
- **Reviewer：** `NOT_RECORDED`。

### EV-06｜BC-06 invitation and group lifecycle model

- **Class / status：** `REPORTED_ONLY`、synthetic SQLite model、candidate。
- **Requirement / Test refs：** NSD graph `TEST-INV`；邀請生命週期及群組資格；無 Matrix current evidence。
- **Source revision / commit：** BC-06（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-06 section digest `fedac5756e2786c609799b843cd203f0e10ba3f16f861f6fc41c28dbffd3bbb9`。
- **Environment：** SQLite 3.46.1；Python version `NOT_RECORDED`。
- **Input / setup：** 單群固定帳號與 token；邀請建立／接受／撤銷／邀請者離群／已是成員等候選政策；8 個順序／rollback cases、5 類各 16 次雙執行緒及 2 種明確序列順序。
- **Expected oracle：** 同一邀請不得重複消耗；已是成員不消耗；只有仍有效資格可接受；競爭／回滾後狀態保持一致。
- **Observed result：** 98/98 PASS（原文件報告）。
- **Logs / artifacts：** 模型程式及摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 不驗真實登入、邀請憑據生成、期限、跨群、PostgreSQL RLS、群主移交、資料保留或前端。
- **Reviewer：** `NOT_RECORDED`。

### EV-07｜BC-07 owner transfer transaction candidate

- **Class / status：** `REPORTED_ONLY`、synthetic SQLite model、candidate。
- **Requirement / Test refs：** NSD graph `TEST-GOV`；HGR-05 DC-01／DC-09；不是共同治理政策核可。
- **Source revision / commit：** BC-07（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-07 section digest `0706bfdf2cd876f67a646f63a8f427e9fc527f4419234101e850ae1274dd75e2`。
- **Environment：** SQLite；精確版本與 Python version `NOT_RECORDED`。
- **Input / setup：** 單群 owner/member/proposal state；48 races、8 forced orders、3 edge cases。
- **Expected oracle：** 自願接受與角色世代更新原子化；同一時刻不產生雙 owner；過期 proposal 不可接受。
- **Observed result：** 59/59 PASS（原文件報告）。
- **Logs / artifacts：** 模型程式與摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 單群、無真實授權、無持久化操作結果識別；不驗 ABA proposal 重建、重新加入世代、永久失效接任或 PostgreSQL RLS。
- **Reviewer：** `NOT_RECORDED`。

### EV-08｜BC-08 membership epoch and rejoin model

- **Class / status：** `REPORTED_ONLY`、synthetic SQLite model、candidate。
- **Requirement / Test refs：** NSD graph `TEST-HIST`；歷史、退出與重入資格候選；不等於共同歷史政策核可。
- **Source revision / commit：** BC-08（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-08 section digest `14b73b3fa3bf70ccbe2feeaf8607ee0887d9858941ee01963b05fd55f2bbb47a`。
- **Environment：** SQLite 3.46.1；Python version `NOT_RECORDED`。
- **Input / setup：** 單群固定帳號；2 ABA/history cases、6 forced orders、48 dual-thread races。
- **Expected oracle：** 退出使舊 membership epoch 失效；重入建立新世代；舊世代不得讀寫或接受舊移交。
- **Observed result：** 56/56 PASS（原文件報告）。
- **Logs / artifacts：** 模型程式與摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 不驗真實登入、跨群隔離、PostgreSQL RLS、客戶端延遲回應、媒體期限、同世代提案替換或分頁；完整歷史政策仍待共同確認。
- **Reviewer：** `NOT_RECORDED`。

### EV-PG01-MODEL｜PG-01 PostgreSQL-oriented local model slice

- **Existing identifier：** `PG-01`；本登錄冊給予唯一 Evidence Record ID `EV-PG01-MODEL`，不改 PG-01 原始檔名或原 NSD graph。
- **Class / status：** `OBSERVED`、`MODEL_ONLY`、candidate design.
- **Requirement / Test refs：** HGR-R05；與媒體清理、可靠性及資料／交易候選相關；沒有原 Matrix evidence link，故不宣稱需求接受。
- **Source revision / commit：** PG-01 research candidate dated 2026-12-11；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/nsd/pg01/pg01-model.py` `0e0e186cbb1e27845d0aa10824ffbe5077e9a136bf8c55f6395df29e926ff716`；`pg01-results.txt` `34ec4b9c0af0434c2354b8d8acfe85c920fd571e2d2df75e6c680bb526311681`；`pg01.md` `62de64d82f181e0bd81327441c0c039da26ca83db475ca3e2d89de2c79105fba`；`pg01-schema.sql` `782d1233c4b11ee722804207de8dcf8a4b1a36fe8350c1012432278a774fd7fa`；`pg01-acceptance.sql` `f02d6084f29a969c366e083f6d506074b50f5aaf93d8591a581206f0cc6db47f`。
- **Execution-time source digest binding：** 本輪計算的是保存快照 digest；歷史執行時的 commit／digest 綁定 `NOT_RECORDED`。
- **Environment：** Python；精確版本 `NOT_RECORDED`。當時未找到 PostgreSQL、psql、Docker 或 PG driver。
- **Input / setup：** 有界 Python model，有限狀態與 transition；SQL schema／acceptance scripts 為候選原件。
- **Expected oracle：** 13 個 Python unit tests 通過；unsafe unfenced deletion mutation 應產生反例。
- **Observed result：** 13/13 tests；38 reachable states；83 enabled transitions；unsafe witness `begin → expire → claim → finish`。
- **Logs / artifacts：** `pg01-results.txt` 為保存結果原件；11 組 SQL acceptance scripts 未執行。
- **Date：** 2026-12-11。
- **Limitations：** 非 PostgreSQL parser、真實 DB 並行、RLS、Auth、Storage 或完整服務證據；九表十一函式僅局部候選。
- **Reviewer：** `NOT_RECORDED`。

### EV-BC01-SEMANTIC｜BC-01 synthetic semantic oracle

- **Class / status：** `REPORTED_ONLY`、synthetic in-memory model。
- **Requirement / Test refs：** BC-01 research slice；與 history、personal hide、withdrawal、author leave、scope access 相關；原 NSD graph 沒有此 evidence node。
- **Source revision / commit：** BC-01（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-01 section digest `be016b8a3676ec8c5052f796de5f43ffe1d255170351d0e5f26bfd7808a84b98`；embedded Python code digest `58cde901310805e983527e27d7a448fee73f07792eef2087771c8e6b5e9c2274`。
- **Environment：** 隔離 Python process；精確版本 `NOT_RECORDED`。
- **Input / setup：** 純記憶體合成群組、貼文、隱藏、留言與媒體狀態；無網路、DB、真實帳號或 SDK。
- **Expected oracle：** 個人移除與全域撤回分離；跨群拒絕；作者離群及重新取得合法資料的情境符合模型規則。
- **Observed result：** 38/38 assertions PASS（原文件報告；前版 29/29 不另計）。
- **Logs / artifacts：** 程式及 38/38 結果摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 單一時序 fixture；非同步、並行、版本回復、cursor/token 到期、真實同步或備份實作；非 RLS／Storage／交易證據。
- **Reviewer：** `NOT_RECORDED`。

### EV-BC03-EXCHANGE｜BC-03 cross-language synthetic exchange

- **Class / status：** `REPORTED_ONLY`、synthetic cross-language candidate；本登錄冊新補唯一 ID，原 NSD graph 未建立對應 evidence node。
- **Requirement / Test refs：** HGR-R04；BC-03-draft.1；不是 MVP-C01-draft.1 的 67-fixture consumer，也不取代 EV-MVP-EXCHANGE。
- **Source revision / commit：** BC-03-draft.1（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-03 section digest `40dd344a434aa5ceb4bf76dae188cfbf06c75de05e9baef647690dec4ea12abb`；reported fixture SHA-256 `b6a13b871fd4d718f2c256c41fbb7eda3ee993c8e49c57c524aba4682d88952b`。
- **Environment：** Python 3.13.5 生成 JSON；Node.js 22.16.0 消費。
- **Input / setup：** 靜態 fixture provider 與獨立 Node consumer；13 個具名操作、六種錯誤樣例及 21 個 mutation/context cases。
- **Expected oracle：** 跨語言最小 envelope、ID、排序、作用域、版本及錯誤分類符合候選 fixture。
- **Observed result：** 40/40 PASS（原文件報告）。
- **Logs / artifacts：** provider／consumer 程式內嵌 backend.md；fixture digest 有記錄；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 靜態 fixture generator，非服務端授權、交易、冪等、分頁或真實寫入；consumer 只驗證最小子集；非獨立外部協作者接受。
- **Reviewer：** `NOT_RECORDED`。

### EV-BC04-PUBLISH｜BC-04 sequential publish candidate model

- **Class / status：** `REPORTED_ONLY`、sequential synthetic model、candidate；本登錄冊新補唯一 ID，原 NSD graph 未建立對應 evidence node。
- **Requirement / Test refs：** `REQ-PHOTO`、`REQ-RELIABILITY` 的候選研究；HGR-R04/R05；非 draft.1 正式服務驗收。
- **Source revision / commit：** BC-04（2026-12-11）；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/backend.md` SHA-256 `841ba66bb9d463946ac3881bb9e2d49f137a46b58a4fc6275fcb95c91b83eee9`；BC-04 section digest `2843c11e0881f3568f9865da46cc65bed188338482456ddc30f7ab69959ca1ee`。
- **Environment：** Python；精確版本 `NOT_RECORDED`；無 DB 或真實認證。
- **Input / setup：** 單一順序 service model；prepare、publish、resolve、cancel、撤權與重試。
- **Expected oracle：** 固定 operationId／payload、唯一發布效果、未知結果查核、失權拒絕及取消未提交草稿的語意符合模型。
- **Observed result：** 21/21 assertions PASS（原文件報告）。
- **Logs / artifacts：** Python 程式與摘要內嵌 backend.md；獨立 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11（文件日期；精確執行時間 `NOT_RECORDED`）。
- **Limitations：** 順序模型；不驗並行原子性、持久化、操作期限、media ID 唯一性、實際認證、前端清理或真實服務。
- **Reviewer：** `NOT_RECORDED`。

### EV-01｜本機至雲端架構演進與結構檢查

- **Class / status：** `REPORTED_ONLY`、design-structure validation；不是產品 runtime evidence。
- **Requirement / Test refs：** HGR-R06、HGR-R07；NSD architecture evolution extension。
- **Source revision / commit：** architecture evolution candidate dated 2026-12-11；commit `NOT_RECORDED`。
- **Source artifacts：** `/Nooki/knowledge/nsd/architecture-evolution.md` SHA-256 `91fe48b01c19829356de3409772519121d5f85c70c29fd2ad766b3d9c14fd03b`；`nsd-model.json` current snapshot `eeade366a02f012ec1c891b87dd9062fec7e7365b292fc34f7323e8131d1a67f`；`nsd-check.py` current snapshot `1a2fb02e4019934b3de6c851025b8bc9ed0cc79e97e6f25c48c8f6e400984b8c`。
- **Environment：** Python；精確版本 `NOT_RECORDED`；HTML 結構由 checker 讀取。
- **Input / setup：** NSD 0.3 model 的 architecture evolution extension、既有 convergence/architecture/model/consumer sections 與 HTML view。
- **Expected oracle：** EV extension schema／識別、模型與既有架構案例、HTML ID／內部連結檢查符合 checker 規則。
- **Observed result：** 原記錄報告 11/11 EV design checks、14/14 convergence、12/12 architecture、30/30 model、28/28 synthetic consumption；另記載 HTML 229 unique IDs、2302 internal links 無斷鏈。此處為來源報告，不表示本輪重新執行。
- **Logs / artifacts：** architecture-evolution.md、nsd-model.json、nsd-check.py、nsd-view.html；獨立完整 stdout `NOT_RECORDED`。
- **Date：** 2026-12-11。
- **Limitations：** 結構／模型／靜態連結檢查；非瀏覽器完整互動、正式部署、真實服務或共同架構採用。
- **Reviewer：** `NOT_RECORDED`。

## 5. 追溯交叉表與完整性裁決

### 5.1 V&V 與 Matrix R3

Matrix R3 既有 evidence mapping 保持不變；本輪沒有把新登錄項目默默加入現行需求覆蓋：

| Requirement | Matrix R3 `evidenced_by` | `candidate_evidenced_by` | Register interpretation |
|---|---|---|---|
| `REQ-GOV` | `EV-B1-MODEL` | — | B1 bounded model only |
| `REQ-OWNER` | `EV-B1-MODEL` | — | 不證明永久失效接任或隨機分布 |
| `REQ-PHOTO` | `EV-PROT-01` | — | local prototype partial evidence only |
| `REQ-RELIABILITY` | `EV-B2-MODEL` | `EV-R6-TERM` | B2 model；R6 terminal-fence future candidate only |
| `REQ-UX` | `EV-UI-RESEARCH` | — | design research only |

`EV-R6-BR07-08`、`EV-PG01-MODEL`、BC-01/03/04 與 BC-02/05/06/07/08 等記錄在本登錄冊保留明確來源與限制，但未自動變成 Matrix 的 current/candidate requirement evidence link。若未來要加入 Matrix，需先裁決其與需求的直接關係及證據層級，再按矩陣版本控制修訂；不可因有 PASS 就自動提升。

F-07 交叉查核另發現 Matrix R2 的 `REQ-RELIABILITY.evidenced_by` 同時含 `EV-R6-TERM`，而 `candidate_evidenced_by` 亦含同一 ID，與 F-14 的 candidate-only 效力不一致。Matrix R3 已修正：current `evidenced_by` 僅保留 `EV-B2-MODEL`；`EV-R6-TERM` 僅保留於 `candidate_evidenced_by`。Matrix R2 保留歷史，R3 不改 48 rows、45 test-design IDs 或其餘需求內容。

### 5.2 NSD graph evidence nodes

NSD 0.3 graph 現有 8 個 evidence nodes，均已對應到本登錄冊：

| NSD graph ID | Register ID | Existing support edge |
|---|---|---|
| `EV-02` | `EV-02` | `TEST-WIDGET`、`TEST-SYNC` |
| `EV-05` | `EV-05` | `TEST-PHOTO` |
| `EV-06` | `EV-06` | `TEST-INV` |
| `EV-07` | `EV-07` | `TEST-GOV` |
| `EV-08` | `EV-08` | `TEST-HIST` |
| `EV-MVP-CONSUME` | `EV-MVP-CONSUME` | `TEST-MVP-CONSUME` |
| `EV-MVP-EXCHANGE` | `EV-MVP-EXCHANGE` | `TEST-MVP-EXCHANGE` |
| `EV-MVP-P01` | `EV-PROT-01` | `TEST-MVP-P01` |

本輪不修改 NSD graph 的 219 nodes／556 edges，不把 register-only IDs 假裝成已存在的 graph nodes。新增登錄的 BC-01、BC-03、BC-04、PG-01、R6-BR07/08 與 EV-01 均明確標記來源及其 register-only 身分。

### 5.3 HGR-01 決策卷宗

- `EV-PG01-MODEL` 對應既有 `PG-01`，供 HGR-R05 設計討論；不宣稱 SQL 11 組已執行。
- `EV-01` 對應本機至雲端架構演進與結構檢查來源，供 HGR-R06/R07 設計討論；不宣稱部署驗收。
- `EV-UI-RESEARCH`、`EV-OPS-DESIGN` 保持設計研究，不得當成 F-06 已完成或 F-16 責任矩陣已核定。
- `EV-R6-TERM` 明確限定為未來契約候選；不得支持 `MVP-C01-draft.1` 的終止證明。

## 6. 本輪完整性檢查

| 檢查 | 結果 | 解讀 |
|---|---:|---|
| V&V §6 既有 Evidence IDs | 6/6 有詳細記錄 | 完整 |
| NSD graph evidence nodes | 8/8 有詳細記錄 | 完整 |
| HGR docket 明列 PG-01、EV-01 | 2/2 有詳細記錄 | 完整 |
| 補登未有既存 EV ID 的 BC-01、BC-03、BC-04、R6 BR-07/08、PG-01 | 5/5 已給唯一 register ID | register-only，不冒稱 graph 已同步 |
| 唯一記錄 | 19 筆 | `EV-PROT-01`／`EV-MVP-P01` alias 已合併 |
| 必要欄位 | 19/19 均有值或明確標示 UNKNOWN／NOT_RECORDED／NOT_APPLICABLE | 不代表原始證據可全部重現 |
| 獨立保存 stdout／結果檔 | 只有部分原型／PG-01 有獨立結果檔 | 其餘多為 source-embedded report |
| 歷史 reviewer | 多數未記錄 | 不補造 reviewer 身分 |

### 6.1 尚存證據品質限制（不阻止登錄冊完成）

1. **執行時來源綁定不完整：** 除 B1/B2 明示 script digest、部分 NSD execution_ref 外，許多歷史執行沒有 execution-time commit／source digest 封存。現在讀回的 SHA-256 只識別保存原件，不可倒推歷史執行使用的確切 bytes。
2. **原始輸出不完整：** BC-01～08、B1/B2、R6 模型多只有程式與結果摘要嵌在 Markdown；獨立 stdout／完整 trace 未保存者均已標 `NOT_RECORDED`。
3. **R6 terminal-fence：** 現行 SDD+DDS R3 有可重現核心程式，但歷史執行版本、精確時間、執行環境與 stdout 未完整封存；結果仍是 candidate-only。
4. **PG-01：** Python model result 有保存；SQL schema／acceptance scripts 是設計原件，11 組 SQL 未執行。
5. **Reviewer：** 歷史 reviewer 大多未記錄；本輪由 AI 讀回、比對與編製，不等於獨立 reviewer 或人工審查。

不為了填滿欄位而重跑既有運算。若後續要把任何歷史模型升格為正式驗收依據，應對受影響範圍建立新的、可綁定 source digest／環境／輸入／oracle／原始輸出的執行記錄，不得改寫本登錄冊的歷史狀態。

## 7. F-07 裁決與 HGR-01 狀態

**F-07：`CLOSED_FOR_REGISTER_COMPLETENESS_WITH_LIMITATIONS`。**

完成理由：

- V&V 原有 6 個 evidence IDs、NSD graph 8 個 evidence nodes、HGR docket 直接引用的 PG-01／EV-01，以及補查發現的 BC-01／BC-03／BC-04／R6 BR-07/08，均已納入 19 筆唯一記錄。
- 每筆均有來源定位、revision／digest 欄位、環境、輸入／設定、oracle、觀察結果、logs/artifacts、日期、限制及 reviewer 欄位；無資料處均明確標示未知或不適用。
- 已區分實際原型、合成 consumer、有限模型、來源報告與設計研究；完成 Matrix、NSD graph、HGR docket 的交叉追溯。
- 未重跑已完成運算，未修改共同產品基準、MVP-C01-draft.1、NSD graph 或產品實作。

此關閉只表示「Evidence Register 建構與現有資訊追溯」完成，不代表所有歷史證據都可獨立重現、所有需求都有實證、所有模型通過產品驗收或證據品質缺口已消失。

**HGR-01 仍為 `NOT_READY`。** F-06 UI 主要畫面／狀態模型仍是唯一明確阻止進入一次性人工大審查的文件缺陷。F-08、F-15、F-16 仍是同一次人工審查必須處置的政策／協作／環境責任議題，不要求 AI 預先替雙方決定。

## 8. 變更規則

- 本登錄冊為證據詳細記錄唯一入口；V&V §6 保留索引與效力摘要，不另複製一份完整證據內容。
- 新增證據先取得唯一 ID、來源與效力分類，再補需求／測試／graph 連結；不得因有測試數字而自動加入 Matrix current evidence。
- 若原始來源、執行紀錄或證據分類有實質更新，建立新 revision 並保留本 R1 歷史；不得覆寫歷史執行結果。
- 本登錄冊不核可產品、架構、wire、供應商、部署或實作。
