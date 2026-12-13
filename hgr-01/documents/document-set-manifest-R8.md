# Nooki Document Set Manifest R8

> Document Set ID: `NCK-DOCSET-R8-20261213`
> Status: `WORKING_DRAFT_SNAPSHOT`
> Adoption: `WORKING_DRAFT`
> HGR-01: `OPEN` / `REVIEW_CANDIDATE_PREPARED_WITH_LIMITATIONS`
> Implementation Authorization: `RESEARCH_ONLY`

## 1. Scope
G5 R1 integrated review candidate; R7 historical. Shared baseline, F001, draft.1 and original evidence remain unchanged. No adoption or implementation.

## 2. Primary documents
| Document ID | Library path | Revision | Status | Bytes | SHA-256 | Responsibility |
|---|---|---|---|---:|---|---|
| `PRD-NOOKI-001` | `knowledge/PRD.md` | `R4` | `WORKING_DRAFT` | 15128 | `6c3cbf8e8425d3b3f5da1b140a95f5a7af2aa4f0b8e2ad493f4aa7391354780a` | 產品目的、範圍與能力 |
| `SRS-NOOKI-001` | `knowledge/SRS.md` | `R5` | `WORKING_DRAFT` | 40523 | `17b0d740d2c09fc83e97f55543ec0ec0d4e74399c20f4325750bf520afb9a6dd` | 需求、業務規則與接受條件 |
| `SAD-NOOKI-001` | `knowledge/SAD.md` | `R7` | `WORKING_DRAFT` | 45652 | `935cfea47eb87ab257dbb4b9e5fa897d6e5d0f6ecd145153ed56c87c64016f52` | 架構視角、元件責任與依賴 |
| `SDD-DDS-NOOKI-001` | `knowledge/SDD-DDS.md` | `R6` | `WORKING_DRAFT` | 78943 | `f4c5de5b399ae90258797fc5ae4697f72d81b2528450f33286bcf857ba8e6fa4` | 詳細設計與邏輯資料模型 |
| `ICD-NOOKI-001` | `knowledge/ICD.md` | `R6` | `WORKING_DRAFT` | 38574 | `ecf348bb4eed9e9e28fec937b523fc96511cee3dfc0b4bcfc48b462cee3b215b` | 交換契約與介面語意 |
| `UI-NOOKI-001` | `knowledge/UI.md` | `R5` | `WORKING_DRAFT` | 45179 | `cf61e5b2932cd754fd1a9250c25b5303db41d7f2b88c0ef01ee267ebf6a72281` | 16 screens and screen composition contracts, 12 journeys, independent state model, surface sorting, F001 UI and asset traceability |
| `VV-NOOKI-001` | `knowledge/V&V.md` | `R6` | `WORKING_DRAFT` | 30913 | `b1f228d5e4622ecf2e5b4b4651557c9af12543c9a3bbd3b306b57352501a8a48` | 驗證策略、追溯與證據索引；詳細記錄唯一位於 Evidence Register R1 |
| `OPS-NOOKI-001` | `knowledge/OPS.md` | `R5` | `WORKING_DRAFT` | 22752 | `64cf0bbf20b771856981e1a554c372940a18bfc2b4899dcb240842ab8ce98927` | 部署、運行與恢復設計 |


## 3. Companion pins
| Artifact | Bytes | SHA-256 |
|---|---:|---|
| README.md | 8897 | `bf4ea7574321d5c5ff393ed4c0a93381d94d6cc340bb8f1065be3e1a35cd2860` |
| NSD.md | 259569 | `609f02e6c278c54bec6c3a1dc3baf696158b36a6975c9731db44df807381366a` |
| nsd-model.json | 364020 | `98a64385e4b3d7ce4b2c8696b67900a7a4dee99b56f63717194350be5e5d188c` |
| hgr-01-preparation-R5.md | 5039 | `261b3a8a55f98da0adffc53b36cb561d3578200a4e96f986536c77914b38406d` |
| requirement-verification-matrix-R4.csv | 19595 | `f86f768bbde212808aae115494d63d2215aed93fb81b1ddb4d01f0dde4f550e3` |
| g5-wire.schema.json | 119458 | `48d74e8b852bf411e23b7f0ec17ffcf66f6226eb0e77b7ec5df5c71f85beb106` |
| g5-wire-operations.json | 8073 | `6bfbba4a7d4c61211dbd7b2c9c61a4b7f8f0d6605ba1afae6101d45ccca5c2e4` |
| g5-wire-fixtures.json | 134705 | `016e37f10d8cfe1e3b2c636f30db289edc68dc63dbd6537384de4a581d443039` |

## 4. Limits
Old nsd-view.html and historical diagrams remain historical. Pins identify working candidate bytes, not approval; Library readback required. Shape tests and graph checks do not establish live behavior.
