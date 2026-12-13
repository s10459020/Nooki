# PRD｜Nooki 產品需求文件
> Document ID: `PRD-NOOKI-001`
> Revision: `R4`
> Document Status: `WORKING_DRAFT`
> Document Responsibility: 產品目的、受眾、能力與範圍
> Decision Authority: PRD 是產品意圖與範圍的整理入口；決策效力依共同基準、已核可 Feature、產品負責人方向及個人提案分別標示。
> Maintainer: `Nooki SE-01`（文件責任，不代表人員任命）
> Governing Product Baseline: `NCK-20261210-R1`（Git blob `17d0f160650663e9c436c4a905fecc45cf28a07d`）
> Control Vocabulary: [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) §1
> Document Set: `NCK-DOCSET-R3-20261212`（固定審查快照；不是核可基準）
> Current Implementation Authorization: `RESEARCH_ONLY`
> Last Reviewed: `2026-12-12`

## 1. 產品目的與受眾
Nooki 是為已有關係的私人群組打造的輕量生活分享與陪伴平台。使用者可自然感知彼此的日常，不要求同步在線、每日分享或回覆；不以陌生人交友、提高親密度、人氣或活躍率為目的。小窩是人際作用域，一群一窩；不是前置的虛擬房間工程。個人生活感知與共同脈絡並重，重視舒適、安心、自願、體面退出。

## 2. 產品目標及價值確認
| 目標 | 意義 | 效力 |
|---|---|---|
| PG-01 維持關係 | 不額外增加相處負擔 | 個人明示 |
| PG-03 低負擔 | 低注意力、少選擇、簡單操作 | 個人明示 |
| PG-02/04/05/06 | 多樣交流、自主參與、融入生活、感受存在 | 歸納候選 |
| PG-07/08 | 累積生活痕跡、安心表達 | 歸納候選 |

首版價值假說：既有關係成員能在日常中自然知道彼此的生活，不覺得又多一個必須檢查或回覆的平台。以自願小群實際試用驗證陪伴與負擔；若功能可用但沒有人自然接觸資訊，價值仍未成立。不以發文數、連續登入、通知開啟率替代結果。現有試用設計 T14，缺實際證據。

## 3. 交付範圍

範圍標記只表示產品交付分期，不是決策權威、採用狀態或實作授權。已核可 Feature 的繼承義務獨立於 MVP／Extension 標記；即使相關能力列為 Extension，也不得將其既有義務標成不適用或靜默刪除。狀態維度與 F001 繼承義務以 [Engineering Control Register](../management/document-control-remediation-R1/engineering-control-register-R2.md) 為唯一共通定義，逐項映射見 [Requirement Verification Matrix R2](../management/document-control-remediation-R1/requirement-verification-matrix-R2.csv)。
| 範圍 | 內容 | 權威及限制 |
|---|---|---|
| 第一個完整 MVP | Android 群組照片發布、合法觀看、自願群組 Widget；建立/加入、基本資格、安全退出、必要權利及可靠交換 | 共同核心方向；具體權利及契約仍有待共同裁決，不宣稱全部規格核可 |
| 擴充 | 畫作及其他媒體、依附貼文互動、心情、活動、成員牆、回顧及細緻偏好 | 共同方向與個人方向分開；不得作首版前置 |
| 探索 | 趣味活動、即時共編 | 無承諾 |
| 延期 | 空間工程、小窩綜合回顧、更新適配工程 | 不取消已核可發布安全/既有 Feature 義務 |
| 排除 | 好友系統、公開探索、私訊、Like、強制打卡、跨窩公開個人牆、每窩外掛平台 | 產品邊界；F001 舊雙人契約保留待發版相容裁決 |

## 4. 產品能力及體驗主線
生活集：自願發布及合法觀看；清楚辨識小窩，跨窩切換不誤發。Widget 是可選低注意力入口；有新資訊更新，無新資訊可留合法舊內容，失權例外，不承諾背景即時。

個人方向（DM-D01～11，非共同新基準）：貼文與心情獨立；活動為 24 小時主題貼文集合、獨立檢視；各應用按自身意義形成互動及回顧，不強制通用作品模型。個人心情每日一筆，預設分享合法小窩，群組互動分離。成員牆僅在當前小窩，無全域公開個人牆；保留應用特化與個人綜合回顧，小窩綜合回顧延期。貼文低負擔回饋每人一份可編輯，不形成聊天；通知與未讀可由本人逐窩選擇。詳細規則由 [SRS](SRS.md) 維護。

## 5. 產品限制與真正的未決
- 共同基準與 F001 v0.8 歷史/雙人/專屬草稿/作者特殊權利仍需發版相容；不以最新個人方向取消原義務。PHOTO 舊新人歷史限制與 DW-D01 完整有效歷史須共同裁決。
- 資料權利、邀請、群主永久失效、保留及刪帳、媒體成本、安全與 Widget 殘留不可用低負擔為理由省略。
- 前端體驗由雙方協作，現行候選不代替果子實際設計或共同採用。視覺、導航、活動呈現及偏好細節仍由 UI 工作文件深化。

## 6. 能力版圖（既有 ID，非新增發布承諾）
以下 40 個 CAP 為歷史模型的穩定識別，已按現行語意校正描述；範圍是原模型分級，不等同共同採用。較新方向由 SRS 增量識別承接。
| 識別 | 能力 | 原範圍 | 需求／子能力 |
| --- | --- | --- | --- |
| CAP-NOOKI | Nooki 私人群組生活陪伴 | mvp | REQ-VALUE, CAP-REL, CAP-SHARE, CAP-INTERACT, CAP-PRESENCE, CAP-CONTROL, CAP-CLIENT, REQ-APPLICATION-BOUNDARY |
| CAP-REL | 身分與群組 | mvp | CAP-AUTH, CAP-GROUP, CAP-INV, CAP-GOV |
| CAP-SHARE | 生活分享與觀看 | mvp | CAP-PHOTO, CAP-HISTORY, CAP-DRAW, REQ-FEED-ACTIVITY |
| CAP-INTERACT | 內容互動 | extension | CAP-COMMENT, CAP-DECOR |
| CAP-PRESENCE | 日常陪伴 | mvp | REQ-SPEED, CAP-WIDGET, CAP-AUTHOR, CAP-MOOD, CAP-TOPIC, CAP-GAME, CAP-SPACE |
| CAP-CONTROL | 個人與資料控制 | mvp | REQ-PRIVACY, REQ-SECURITY, CAP-HIDE, CAP-SYNC, CAP-RETENTION |
| CAP-CLIENT | 使用與持續維護 | mvp | REQ-COMPAT, CAP-UX, CAP-UPDATE, CAP-SETTINGS |
| CAP-AUTH | 身分登入 | mvp | REQ-AUTH |
| CAP-GROUP | 群組建立與切換 | mvp | REQ-GROUP, REQ-GROUP-CREATE |
| CAP-INV | 邀請與加入 | mvp | REQ-INV |
| CAP-GOV | 退出與治理 | mvp | REQ-GOV, REQ-LEAVE, CAP-OWNER |
| CAP-PHOTO | 照片發布 | mvp | REQ-PHOTO, REQ-RELIABILITY |
| CAP-HISTORY | 合法歷史觀看 | mvp | REQ-HISTORY |
| CAP-DRAW | 畫作與其他媒體 | extension | CAP-VIDEO, CAP-TOOLS, CAP-DRAW-POST, CAP-LIVE-DRAW |
| CAP-COMMENT | 貼文回饋（共同依附方向；每人一份為個人方向） | extension | REQ-COMMENT, CAP-DRAW-REPLY, REQ-FEEDBACK-DELIVERY |
| CAP-DECOR | 媒體註記 | extension | REQ-DECOR, REQ-DECOR-ACTOR |
| CAP-WIDGET | 自願 Widget | mvp | REQ-WIDGET, CAP-WIDGET-SET, CAP-WIDGET-VIEW |
| CAP-AUTHOR | 小窩成員牆（個人方向） | extension | REQ-AUTHOR, REQ-REVIEW |
| CAP-MOOD | 獨立每日心情與日曆（個人方向） | extension | REQ-MOOD, REQ-MOOD-HISTORY |
| CAP-TOPIC | 每日主題／24h 活動（個人方向） | extension | REQ-TOPIC, CAP-TOPIC-SUG |
| CAP-GAME | 趣味活動 | exploration | REQ-GAME |
| CAP-SPACE | 空間延伸 | deferred | REQ-SPACE |
| CAP-HIDE | 個人隱藏與作者撤回 | mvp | REQ-HIDE, CAP-WITHDRAW |
| CAP-SYNC | 同步、復原與帳號資料權利 | mvp | REQ-SYNC, CAP-ACCOUNT, CAP-LIFECYCLE |
| CAP-UX | App 群組旅程與回饋 | mvp | REQ-UX |
| CAP-UPDATE | 安裝及更新 | deferred | REQ-UPDATE |
| CAP-VIDEO | GIF／影片等媒體 | extension | REQ-MEDIA |
| CAP-TOOLS | 畫板與創作工具 | extension | REQ-TOOLS, REQ-DRAFT |
| CAP-DRAW-POST | 獨立畫作發布 | extension | REQ-DRAW-POST |
| CAP-DRAW-REPLY | 繪畫留言 | extension | REQ-DRAW-REPLY |
| CAP-TOPIC-SUG | 主題建議 | extension | REQ-SUG |
| CAP-WIDGET-SET | 自願設定與選群 | mvp | REQ-WIDGET-SET |
| CAP-WIDGET-VIEW | 桌面合法內容呈現 | mvp | REQ-WIDGET-VIEW |
| CAP-WITHDRAW | 作者撤回 | mvp | REQ-WITHDRAW |
| CAP-ACCOUNT | 帳號與資料權利 | extension | REQ-ACCOUNT |
| CAP-RETENTION | 媒體保留與清理 | mvp | REQ-RETENTION |
| CAP-LIFECYCLE | 裝置資料與合法快取 | mvp | REQ-CACHE |
| CAP-OWNER | 群主移交與解散 | mvp | REQ-OWNER |
| CAP-SETTINGS | 設定、基本可及與裝置適配 | mvp | REQ-SETTINGS, REQ-PREF |
| CAP-LIVE-DRAW | 即時共同畫板 | exploration | REQ-LIVE-DRAW |

## 7. 產品視圖與驗收追溯

### PRD-V01｜產品能力地圖
**關注點：** 產品目的與能力分組，不將能力當成架構元件或交付相依  **版本：** R2 工作候選。 **表達：** 能力階層圖；箭頭父→子為選擇性能力分解（逆向投影 NSD partOf）；藍色首版能力群、綠色擴充、灰色探索/延期；完整 40 項見 §6，分組含遠期不等於承諾。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#PRD-V01)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=TB, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"CAP-NOOKI" [label="Nooki\n私人群組日常陪伴\n[CAP-NOOKI]", shape=box, fillcolor="#dbeafe"];
"CAP-REL" [label="身分與群組\n[CAP-REL]", shape=box, fillcolor="#e0efff"];
"CAP-SHARE" [label="生活分享\n[CAP-SHARE]", shape=box, fillcolor="#e0efff"];
"CAP-INTERACT" [label="內容互動\n[CAP-INTERACT]", shape=box, fillcolor="#dcfce7"];
"CAP-PRESENCE" [label="日常陪伴\n[CAP-PRESENCE]", shape=box, fillcolor="#e0efff"];
"CAP-CONTROL" [label="資料控制\n[CAP-CONTROL]", shape=box, fillcolor="#e0efff"];
"CAP-CLIENT" [label="使用與維護\n[CAP-CLIENT]", shape=box, fillcolor="#e0efff"];
"CAP-PHOTO" [label="照片發布\n[CAP-PHOTO]", shape=box, fillcolor="#e0efff"];
"CAP-WIDGET" [label="自願 Widget\n[CAP-WIDGET]", shape=box, fillcolor="#e0efff"];
"CAP-MOOD" [label="每日心情\n[CAP-MOOD]", shape=box, fillcolor="#dcfce7"];
"CAP-TOPIC" [label="主題活動\n[CAP-TOPIC]", shape=box, fillcolor="#dcfce7"];
"CAP-GAME" [label="趣味活動\n[CAP-GAME]", shape=box, fillcolor="#f1f5f9"];
"CAP-SPACE" [label="空間延伸\n[CAP-SPACE]", shape=box, fillcolor="#f1f5f9"];
"CAP-NOOKI" -> "CAP-REL" [label="contains"];
"CAP-NOOKI" -> "CAP-SHARE" [label="contains"];
"CAP-NOOKI" -> "CAP-INTERACT" [label="contains"];
"CAP-NOOKI" -> "CAP-PRESENCE" [label="contains"];
"CAP-NOOKI" -> "CAP-CONTROL" [label="contains"];
"CAP-NOOKI" -> "CAP-CLIENT" [label="contains"];
"CAP-SHARE" -> "CAP-PHOTO" [label="contains"];
"CAP-PRESENCE" -> "CAP-WIDGET" [label="contains"];
"CAP-PRESENCE" -> "CAP-MOOD" [label="contains"];
"CAP-PRESENCE" -> "CAP-TOPIC" [label="contains"];
"CAP-PRESENCE" -> "CAP-GAME" [label="contains"];
"CAP-PRESENCE" -> "CAP-SPACE" [label="contains"];
}
```

</details>

### PRD-V02｜首版主要使用旅程
**關注點：** 一般成員可選擇分享、觀看或被動接觸；沒有打卡或互惠義務  **版本：** R2 工作候選。 **表達：** 使用者旅程／活動圖（UML-informed 非完整 UML）；箭頭表示使用路徑；菱形為選擇；J 為本圖局部識別，非舊 NSD J01～07 原旅程 ID（完整識別 PRD-V02/Jxx）；失敗分支由 SRS 管理。

[歷史閱讀投影（PRD/SRS/SAD R2；非現行 R4）](engineering-review-R2.html#PRD-V02)

<details><summary>可重現圖形來源（Graphviz DOT）</summary>

```dot
digraph G {
graph [rankdir=TB, bgcolor="white", pad="0.24", nodesep="0.38", ranksep="0.62", fontname="Noto Sans CJK TC", fontsize=12, compound=true];
node [shape=box, style="rounded,filled", color="#64748b", penwidth=1.2, fontname="Noto Sans CJK TC", fontsize=11, margin="0.13,0.09"];
edge [color="#64748b", fontcolor="#334155", fontname="Noto Sans CJK TC", fontsize=9, arrowsize=0.65];
"J01" [label="登入", shape=box, fillcolor="#e0efff"];
"J02" [label="建窩或接受邀請", shape=box, fillcolor="#e0efff"];
"J03" [label="進入合法小窩", shape=box, fillcolor="#e0efff"];
"J04" [label="自主選擇", shape=diamond, fillcolor="#fef3c7"];
"J05" [label="確認目的地\n發布照片", shape=box, fillcolor="#e0efff"];
"J06" [label="觀看合法分享", shape=box, fillcolor="#e0efff"];
"J07" [label="自願選群 Widget", shape=box, fillcolor="#e0efff"];
"J08" [label="離開或稍後再看", shape=box, fillcolor="#e0efff"];
"J09" [label="資格失效／退出", shape=box, fillcolor="#e2e8f0"];
"J01" -> "J02" [label="無合法小窩"];
"J01" -> "J03" [label="已有合法小窩"];
"J02" -> "J03" [label="已取得資格"];
"J03" -> "J04" [label=""];
"J04" -> "J05" [label="想分享"];
"J04" -> "J06" [label="想觀看"];
"J04" -> "J07" [label="自願設定"];
"J04" -> "J08" [label="不參與"];
"J05" -> "J06" [label="確認發布成功"];
"J06" -> "J08" [label="隨時離開"];
"J07" -> "J08" [label="無需持續操作"];
"J03" -> "J09" [label="退出／失權"];
}
```

</details>

| 目標/價值 | 主要能力 | 應觀察的結果 | 證據狀態 |
|---|---|---|---|
| PG-01/03 | CAP-SHARE, CAP-WIDGET, CAP-UX | 自願使用者能描述感知到的生活片段，不覺得必須登入或回覆 | T14 待實際試用 |
| PG-02/04/05/06 | CAP-INTERACT, CAP-PRESENCE | 可選擇表達或沉默，能自然接觸合法資訊 | 歸納候選；不擴張首版 |
| PG-07/08 | CAP-CONTROL, CAP-AUTHOR, CAP-MOOD | 有權才能回顧，失權不得透過投影復活 | 歸納候選；驗證見 SRS |

## 8. 來源與後續文件
[product.md](product.md) v17 為產品決策來源（DM-D01～11、DW-D01/D02、LP-D01、INV-D01、價值研究）；[photo.md](photo.md) v4、[drawing.md](drawing.md) v6、[experience.md](experience.md) v14 保留 Feature 與體驗研究義務；[SRS](SRS.md) 維護系統要求；[SAD](SAD.md) 維護架構。原始共同基準本輪未重新從 GitHub 取得，依已保存來源識別，不以本工作稿替換它。

## 9. R2 模型一致性
40 項能力與 48 項 SRS 需求的明示引用已檢查；新增六個引用只為 R1 已有增量需求的追溯，不新增共同承諾。PRD-V01 選擇性能力圖及 PRD-V02 旅程圖由本文件 DOT 原件渲染；關係圖不替代完整能力表。R2 尚待人工大審查，價值未實測。


## 10. 範圍、決策效力與繼承義務

- §3 的 MVP／Extension／Exploration／Deferred 是交付範圍，不表示已共同採用或獲准實作。
- 共同基準、共同方向、產品負責人方向、個人提案、已核可 Feature 義務及工程候選分別保留其來源效力；不得以單一「效力」欄位混合。
- F001 v0.8 已核可義務另列於 [Engineering Control Register R2](../management/document-control-remediation-R1/engineering-control-register-R2.md) §2。REQ-TOOLS、REQ-DRAFT、REQ-ACCOUNT 等 Extension 標籤不取消繼承義務；但 F001 舊雙人分享與舊 Widget 選源已由 T03 進行相容／取代裁決，不得直接恢復為現行 MVP。
- 本文件與其他七份文件目前均為 `WORKING_DRAFT`；`NCK-DOCSET-R2-20261212` 僅為固定審查快照，不是共同產品基準或實作授權。
