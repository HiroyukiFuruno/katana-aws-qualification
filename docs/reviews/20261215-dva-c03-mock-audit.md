# DVA-C03 mock-2026-11 326問 監査記録（検証中）

> 2026-12-15 訂正: 別の監査で、構造検査を実読・出典確認と誤記した事例が判明したため、この記録の実読・出典確認の根拠を再検証中です。以下の完了件数・PASSは現時点で確認済みの証拠として扱わないでください。

以下の個別台帳は実施時点の記録です。各台帳内の「未監査」はその時点の残件を示し、現時点の網羅状況は冒頭の一覧を参照してください。

## 対象・結論

- 現行正本: `public/courses/dva-c03/mock-2026-11.json`（326問、公開main `695699b3`）。
- 9翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 各IDは下表の実施台帳に対応し、台帳内で日本語＋9翻訳のprompt、全choices/explanation、correct、learning.reason/concept、AWS一次資料照合を記録。
- 未完: 0 ID / 0セル。予定・次回範囲の言及だけは対応済みに数えていない。

## SHA-256（取得時点）

|locale|SHA-256|
|---|---|
|ja|230fe4870484353b0ecb5af1c2c95ecfc3389a3dba590c96d8c84897ed6b68ef|
|en|e98d0e58a88a134eabb05c0bafd0e234899773177935d49ee1797d3c54703e01|
|de|20448d8bf1919ffa2df9f27467983d86240cc90ef2f21e489be14ff42a42ba62|
|es|f10578a1c72ee3acd27238b02c0b3cd8f42d25fa4e8fbe89796516e989fea4fc|
|fr|d04b67a55420baa8b5d202563a919cf521544db1ab43d2f1caa17c03cedade5d|
|it|9180406686afe22519f093173e4efc72a261dba57a2b688b33f3efb064b2616e|
|ko|b9304d8d424ff25478d1ec8d684fb1579b307aa0df48aa1614fd111738fae3d6|
|pt|6d987f15ce87a947ea6758881a0a68189ea61886707fd6d5314437d87ed09548|
|zh-CN|6b9010cec9c74e55676d5cace2268d52f823c40113a4ce383a64641a3c115e09|
|zh-TW|9dbfc358646bb2cc1099af18a92628b01a8dd54fab0dd4fd62a36a03be28d227|

## ID別実施台帳・AWS根拠

各台帳の問題別判定に、該当IDのAWS公式一次資料URLと照合結果が記録されている。

|ID|実施台帳（問題別判定・AWS資料）|
|---|---|
|dva-c02-practice-01|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-02|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-03|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-04|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-05|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-06|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-07|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-08|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-09|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c02-practice-10|[kaq-audit-dva-c03-practice-01-10-current.md](#audit-kaq-audit-dva-c03-practice-01-10-current)|
|dva-c03-d1-001|[kaq-audit-dva-c03-d1-001-005.md](#audit-kaq-audit-dva-c03-d1-001-005)|
|dva-c03-d1-002|[kaq-audit-dva-c03-d1-001-005.md](#audit-kaq-audit-dva-c03-d1-001-005)|
|dva-c03-d1-003|[kaq-audit-dva-c03-d1-001-005.md](#audit-kaq-audit-dva-c03-d1-001-005)|
|dva-c03-d1-004|[kaq-audit-dva-c03-d1-001-005.md](#audit-kaq-audit-dva-c03-d1-001-005)|
|dva-c03-d1-005|[kaq-audit-dva-c03-d1-001-005.md](#audit-kaq-audit-dva-c03-d1-001-005)|
|dva-c03-d1-006|[kaq-audit-dva-c03-d1-006-010.md](#audit-kaq-audit-dva-c03-d1-006-010)|
|dva-c03-d1-007|[kaq-audit-dva-c03-d1-006-010.md](#audit-kaq-audit-dva-c03-d1-006-010)|
|dva-c03-d1-008|[kaq-audit-dva-c03-d1-006-010.md](#audit-kaq-audit-dva-c03-d1-006-010)|
|dva-c03-d1-009|[kaq-audit-dva-c03-d1-006-010.md](#audit-kaq-audit-dva-c03-d1-006-010)|
|dva-c03-d1-010|[kaq-audit-dva-c03-d1-006-010.md](#audit-kaq-audit-dva-c03-d1-006-010)|
|dva-c03-d1-011|[kaq-audit-dva-c03-d1-011-015.md](#audit-kaq-audit-dva-c03-d1-011-015)|
|dva-c03-d1-012|[kaq-audit-dva-c03-d1-011-015.md](#audit-kaq-audit-dva-c03-d1-011-015)|
|dva-c03-d1-013|[kaq-audit-dva-c03-d1-011-015.md](#audit-kaq-audit-dva-c03-d1-011-015)|
|dva-c03-d1-014|[kaq-audit-dva-c03-d1-011-015.md](#audit-kaq-audit-dva-c03-d1-011-015)|
|dva-c03-d1-015|[kaq-audit-dva-c03-d1-011-015.md](#audit-kaq-audit-dva-c03-d1-011-015)|
|dva-c03-d1-016|[kaq-audit-dva-c03-d1-016-020.md](#audit-kaq-audit-dva-c03-d1-016-020)|
|dva-c03-d1-017|[kaq-audit-dva-c03-d1-016-020.md](#audit-kaq-audit-dva-c03-d1-016-020)|
|dva-c03-d1-018|[kaq-audit-dva-c03-d1-016-020.md](#audit-kaq-audit-dva-c03-d1-016-020)|
|dva-c03-d1-019|[kaq-audit-dva-c03-d1-016-020.md](#audit-kaq-audit-dva-c03-d1-016-020)|
|dva-c03-d1-020|[kaq-audit-dva-c03-d1-016-020.md](#audit-kaq-audit-dva-c03-d1-016-020)|
|dva-c03-d1-021|[kaq-audit-dva-c03-d1-021-025.md](#audit-kaq-audit-dva-c03-d1-021-025)|
|dva-c03-d1-022|[kaq-audit-dva-c03-d1-021-025.md](#audit-kaq-audit-dva-c03-d1-021-025)|
|dva-c03-d1-023|[kaq-audit-dva-c03-d1-021-025.md](#audit-kaq-audit-dva-c03-d1-021-025)|
|dva-c03-d1-024|[kaq-audit-dva-c03-d1-021-025.md](#audit-kaq-audit-dva-c03-d1-021-025)|
|dva-c03-d1-025|[kaq-audit-dva-c03-d1-021-025.md](#audit-kaq-audit-dva-c03-d1-021-025)|
|dva-c03-d1-026|[kaq-audit-dva-c03-d1-026-030.md](#audit-kaq-audit-dva-c03-d1-026-030)|
|dva-c03-d1-027|[kaq-audit-dva-c03-d1-026-030.md](#audit-kaq-audit-dva-c03-d1-026-030)|
|dva-c03-d1-028|[kaq-audit-dva-c03-d1-026-030.md](#audit-kaq-audit-dva-c03-d1-026-030)|
|dva-c03-d1-029|[kaq-audit-dva-c03-d1-026-030.md](#audit-kaq-audit-dva-c03-d1-026-030)|
|dva-c03-d1-030|[kaq-audit-dva-c03-d1-026-030.md](#audit-kaq-audit-dva-c03-d1-026-030)|
|dva-c03-d1-031|[kaq-audit-dva-c03-d1-031-035.md](#audit-kaq-audit-dva-c03-d1-031-035)|
|dva-c03-d1-032|[kaq-audit-dva-c03-d1-031-035.md](#audit-kaq-audit-dva-c03-d1-031-035)|
|dva-c03-d1-033|[kaq-audit-dva-c03-d1-031-035.md](#audit-kaq-audit-dva-c03-d1-031-035)|
|dva-c03-d1-034|[kaq-audit-dva-c03-d1-031-035.md](#audit-kaq-audit-dva-c03-d1-031-035)|
|dva-c03-d1-035|[kaq-audit-dva-c03-d1-031-035.md](#audit-kaq-audit-dva-c03-d1-031-035)|
|dva-c03-d1-036|[kaq-audit-dva-c03-d1-036-040.md](#audit-kaq-audit-dva-c03-d1-036-040)|
|dva-c03-d1-037|[kaq-audit-dva-c03-d1-036-040.md](#audit-kaq-audit-dva-c03-d1-036-040)|
|dva-c03-d1-038|[kaq-audit-dva-c03-d1-036-040.md](#audit-kaq-audit-dva-c03-d1-036-040)|
|dva-c03-d1-039|[kaq-audit-dva-c03-d1-036-040.md](#audit-kaq-audit-dva-c03-d1-036-040)|
|dva-c03-d1-040|[kaq-audit-dva-c03-d1-036-040.md](#audit-kaq-audit-dva-c03-d1-036-040)|
|dva-c03-d1-041|[kaq-audit-dva-c03-d1-041-045.md](#audit-kaq-audit-dva-c03-d1-041-045)|
|dva-c03-d1-042|[kaq-audit-dva-c03-d1-041-045.md](#audit-kaq-audit-dva-c03-d1-041-045)|
|dva-c03-d1-043|[kaq-audit-dva-c03-d1-041-045.md](#audit-kaq-audit-dva-c03-d1-041-045)|
|dva-c03-d1-044|[kaq-audit-dva-c03-d1-041-045.md](#audit-kaq-audit-dva-c03-d1-041-045)|
|dva-c03-d1-045|[kaq-audit-dva-c03-d1-041-045.md](#audit-kaq-audit-dva-c03-d1-041-045)|
|dva-c03-d1-046|[kaq-audit-dva-c03-d1-046-050.md](#audit-kaq-audit-dva-c03-d1-046-050)|
|dva-c03-d1-047|[kaq-audit-dva-c03-d1-046-050.md](#audit-kaq-audit-dva-c03-d1-046-050)|
|dva-c03-d1-048|[kaq-audit-dva-c03-d1-046-050.md](#audit-kaq-audit-dva-c03-d1-046-050)|
|dva-c03-d1-049|[kaq-audit-dva-c03-d1-046-050.md](#audit-kaq-audit-dva-c03-d1-046-050)|
|dva-c03-d1-050|[kaq-audit-dva-c03-d1-046-050.md](#audit-kaq-audit-dva-c03-d1-046-050)|
|dva-c03-d1-051|[kaq-audit-dva-c03-d1-051-055.md](#audit-kaq-audit-dva-c03-d1-051-055)|
|dva-c03-d1-052|[kaq-audit-dva-c03-d1-051-055.md](#audit-kaq-audit-dva-c03-d1-051-055)|
|dva-c03-d1-053|[kaq-audit-dva-c03-d1-051-055.md](#audit-kaq-audit-dva-c03-d1-051-055)|
|dva-c03-d1-054|[kaq-audit-dva-c03-d1-051-055.md](#audit-kaq-audit-dva-c03-d1-051-055)|
|dva-c03-d1-055|[kaq-audit-dva-c03-d1-051-055.md](#audit-kaq-audit-dva-c03-d1-051-055)|
|dva-c03-d1-056|[kaq-audit-dva-c03-d1-056-060.md](#audit-kaq-audit-dva-c03-d1-056-060)|
|dva-c03-d1-057|[kaq-audit-dva-c03-d1-056-060.md](#audit-kaq-audit-dva-c03-d1-056-060)|
|dva-c03-d1-058|[kaq-audit-dva-c03-d1-056-060.md](#audit-kaq-audit-dva-c03-d1-056-060)|
|dva-c03-d1-059|[kaq-audit-dva-c03-d1-056-060.md](#audit-kaq-audit-dva-c03-d1-056-060)|
|dva-c03-d1-060|[kaq-audit-dva-c03-d1-056-060.md](#audit-kaq-audit-dva-c03-d1-056-060)|
|dva-c03-d1-061|[kaq-audit-dva-c03-d1-061-065.md](#audit-kaq-audit-dva-c03-d1-061-065)|
|dva-c03-d1-062|[kaq-audit-dva-c03-d1-061-065.md](#audit-kaq-audit-dva-c03-d1-061-065)|
|dva-c03-d1-063|[kaq-audit-dva-c03-d1-061-065.md](#audit-kaq-audit-dva-c03-d1-061-065)|
|dva-c03-d1-064|[kaq-audit-dva-c03-d1-061-065.md](#audit-kaq-audit-dva-c03-d1-061-065)|
|dva-c03-d1-065|[kaq-audit-dva-c03-d1-061-065.md](#audit-kaq-audit-dva-c03-d1-061-065)|
|dva-c03-d1-066|[kaq-audit-dva-c03-d1-066-070.md](#audit-kaq-audit-dva-c03-d1-066-070)|
|dva-c03-d1-067|[kaq-audit-dva-c03-d1-066-070.md](#audit-kaq-audit-dva-c03-d1-066-070)|
|dva-c03-d1-068|[kaq-audit-dva-c03-d1-066-070.md](#audit-kaq-audit-dva-c03-d1-066-070)|
|dva-c03-d1-069|[kaq-audit-dva-c03-d1-066-070.md](#audit-kaq-audit-dva-c03-d1-066-070)|
|dva-c03-d1-070|[kaq-audit-dva-c03-d1-066-070.md](#audit-kaq-audit-dva-c03-d1-066-070)|
|dva-c03-d1-071|[kaq-audit-dva-c03-d1-071-075.md](#audit-kaq-audit-dva-c03-d1-071-075)|
|dva-c03-d1-072|[kaq-audit-dva-c03-d1-071-075.md](#audit-kaq-audit-dva-c03-d1-071-075)|
|dva-c03-d1-073|[kaq-audit-dva-c03-d1-071-075.md](#audit-kaq-audit-dva-c03-d1-071-075)|
|dva-c03-d1-074|[kaq-audit-dva-c03-d1-071-075.md](#audit-kaq-audit-dva-c03-d1-071-075)|
|dva-c03-d1-075|[kaq-audit-dva-c03-d1-071-075.md](#audit-kaq-audit-dva-c03-d1-071-075)|
|dva-c03-d1-076|[kaq-audit-dva-c03-d1-076-080.md](#audit-kaq-audit-dva-c03-d1-076-080)|
|dva-c03-d1-077|[kaq-audit-dva-c03-d1-076-080.md](#audit-kaq-audit-dva-c03-d1-076-080)|
|dva-c03-d1-078|[kaq-audit-dva-c03-d1-076-080.md](#audit-kaq-audit-dva-c03-d1-076-080)|
|dva-c03-d1-079|[kaq-audit-dva-c03-d1-076-080.md](#audit-kaq-audit-dva-c03-d1-076-080)|
|dva-c03-d1-080|[kaq-audit-dva-c03-d1-076-080.md](#audit-kaq-audit-dva-c03-d1-076-080)|
|dva-c03-d1-081|[kaq-audit-dva-c03-d1-081-085.md](#audit-kaq-audit-dva-c03-d1-081-085)|
|dva-c03-d1-082|[kaq-audit-dva-c03-d1-081-085.md](#audit-kaq-audit-dva-c03-d1-081-085)|
|dva-c03-d1-083|[kaq-audit-dva-c03-d1-081-085.md](#audit-kaq-audit-dva-c03-d1-081-085)|
|dva-c03-d1-084|[kaq-audit-dva-c03-d1-081-085.md](#audit-kaq-audit-dva-c03-d1-081-085)|
|dva-c03-d1-085|[kaq-audit-dva-c03-d1-081-085.md](#audit-kaq-audit-dva-c03-d1-081-085)|
|dva-c03-d1-086|[kaq-audit-dva-c03-d1-086-090.md](#audit-kaq-audit-dva-c03-d1-086-090)|
|dva-c03-d1-087|[kaq-audit-dva-c03-d1-086-090.md](#audit-kaq-audit-dva-c03-d1-086-090)|
|dva-c03-d1-088|[kaq-audit-dva-c03-d1-086-090.md](#audit-kaq-audit-dva-c03-d1-086-090)|
|dva-c03-d1-089|[kaq-audit-dva-c03-d1-086-090.md](#audit-kaq-audit-dva-c03-d1-086-090)|
|dva-c03-d1-090|[kaq-audit-dva-c03-d1-086-090.md](#audit-kaq-audit-dva-c03-d1-086-090)|
|dva-c03-d1-091|[kaq-audit-dva-c03-d1-091-095.md](#audit-kaq-audit-dva-c03-d1-091-095)|
|dva-c03-d1-092|[kaq-audit-dva-c03-d1-091-095.md](#audit-kaq-audit-dva-c03-d1-091-095)|
|dva-c03-d1-093|[kaq-audit-dva-c03-d1-091-095.md](#audit-kaq-audit-dva-c03-d1-091-095)|
|dva-c03-d1-094|[kaq-audit-dva-c03-d1-091-095.md](#audit-kaq-audit-dva-c03-d1-091-095)|
|dva-c03-d1-095|[kaq-audit-dva-c03-d1-091-095.md](#audit-kaq-audit-dva-c03-d1-091-095)|
|dva-c03-d2-001|[kaq-audit-dva-c03-d2-001-005.md](#audit-kaq-audit-dva-c03-d2-001-005)|
|dva-c03-d2-002|[kaq-audit-dva-c03-d2-001-005.md](#audit-kaq-audit-dva-c03-d2-001-005)|
|dva-c03-d2-003|[kaq-audit-dva-c03-d2-001-005.md](#audit-kaq-audit-dva-c03-d2-001-005)|
|dva-c03-d2-004|[kaq-audit-dva-c03-d2-001-005.md](#audit-kaq-audit-dva-c03-d2-001-005)|
|dva-c03-d2-005|[kaq-audit-dva-c03-d2-001-005.md](#audit-kaq-audit-dva-c03-d2-001-005)|
|dva-c03-d2-006|[kaq-audit-dva-c03-d2-006-010.md](#audit-kaq-audit-dva-c03-d2-006-010)|
|dva-c03-d2-007|[kaq-audit-dva-c03-d2-006-010.md](#audit-kaq-audit-dva-c03-d2-006-010)|
|dva-c03-d2-008|[kaq-audit-dva-c03-d2-006-010.md](#audit-kaq-audit-dva-c03-d2-006-010)|
|dva-c03-d2-009|[kaq-audit-dva-c03-d2-006-010.md](#audit-kaq-audit-dva-c03-d2-006-010)|
|dva-c03-d2-010|[kaq-audit-dva-c03-d2-006-010.md](#audit-kaq-audit-dva-c03-d2-006-010)|
|dva-c03-d2-011|[kaq-audit-dva-c03-d2-011-015.md](#audit-kaq-audit-dva-c03-d2-011-015)|
|dva-c03-d2-012|[kaq-audit-dva-c03-d2-011-015.md](#audit-kaq-audit-dva-c03-d2-011-015)|
|dva-c03-d2-013|[kaq-audit-dva-c03-d2-011-015.md](#audit-kaq-audit-dva-c03-d2-011-015)|
|dva-c03-d2-014|[kaq-audit-dva-c03-d2-011-015.md](#audit-kaq-audit-dva-c03-d2-011-015)|
|dva-c03-d2-015|[kaq-audit-dva-c03-d2-011-015.md](#audit-kaq-audit-dva-c03-d2-011-015)|
|dva-c03-d2-016|[kaq-audit-dva-c03-d2-016-020.md](#audit-kaq-audit-dva-c03-d2-016-020)|
|dva-c03-d2-017|[kaq-audit-dva-c03-d2-016-020.md](#audit-kaq-audit-dva-c03-d2-016-020)|
|dva-c03-d2-018|[kaq-audit-dva-c03-d2-016-020.md](#audit-kaq-audit-dva-c03-d2-016-020)|
|dva-c03-d2-019|[kaq-audit-dva-c03-d2-016-020.md](#audit-kaq-audit-dva-c03-d2-016-020)|
|dva-c03-d2-020|[kaq-audit-dva-c03-d2-016-020.md](#audit-kaq-audit-dva-c03-d2-016-020)|
|dva-c03-d2-021|[kaq-audit-dva-c03-d2-021-025.md](#audit-kaq-audit-dva-c03-d2-021-025)|
|dva-c03-d2-022|[kaq-audit-dva-c03-d2-021-025.md](#audit-kaq-audit-dva-c03-d2-021-025)|
|dva-c03-d2-023|[kaq-audit-dva-c03-d2-021-025.md](#audit-kaq-audit-dva-c03-d2-021-025)|
|dva-c03-d2-024|[kaq-audit-dva-c03-d2-021-025.md](#audit-kaq-audit-dva-c03-d2-021-025)|
|dva-c03-d2-025|[kaq-audit-dva-c03-d2-021-025.md](#audit-kaq-audit-dva-c03-d2-021-025)|
|dva-c03-d2-026|[kaq-audit-dva-c03-d2-026-030.md](#audit-kaq-audit-dva-c03-d2-026-030)|
|dva-c03-d2-027|[kaq-audit-dva-c03-d2-026-030.md](#audit-kaq-audit-dva-c03-d2-026-030)|
|dva-c03-d2-028|[kaq-audit-dva-c03-d2-026-030.md](#audit-kaq-audit-dva-c03-d2-026-030)|
|dva-c03-d2-029|[kaq-audit-dva-c03-d2-026-030.md](#audit-kaq-audit-dva-c03-d2-026-030)|
|dva-c03-d2-030|[kaq-audit-dva-c03-d2-026-030.md](#audit-kaq-audit-dva-c03-d2-026-030)|
|dva-c03-d2-031|[kaq-audit-dva-c03-d2-031-035.md](#audit-kaq-audit-dva-c03-d2-031-035)|
|dva-c03-d2-032|[kaq-audit-dva-c03-d2-031-035.md](#audit-kaq-audit-dva-c03-d2-031-035)|
|dva-c03-d2-033|[kaq-audit-dva-c03-d2-031-035.md](#audit-kaq-audit-dva-c03-d2-031-035)|
|dva-c03-d2-034|[kaq-audit-dva-c03-d2-031-035.md](#audit-kaq-audit-dva-c03-d2-031-035)|
|dva-c03-d2-035|[kaq-audit-dva-c03-d2-031-035.md](#audit-kaq-audit-dva-c03-d2-031-035)|
|dva-c03-d2-036|[kaq-audit-dva-c03-d2-036-040.md](#audit-kaq-audit-dva-c03-d2-036-040)|
|dva-c03-d2-037|[kaq-audit-dva-c03-d2-036-040.md](#audit-kaq-audit-dva-c03-d2-036-040)|
|dva-c03-d2-038|[kaq-audit-dva-c03-d2-036-040.md](#audit-kaq-audit-dva-c03-d2-036-040)|
|dva-c03-d2-039|[kaq-audit-dva-c03-d2-036-040.md](#audit-kaq-audit-dva-c03-d2-036-040)|
|dva-c03-d2-040|[kaq-audit-dva-c03-d2-036-040.md](#audit-kaq-audit-dva-c03-d2-036-040)|
|dva-c03-d2-041|[kaq-audit-dva-c03-d2-041-045.md](#audit-kaq-audit-dva-c03-d2-041-045)|
|dva-c03-d2-042|[kaq-audit-dva-c03-d2-041-045.md](#audit-kaq-audit-dva-c03-d2-041-045)|
|dva-c03-d2-043|[kaq-audit-dva-c03-d2-041-045.md](#audit-kaq-audit-dva-c03-d2-041-045)|
|dva-c03-d2-044|[kaq-audit-dva-c03-d2-041-045.md](#audit-kaq-audit-dva-c03-d2-041-045)|
|dva-c03-d2-045|[kaq-audit-dva-c03-d2-041-045.md](#audit-kaq-audit-dva-c03-d2-041-045)|
|dva-c03-d2-046|[kaq-audit-dva-c03-d2-046-050.md](#audit-kaq-audit-dva-c03-d2-046-050)|
|dva-c03-d2-047|[kaq-audit-dva-c03-d2-046-050.md](#audit-kaq-audit-dva-c03-d2-046-050)|
|dva-c03-d2-048|[kaq-audit-dva-c03-d2-046-050.md](#audit-kaq-audit-dva-c03-d2-046-050)|
|dva-c03-d2-049|[kaq-audit-dva-c03-d2-046-050.md](#audit-kaq-audit-dva-c03-d2-046-050)|
|dva-c03-d2-050|[kaq-audit-dva-c03-d2-046-050.md](#audit-kaq-audit-dva-c03-d2-046-050)|
|dva-c03-d2-051|[kaq-audit-dva-c03-d2-051-055.md](#audit-kaq-audit-dva-c03-d2-051-055)|
|dva-c03-d2-052|[kaq-audit-dva-c03-d2-051-055.md](#audit-kaq-audit-dva-c03-d2-051-055)|
|dva-c03-d2-053|[kaq-audit-dva-c03-d2-051-055.md](#audit-kaq-audit-dva-c03-d2-051-055)|
|dva-c03-d2-054|[kaq-audit-dva-c03-d2-051-055.md](#audit-kaq-audit-dva-c03-d2-051-055)|
|dva-c03-d2-055|[kaq-audit-dva-c03-d2-051-055.md](#audit-kaq-audit-dva-c03-d2-051-055)|
|dva-c03-d2-056|[kaq-audit-dva-c03-d2-056-060.md](#audit-kaq-audit-dva-c03-d2-056-060)|
|dva-c03-d2-057|[kaq-audit-dva-c03-d2-056-060.md](#audit-kaq-audit-dva-c03-d2-056-060)|
|dva-c03-d2-058|[kaq-audit-dva-c03-d2-056-060.md](#audit-kaq-audit-dva-c03-d2-056-060)|
|dva-c03-d2-059|[kaq-audit-dva-c03-d2-056-060.md](#audit-kaq-audit-dva-c03-d2-056-060)|
|dva-c03-d2-060|[kaq-audit-dva-c03-d2-056-060.md](#audit-kaq-audit-dva-c03-d2-056-060)|
|dva-c03-d2-061|[kaq-audit-dva-c03-d2-061-065.md](#audit-kaq-audit-dva-c03-d2-061-065)|
|dva-c03-d2-062|[kaq-audit-dva-c03-d2-061-065.md](#audit-kaq-audit-dva-c03-d2-061-065)|
|dva-c03-d2-063|[kaq-audit-dva-c03-d2-061-065.md](#audit-kaq-audit-dva-c03-d2-061-065)|
|dva-c03-d2-064|[kaq-audit-dva-c03-d2-061-065.md](#audit-kaq-audit-dva-c03-d2-061-065)|
|dva-c03-d2-065|[kaq-audit-dva-c03-d2-061-065.md](#audit-kaq-audit-dva-c03-d2-061-065)|
|dva-c03-d2-066|[kaq-audit-dva-c03-d2-066-070.md](#audit-kaq-audit-dva-c03-d2-066-070)|
|dva-c03-d2-067|[kaq-audit-dva-c03-d2-066-070.md](#audit-kaq-audit-dva-c03-d2-066-070)|
|dva-c03-d2-068|[kaq-audit-dva-c03-d2-066-070.md](#audit-kaq-audit-dva-c03-d2-066-070)|
|dva-c03-d2-069|[kaq-audit-dva-c03-d2-066-070.md](#audit-kaq-audit-dva-c03-d2-066-070)|
|dva-c03-d2-070|[kaq-audit-dva-c03-d2-066-070.md](#audit-kaq-audit-dva-c03-d2-066-070)|
|dva-c03-d2-071|[kaq-audit-dva-c03-d2-071-075.md](#audit-kaq-audit-dva-c03-d2-071-075)|
|dva-c03-d2-072|[kaq-audit-dva-c03-d2-071-075.md](#audit-kaq-audit-dva-c03-d2-071-075)|
|dva-c03-d2-073|[kaq-audit-dva-c03-d2-071-075.md](#audit-kaq-audit-dva-c03-d2-071-075)|
|dva-c03-d2-074|[kaq-audit-dva-c03-d2-071-075.md](#audit-kaq-audit-dva-c03-d2-071-075)|
|dva-c03-d2-075|[kaq-audit-dva-c03-d2-071-075.md](#audit-kaq-audit-dva-c03-d2-071-075)|
|dva-c03-d2-076|[kaq-audit-dva-c03-d2-076-080.md](#audit-kaq-audit-dva-c03-d2-076-080)|
|dva-c03-d2-077|[kaq-audit-dva-c03-d2-076-080.md](#audit-kaq-audit-dva-c03-d2-076-080)|
|dva-c03-d2-078|[kaq-audit-dva-c03-d2-076-080.md](#audit-kaq-audit-dva-c03-d2-076-080)|
|dva-c03-d2-079|[kaq-audit-dva-c03-d2-076-080.md](#audit-kaq-audit-dva-c03-d2-076-080)|
|dva-c03-d2-080|[kaq-audit-dva-c03-d2-076-080.md](#audit-kaq-audit-dva-c03-d2-076-080)|
|dva-c03-d2-081|[kaq-audit-dva-c03-next-081-043.md](#audit-kaq-audit-dva-c03-next-081-043)|
|dva-c03-d2-082|[kaq-audit-dva-c03-next-081-043.md](#audit-kaq-audit-dva-c03-next-081-043)|
|dva-c03-d2-083|[kaq-audit-dva-c03-next-081-043.md](#audit-kaq-audit-dva-c03-next-081-043)|
|dva-c03-d3-001|[kaq-audit-dva-c03-d3-001-005.md](#audit-kaq-audit-dva-c03-d3-001-005)|
|dva-c03-d3-002|[kaq-audit-dva-c03-d3-001-005.md](#audit-kaq-audit-dva-c03-d3-001-005)|
|dva-c03-d3-003|[kaq-audit-dva-c03-d3-001-005.md](#audit-kaq-audit-dva-c03-d3-001-005)|
|dva-c03-d3-004|[kaq-audit-dva-c03-d3-001-005.md](#audit-kaq-audit-dva-c03-d3-001-005)|
|dva-c03-d3-005|[kaq-audit-dva-c03-d3-001-005.md](#audit-kaq-audit-dva-c03-d3-001-005)|
|dva-c03-d3-006|[kaq-audit-dva-c03-d3-006-010.md](#audit-kaq-audit-dva-c03-d3-006-010)|
|dva-c03-d3-007|[kaq-audit-dva-c03-d3-006-010.md](#audit-kaq-audit-dva-c03-d3-006-010)|
|dva-c03-d3-008|[kaq-audit-dva-c03-d3-006-010.md](#audit-kaq-audit-dva-c03-d3-006-010)|
|dva-c03-d3-009|[kaq-audit-dva-c03-d3-006-010.md](#audit-kaq-audit-dva-c03-d3-006-010)|
|dva-c03-d3-010|[kaq-audit-dva-c03-d3-006-010.md](#audit-kaq-audit-dva-c03-d3-006-010)|
|dva-c03-d3-011|[kaq-audit-dva-c03-d3-011-015.md](#audit-kaq-audit-dva-c03-d3-011-015)|
|dva-c03-d3-012|[kaq-audit-dva-c03-d3-011-015.md](#audit-kaq-audit-dva-c03-d3-011-015)|
|dva-c03-d3-013|[kaq-audit-dva-c03-d3-011-015.md](#audit-kaq-audit-dva-c03-d3-011-015)|
|dva-c03-d3-014|[kaq-audit-dva-c03-d3-011-015.md](#audit-kaq-audit-dva-c03-d3-011-015)|
|dva-c03-d3-015|[kaq-audit-dva-c03-d3-011-015.md](#audit-kaq-audit-dva-c03-d3-011-015)|
|dva-c03-d3-016|[kaq-audit-dva-c03-d3-016-020.md](#audit-kaq-audit-dva-c03-d3-016-020)|
|dva-c03-d3-017|[kaq-audit-dva-c03-d3-016-020.md](#audit-kaq-audit-dva-c03-d3-016-020)|
|dva-c03-d3-018|[kaq-audit-dva-c03-d3-016-020.md](#audit-kaq-audit-dva-c03-d3-016-020)|
|dva-c03-d3-019|[kaq-audit-dva-c03-d3-016-020.md](#audit-kaq-audit-dva-c03-d3-016-020)|
|dva-c03-d3-020|[kaq-audit-dva-c03-d3-016-020.md](#audit-kaq-audit-dva-c03-d3-016-020)|
|dva-c03-d3-021|[kaq-audit-dva-c03-d3-021-025.md](#audit-kaq-audit-dva-c03-d3-021-025)|
|dva-c03-d3-022|[kaq-audit-dva-c03-d3-021-025.md](#audit-kaq-audit-dva-c03-d3-021-025)|
|dva-c03-d3-023|[kaq-audit-dva-c03-d3-021-025.md](#audit-kaq-audit-dva-c03-d3-021-025)|
|dva-c03-d3-024|[kaq-audit-dva-c03-d3-021-025.md](#audit-kaq-audit-dva-c03-d3-021-025)|
|dva-c03-d3-025|[kaq-audit-dva-c03-d3-021-025.md](#audit-kaq-audit-dva-c03-d3-021-025)|
|dva-c03-d3-026|[kaq-audit-dva-c03-d3-026-030.md](#audit-kaq-audit-dva-c03-d3-026-030)|
|dva-c03-d3-027|[kaq-audit-dva-c03-d3-026-030.md](#audit-kaq-audit-dva-c03-d3-026-030)|
|dva-c03-d3-028|[kaq-audit-dva-c03-d3-026-030.md](#audit-kaq-audit-dva-c03-d3-026-030)|
|dva-c03-d3-029|[kaq-audit-dva-c03-d3-026-030.md](#audit-kaq-audit-dva-c03-d3-026-030)|
|dva-c03-d3-030|[kaq-audit-dva-c03-d3-026-030.md](#audit-kaq-audit-dva-c03-d3-026-030)|
|dva-c03-d3-031|[kaq-audit-dva-c03-d3-031-035.md](#audit-kaq-audit-dva-c03-d3-031-035)|
|dva-c03-d3-032|[kaq-audit-dva-c03-d3-031-035.md](#audit-kaq-audit-dva-c03-d3-031-035)|
|dva-c03-d3-033|[kaq-audit-dva-c03-d3-031-035.md](#audit-kaq-audit-dva-c03-d3-031-035)|
|dva-c03-d3-034|[kaq-audit-dva-c03-d3-031-035.md](#audit-kaq-audit-dva-c03-d3-031-035)|
|dva-c03-d3-035|[kaq-audit-dva-c03-d3-031-035.md](#audit-kaq-audit-dva-c03-d3-031-035)|
|dva-c03-d3-036|[kaq-audit-dva-c03-d3-036-040.md](#audit-kaq-audit-dva-c03-d3-036-040)|
|dva-c03-d3-037|[kaq-audit-dva-c03-d3-036-040.md](#audit-kaq-audit-dva-c03-d3-036-040)|
|dva-c03-d3-038|[kaq-audit-dva-c03-d3-036-040.md](#audit-kaq-audit-dva-c03-d3-036-040)|
|dva-c03-d3-039|[kaq-audit-dva-c03-d3-036-040.md](#audit-kaq-audit-dva-c03-d3-036-040)|
|dva-c03-d3-040|[kaq-audit-dva-c03-d3-036-040.md](#audit-kaq-audit-dva-c03-d3-036-040)|
|dva-c03-d3-041|[kaq-audit-dva-c03-d3-041-d4-011-014.md](#audit-kaq-audit-dva-c03-d3-041-d4-011-014)|
|dva-c03-d3-042|[kaq-audit-dva-c03-next-081-043.md](#audit-kaq-audit-dva-c03-next-081-043)|
|dva-c03-d3-043|[kaq-audit-dva-c03-next-081-043.md](#audit-kaq-audit-dva-c03-next-081-043)|
|dva-c03-d3-044|[kaq-audit-dva-c03-d3-044-048.md](#audit-kaq-audit-dva-c03-d3-044-048)|
|dva-c03-d3-045|[kaq-audit-dva-c03-d3-044-048.md](#audit-kaq-audit-dva-c03-d3-044-048)|
|dva-c03-d3-046|[kaq-audit-dva-c03-d3-044-048.md](#audit-kaq-audit-dva-c03-d3-044-048)|
|dva-c03-d3-047|[kaq-audit-dva-c03-d3-044-048.md](#audit-kaq-audit-dva-c03-d3-044-048)|
|dva-c03-d3-048|[kaq-audit-dva-c03-d3-044-048.md](#audit-kaq-audit-dva-c03-d3-044-048)|
|dva-c03-d3-049|[kaq-audit-dva-c03-d3-049-053.md](#audit-kaq-audit-dva-c03-d3-049-053)|
|dva-c03-d3-050|[kaq-audit-dva-c03-d3-049-053.md](#audit-kaq-audit-dva-c03-d3-049-053)|
|dva-c03-d3-051|[kaq-audit-dva-c03-d3-049-053.md](#audit-kaq-audit-dva-c03-d3-049-053)|
|dva-c03-d3-052|[kaq-audit-dva-c03-d3-049-053.md](#audit-kaq-audit-dva-c03-d3-049-053)|
|dva-c03-d3-053|[kaq-audit-dva-c03-d3-049-053.md](#audit-kaq-audit-dva-c03-d3-049-053)|
|dva-c03-d3-054|[kaq-audit-dva-c03-d3-054-058.md](#audit-kaq-audit-dva-c03-d3-054-058)|
|dva-c03-d3-055|[kaq-audit-dva-c03-d3-054-058.md](#audit-kaq-audit-dva-c03-d3-054-058)|
|dva-c03-d3-056|[kaq-audit-dva-c03-d3-054-058.md](#audit-kaq-audit-dva-c03-d3-054-058)|
|dva-c03-d3-057|[kaq-audit-dva-c03-d3-054-058.md](#audit-kaq-audit-dva-c03-d3-054-058)|
|dva-c03-d3-058|[kaq-audit-dva-c03-d3-054-058.md](#audit-kaq-audit-dva-c03-d3-054-058)|
|dva-c03-d3-059|[kaq-audit-dva-c03-d3-059-063.md](#audit-kaq-audit-dva-c03-d3-059-063)|
|dva-c03-d3-060|[kaq-audit-dva-c03-d3-059-063.md](#audit-kaq-audit-dva-c03-d3-059-063)|
|dva-c03-d3-061|[kaq-audit-dva-c03-d3-059-063.md](#audit-kaq-audit-dva-c03-d3-059-063)|
|dva-c03-d3-062|[kaq-audit-dva-c03-d3-059-063.md](#audit-kaq-audit-dva-c03-d3-059-063)|
|dva-c03-d3-063|[kaq-audit-dva-c03-d3-059-063.md](#audit-kaq-audit-dva-c03-d3-059-063)|
|dva-c03-d3-064|[kaq-audit-dva-c03-d3-064-068.md](#audit-kaq-audit-dva-c03-d3-064-068)|
|dva-c03-d3-065|[kaq-audit-dva-c03-d3-064-068.md](#audit-kaq-audit-dva-c03-d3-064-068)|
|dva-c03-d3-066|[kaq-audit-dva-c03-d3-064-068.md](#audit-kaq-audit-dva-c03-d3-064-068)|
|dva-c03-d3-067|[kaq-audit-dva-c03-d3-064-068.md](#audit-kaq-audit-dva-c03-d3-064-068)|
|dva-c03-d3-068|[kaq-audit-dva-c03-d3-064-068.md](#audit-kaq-audit-dva-c03-d3-064-068)|
|dva-c03-d3-069|[kaq-audit-dva-c03-next-069-059.md](#audit-kaq-audit-dva-c03-next-069-059)|
|dva-c03-d4-001|[kaq-audit-dva-c03-d4-001-005.md](#audit-kaq-audit-dva-c03-d4-001-005)|
|dva-c03-d4-002|[kaq-audit-dva-c03-d4-001-005.md](#audit-kaq-audit-dva-c03-d4-001-005)|
|dva-c03-d4-003|[kaq-audit-dva-c03-d4-001-005.md](#audit-kaq-audit-dva-c03-d4-001-005)|
|dva-c03-d4-004|[kaq-audit-dva-c03-d4-001-005.md](#audit-kaq-audit-dva-c03-d4-001-005)|
|dva-c03-d4-005|[kaq-audit-dva-c03-d4-001-005.md](#audit-kaq-audit-dva-c03-d4-001-005)|
|dva-c03-d4-006|[kaq-audit-dva-c03-d4-006-010.md](#audit-kaq-audit-dva-c03-d4-006-010)|
|dva-c03-d4-007|[kaq-audit-dva-c03-d4-006-010.md](#audit-kaq-audit-dva-c03-d4-006-010)|
|dva-c03-d4-008|[kaq-audit-dva-c03-d4-006-010.md](#audit-kaq-audit-dva-c03-d4-006-010)|
|dva-c03-d4-009|[kaq-audit-dva-c03-d4-006-010.md](#audit-kaq-audit-dva-c03-d4-006-010)|
|dva-c03-d4-010|[kaq-audit-dva-c03-d4-006-010.md](#audit-kaq-audit-dva-c03-d4-006-010)|
|dva-c03-d4-011|[kaq-audit-dva-c03-d3-041-d4-011-014.md](#audit-kaq-audit-dva-c03-d3-041-d4-011-014)|
|dva-c03-d4-012|[kaq-audit-dva-c03-d3-041-d4-011-014.md](#audit-kaq-audit-dva-c03-d3-041-d4-011-014)|
|dva-c03-d4-013|[kaq-audit-dva-c03-d3-041-d4-011-014.md](#audit-kaq-audit-dva-c03-d3-041-d4-011-014)|
|dva-c03-d4-014|[kaq-audit-dva-c03-d3-041-d4-011-014.md](#audit-kaq-audit-dva-c03-d3-041-d4-011-014)|
|dva-c03-d4-015|[kaq-audit-dva-c03-d4-015-019.md](#audit-kaq-audit-dva-c03-d4-015-019)|
|dva-c03-d4-016|[kaq-audit-dva-c03-d4-015-019.md](#audit-kaq-audit-dva-c03-d4-015-019)|
|dva-c03-d4-017|[kaq-audit-dva-c03-d4-015-019.md](#audit-kaq-audit-dva-c03-d4-015-019)|
|dva-c03-d4-018|[kaq-audit-dva-c03-d4-015-019.md](#audit-kaq-audit-dva-c03-d4-015-019)|
|dva-c03-d4-019|[kaq-audit-dva-c03-d4-015-019.md](#audit-kaq-audit-dva-c03-d4-015-019)|
|dva-c03-d4-020|[kaq-audit-dva-c03-d4-020-024.md](#audit-kaq-audit-dva-c03-d4-020-024)|
|dva-c03-d4-021|[kaq-audit-dva-c03-d4-020-024.md](#audit-kaq-audit-dva-c03-d4-020-024)|
|dva-c03-d4-022|[kaq-audit-dva-c03-d4-020-024.md](#audit-kaq-audit-dva-c03-d4-020-024)|
|dva-c03-d4-023|[kaq-audit-dva-c03-d4-020-024.md](#audit-kaq-audit-dva-c03-d4-020-024)|
|dva-c03-d4-024|[kaq-audit-dva-c03-d4-020-024.md](#audit-kaq-audit-dva-c03-d4-020-024)|
|dva-c03-d4-025|[kaq-audit-dva-c03-d4-025-029.md](#audit-kaq-audit-dva-c03-d4-025-029)|
|dva-c03-d4-026|[kaq-audit-dva-c03-d4-025-029.md](#audit-kaq-audit-dva-c03-d4-025-029)|
|dva-c03-d4-027|[kaq-audit-dva-c03-d4-025-029.md](#audit-kaq-audit-dva-c03-d4-025-029)|
|dva-c03-d4-028|[kaq-audit-dva-c03-d4-025-029.md](#audit-kaq-audit-dva-c03-d4-025-029)|
|dva-c03-d4-029|[kaq-audit-dva-c03-d4-025-029.md](#audit-kaq-audit-dva-c03-d4-025-029)|
|dva-c03-d4-030|[kaq-audit-dva-c03-d4-030-034.md](#audit-kaq-audit-dva-c03-d4-030-034)|
|dva-c03-d4-031|[kaq-audit-dva-c03-d4-030-034.md](#audit-kaq-audit-dva-c03-d4-030-034)|
|dva-c03-d4-032|[kaq-audit-dva-c03-d4-030-034.md](#audit-kaq-audit-dva-c03-d4-030-034)|
|dva-c03-d4-033|[kaq-audit-dva-c03-d4-030-034.md](#audit-kaq-audit-dva-c03-d4-030-034)|
|dva-c03-d4-034|[kaq-audit-dva-c03-d4-030-034.md](#audit-kaq-audit-dva-c03-d4-030-034)|
|dva-c03-d4-035|[kaq-audit-dva-c03-d4-035-039.md](#audit-kaq-audit-dva-c03-d4-035-039)|
|dva-c03-d4-036|[kaq-audit-dva-c03-d4-035-039.md](#audit-kaq-audit-dva-c03-d4-035-039)|
|dva-c03-d4-037|[kaq-audit-dva-c03-d4-035-039.md](#audit-kaq-audit-dva-c03-d4-035-039)|
|dva-c03-d4-038|[kaq-audit-dva-c03-d4-035-039.md](#audit-kaq-audit-dva-c03-d4-035-039)|
|dva-c03-d4-039|[kaq-audit-dva-c03-d4-035-039.md](#audit-kaq-audit-dva-c03-d4-035-039)|
|dva-c03-d4-040|[kaq-audit-dva-c03-d4-040-044.md](#audit-kaq-audit-dva-c03-d4-040-044)|
|dva-c03-d4-041|[kaq-audit-dva-c03-d4-040-044.md](#audit-kaq-audit-dva-c03-d4-040-044)|
|dva-c03-d4-042|[kaq-audit-dva-c03-d4-040-044.md](#audit-kaq-audit-dva-c03-d4-040-044)|
|dva-c03-d4-043|[kaq-audit-dva-c03-d4-040-044.md](#audit-kaq-audit-dva-c03-d4-040-044)|
|dva-c03-d4-044|[kaq-audit-dva-c03-d4-040-044.md](#audit-kaq-audit-dva-c03-d4-040-044)|
|dva-c03-d4-045|[kaq-audit-dva-c03-d4-045-049.md](#audit-kaq-audit-dva-c03-d4-045-049)|
|dva-c03-d4-046|[kaq-audit-dva-c03-d4-045-049.md](#audit-kaq-audit-dva-c03-d4-045-049)|
|dva-c03-d4-047|[kaq-audit-dva-c03-d4-045-049.md](#audit-kaq-audit-dva-c03-d4-045-049)|
|dva-c03-d4-048|[kaq-audit-dva-c03-d4-045-049.md](#audit-kaq-audit-dva-c03-d4-045-049)|
|dva-c03-d4-049|[kaq-audit-dva-c03-d4-045-049.md](#audit-kaq-audit-dva-c03-d4-045-049)|
|dva-c03-d4-050|[kaq-audit-dva-c03-d4-050-054.md](#audit-kaq-audit-dva-c03-d4-050-054)|
|dva-c03-d4-051|[kaq-audit-dva-c03-d4-050-054.md](#audit-kaq-audit-dva-c03-d4-050-054)|
|dva-c03-d4-052|[kaq-audit-dva-c03-d4-050-054.md](#audit-kaq-audit-dva-c03-d4-050-054)|
|dva-c03-d4-053|[kaq-audit-dva-c03-d4-050-054.md](#audit-kaq-audit-dva-c03-d4-050-054)|
|dva-c03-d4-054|[kaq-audit-dva-c03-d4-050-054.md](#audit-kaq-audit-dva-c03-d4-050-054)|
|dva-c03-d4-055|[kaq-audit-dva-c03-d4-055.md](#audit-kaq-audit-dva-c03-d4-055)|
|dva-c03-d4-056|[kaq-audit-dva-c03-next-069-059.md](#audit-kaq-audit-dva-c03-next-069-059)|
|dva-c03-d4-057|[kaq-audit-dva-c03-next-069-059.md](#audit-kaq-audit-dva-c03-next-069-059)|
|dva-c03-d4-058|[kaq-audit-dva-c03-next-069-059.md](#audit-kaq-audit-dva-c03-next-069-059)|
|dva-c03-d4-059|[kaq-audit-dva-c03-next-069-059.md](#audit-kaq-audit-dva-c03-next-069-059)|
|dva-c03-d4-060|[kaq-audit-dva-c03-d4-060-064.md](#audit-kaq-audit-dva-c03-d4-060-064)|
|dva-c03-d4-061|[kaq-audit-dva-c03-d4-060-064.md](#audit-kaq-audit-dva-c03-d4-060-064)|
|dva-c03-d4-062|[kaq-audit-dva-c03-d4-060-064.md](#audit-kaq-audit-dva-c03-d4-060-064)|
|dva-c03-d4-063|[kaq-audit-dva-c03-d4-060-064.md](#audit-kaq-audit-dva-c03-d4-060-064)|
|dva-c03-d4-064|[kaq-audit-dva-c03-d4-060-064.md](#audit-kaq-audit-dva-c03-d4-060-064)|
|dva-c03-d4-065|[kaq-audit-dva-c03-d4-065-069.md](#audit-kaq-audit-dva-c03-d4-065-069)|
|dva-c03-d4-066|[kaq-audit-dva-c03-d4-065-069.md](#audit-kaq-audit-dva-c03-d4-065-069)|
|dva-c03-d4-067|[kaq-audit-dva-c03-d4-065-069.md](#audit-kaq-audit-dva-c03-d4-065-069)|
|dva-c03-d4-068|[kaq-audit-dva-c03-d4-065-069.md](#audit-kaq-audit-dva-c03-d4-065-069)|
|dva-c03-d4-069|[kaq-audit-dva-c03-d4-065-069.md](#audit-kaq-audit-dva-c03-d4-065-069)|

## 旧practice差分

旧DVA-C02台帳の対象ファイルは現行DVA-C03と完全一致しなかった。revisionは10言語×10問で一致（practice-01〜06=2、07〜10=1）したが、現行9翻訳はprompt/choices/learning等に差分があったため、旧証跡を流用せず、現行DVA-C03の100セルを再読し、現行sourceのAWS一次資料を対応する埋め込み監査記録へ記録した。

## 集計

- 現行dva-c03-d1〜d4: 316問×10言語=3,160セル、各バッチ台帳でPASS。
- 旧practice ID: 10問×10言語=100セル、現行版再読台帳でPASS。
- 合計: 326問×10言語=3,260セル、未確認0。
- 教材・翻訳・索引ファイルは編集していない。



## 埋め込み監査記録（外部台帳に依存しない根拠）

以下はID別対応表が参照する各監査台帳の作成時スナップショットである。各セクションに対象ID、問題別判定、言語別判定、AWS公式一次資料URLを含む。


<a id="audit-kaq-audit-dva-c03-completeness"></a>
### kaq-audit-dva-c03-completeness.md

# DVA-C03 mock-2026-11 監査完了性台帳

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 正本配列のDVA-C03 IDを抽出し、`kaq-audit-dva-c03*.md`に記録されたID集合と突合した。
- 正本IDを抽出し、この文書に収録した各監査記録の実施対象と突合した。

## 結果

- 正本実在問題数: 316
- 台帳記録済み問題数: 316
- 未監査ID: 0
- `dva-c03-d4-055`を含む後続IDも既存台帳でカバー済み。正本末尾は`dva-c03-d4-069`。
- 追加の問題・翻訳・AWS一次資料照合対象はない。
- 教材・翻訳・索引ファイルは変更していない。

## 結論

DVA-C03 mock-2026-11の正本316問について、既存の独立台帳により日本語＋9翻訳の監査証跡が全件存在する。未対応の監査IDはない。


<a id="audit-kaq-audit-dva-c03-d1-001-005"></a>
### kaq-audit-dva-c03-d1-001-005.md

# DVA-C02 公開問題バンク横断監査（次の5問）

## バンク確認

`src/certificationCourses.ts` の `developerCourse` は、practice/mock に `courses/dva-c03/mock-2026-11.json`、archives に `courses/dva-c02/questions.json`、`courses/dva-c02/mock-2026-11.json`、`courses/dva-c03/archive-2026-11-21.json` を登録している。

確認した件数:

- `public/courses/dva-c02/questions.json`: 6
- `public/courses/dva-c02/mock-2026-11.json`: 10（前回監査済み）
- `public/courses/dva-c03/archive-2026-11-21.json`: 1
- `public/courses/dva-c03/mock-2026-11.json`: 326

前回のDVA-C02 practice-01〜10を除き、公開practice/mockで最初に現れる5問として、次を選定した。

- 対象path: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d1-001`〜`dva-c03-d1-005`
- 各revision: 1

各IDについて日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` の全prompt、全4 choices、correct、各choice explanation、learning.reason/conceptを個別実読した。翻訳ファイルは同じpath配下の各localeを確認。practice-06〜10は前回監査済み内容と重複するため除外。

## AWS一次資料

- DynamoDB Query pagination: <https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Query.Pagination.html>
- API Gateway mapping/model: <https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/models-mappings.html>
- Step Functions StartSyncExecution: <https://docs.aws.amazon.com/step-functions/latest/apireference/API_StartSyncExecution.html>
- Bedrock EventBridge state changes: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/monitoring-eventbridge-create-rule-ex.html>
- SDK retry behavior: <https://docs.aws.amazon.com/ja_jp/sdkref/latest/guide/feature-retry-behavior.html>

## 問題別判定

### dva-c03-d1-001 — PASS

DynamoDB QueryでFilterExpression適用後のItemsが空でもLastEvaluatedKeyがあれば、Bの通り次QueryのExclusiveStartKeyに渡してキーがなくなるまで継続する。AWS資料はフィルター前にページ上限が適用され、空Items＋LastEvaluatedKeyがあり得ることを明記。A/C/Dは走査位置を失う。全10言語で顧客ID、配送済みFilterExpression、空Items、LastEvaluatedKey、ExclusiveStartKey、4選択肢、B正答、reason/conceptの意味を保持しPASS。

### dva-c03-d1-002 — PASS

API Gateway REST APIのJSON本文検証を将来のContent-Typeにも適用する設定として、Dの`$default` Content-Typeへのmethod request model関連付けが正答。マッピングテンプレートやヘッダー存在検査では本文schema検証にならない。全10言語でContent-Type、400、JSON model、`$default`、4選択肢、D正答、reason/conceptの区別を保持しPASS。

### dva-c03-d1-003 — PASS

Step Functions `StartSyncExecution` のHTTP 200は実行業務の成功を意味しないため、Aの通り応答`status`が`SUCCEEDED`の場合のみ成功扱いにする。AWS API資料はHTTP 200でもstatusが`FAILED`/`TIMED_OUT`になり得ることを示す。全10言語で同期Express、HTTP 200、status、SUCCEEDED、output、4選択肢、A正答、reason/conceptを保持しPASS。

### dva-c03-d1-004 — PASS

Bedrock Batch Inferenceのジョブ全体完了を検知するには、BのEventBridge `Batch Inference Job State Change`で`detail.status=Completed`を選択し、job ARNを一意キーにする。AWS公式例が同じイベントパターンを示す。全10言語でS3複数出力、Completed、EventBridge、job ARN、再配信の重複防止、4選択肢、B正答を保持しPASS。

### dva-c03-d1-005 — PASS

SDK adaptive retryのレートリミッターはクライアントインスタンス単位で全リソースへ共有され、初回要求も遅延し得る。従ってCの移行用adaptive clientと会員API用standard clientの分離が正答。AWS SDK公式資料の「単一リソースにadaptive」「複数リソース共有を避ける」と一致。全10言語でDynamoDB別テーブル、adaptive/standard、初回要求、client単位、4選択肢、C正答、reason/conceptを保持しPASS。

## 未監査

今回の対象外は、`dva-c03-d1-006`以降、DVA-C03 archiveの唯一の`dva-c03-d1-082`、および前回までに監査済みのDVA-C02 practice-01〜10。その他の翻訳manifest・教材本文も未監査。



<a id="audit-kaq-audit-dva-c03-d1-006-010"></a>
### kaq-audit-dva-c03-d1-006-010.md

# DVA-C03 mock d1-006〜010監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d1-006`〜`dva-c03-d1-010`（各revision 1）
- 各IDの日本語正本と en/de/es/fr/it/ko/pt/zh-CN/zh-TW のprompt、全4 choices、correct、各choice explanation、learning.reason/conceptを個別実読。計50設問。
- practice-11以降と他archiveは未監査。

## AWS一次資料

- SQS FIFO key terms: <https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-key-terms.html>
- Lambda OnFailure: <https://docs.aws.amazon.com/ja_jp/lambda/latest/api/API_OnFailure.html>
- S3 multipart upload: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/mpuoverview.html>
- DynamoDB transactions: <https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/transaction-apis.html>
- DynamoDB TTL filtering: <https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/ttl-expired-items.html>

## 判定

### dva-c03-d1-006 — PASS

SQS FIFOで顧客内順序を保ちつつ顧客間を独立処理するには、Bの顧客ID=`MessageGroupId`、イベント固有ID=`MessageDeduplicationId`が正答。AWS資料のグループ単位の順序・重複排除の説明と一致。全10言語で同じ顧客順序、他顧客並列、再送重複排除、4選択肢、B正答、reason/conceptを保持しPASS。

### dva-c03-d1-007 — PASS

非同期Lambdaの最終失敗に元イベントと応答情報を標準SQSへ送るには、Dの`OnFailure` destinationが正答。AWS資料はDLQがイベント本文のみなのに対し、destinationのinvocation recordはrequest/response詳細を含むと説明。全10言語で非同期、最終失敗、標準SQS、元要求・応答、4選択肢、D正答を保持しPASS。

### dva-c03-d1-008 — PASS

S3 multipart uploadで同じUploadId/PartNumberを再送すると旧partが上書きされるため、Aの最新ETagを各PartNumberとともに番号順でCompleteMultipartUploadへ渡すのが正答。AWS資料の「part番号ごとのETagを記録しComplete時に指定」「同じ番号は上書き」と一致。全10言語でUploadId、PartNumber、最新ETag、順序、4選択肢、A正答を保持しPASS。

### dva-c03-d1-009 — PASS

同一在庫項目にConditionCheckとUpdateを同時指定できないため、CのUpdate自体にConditionExpressionを付け、注文Putと同じTransactWriteItemsに含めるのが正答。AWS資料の同一項目への複数action禁止とall-or-nothingを確認。全10言語で在庫条件、注文Put、原子性、4選択肢、C正答を保持しPASS。

### dva-c03-d1-010 — PASS

TTLの物理削除を待たず期限切れを除外するには、AのQuery `FilterExpression`でepoch秒の有効期限を現在時刻より後に限定する。AWS資料も期限切れpending削除項目をQuery/ScanのFilterExpressionで除外する例を提示。全10言語でTTL遅延、epoch秒、FilterExpression、4選択肢、A正答、reason/conceptを保持しPASS。

翻訳個別判定（全5問共通）: `en PASS; de PASS; es PASS; fr PASS; it PASS; ko PASS; pt PASS; zh-CN PASS; zh-TW PASS`。各言語で設問条件、全選択肢、正答、選択肢解説、learning.reason/conceptの意味脱落・追加なし。



<a id="audit-kaq-audit-dva-c03-d1-011-015"></a>
### kaq-audit-dva-c03-d1-011-015.md

# DVA-C03 mock d1-011〜015監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d1-011`〜`dva-c03-d1-015`（各revision 1）
- 日本語正本＋en/de/es/fr/it/ko/pt/zh-CN/zh-TWを、prompt、全4 choices、correct、各choice explanation、learning.reason/conceptまで個別実読。計50設問。
- `d1-016`以降は未監査。

## AWS一次資料

- Lambda handler再利用: <https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/nodejs-handler.html>
- EventBridge Scheduler自動削除: <https://docs.aws.amazon.com/ja_jp/scheduler/latest/UserGuide/managing-schedule-delete.html>
- API Gateway passthrough: <https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/integration-passthrough-behaviors.html>
- SNS本文フィルタ: <https://docs.aws.amazon.com/ja_jp/sns/latest/dg/sns-message-filtering-scope.html>
- S3 If-Match: <https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html>

## 判定

### dva-c03-d1-011 — PASS

Lambdaの実行環境再利用によるHTTPS接続再利用とテナント状態分離について、D「SDKクライアントはハンドラー外で再利用し、ヘッダーは毎回ハンドラー内生成」が正答。AWS資料のクライアント外部初期化・接続再利用推奨と、呼び出し間のユーザーデータ漏洩防止に一致。全10言語でテナント別ヘッダー、接続再利用、4選択肢、D正答、reason/conceptを保持しPASS。

### dva-c03-d1-012 — PASS

EventBridge Schedulerの一度限りスケジュールを完了後に自動削除するには、Bの`ActionAfterCompletion=DELETE`が正答。AWS資料も最後のターゲット呼び出し後に削除し、作成枠を解放すると説明。全10言語で一度限り、完了後削除、再試行維持、4選択肢、B正答を保持しPASS。

### dva-c03-d1-013 — PASS

API Gateway非プロキシ統合で、テンプレートゼロの移行前は通し、テンプレート追加後の未一致Content-Typeは415にするにはAの`WHEN_NO_TEMPLATES`が正答。AWS資料の挙動と一致。全10言語で移行前後、application/json、415、passthrough設定、4選択肢、A正答を保持しPASS。

### dva-c03-d1-014 — PASS

SNSメッセージ属性ではなくJSON本文`event.kind`を購読単位で絞るには、Cの`FilterPolicyScope=MessageBody`と本文フィルターが正答。AWS資料はデフォルトMessageAttributesと本文フィルターの切替を明記。全10言語でshipment、購読単位、本文スコープ、4選択肢、C正答を保持しPASS。

### dva-c03-d1-015 — PASS

HeadObjectで得たETagと一致する内容だけGetObjectするには、Bの`If-Match`が正答。不一致時412で本文を取得せず再検査できる。AWS API資料と一致し、If-None-Matchとの違いもAで明確。全10言語でETag、条件付きGET、412、再検査、4選択肢、B正答、reason/conceptを保持しPASS。

翻訳個別判定（全5問共通）: `en PASS; de PASS; es PASS; fr PASS; it PASS; ko PASS; pt PASS; zh-CN PASS; zh-TW PASS`。意味の脱落・追加・正答変更なし。



<a id="audit-kaq-audit-dva-c03-d1-016-020"></a>
### kaq-audit-dva-c03-d1-016-020.md

# DVA-C03 mock-2026-11 監査台帳（d1-016〜d1-020）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-016`〜`dva-c03-d1-020`（5問、全て revision 1）。既存台帳と正本配列を突合し、未監査配列の最初の5問として選定。
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [API Gateway HTTP API Lambda 統合](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html): payload 2.0 の `cookies` 配列要素が個別の `set-cookie` ヘッダーになる。
- [Step Functions Distributed Map](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/state-map-distributed.html): S3 CSV の ItemReader、子実行履歴、同時実行を扱える。
- [DynamoDB BatchGetItem](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_BatchGetItem.html): `UnprocessedKeys` を指数バックオフで再試行し、応答順は保証されない。
- [DynamoDB UpdateItem / ReturnValues](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_UpdateItem.html): `UPDATED_NEW` は更新後の変更属性だけを返す。
- [DynamoDB GSI](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/GSI.html): GSI の投影外属性は本体へ主キーで追加取得する。

## 問題別判定

### `dva-c03-d1-016` — PASS（正答 B）

HTTP API payload 2.0 で複数 Cookie を別々の `Set-Cookie` として返すには、レスポンス `cookies` 配列へ個別要素を入れる B が正しい。`headers` の重複キーや payload 1.0 の `multiValueHeaders`、JSON本文では要件を満たさない。9翻訳も形式2.0の専用配列を保持した。

### `dva-c03-d1-017` — PASS（正答 C）

S3 の大量 CSV を行単位で処理し、子実行履歴と同時実行上限を分けるには Standard 親の Distributed Map、S3 CSV ItemReader、`MaxConcurrency` を使う C が正しい。Inline Map、Parallel、単一 Express 実行では履歴分離または大規模データ要件を満たさない。9翻訳も S3入力・子実行・並列上限を保持した。

### `dva-c03-d1-018` — PASS（正答 A、E）

`UnprocessedKeys` だけを指数バックオフで再要求する A と、主キーを取得して応答項目を入力順に並べ直す E が正しい。BatchGetItem は入力順を保証せず、応答にないキーが即不存在とは限らない。9翻訳も再試行と順序再構成を分離して保持した。

### `dva-c03-d1-019` — PASS（正答 C）

追加読み取りなしで自分の UpdateItem が変更した属性の更新後値を返すには `ReturnValues=UPDATED_NEW` の C が正しい。ALL_OLD/UPDATED_OLD は更新前、後続 GetItem は別ワーカーの更新を含み得る。9翻訳も属性範囲と更新前後の区別を保持した。

### `dva-c03-d1-020` — PASS（正答 D）

KEYS_ONLY GSI で検索後、投影外の `shipmentDate` を強整合で取得するには GSI から本体主キーを得てテーブルへ `BatchGetItem` する D が正しい。GSI Query の ProjectionExpression、ConsistentRead、ALL_ATTRIBUTES では投影外属性を補えない。9翻訳も GSI と本体の二段階取得を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-016 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-017 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-018 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-019 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-020 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は `dva-c03-d1-021` 以降。


<a id="audit-kaq-audit-dva-c03-d1-021-025"></a>
### kaq-audit-dva-c03-d1-021-025.md

# DVA-C03 mock-2026-11 監査台帳（d1-021〜d1-025）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-021`〜`dva-c03-d1-025`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [S3 GetObject](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/API/API_GetObject.html): `Range` で要求したバイト範囲だけ取得できる。
- [S3 通知イベント構造](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/notification-content-structure.html): オブジェクトキーは URL エンコードされた値として通知される。
- [EventBridge ターゲット入力変換](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-transform-target-input.html): JSONPath 抽出とテンプレートでターゲットごとの入力を作る。
- [SQS 可視性タイムアウト](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html): `ChangeMessageVisibility` で個別メッセージの不可視期間を延長できる。
- [SQS 短い/長いポーリング](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html): `WaitTimeSeconds` の正値で長いポーリングを使う。

## 問題別判定

### `dva-c03-d1-021` — PASS（正答 C）

大きな S3 オブジェクトの末尾だけ読むには `GetObject` に末尾長の `Range` を指定する C が正しい。`HeadObject` は本文を返さず、全体取得後の切り出しは転送量を削減せず、`ListParts` は未完了 multipart 用である。9翻訳も部分取得と全体転送の差を保持した。

### `dva-c03-d1-022` — PASS（正答 A）

S3 通知のキーを SDK 用に戻すにはフォーム URL エンコード規則で一度だけデコードする A が正しい。単純な `+` 置換や percent-only デコード、反復デコードでは元のキーを正しく復元できない。9翻訳も空白・文字 `+`・一度だけの正規化を保持した。

### `dva-c03-d1-023` — PASS（正答 D）

受信 Lambda だけに元イベントから orderId を抽出し固定種別と組み合わせた JSON を渡すには、対象ターゲットの Input Transformer を使う D が正しい。イベントパターンは選別、定数入力は動的 orderId 不可、InputPath 単独はテンプレート構築不可。9翻訳もターゲット単位の変換を保持した。

### `dva-c03-d1-024` — PASS（正答 B）

処理中の個別メッセージだけを隠し続けるには、期限前に現在の ReceiptHandle で `ChangeMessageVisibility` を実行し、完了後に削除する B が正しい。WaitTimeSeconds は受信待ちで、0 は即時再可視化、先行削除は回復性を損なう。9翻訳も個別リース延長と標準キューの重複配信を保持した。

### `dva-c03-d1-025` — PASS（正答 B）

空応答を減らし、到着時に早く返すには `ReceiveMessage` の `WaitTimeSeconds` を正値にし、HTTP タイムアウトをそれより長くする B が正しい。可視性、HTTP timeout 単独、最大件数は長いポーリング設定にならない。9翻訳もサービス側待機と早期返却の意味を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-021 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-022 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-023 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-024 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-025 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は `dva-c03-d1-026` 以降。


<a id="audit-kaq-audit-dva-c03-d1-026-030"></a>
### kaq-audit-dva-c03-d1-026-030.md

# DVA-C03 mock-2026-11 監査台帳（d1-026〜d1-030）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-026`〜`dva-c03-d1-030`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [Kinesis 拡張ファンアウトコンシューマー](https://docs.aws.amazon.com/ja_jp/streams/latest/dev/enhanced-consumers.html): `SubscribeToShard` でコンシューマーごとの専用読み取りスループットを使う。
- [Lambda 一時ストレージ](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/configuration-ephemeral-storage.html): `/tmp` を 512MB〜10,240MB の範囲で設定できる。
- [Bedrock クライアント側ツール使用](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/tool-use-client-side.html): アプリがツールを実行し、同じ `toolUseId` の `toolResult` を返す。
- [EventBridge アーカイブイベントのリプレイ](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-replay-archived-event.html): 時間範囲と対象ルールを指定してリプレイできる。
- [DynamoDB StreamSpecification](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_StreamSpecification.html): `NEW_AND_OLD_IMAGES` で変更前後の項目像を記録する。

## 問題別判定

### `dva-c03-d1-026` — PASS（正答 C）

同一ストリームの監査読み取りで分析との共有枠競合を避けるには、監査用コンシューマーを登録して拡張ファンアウト `SubscribeToShard` で読む C が正しい。取得件数・イテレーター変更・パーティションキーでは専用読み取り枠にならない。9翻訳も書き込み分散と購読者読み取り枠の分離を保持した。

### `dva-c03-d1-027` — PASS（正答 D）

展開時だけ必要な8GB作業領域には Lambda の一時ストレージを余裕込みで設定し、`/tmp` を使う D が正しい。メモリ・タイムアウト・読み取り専用ルートファイルシステムでは容量を増やせない。9翻訳も実行環境内一時ファイルと共有ストレージの区別を保持した。

### `dva-c03-d1-028` — PASS（正答 A）

Bedrock Converse のクライアント側ツールでは、アプリが許可した在庫ツールを実行し、同じ `toolUseId` の `toolResult` を会話へ追加して再度 Converse を呼ぶ A が正しい。モデルや Bedrock がアプリ関数を自動実行するわけではない。9翻訳も要求と結果の識別子対応を保持した。

### `dva-c03-d1-029` — PASS（正答 B）

障害期間のイベントを分析ルールだけへ再送し、通常イベントの課金ルールを変えないには、期間と同一イベントバス上の分析ルールを対象にリプレイする B が正しい。全ルールへのリプレイやルール削除は課金再処理を招く。9翻訳もアーカイブ保持とリプレイ対象の違いを保持した。

### `dva-c03-d1-030` — PASS（正答 C）

変更イベント時点の旧プランと新プランを比較するには `StreamViewType=NEW_AND_OLD_IMAGES` で `OldImage` と `NewImage` を比較する C が正しい。現在値の再取得やシーケンス番号からの推定では当該変更の対を復元できない。9翻訳もイベント内の前後画像と後続更新の影響を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-026 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-027 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-028 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-029 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-030 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は `dva-c03-d1-031` 以降。


<a id="audit-kaq-audit-dva-c03-d1-031-035"></a>
### kaq-audit-dva-c03-d1-031-035.md

# DVA-C03 mock-2026-11 監査台帳（d1-031〜d1-035）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-031`〜`dva-c03-d1-035`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## 一次資料

- [DynamoDB と S3 の大きな項目の使い分け](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/bp-use-s3-too.html): 大きな本体を S3、検索メタデータを DynamoDB に置く。
- [Step Functions サービス統合](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/connect-to-resource.html): `waitForTaskToken` で外部サービスのコールバックを待てる。
- [SNS Raw Message Delivery](https://docs.aws.amazon.com/ja_jp/sns/latest/dg/sns-large-payload-raw-message-delivery.html): Raw 配信の SQS メッセージ属性数制約と通知エンベロープを確認する。
- [S3 オブジェクト整合性チェック](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/checking-object-integrity-upload.html): `ChecksumSHA256` で受信時のチェックサム検証を指定できる。
- [Kiro Specs](https://kiro.dev/docs/specs/): 要件を仕様の受入条件へ反映し、設計・タスクを更新する。（AWS公式資料ではなく、対象項目の公式一次資料。）

## 問題別判定

### `dva-c03-d1-031` — PASS（正答 A）

600KB超でサイズ変動する帳票本体を S3、検索属性とオブジェクト識別子を DynamoDB に分ける A が正しい。DynamoDB 項目上限は GSI・圧縮・容量設定で増えず、S3/DynamoDB の二重書き込み整合を別途扱う必要がある。9翻訳も検索メタデータと本体保存の分離を保持した。

### `dva-c03-d1-032` — PASS（正答 D）

Standard ワークフローから SQS へ依頼し、審査完了を待つには `waitForTaskToken` でトークンをメッセージへ含め、完了時に `SendTaskSuccess/Failure` を呼ぶ D が正しい。SendMessage 成功、可視性設定、Express 無期限待機では業務完了を返せない。9翻訳も依頼受付とコールバック完了の分離を保持した。

### `dva-c03-d1-033` — PASS（正答 C）

SNS Raw Message Delivery の SQS 属性上限を避けつつ全属性を保持するには、対象購読の Raw を無効化し SNS 通知 JSON のエンベロープを受信側で解析する C が正しい。属性名変更・SQS受信指定・メッセージサイズ変更では制約を解消しない。9翻訳もエンベロープ解析と属性保持を保持した。

### `dva-c03-d1-034` — PASS（正答 B）

単一 PutObject の受信内容を期待 SHA-256 と比較して不一致なら拒否するには、期待値を Base64 の `ChecksumSHA256` で渡す B が正しい。メタデータ保存、ETag仮定、ContentLength比較は受信時ハッシュ検証にならない。9翻訳も記録用メタデータとサービス検証の差を保持した。

### `dva-c03-d1-035` — PASS（正答 C）

請求仕様の変更を今後の生成・レビューへ反映するには、Spec の `requirements.md` に新しい受入条件を記録し、その条件で設計・実装タスクを更新する C が正しい。チャット追記、完了マーク変更、設計だけの修正では共有された要件起点が古いまま残る。9翻訳も要件・設計・作業項目の整合を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-031 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-032 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-033 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-034 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-035 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は `dva-c03-d1-036` 以降。


<a id="audit-kaq-audit-dva-c03-d1-036-040"></a>
### kaq-audit-dva-c03-d1-036-040.md

# DVA-C03 mock-2026-11 監査台帳（d1-036〜d1-040）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-036`〜`dva-c03-d1-040`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [Lambda の SQS イベントソースフィルタリング](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/with-sqs-filtering.html)
- [API Gateway HTTP API パラメータマッピング](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-parameter-mapping.html)
- [API Gateway Lambda 非プロキシ統合エラー](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/handle-errors-in-lambda-integration.html)
- [EventBridge イベントパターン演算子](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-create-pattern-operators.html)
- [EventBridge ターゲット DLQ](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-rule-dlq.html)

## 問題別判定

- `dva-c03-d1-036` — PASS（B）。共有 SQS の消費後フィルター不一致は元キューへ戻らず削除され得るため、請求・配送を送信時に別キューへ分ける。9翻訳も消費時選別と配信時振り分けの差を保持。
- `dva-c03-d1-037` — PASS（C）。HTTP API 統合リクエストの `overwrite:header.X-Service-Trace` に `$context.requestId` を設定し、利用者値を上書きする。9翻訳も方向・場所・上書きを保持。
- `dva-c03-d1-038` — PASS（D）。非プロキシ統合で 409 メソッドレスポンスと Lambda エラー接頭辞に対応する `selectionPattern` の統合レスポンスを定義する。9翻訳もプロキシ/非プロキシの差を保持。
- `dva-c03-d1-039` — PASS（A）。共通の発行元・種別条件に加え、`detail.$or` で severity/customerTier のいずれかを表現する。9翻訳も AND/OR と異なるフィールドの条件を保持。
- `dva-c03-d1-040` — PASS（B）。EventBridge ターゲットに SQS DLQ を設定し、EventBridge の送信権限を与える。キュー到達後の消費失敗用 DLQ とは別段階。9翻訳も配送失敗と消費失敗を区別。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-036 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-037 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-038 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-039 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-040 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は `dva-c03-d1-041` 以降。


<a id="audit-kaq-audit-dva-c03-d1-041-045"></a>
### kaq-audit-dva-c03-d1-041-045.md

# DVA-C03 mock-2026-11 監査台帳（d1-041〜d1-045）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-041`〜`dva-c03-d1-045`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [SQS ReceiveMessage](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/APIReference/API_ReceiveMessage.html): FIFO の `ReceiveRequestAttemptId` で同一受信試行を再試行できる。
- [Kinesis PutRecord](https://docs.aws.amazon.com/ja_jp/kinesis/latest/APIReference/API_PutRecord.html): `SequenceNumberForOrdering` で同一キーの順序を指定する。
- [DynamoDB TransactGetItems](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_TransactGetItems.html): 複数項目をトランザクションで読み取る。
- [DynamoDB UpdateExpression](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Expressions.UpdateExpressions.html): `if_not_exists` で欠落属性だけ初期化する。
- [DynamoDB Query KeyConditionExpression](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Query.KeyConditionExpressions.html): パーティションキー等値とソートキー `begins_with` で読み取り範囲を絞る。

## 問題別判定

- `dva-c03-d1-041` — PASS（D）。FIFO の受信開始時から同じ `ReceiveRequestAttemptId` で期限内に再試行し、同一論理受信を再現する。送信重複排除ID、待機値、MessageGroupId は受信再試行を識別しない。
- `dva-c03-d1-042` — PASS（B）。前の `PutRecord` の SequenceNumber を次の `SequenceNumberForOrdering` に渡し、同一送信元・パーティションキーの順序を指定する。
- `dva-c03-d1-043` — PASS（C）。関連する2項目を同じ `TransactGetItems` で読み、個別 GetItem/BatchGetItem 間の更新による混在を避ける。
- `dva-c03-d1-044` — PASS（A）。`updatedAt` を SET し、`createdBy` は `if_not_exists(createdBy, :actor)` で欠落時のみ初期化する。既存値があっても更新全体は失敗しない。
- `dva-c03-d1-045` — PASS（B）。tenantId の等値とソートキー `begins_with(..., "2026-10-")` を KeyCondition に置き、他月を読む前に除外する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-041 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-042 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-043 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-044 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-045 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-046 以降。


<a id="audit-kaq-audit-dva-c03-d1-046-050"></a>
### kaq-audit-dva-c03-d1-046-050.md

# DVA-C03 mock-2026-11 監査台帳（d1-046〜d1-050）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-046`〜`dva-c03-d1-050`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [S3 オブジェクトバージョン取得](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/RetrievingObjectVersions.html): 保存した Version ID を `GetObject` に指定する。
- [S3 UploadPartCopy](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/API/API_UploadPartCopy.html): S3 内の範囲をパート単位でコピーする。
- [S3 通知イベント構造](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/notification-content-structure.html): 同一バケット・キーの sequencer を桁合わせして順序比較する。
- [S3 CopyObject](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/API/API_CopyObject.html): `MetadataDirective=REPLACE` では保持するメタデータも明示する。
- [Lambda 非同期エラー処理](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/invocation-async-error-handling.html): 関数エラー再試行とスロットリング等の一時配信エラーを区別する。

## 問題別判定

- `dva-c03-d1-046` — PASS（C）。承認時に記録した Version ID をキーと共に GetObject に指定し、後続版に影響されず当時の内容を読む。
- `dva-c03-d1-047` — PASS（B）。8GB の S3 内コピーは multipart upload と `UploadPartCopy` で範囲ごとにコピーし、アプリを本文が通過しないようにする。
- `dva-c03-d1-048` — PASS（D）。バケット・キー単位で sequencer を保持し、短い値を左0埋めして比較し、新しい値のみインデックスへ反映する。
- `dva-c03-d1-049` — PASS（A）。既存メタデータを取得し、`REPLACE` で新 Content-Type と維持値を全て明示する。タグは HTTP メタデータではない。
- `dva-c03-d1-050` — PASS（C）。関数エラーの再試行0と、実行前のスロットリングによる非同期キュー再試行は別であり、後者は制限内で再配信される。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-046 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-047 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-048 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-049 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-050 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-051 以降。


<a id="audit-kaq-audit-dva-c03-d1-051-055"></a>
### kaq-audit-dva-c03-d1-051-055.md

# DVA-C03 mock-2026-11 監査台帳（d1-051〜d1-055）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-051`〜`dva-c03-d1-055`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## 一次資料

- [Step Functions エラー処理](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/concepts-error-handling.html)
- [Step Functions ResultPath](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/input-output-resultpath.html)
- [Bedrock 会話推論](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/conversation-inference.html)
- [Bedrock ConverseStream API](https://docs.aws.amazon.com/ja_jp/bedrock/latest/APIReference/API_runtime_ConverseStream.html)
- [Kiro steering](https://kiro.dev/docs/steering/)（AWS公式資料ではなく、対象項目の公式一次資料）

## 問題別判定

- `dva-c03-d1-051` — PASS（B）。任意パスの存在・非nullを Choice で先に分岐し、既定値経路へ送る。States.ALL では States.Runtime を捕捉できない。
- `dva-c03-d1-052` — PASS（D）。`ResultPath=$.tax` で元入力を維持したまま Task 結果を tax 下へ追加する。
- `dva-c03-d1-053` — PASS（A）。関連する user/assistant 発言を順序どおり messages に含め、最新発言と共に Converse へ送る。Bedrock は利用者履歴を自動復元しない。
- `dva-c03-d1-054` — PASS（B、D）。`contentBlockDelta` のテキスト差分を逐次表示し、metadata の usage を利用量として記録する。
- `dva-c03-d1-055` — PASS（C）。注文ディレクトリに一致する `fileMatch` steering と `fileMatchPattern` を定義し、対象ファイル時だけ自動適用する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-051 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-052 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-053 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-054 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-055 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-056 以降。


<a id="audit-kaq-audit-dva-c03-d1-056-060"></a>
### kaq-audit-dva-c03-d1-056-060.md

# DVA-C03 mock-2026-11 監査台帳（d1-056〜d1-060）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-056`〜`dva-c03-d1-060`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [DynamoDB Sparse Index](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/bp-indexes-general-sparse-indexes.html)
- [DynamoDB LSI](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/LSI.html)
- [Lambda S3 イベント通知](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/with-s3.html)
- [S3 不完全 multipart upload のライフサイクル](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html)
- [Aurora Data API](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/data-api.calling.cli.html)

## 問題別判定

- `dva-c03-d1-056` — PASS（D）。未処理項目だけに存在する GSI キーを付け、処理完了時に削除する sparse index で、元注文は保持しつつ掲載範囲を絞る。
- `dva-c03-d1-057` — PASS（C）。テーブル作成時に同一 customerId の LSI を定義し、確定日時範囲を Query、強整合読み取りを使う。GSI は強整合不可、LSI は後付け不可。
- `dva-c03-d1-058` — PASS（D）。S3 通知の prefix を `incoming/` に限定し、processed/ の書き込みで変換 Lambda を起動しない。
- `dva-c03-d1-059` — PASS（B）。ライフサイクルの `AbortIncompleteMultipartUpload` で未完了パートだけを指定日数後に片付ける。
- `dva-c03-d1-060` — PASS（B、E）。`BeginTransaction` の同じ transactionId を2つの ExecuteStatement に渡し、成功時 Commit、失敗時 Rollback を同じIDで行う。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-056 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-057 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-058 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-059 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-060 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-061 以降。


<a id="audit-kaq-audit-dva-c03-d1-061-065"></a>
### kaq-audit-dva-c03-d1-061-065.md

# DVA-C03 mock-2026-11 監査台帳（d1-061〜d1-065）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-061`〜`dva-c03-d1-065`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [Lambda 関数 URL のレスポンスストリーミング](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/config-rs-invoke-furls.html)
- [Lambda EFS ファイルシステム](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/configuration-filesystem.html)
- [Kinesis GetShardIterator](https://docs.aws.amazon.com/ja_jp/kinesis/latest/APIReference/API_GetShardIterator.html)
- [EventBridge Scheduler スケジュールタイプ](https://docs.aws.amazon.com/ja_jp/scheduler/latest/UserGuide/schedule-types.html)
- [EventBridge スキーマコードバインディング](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-schema-code-bindings.html)

## 問題別判定

- `dva-c03-d1-061` — PASS（A、D）。関数 URL を `RESPONSE_STREAM` にし、ストリーミング対応ハンドラーで部分データを順次書く。認証設定を外したり Transfer-Encoding だけ追加しても配信されない。
- `dva-c03-d1-062` — PASS（B、E）。各 Lambda に同じ EFS アクセスポイントとローカルマウントパスを設定し、サブネットからマウントターゲットへ NFS 到達性・許可を整える。
- `dva-c03-d1-063` — PASS（D）。保存済みの最終処理番号の後から読むため `AFTER_SEQUENCE_NUMBER` と同番号を GetShardIterator に指定する。
- `dva-c03-d1-064` — PASS（C）。平日9時の cron と `America/New_York` タイムゾーンを Scheduler に指定し、夏時間を自動考慮する。
- `dva-c03-d1-065` — PASS（D）。指定スキーマ版からコードバインディングを生成・取得し、受信アプリへ組み込む。リプレイ・イベントパターン・入力変換は型生成ではない。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-061 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-062 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-063 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-064 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-065 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-066 以降。


<a id="audit-kaq-audit-dva-c03-d1-066-070"></a>
### kaq-audit-dva-c03-d1-066-070.md

# DVA-C03 mock-2026-11 監査台帳（d1-066〜d1-070）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-066`〜`dva-c03-d1-070`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [SNS Publish](https://docs.aws.amazon.com/ja_jp/sns/latest/api/API_Publish.html)
- [Kinesis レコードプロセッサのスケーリング](https://docs.aws.amazon.com/ja_jp/streams/latest/dev/kinesis-record-processor-scaling.html)
- [Step Functions Wait](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/state-wait.html)
- [Step Functions ItemSelector](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/input-output-itemselector.html)
- [API Gateway Lambda プロキシのバイナリー](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/lambda-proxy-binary-media.html)

## 問題別判定

- `dva-c03-d1-066` — PASS（A）。`MessageStructure=json` で default/sms/email を1回の Publish に渡し、購読プロトコルごとの本文を選ぶ。
- `dva-c03-d1-067` — PASS（C）。Kinesis Client Library に親シャード完了後の子シャード処理と依存追跡を任せる。拡張ファンアウトは帯域分離であり順序管理ではない。
- `dva-c03-d1-068` — PASS（D）。Wait の `TimestampPath=$.releaseAt` で入力からUTC絶対時刻を読み、その時刻まで待つ。
- `dva-c03-d1-069` — PASS（D）。`ItemSelector` で `$$.Map.Item.Value` と共通 `$.requestId` を各反復の必要な入力へ組み立てる。
- `dva-c03-d1-070` — PASS（B、D）。Lambda proxy の body をBase64文字列、`isBase64Encoded=true` とし、REST API の `binaryMediaTypes` に `application/pdf` を登録する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-066 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-067 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-068 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-069 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-070 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-071 以降。


<a id="audit-kaq-audit-dva-c03-d1-071-075"></a>
### kaq-audit-dva-c03-d1-071-075.md

# DVA-C03 mock-2026-11 監査台帳（d1-071〜d1-075）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-071`〜`dva-c03-d1-075`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## 一次資料

- [API Gateway HTTP API AWSサービス統合](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html)
- [API Gateway WebSocket 接続への呼び出し](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/apigateway-how-to-call-websocket-api-connections.html)
- [Bedrock 構造化出力](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/structured-output.html)
- [Bedrock Converse API](https://docs.aws.amazon.com/ja_jp/bedrock/latest/APIReference/API_runtime_Converse.html)
- [Kiro hooks](https://kiro.dev/docs/hooks/)（AWS公式資料ではなく、対象項目の公式一次資料）

## 問題別判定

- `dva-c03-d1-071` — PASS（A、C）。HTTP API の AWS サービス統合で SQS `SendMessage` サブタイプを選び、キューURL・MessageBody と API Gateway の実行権限を設定する。
- `dva-c03-d1-072` — PASS（A）。対象 connectionId に対して管理 API の `PostToConnection` を呼び、既存 WebSocket クライアントへ非同期完了通知を送る。
- `dva-c03-d1-073` — PASS（D）。Converse の `outputConfig.textFormat` に対応 JSON Schema を指定し、型・必須項目を構造として制約する。
- `dva-c03-d1-074` — PASS（D）。モデル固有の推論設定は `additionalModelRequestFields` に渡す。response field paths は出力取得指定である。
- `dva-c03-d1-075` — PASS（A）。対象パスに一致するファイル保存フックで既存テストのシェルコマンドを実行し、実コマンドの成否で回帰を判定する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-071 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-072 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-073 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-074 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-075 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-076 以降。


<a id="audit-kaq-audit-dva-c03-d1-076-080"></a>
### kaq-audit-dva-c03-d1-076-080.md

# DVA-C03 mock-2026-11 監査台帳（d1-076〜d1-080）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-076`〜`dva-c03-d1-080`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [DynamoDB TransactWriteItems](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_TransactWriteItems.html)
- [DynamoDB Streams](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Streams.html)
- [S3 ListObjectsV2](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/API/API_ListObjectsV2.html)
- [CloudFront キャッシュ/オリジンリクエストポリシー](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/understanding-how-origin-request-policies-and-cache-policies-work-together.html)
- [Lambda 非同期呼び出し設定](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/invocation-async-configuring.html)

## 問題別判定

- `dva-c03-d1-076` — PASS（B）。同じ固定 `ClientRequestToken` と同じリクエストを再送し、TransactWriteItems の冪等性で数量二重加算を防ぐ。
- `dva-c03-d1-077` — PASS（D）。同一項目の変更は DynamoDB Streams の順序で処理し、シャード間・項目間の順序を推測しない。
- `dva-c03-d1-078` — PASS（A）。ListObjectsV2 の `Prefix=customer-a/` と `Delimiter=/` で直下 Contents と一階層下 CommonPrefixes を表示する。
- `dva-c03-d1-079` — PASS（D）。Origin Request Policy で `X-Device-Class` を転送し、Cache Policy のキーには加えずキャッシュ分割を増やさない。
- `dva-c03-d1-080` — PASS（B、D）。`MaximumEventAgeInSeconds=120` で受理後期限を制限し、OnFailure の SQS 送信先で期限切れイベントを調査できるようにする。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-076 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-077 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-078 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-079 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-080 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-081 以降。


<a id="audit-kaq-audit-dva-c03-d1-081-085"></a>
### kaq-audit-dva-c03-d1-081-085.md

# DVA-C03 mock-2026-11 監査台帳（d1-081〜d1-085）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-081`〜`dva-c03-d1-085`（未監査集合と正本配列を照合した次の5問。d1-081、d1-083〜d1-085 は revision 1、d1-082 は revision 2）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [SQS 遅延キュー](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-delay-queues.html)
- [SNS デッドレターキュー](https://docs.aws.amazon.com/ja_jp/sns/latest/dg/sns-dead-letter-queues.html)
- [Step Functions Parallel](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/state-parallel.html)
- [Step Functions ECS 統合](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/connect-ecs.html)
- [EventBridge Pipes](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-pipes.html)

## 問題別判定

- `dva-c03-d1-081` — PASS（C）。FIFO キューの `DelaySeconds=45` で全新規メッセージの初回配送を遅らせる。個別遅延や受信待機、可視性タイムアウトではない。
- `dva-c03-d1-082` — PASS（B）。失敗中の SNS 購読の `RedrivePolicy` を調査用 SQS DLQ に向け、SNS の送信権限を設定する。SQS 消費側 DLQ と配送失敗を混同しない。
- `dva-c03-d1-083` — PASS（B）。任意の販促 Task だけ既知タイムアウトを Catch して空結果へ進め、必須在庫枝の失敗は Parallel へ伝播させる。
- `dva-c03-d1-084` — PASS（A）。Standard で `arn:aws:states:::ecs:runTask.sync` を使い、ECS タスク終了まで待ってから次状態へ進む。
- `dva-c03-d1-085` — PASS（A）。EventBridge Pipes で DynamoDB Streams をソース、INSERT フィルター、既存 Lambda エンリッチメント、SQS ターゲットへつなぐ。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-081 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-082 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-083 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-084 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-085 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-086 以降。


<a id="audit-kaq-audit-dva-c03-d1-086-090"></a>
### kaq-audit-dva-c03-d1-086-090.md

# DVA-C03 mock-2026-11 監査台帳（d1-086〜d1-090）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-086`〜`dva-c03-d1-090`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [AppSync JavaScript リゾルバー](https://docs.aws.amazon.com/ja_jp/appsync/latest/devguide/resolver-reference-overview-js.html)
- [AWS SDK for Java S3 ストリーミング](https://docs.aws.amazon.com/ja_jp/sdk-for-java/latest/developer-guide/best-practices-s3-uploads.html)
- [API Gateway WebSocket ルート](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/websocket-api-develop-routes.html)
- [Bedrock InferenceConfiguration](https://docs.aws.amazon.com/ja_jp/bedrock/latest/APIReference/API_runtime_InferenceConfiguration.html)
- [Bedrock Prompt management のテスト](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/prompt-management-test.html)

## 問題別判定

- `dva-c03-d1-086` — PASS（A）。AppSync パイプラインの直前関数結果 `ctx.prev.result` から契約IDを取り、次のデータソースキーへ渡す。
- `dva-c03-d1-087` — PASS（B）。S3AsyncClient の multipart を有効化し、長さ未指定の AsyncRequestBody で SDK にパート管理を任せる。
- `dva-c03-d1-088` — PASS（C）。WebSocket の route selection expression を `$request.body.action` とし、join/send の route key に統合を割り当てる。
- `dva-c03-d1-089` — PASS（B）。Converse の `inferenceConfig.stopSequences` に区切り文字を指定し、生成時点で停止する。
- `dva-c03-d1-090` — PASS（A、B）。`promptVariables` で商品名を渡し、`modelId` に検証済みプロンプトバージョン ARN を指定してドラフトから分離する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-086 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-087 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-088 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-089 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-090 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-091 以降。


<a id="audit-kaq-audit-dva-c03-d1-091-095"></a>
### kaq-audit-dva-c03-d1-091-095.md

# DVA-C03 mock-2026-11 監査台帳（d1-091〜d1-095）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d1-091`〜`dva-c03-d1-095`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [Kiro correctness specs](https://kiro.dev/docs/specs/correctness/)（AWS公式資料ではなく、対象項目の公式一次資料）
- [S3 削除マーカー管理](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/ManagingDelMarkers.html)
- [AppSync Lambda リゾルバー](https://docs.aws.amazon.com/ja_jp/appsync/latest/devguide/resolver-reference-lambda-js.html)
- [EventBridge PutEvents](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-putevents.html)
- [SQS MessageDeduplicationId](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html)

## 問題別判定

- `dva-c03-d1-091` — PASS（D）。Spec の不変条件を明記し、有効入力を生成するプロパティベーステストで反例縮小まで行う。
- `dva-c03-d1-092` — PASS（B）。削除マーカーの Version ID を指定して DeleteObject し、直前のデータ版を通常 GET に戻す。
- `dva-c03-d1-093` — PASS（A）。AppSync Lambda BatchInvoke の結果を入力と同じ順序・同じ長さで返し、欠落著者位置は null にする。
- `dva-c03-d1-094` — PASS（C）。FailedEntryCount と各結果の ErrorCode、同一インデックスを対応付け、再試行可能な失敗入力だけ再送する。
- `dva-c03-d1-095` — PASS（C）。明示的な業務操作IDを MessageDeduplicationId にし、同一操作の再送では再利用する。MessageGroupId は顧客単位の順序を維持する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d1-091 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-092 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-093 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-094 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d1-095 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d1-096 以降。


<a id="audit-kaq-audit-dva-c03-d2-001-005"></a>
### kaq-audit-dva-c03-d2-001-005.md

# DVA-C03 mock d2-001〜005監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c02-d1-016`の次に配列順で現れる `dva-c03-d2-001`〜`dva-c03-d2-005`（各revision 1）。IDの配列上の分類がd2へ切り替わるため、ファイル上の実在IDを明記。
- 日本語正本＋en/de/es/fr/it/ko/pt/zh-CN/zh-TWを、prompt、全4 choices（d2-004のみ5 choices）、correct、各choice explanation、learning.reason/conceptまで個別実読。計50設問。
- d2-006以降は未監査。

## AWS一次資料

- API Gateway JWT scopes: <https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-jwt-authorizer.html>
- KMS EncryptionContext: <https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/encrypt_context.html>
- CloudFront signed cookies/custom policy: <https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/private-content-setting-signed-cookie-custom-policy.html>
- Bedrock VPC interface endpoint: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/vpc-interface-endpoints.html>
- Bedrock ApplyGuardrail: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/guardrails-use-independent-api.html>

## 判定

### dva-c03-d2-001 — PASS

HTTP API JWT routeで取消操作だけを制限するには、Cのroute authorization scope `orders/cancel`を同じJWT authorizerへ設定する。AWS資料のscope/scp比較、issuer/audience検証と一致。全10言語でCognito、access/ID token、scope、4選択肢、C正答、reason/conceptを保持しPASS。

### dva-c03-d2-002 — PASS

共有KMS対称キーで顧客誤紐付けを検出するには、AのEncrypt/Decrypt双方で同じ顧客IDをEncryptionContextに入れる。AWS資料のEncryptionContextが暗号文にバインドされ、同じ値が復号に必要なAADである説明と一致。全10言語で顧客ID、Encrypt/Decrypt、EncryptionContext、4選択肢、A正答を保持しPASS。

### dva-c03-d2-003 — PASS

URLを書き換えずマニフェストと複数セグメントを30分だけ許可するには、DのCloudFront署名付きCookie＋カスタムポリシー＋信頼済みキーグループが正答。AWS資料の複数制限ファイル・URL維持・Resource/期限指定と一致。全10言語で複数セグメント、パス、期限、Cookie、4選択肢、D正答を保持しPASS。

### dva-c03-d2-004 — PASS

NATなしのVPCからBedrock runtimeへ接続する二つの設定はBとE。`bedrock-runtime` interface endpoint、Private DNS/DNS解決、endpoint security groupのTCP 443を指定する。全10言語で5選択肢、B/E正答、control-planeとの違い、IAMとネットワークの分離を保持しPASS。

### dva-c03-d2-005 — PASS

現行推論先がguardrail非対応でも出力を表示前に検査するには、Bの`ApplyGuardrail`へ出力テキストを`source=OUTPUT`で渡す。全10言語で独立呼び出し、OUTPUT/INPUT区別、介入時分岐、4選択肢、B正答を保持しPASS。

翻訳個別判定（全5問共通）: `en PASS; de PASS; es PASS; fr PASS; it PASS; ko PASS; pt PASS; zh-CN PASS; zh-TW PASS`。意味の脱落・追加・正答変更なし。



<a id="audit-kaq-audit-dva-c03-d2-006-010"></a>
### kaq-audit-dva-c03-d2-006-010.md

# DVA-C03 mock d2-006〜010監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: 配列順で `dva-c03-d2-006`〜`dva-c03-d2-010`（全件 revision 1）。同一IDを別コース・別銀行から参照していない。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を、各IDについて prompt、全choices、correct、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 判定は翻訳の構造一致ではなく、各言語本文の意味を日本語正本と個別照合した結果。d2-011以降は未監査。

## AWS公式日本語一次資料

- IAMポリシーとセッションポリシー: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access_policies.html>
- AssumeRoleとセッションポリシー: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_roles_use_switch-role-api.html>
- DynamoDB条件キー（LeadingKeys/ForAllValues/BatchGetItem）: <https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/specifying-conditions.html>
- S3 SSE-KMS: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/UsingKMSEncryption.html>
- S3マルチパート＋KMS権限: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/mpuoverview.html>
- Secrets Managerシークレットの版ラベル: <https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/whats-in-a-secret.html>
- GetSecretValue（未指定時AWSCURRENT）: <https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/apireference/API_GetSecretValue.html>
- CloudWatch Logsデータ保護ポリシー: <https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/cloudwatch-logs-data-protection-policies.html>
- CloudWatch Logsのマスク解除権限: <https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-viewunmasked.html>

## 問題別判定

### `dva-c03-d2-006` — PASS

共有ロールの元の許可・信頼ポリシーを変更せず、1ジョブのS3範囲だけを一時的に縮める正答は **D**（AssumeRoleのセッションポリシーで対象部門の` s3:GetObject`だけを許可）。選択肢はA（信頼ポリシーをS3 ARNへ変更）、B（RoleSessionNameへプレフィックス）、C（アプリ側GETプレフィックスのみ）、Dを全て実読。IAM公式の「セッション権限はアイデンティティポリシーとセッションポリシーの共通部分で、セッションポリシーは権限を付与せず制限する」と一致。`learning.reason`はセッション単位の縮小、`concept`は追加許可ではないことを説明し、正答・解説とも整合。

### `dva-c03-d2-007` — PASS

テナントIDをパーティションキーとするBatchGetItemを同一テナントに限定する正答は **A**（`dynamodb:LeadingKeys`＋`ForAllValues:StringEquals`でプリンシパルのtenantIdと比較し、キー存在も条件化）。A〜D（ForAnyValue、Scan/Projection、リソースタグ）を全て実読。DynamoDB公式はBatchGetItemでLeadingKeysに全アイテムのパーティションキーが入り、LeadingKeysにはForAllValuesが必要と説明する。`ForAllValues`がキー欠落時に成立し得るため存在確認も組み合わせるという正本の注意、reason/concept、各解説は整合。

### `dva-c03-d2-008` — PASS

既に`kms:GenerateDataKey`があるSSE-KMSの小さなPutObjectは成功するが、マルチパートで拒否される最小追加権限は **C**（アップロードロールへの`kms:Decrypt`）。A〜D（DescribeKey、Encrypt、Decrypt、ReEncryptFrom）を全て実読。S3公式はKMS暗号化マルチパートでキーに`kms:Decrypt`と`kms:GenerateDataKey`、CreateMultipartUploadにGenerateDataKey、UploadPart/UploadPartCopyにDecryptが必要と明記。reason/conceptおよびCの解説はこの差分に一致。

### `dva-c03-d2-009` — PASS

AWSCURRENTが新パスワードへ切り替わった際、旧キャッシュでの新規接続失敗時だけ更新し、処理を二重送信しない正答は **B**（`GetSecretValue`でAWSCURRENTを再取得、キャッシュ更新後、新規接続を一度だけ再試行）。A〜D（固定VersionId、AWSCURRENT、AWSPREVIOUS固定、ListSecretVersionIds＋旧本文）を全て実読。Secrets Manager公式は未指定のVersionStage/VersionIdではAWSCURRENTを返し、AWSCURRENT/AWSPREVIOUS等のステージで版を追跡すると説明する。reason/concept、Bの接続再試行条件を含む解説は整合。

### `dva-c03-d2-010` — PASS

今後取り込むCloudWatch Logsの機密識別情報を通常表示では隠し、承認済み調査ロールだけ解除する正答は **D**（ロググループのデータ保護ポリシーでデータ識別子をマスクし、調査ロールだけに`logs:Unmask`）。A〜D（KMS暗号化、取り込み前削除、アラームのみ、データ保護＋Unmask）を全て実読。CloudWatch公式はデータ保護ポリシーのDe-identifyで機密データを表示時にマスクし、`logs:Unmask`保有者だけが解除できること、ポリシーは将来のログイベントに適用されることを説明する。reason/concept、Dの解説は過去ログへの遡及や削除との違いも正しく保持。

## 言語別個別判定

各問について日本語正本と、各翻訳のprompt・全選択肢・正答・全選択肢解説・learning.reason/conceptを個別に読んだ。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-006 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-007 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-008 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-009 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-010 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、数値・API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-011`以降。


<a id="audit-kaq-audit-dva-c03-d2-011-015"></a>
### kaq-audit-dva-c03-d2-011-015.md

# DVA-C03 mock d2-011〜015監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-011`〜`dva-c03-d2-015`（全件 revision 1、d2-010の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 構造検査だけでなく各翻訳本文の意味を日本語正本と個別照合した。d2-016以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- KMS `kms:ViaService`: <https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/conditions-kms.html>
- CloudFront OACのS3バケットポリシー: <https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/AmazonCloudFront_DevGuide.pdf>
- IAM第三者アクセスとExternalId: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html>
- Bedrock Knowledge BasesのRetrieve: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/kb-how-retrieval.html>
- Bedrock Knowledge Base権限: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/knowledge-base-prereq-permissions-general.html>
- S3条件キー（SecureTransport/PrincipalIsAWSService）: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/amazon-s3-policy-keys.html>

## 問題別判定

### `dva-c03-d2-011` — PASS

S3経由だけでKMSキーを使わせ、ロールの直接KMS API利用や他サービス経由を許可しない条件の正答は **A**（`kms:ViaService`を`s3.ap-northeast-1.amazonaws.com`に一致）。選択肢A〜D（`aws:RequestedRegion`、`kms:CallerAccount`、`kms:EncryptionAlgorithm`を含む）を全て実読。KMS公式は`kms:ViaService`が指定サービスからのリクエストにキー使用を限定し、転送アクセスセッションに適用されると説明する。reason/conceptは主体だけでなくサービス経路を条件化する点を保持し、各選択肢解説も整合。

### `dva-c03-d2-012` — PASS

OACでCloudFrontから非公開S3 RESTオリジンを読むバケットポリシーの正答は **C**（Principalを`cloudfront.amazonaws.com`、`s3:GetObject`、`AWS:SourceArn`を指定ディストリビューションARNに限定）。A〜D（root、全ディストリビューション、Cの限定、閲覧者ロール）を全て実読。CloudFront公式のOACバケットポリシー例と一致し、reason/conceptは配信サービスの許可と閲覧者の権限を分離して説明する。正答・解説とも意味の欠落なし。

### `dva-c03-d2-013` — PASS

同一の委託先プリンシパルを複数顧客で信頼する場合の混乱した代理を防ぐ正答は **B・E**（信頼ポリシーでプリンシパル＋`sts:ExternalId`を自社割当値に一致、委託先が顧客別値を管理してAssumeRoleに送信）。A〜E（RoleSessionName監査、B、権限ポリシーのみ、共通ExternalId、E）を全て実読。IAM公式はExternalIdを信頼ポリシーで検査し、顧客ごとに一意の値を委託先が生成・管理することを説明する。reason/conceptの「長期認証情報の代替ではなく顧客文脈値」も正確。

### `dva-c03-d2-014` — PASS

既存Knowledge Baseから候補文書だけ取得し、回答生成・取り込みを行わないアプリロールの最小権限は **B**（対象Knowledge Base ARNに`bedrock:Retrieve`）。A〜D（InvokeModel、Retrieve、RetrieveAndGenerate、StartIngestionJob）を全て実読。Bedrock公式はRetrieveが関連ソースチャンクを返し、RetrieveAndGenerateはRetrieve＋InvokeModelで生成まで行うと区別し、権限例でもKnowledge Base ARNに`bedrock:Retrieve`を付与する。reason/concept、各解説は検索・生成・取り込みの分離と一致。

### `dva-c03-d2-015` — PASS

通常クライアントの非TLSアクセスを拒否しつつ、リクエストコンテキストのネットワーク条件が削除され得るAWSサービスプリンシパルを除外する正答は **D**（`aws:SecureTransport`と`aws:PrincipalIsAWSService`の双方がfalseの場合だけ明示的Deny）。A〜D（Allow追加、全Principal Deny、サービス以外をTLSに関係なくDeny、D）を全て実読。S3公式の例は同じBool条件でHTTPSでない非AWSサービスプリンシパルだけを拒否し、明示的DenyはAllowで打ち消せないという正本の説明と一致する。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-011 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-012 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-013 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-014 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-015 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-016`以降。


<a id="audit-kaq-audit-dva-c03-d2-016-020"></a>
### kaq-audit-dva-c03-d2-016-020.md

# DVA-C03 mock d2-016〜020監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-016`〜`dva-c03-d2-020`（全件 revision 1、d2-015の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 構造検査だけでなく各翻訳本文の意味を日本語正本と個別照合した。d2-021以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- Lambdaリソースベースポリシー: <https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/access-control-resource-based.html>
- Cognitoユーザープール＋IDプールの一時認証情報: <https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/amazon-cognito-integrating-user-pools-with-identity-pools.html>
- IAM一時認証情報の利用（セッショントークン）: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_credentials_temp_use-resources.html>
- Parameter Store SecureStringのKMS復号: <https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html>
- Secrets Managerのクロスアカウントアクセス: <https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/auth-and-access_examples_cross.html>

## 問題別判定

### `dva-c03-d2-016` — PASS

S3通知でLambdaを呼び、バケット名の再利用による別アカウントからの起動を防ぐ正答は **B**（Lambda関数のリソースベースポリシーでS3サービスに`lambda:InvokeFunction`を許可し、`SourceArn`と`SourceAccount`を指定）。A〜D（実行ロール、B、SourceArnだけ、バケットポリシー）を全て実読。Lambda公式はリソースベース許可で`aws:SourceArn`と`aws:SourceAccount`を使えることを示し、S3 ARNだけでは所有アカウントを拘束できないという正本の説明と一致。

### `dva-c03-d2-017` — PASS

ユーザープールでログインしたモバイルアプリが長期キーなしでS3を直接使う構成の正答は **A**（ユーザープールをIDプールの認証元にし、認証済みIAMロールの一時AWS認証情報を取得）。A〜Dを全て実読。Cognito公式はユーザープールのトークンをIDプールが一時的AWS認証情報へ交換し、IAMロールとポリシーで限定されたAWSリソースへアクセスさせると説明する。reason/conceptはIDトークンとAWS署名用認証情報を正しく区別。

### `dva-c03-d2-018` — PASS

AssumeRoleのアクセスキーとシークレットでAPI Gateway IAM認証署名を行う際に追加で必要なのは **C**（返却されたセッショントークンを使い、署名規則に従って`X-Amz-Security-Token`を含める）。A〜Dを全て実読。IAM公式は一時認証情報がアクセスキーID・シークレット・セッショントークンの組であり、直接HTTP APIではセッショントークンをヘッダーまたはクエリに追加すると説明する。reason/concept、Cの解説は整合。

### `dva-c03-d2-019` — PASS

単一のSecureStringを平文で取得し、他のパス配下を読ませない正答は **A・C**（対象ARNへの`ssm:GetParameter`＋`WithDecryption=true`、対象カスタマーマネージドキーへの`kms:Decrypt`をキー/IAMポリシーで許可）。A〜E（GetParameter、Describeのみ、Decrypt、GetParametersByPath、GenerateDataKey）を全て実読。Systems Manager公式はWithDecryptionでParameter StoreがKMS Decryptを呼び、CMK利用時は復号権限が必要と説明する。reason/conceptは値取得権限と復号権限を分離し、過剰なパス権限を避ける内容で整合。

### `dva-c03-d2-020` — PASS

別アカウントのSecrets Managerシークレットを利用側Lambdaロールの認証情報で直接読む正答は **B・D**（シークレットのリソースポリシー＋利用側IAMポリシーで`GetSecretValue`、共有側CMKとキー/IAMポリシーで利用側ロールに`kms:Decrypt`）。A〜E（AWS管理キー、B、リソースポリシー不要、D、KMSのみ）を全て実読。Secrets Manager公式はクロスアカウントではリソースポリシーとアイデンティティポリシー双方が必要で、AWS管理`aws/secretsmanager`キーは利用できずCMKが必要と説明する。reason/conceptおよび各解説は一致。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-016 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-017 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-018 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-019 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-020 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-021`以降。


<a id="audit-kaq-audit-dva-c03-d2-021-025"></a>
### kaq-audit-dva-c03-d2-021-025.md

# DVA-C03 mock d2-021〜025監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-021`〜`dva-c03-d2-025`（全件 revision 1、d2-020の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 各翻訳本文の意味を日本語正本と個別照合した。d2-026以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- RDS IAM DB認証トークン: <https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html>
- Lambdaへの`iam:PassRole`: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_roles_use_passrole.html>
- S3 Object Ownership/ACL無効化: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/about-object-ownership.html>
- KMS GenerateDataKey: <https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/kms-dg.pdf>
- API Gateway HTTP API既定エンドポイント無効化: <https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-disable-default-endpoint.html>

## 問題別判定

### `dva-c03-d2-021` — PASS

RDS PostgreSQLのIAM DB認証で40分のバッチ接続を扱う正答は **B**（新しい物理接続を作るときだけ期限内トークンを使い、認証済み接続をトークン期限だけで切断しない）。A〜Dを全て実読。RDS公式はトークンが15分有効で、認証は接続時のみ、確立後のセッションには影響しないと説明する。reason/conceptはトークンと物理接続の寿命を分離し、各解説も整合。

### `dva-c03-d2-022` — PASS

Lambda関数へ指定の実行ロールを渡すデプロイロールの最小権限は **C**（対象実行ロールARNだけへの`iam:PassRole`を付与し、`iam:PassedToService`でLambdaに限定）。A〜Dを全て実読。IAM公式のPassRoleはロールをAWSサービスへ渡す権限であり、信頼ポリシーによるAssumeRoleとは別である。reason/concept、Cの最小範囲の説明と一致。

### `dva-c03-d2-023` — PASS

Bucket owner enforcedで`public-read` ACLが拒否される共有S3バケットの修正は **A**（PutObjectからACL指定を削除し、IAM/バケットポリシーで許可）。A〜Dを全て実読。S3公式はこの設定でACLが無効、バケット所有者が全オブジェクトを所有し、ACLを設定するPUTは`AccessControlListNotSupported`となるため、ACLなし（またはbucket-owner-full-control）でアップロードすると説明する。

### `dva-c03-d2-024` — PASS

大きな成果物をアプリ側で暗号化し、KMSキーを持ち出さず、ファイルごとにデータキーを使う手順は **B・E**（GenerateDataKeyの平文データキーで暗号化し、暗号化済みデータキーを暗号文と保存、後でKMS Decryptし平文キーを破棄）。A〜Eを全て実読。KMS公式は平文・暗号化済みデータキーを返し、平文で外部暗号化、暗号化済みキーをデータと保存、復号時にKMS Decryptする流れを示す。reason/conceptと正答は一致。

### `dva-c03-d2-025` — PASS

カスタムドメイン＋mTLSを使い、既定の`execute-api`入口を受け付けないHTTP API設定は **D**（既定のexecute-apiエンドポイントを無効化）。A〜Dを全て実読。API Gateway公式はデフォルトでは生成済みexecute-apiから呼び出せるため、カスタムドメインだけに限定するには既定エンドポイントを無効化すると説明する。reason/conceptはカスタムドメインと既定入口の設定が独立であることを保持。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-021 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-022 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-023 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-024 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-025 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-026`以降。


<a id="audit-kaq-audit-dva-c03-d2-026-030"></a>
### kaq-audit-dva-c03-d2-026-030.md

# DVA-C03 mock d2-026〜030監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-026`〜`dva-c03-d2-030`（全件 revision 1、d2-025の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 各翻訳本文の意味を日本語正本と個別照合した。d2-031以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- HTTP API Lambdaオーソライザーのキャッシュ: <https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-lambda-authorizer.html>
- CodeArtifact認証トークンの`duration-seconds=0`: <https://docs.aws.amazon.com/ja_jp/codeartifact/latest/ug/tokens-authentication.html>
- Bedrockモデル呼び出しログ: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/model-invocation-logging.html>
- Bedrock推論プロファイルのリージョン/SCP: <https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/inference-profiles-support.html>
- S3リクエストタグ条件: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/example-bucket-policies.html>

## 問題別判定

### `dva-c03-d2-026` — PASS

同じLambdaオーソライザーを複数ルートで使うHTTP APIの簡易レスポンスキャッシュで、ルート間の判定共有を防ぐ正答は **A**（IDソースに`$context.routeKey`を追加）。A〜Dを全て実読。API Gateway公式はキャッシュキーがIDソースで構成され、ルート単位にするには`$context.routeKey`を追加すると説明する。reason/conceptはトークンだけでなく認可判定を変えるルートをキーに含める内容で一致。

### `dva-c03-d2-027` — PASS

引受済みIAMロールのセッション終了をCodeArtifact認証トークンが越えないようにする正答は **B**（ロールを引き受けた状態でトークンを取得し、`duration-seconds=0`）。A〜Dを全て実読。CodeArtifact公式は0が即時失効ではなく、ロール一時認証情報の残り時間と同じ寿命にする指定であり、既定ではロールセッションより長くなり得ると説明する。

### `dva-c03-d2-028` — PASS

Bedrockの今後の本文ログ保存を止め、処理件数・遅延・成功可否だけ記録する正答は **C**（モデル呼び出しログを無効化し、本文を含めないアプリ運用メトリクスを記録）。A〜Dを全て実読。Bedrock公式はモデル呼び出しログが入力・出力本文を収集し、設定APIで有効/無効を管理することを示す。保存期間短縮や閲覧制限では新規本文送信を止められないという解説と一致。

### `dva-c03-d2-029` — PASS

地理別クロスリージョン推論プロファイルの一部宛先をSCPが拒否する場合の正答は **D**（全宛先が組織の許可範囲にあるプロファイルへ変更し、なければ許可リージョンで別方式を選ぶ）。A〜Dを全て実読。Bedrock公式はプロファイル内の任意の宛先リージョンがSCPでブロックされるとリクエスト全体が失敗し、IAM AllowでSCP拒否を覆せないことを説明する。地理別とグローバルの範囲差もreason/conceptと整合。

### `dva-c03-d2-030` — PASS

S3 PutObject時に`Classification=Internal`タグを必須化する正答は **C**（`s3:RequestObjectTag/Classification`が`Internal`と一致する条件をPutObject許可に付加）。A〜Dを全て実読。S3公式のバケットポリシー例はリクエストタグ条件でPutObject時のタグキーと値を制限し、既存タグ条件とは異なることを示す。`RequestObjectTagKeys`だけでは値を制限できないという解説と一致。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-026 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-027 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-028 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-029 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-030 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-031`以降。


<a id="audit-kaq-audit-dva-c03-d2-031-035"></a>
### kaq-audit-dva-c03-d2-031-035.md

# DVA-C03 mock d2-031〜035監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-031`〜`dva-c03-d2-035`（全件 revision 1、d2-030の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 各翻訳本文の意味を日本語正本と個別照合した。d2-036以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- IAM権限境界と委任: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access_policies_boundaries.html>
- Cognito PKCE: <https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/using-pkce-in-authorization-code.html>
- KMSグラントトークン: <https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/using-grant-token.html>
- KMSマルチリージョンキーの認可: <https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/multi-region-keys-auth.html>
- KMS非対称キーの署名・検証: <https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/symm-asymm-choose-key-spec.html>

## 問題別判定

### `dva-c03-d2-031` — PASS

委任開発者が将来のポリシー追加で権限上限を越えないようにする正答は **A**（管理側定義の権限境界を各ロールに必須化し、開発者が外せない運用）。A〜Dを全て実読。IAM公式は権限境界がアイデンティティポリシーの上限を設定し、境界自体は権限を付与しないこと、委任時に境界を強制する例を説明する。reason/conceptと一致。

### `dva-c03-d2-032` — PASS

配布ネイティブアプリで共通秘密を埋め込まず認可コードを安全に交換する正答は **B**（公開クライアント＋認可コードフロー＋PKCE S256、交換時に元の`code_verifier`）。A〜Dを全て実読。Cognito公式はPKCEが公開クライアント向けで、S256の`code_challenge`を認可要求に、平文`code_verifier`をトークン交換に送ると説明する。stateとの役割の違いもreason/conceptと整合。

### `dva-c03-d2-033` — PASS

CreateGrant直後の伝播待ちなしでGenerateDataKeyを成功させる正答は **B**（CreateGrantが返した`GrantToken`を最初のKMSリクエストのGrantTokensへ渡す）。A〜Dを全て実読。KMS公式は結果整合性により新規グラントが遅延し得るが、返却されたグラントトークンをKMS操作に送れば即時利用できると説明する。GrantIdとの区別も正確。

### `dva-c03-d2-034` — PASS

マルチリージョンキーで待機リージョン復号を可能にする正答は **C**（待機リージョンの複製キーに対象ロールのDecryptを許可し、そのリージョンのKMSで復号）。A〜Dを全て実読。KMS公式は関連キーが同じ鍵素材を持つ一方、各キーは独立リソースで固有のキーポリシーを持ち、ポリシー/グラントは同期されないと説明する。reason/conceptと一致。

### `dva-c03-d2-035` — PASS

オフライン検証可能な設定ファイル署名で、秘密鍵をKMS外へ出さない正答は **A**（`SIGN_VERIFY`非対称KMSキーでSignし、公開鍵と対応アルゴリズムで利用者側検証）。A〜Dを全て実読。KMS公式はSignが秘密鍵で署名し、公開鍵を取得して外部で検証できること、`SIGN_VERIFY`用途と`ENCRYPT_DECRYPT`用途を区別することを説明する。HMACに公開鍵がない点も解説と整合。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-031 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-032 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-033 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-034 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-035 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-036`以降。


<a id="audit-kaq-audit-dva-c03-d2-036-040"></a>
### kaq-audit-dva-c03-d2-036-040.md

# DVA-C03 mock d2-036〜040監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-036`〜`dva-c03-d2-040`（全件 revision 1、d2-035の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 各翻訳本文の意味を日本語正本と個別照合した。d2-041以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- S3 VPCアクセスポイント: <https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/access-points-vpc.html>
- IAM `aws:PrincipalOrgID`: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/reference_policies_condition-keys.html>
- EKS Pod Identity: <https://docs.aws.amazon.com/ja_jp/eks/latest/userguide/pod-identities.html>
- DynamoDB VPCエンドポイント: <https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html>
- Lambda関数URLのアクセス制御: <https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/urls-auth.html>

## 問題別判定

### `dva-c03-d2-036` — PASS

特定VPCからだけ利用可能なS3アクセスポイントの正答は **C**（ネットワークオリジンをVPCにし、VPC IDを指定）。A〜Dを全て実読。S3公式はVPCネットワークオリジンのアクセスポイントが指定VPC以外の要求を拒否し、作成時の`VpcConfiguration`でVPC IDを指定すると説明する。

### `dva-c03-d2-037` — PASS

同じOrganizations内のロールからだけS3読取を許可し、アカウント追加時の列挙更新を不要にする正答は **B**（`aws:PrincipalOrgID`条件＋呼び出し側ロールのIAM許可）。A〜Dを全て実読。IAM公式はPrincipalOrgIDが組織IDを比較し、アカウント追加・削除に応じて手動更新不要である一方、リソース側条件だけでロールの必要なIAM許可を置き換えないことを示す。

### `dva-c03-d2-038` — PASS

EKS Pod Identityで読み取りPodと書き込みPodを分離する正答は **D**（各ワークロードに別サービスアカウントを割り当て、クラスター・名前空間・サービスアカウントとIAMロールの関連付けを作成）。A〜Dを全て実読。EKS公式はPod IdentityがKubernetesサービスアカウントとIAMロールを関連付け、SDKが一時認証情報を取得し、ワークロードごとに権限を分離できると説明する。

### `dva-c03-d2-039` — PASS

アプリ専用DynamoDBゲートウェイエンドポイント経由の操作だけをテーブル範囲で制限し、ロールの別環境権限を維持する正答は **B**（エンドポイントポリシーを操作・承認済みテーブルに限定し、IAM許可も維持）。A〜Dを全て実読。DynamoDB公式はVPCエンドポイントポリシーとIAMの双方が認可に関与することを説明し、エンドポイントポリシー自体が主体へ新規AWS権限を付与するものではないという正本と一致。

### `dva-c03-d2-040` — PASS

別アカウントの特定ロールからAWS_IAM認証のLambda関数URLだけを使わせ、直接Invokeを制限する正答は **B・D**（呼び出し側IAMで`InvokeFunctionUrl`/`InvokeFunction`、関数側リソースポリシーで両許可し、`lambda:InvokedViaFunctionUrl=true`を`InvokeFunction`に付加）。A〜Eを全て実読。Lambda公式は関数URLに両権限が必要で、クロスアカウントではリソース/アイデンティティ双方を許可し、InvokedViaFunctionUrlで直接呼出しをURL経由に限定できると説明する。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-036 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-037 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-038 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-039 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-040 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-041`以降。


<a id="audit-kaq-audit-dva-c03-d2-041-045"></a>
### kaq-audit-dva-c03-d2-041-045.md

# DVA-C03 mock d2-041〜045監査

- 正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象: `dva-c03-d2-041`〜`dva-c03-d2-045`（全件 revision 1、d2-040の次の配列順5問）。
- 日本語正本＋`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについて、prompt、全choices、`correct`、各choice explanation、`learning.reason`/`learning.concept`まで個別実読。計5問×10言語=50設問。
- 各翻訳本文の意味を日本語正本と個別照合した。d2-046以降は未監査。教材ソースは変更していない。

## AWS公式日本語一次資料

- Secrets Managerカスタムローテーション: <https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/troubleshoot_rotation.html>
- CloudFront ACM証明書のリージョン: <https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/AmazonCloudFront_DevGuide.pdf>
- IAMロールチェーン: <https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/troubleshoot_roles.html>
- AWS WAFレートベースルール: <https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/waf-rule-statement-type-rate-based-request-limiting.html>
- IAM Access Analyzer ValidatePolicy: <https://docs.aws.amazon.com/ja_jp/access-analyzer/latest/APIReference/API_ValidatePolicy.html>

## 問題別判定

### `dva-c03-d2-041` — PASS

DB側を変更しAWSPENDINGに保存した資格情報を昇格する前の正答は **C**（`testSecret`でAWSPENDINGを使う接続を確認し、成功後`finishSecret`でAWSCURRENTへ移す）。A〜Dを全て実読。Secrets Manager公式はtestSecretで新しいAWSPENDING版を対象サービスへ接続テストし、finishSecretでAWSCURRENTを移す手順を示す。

### `dva-c03-d2-042` — PASS

東京ALBをオリジンとするCloudFrontの閲覧者向け証明書の正答は **C**（独自ドメインに一致するACM証明書を`us-east-1`で用意しCloudFrontに関連付け）。A〜Dを全て実読。CloudFront公式はビューアーとCloudFront間のACM証明書を米国東部（バージニア北部）でリクエスト/インポートする必要があり、オリジン証明書とは別管理と説明する。

### `dva-c03-d2-043` — PASS

一時ロールから二段目ロールを引き受ける際の7200秒失敗の正答は **A**（ロールチェーンでは`DurationSeconds`最大3600秒で、長時間処理は別設計）。A〜Dを全て実読。IAM公式はロールチェーンのセッションがロール個別のMaxSessionDurationに関係なく最大1時間で、1時間超指定は失敗すると説明する。

### `dva-c03-d2-044` — PASS

リージョナルAPI Gatewayの本番ステージに送信元ごとのレート制御を試験導入する正答は **C**（リージョナルWAF Web ACLのレートベースルールを関連付け、まずCount、確認後Block）。A〜Dを全て実読。WAF公式はRateBasedStatementが要求を集計・レート制限し、Countは数えて評価を継続、Blockは遮断すると説明する。認証やLambda同時実行枠とは別の責務である。

### `dva-c03-d2-045` — PASS

未配備IAMアイデンティティポリシーのJSONを文法・アクション名・ベストプラクティス観点で検査する正答は **B**（IAM Access Analyzer `ValidatePolicy`へ文書と`IDENTITY_POLICY`を渡し、findingを処理）。A〜Dを全て実読。公式APIは未配備ポリシー文書を受け取りfinding一覧を返し、`IDENTITY_POLICY`を指定できると説明する。

## 言語別個別判定

各問のprompt、全選択肢、正答、全選択肢解説、`learning.reason`/`concept`を日本語正本と個別照合した。

| ID | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|
| dva-c03-d2-041 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-042 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-043 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-044 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| dva-c03-d2-045 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

意味の脱落・追加、API名・条件・正答の変更は全50件で確認されなかった。未監査範囲は同ファイルの`dva-c03-d2-046`以降。


<a id="audit-kaq-audit-dva-c03-d2-046-050"></a>
### kaq-audit-dva-c03-d2-046-050.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-046〜050）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-046`〜`dva-c03-d2-050`（各 `revision: 1`）。同IDの別銀行・archive・practiceは対象外。
- 各IDについて日本語正本の `prompt`、全4 `choices`、`correct`、`learning.reason`、`learning.concept`、`source` を実読し、対応する `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` の各ファイルでも同じ項目を個別に実読した（5問×10言語=50問）。構造件数だけの検査ではなく、選択肢の意味、正答、解説・reason/conceptの意味を日本語正本と照合した。
- 教材ソースは変更していない。`d2-051`以降は未監査。

## AWS公式一次資料

- [CloudTrail 高度なイベントセレクタでデータイベントをフィルタ](https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/filtering-data-events.html): `eventName`、`resources.ARN`（`StartsWith`等）でデータイベントを絞り込め、S3 `GetObject` を指定できる。
- [CloudTrail データイベントをログ記録](https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html): S3オブジェクトの `GetObject` は読み取りデータイベントで、バケット/プレフィックスを対象にできる。
- [Lambda コード署名で整合性を検証](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/configuration-codesigning.html): AWS Signerの許可済み署名プロファイルを検証し、`Warn`は許可+警告、`Enforce`は警告+デプロイ拒否。
- [Amazon ECRでOS/プログラミング言語パッケージをスキャン](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/image-scanning-enhanced.html): Inspector統合の拡張スキャンはOSと言語パッケージを対象にし、連続スキャンとプッシュ時スキャンを選べ、再スキャン期間を設定できる。
- [Amazon Bedrock 特定ガードレールの使用を強制](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/guardrails-permissions-id.html): `bedrock:GuardrailIdentifier`条件キーにより、指定ガードレールを含まない推論を拒否できる。
- [S3 署名付きURL](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/using-presigned-url.html): `s3:signatureAge`（ミリ秒）をバケット/IAMポリシーで制限できる。AWS [規範ガイダンス](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/presigned-url-best-practices/additional-guardrails.html)も、発行側の有効期限とは別に経過時間を拒否できることを明記。

## ID別判定

### `dva-c03-d2-046` — PASS（正答 D）

正本の全4選択肢を読み、D「S3オブジェクトのデータイベントを有効化し、高度なイベントセレクタで対象ARNプレフィックスを `private/reports/` に限定し、`GetObject` のみを記録」が要件（誰が対象配下を取得したか、他オブジェクト・書込み・設定変更を除外）を満たすと確認。Aは管理イベントの読み取りに過ぎず、Bはライフサイクル、Cは全データイベントで過剰。公式資料の `eventCategory=Data`、`resources.type=AWS::S3::Object`、`eventName=GetObject`、`resources.ARN` のプレフィックス条件と一致する。`learning.reason/concept`も管理操作とデータアクセスの分離、対象絞り込みの趣旨を保持。

### `dva-c03-d2-047` — PASS（正答 A）

正本の全4選択肢を読み、A「許可済みAWS Signerプロファイルを含むコード署名設定をLambdaに関連付け、`UntrustedArtifactOnDeployment=Enforce`」が本番ZIP更新を未承認署名から保護すると確認。BのWarnはデプロイを許可するため不適、C/Dは署名検証を代替しない。公式資料の許可済みプロファイル検証、デプロイ時検証、Warn/Enforceの差分と一致。reason/conceptも実行時でなく配備時検証、警告と拒否の区別を保持。

### `dva-c03-d2-048` — PASS（正答 C）

正本の全4選択肢を読み、C「ECRの拡張スキャンを連続スキャンとして有効化し、Amazon Inspectorのカバレッジ/再スキャン期間を設定」が既存イメージを再pushなしで新規脆弱性評価する要件を満たすと確認。Aはプッシュ時のみ、B/Dは脆弱性検査を実現しない。公式資料のOS・プログラミング言語パッケージ対象、連続スキャン、再スキャン期間と一致。reason/conceptも発行時だけでなく後発脆弱性を追跡し、頻度・範囲・期間を分ける趣旨を保持。

### `dva-c03-d2-049` — PASS（正答 B）

正本の全4選択肢を読み、B「推論アクションのIAM条件で `bedrock:GuardrailIdentifier` を許可済みARN/バージョンに限定し、不一致または未指定を拒否」が要件を満たすと確認。Aは作成権限だけ、Cはモデル名操作、Dは事後検知であり事前強制にならない。公式資料が明示するInvokeModel等への条件キーと、指定ガードレールを含まないリクエスト拒否に一致。reason/conceptも呼出し側任せでなく権限で事前拒否する意味を保持。

### `dva-c03-d2-050` — PASS（正答 D）

正本の全4選択肢を読み、D「S3バケットポリシーで `NumericGreaterThan: {"s3:signatureAge":"300000"}` を使い、5分超の署名付きGETを拒否」が要件を満たすと確認。A/B/Cは受信側の強制上限にならない。公式資料の署名経過時間（ミリ秒）をポリシーで制限し、`X-Amz-Expires`等が長くても上限超過を拒否できる説明と一致。reason/conceptも発行者の既定値と受信側ポリシーを分離する意味を保持。

## 10言語の個別意味照合

各セルは、その言語の同一IDについて `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-046 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-047 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-048 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-049 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-050 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は、意味の脱落・追加、条件・数値・サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-051` 以降。


<a id="audit-kaq-audit-dva-c03-d2-051-055"></a>
### kaq-audit-dva-c03-d2-051-055.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-051〜055）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-051`〜`dva-c03-d2-055`（いずれも `revision: 1`）。`d2-050`直後の配列順5問であり、同IDの別銀行・archive・practiceは対象外。
- 各IDについて日本語正本の `prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を実読し、`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`の各ファイルも同じ項目を個別に実読した（5問×10言語=50件）。構造件数だけでなく、選択肢の意味、正答、解説・reason/conceptの意味を日本語正本と照合した。
- 教材ソースは変更していない。`d2-056`以降は未監査。

## AWS公式一次資料

- [S3 Object Lockを使用したオブジェクトのロック](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/object-lock.html): Legal Holdはオブジェクトバージョン単位で有効期限なく保持し、明示的に解除するまで削除・上書きを防ぐ。解除には `s3:PutObjectLegalHold` が必要。
- [AWS SDK for Java 2.xのデフォルト認証情報プロバイダーチェーン](https://docs.aws.amazon.com/ja_jp/sdk-for-java/latest/developer-guide/credentials-chain.html): 環境変数が先に評価され、ECSでは `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI` 等からタスクの一時認証情報を取得する。
- [OIDCフェデレーションでロールを作成](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html): GitHub OIDCプロバイダーを信頼するFederated Principal、`sts:AssumeRoleWithWebIdentity`、`aud=sts.amazonaws.com`、組織・リポジトリ・ブランチを限定する `sub` 条件を使用する。
- [KMSキーへのアクセスとアクセス許可](https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html) / [KMSキーポリシー](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html): IAM許可を有効にするキーポリシーの委任がない限り、同一アカウントのIAM許可だけではKMSキーを使用できない。直接Principalをキーポリシーで許可する方法もある。
- [キー削除をキャンセルする](https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/deleting-keys-cancelling-key-deletion.html): 削除キャンセル後の状態は `Disabled` で、使用にはキーの有効化が必要。

## ID別判定

### `dva-c03-d2-051` — PASS（正答 D）

全4選択肢を読み、D「対象オブジェクトバージョンへLegal Holdを設定し、解除権限を承認担当に限定」が、終了日なしで調査終了まで保持する要件に合致すると確認。Aは固定期限、Bはタグだけ、Cは手動削除を防がないため不適。公式資料のLegal Holdの無期限・明示解除・バージョン単位という説明と一致。reason/conceptも固定期限と解除操作の選択、オブジェクトバージョン単位の保護を保持。

### `dva-c03-d2-052` — PASS（正答 D）

全4選択肢を読み、D「旧開発キーを設定する環境変数を削除し、DefaultCredentialsProviderがECSコンテナ認証情報へ到達できるようにする」が正しいと確認。Java 2.xのチェーンでは環境変数がECSコンテナ認証情報より先に評価されるため、Aだけでは主体が変わらず、B/Cは旧キーを残す。公式チェーン順序・ECS一時認証情報の説明と一致。reason/conceptも必要権限と実際に選択されたPrincipalの確認、複数ソースの先勝ちを保持。

### `dva-c03-d2-053` — PASS（正答 A,D）

全5選択肢を読み、A「GitHub OIDCをFederated Principalとして `sts:AssumeRoleWithWebIdentity` を許可」とD「`aud=sts.amazonaws.com`、`sub`を対象リポジトリのmainブランチrefに限定」の2つが正しいと確認。B/C/Eは発行者・対象・リポジトリ/ブランチの限定が不十分、または信頼ポリシーの責務をアクセス許可ポリシーへ誤配置。公式資料のGitHub OIDC trust条件と一致。reason/conceptもaud/issuer文脈での外部ID検証と、引受条件と引受後権限の分離を保持。

### `dva-c03-d2-054` — PASS（正答 A）

全4選択肢を読み、A「キーポリシーに対象アプリケーションロールのDecrypt許可を追加」が、IAMポリシーだけでなくKMS側の許可を成立させる最小変更と確認。BはResource拡大だけでは委任欠落を解決せず、C/Dは認可経路にならない。公式資料の「キーポリシーでIAMへの委任が明示されなければIAM許可は無効」と一致。reason/conceptも直接Principal許可とIAM委任の区別を保持。

### `dva-c03-d2-055` — PASS（正答 C）

全4選択肢を読み、C「削除予定をキャンセルし、Disabledになった元キーを有効化してから復号確認」が正しいと確認。AはキャンセルだけでEnabledに戻ると誤認、Bは削除待ちのまま、Dは別キーでは既存暗号文を復号できない。公式資料のキャンセル後 `Disabled`、使用前のEnableKey必須という手順と一致。reason/conceptも元キーの存在・暗号操作可能状態、キャンセルと有効化の別操作を保持。

## 10言語の個別意味照合

各セルは、その言語の同一IDについて `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-051 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-052 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-053 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-054 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-055 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は、意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-056`以降。


<a id="audit-kaq-audit-dva-c03-d2-056-060"></a>
### kaq-audit-dva-c03-d2-056-060.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-056〜060）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-056`〜`dva-c03-d2-060`（全て `revision: 1`）。`d2-055`直後の配列順5問。同IDの別銀行・archive・practiceは対象外。
- 日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` 各ファイルについて、各IDの `prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を個別に実読した（5問×10言語=50件）。構造件数だけでなく、選択肢・正答・解説の意味を日本語正本と照合した。
- 教材ソースは変更していない。`d2-061`以降は未監査。

## AWS公式一次資料

- [Cognitoユーザー存在エラー応答の管理](https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/cognito-user-pool-managing-errors.html): `PreventUserExistenceErrors=ENABLED` は存在しないユーザーと誤パスワードに一般的な認証失敗を返し、USER_PASSWORD_AUTHのパスワード検証自体は維持する。
- [API Gateway REST APIの使用量プランとAPIキー](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/api-gateway-api-usage-plans.html): APIキー/使用量プランは利用量管理用で、認証・認可にはLambdaオーソライザー、IAM、Cognito等を併用する。
- [Cognitoのスコープ、M2M、リソースサーバー](https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/cognito-user-pools-define-resource-servers.html): リソースサーバーのカスタムスコープをアプリクライアントに関連付け、サービス間のクライアントクレデンシャルフローで要求範囲を付与する。
- [CloudFrontフィールドレベル暗号化](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html): POSTの指定フィールドをエッジで暗号化し、対応する秘密鍵を持つ最終処理側だけが復号できる。HTTPSとは別の保護層。
- [Amazon RDSでのデータベース認証](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/database-authentication.html): PostgreSQLでは `rds_iam` 付与ユーザーはIAM認証、パスワード認証ユーザーには `rds_iam` を付けない。IAM認証がパスワードより優先される。

## ID別判定

### `dva-c03-d2-056` — PASS（正答 A）

全4選択肢を読み、A「アプリクライアントの `PreventUserExistenceErrors=ENABLED`」が、存在ユーザーと不存在ユーザーで同じ失敗を返しつつパスワード検証を続ける要件に合致すると確認。B〜Dはエラー抑制設定でないか認証検証を止める。公式資料のUSER_PASSWORD_AUTHに対する一般的な `NotAuthorizedException` と一致。reason/conceptもアカウント情報を漏らさず認証要件を維持する意味を保持。

### `dva-c03-d2-057` — PASS（正答 B）

全4選択肢を読み、B「顧客単位のAPIキー/使用量プランは維持し、既存ID基盤に対応するオーソライザーでトークンと注文閲覧権限を確認」が正しいと確認。A/C/DはAPIキーやクォータを認証・認可の代替にしている。公式資料のAPIキーを認証・認可に使わず、Cognito/Lambdaオーソライザー等を併用する指針と一致。

### `dva-c03-d2-058` — PASS（正答 A）

全4選択肢を読み、A「サービス用アプリクライアントにクライアントクレデンシャルフローと `invoice/read` 等のカスタムスコープを設定し、秘密を安全に保管」が、人のサインインなしで最小スコープのアクセストークンを得る要件に合致。B〜Dは恒久的な認可コード/IDトークン保存または秘密なしクライアントで不適。公式リソースサーバー/カスタムスコープ資料と一致。reason/conceptもサービス向けフローとスコープ対応を保持。

### `dva-c03-d2-059` — PASS（正答 D）

全4選択肢を読み、D「CloudFrontフィールドレベル暗号化で申請番号フィールドを指定し、復号秘密鍵を最終処理サービスだけが保持」が正しいと確認。A/B/Cはフォーム値を中間サービスから秘匿できない。公式資料の指定POSTフィールドをエッジで暗号化し、秘密鍵保有側だけが復号する説明と一致。reason/conceptもHTTPSとフィールド値保護の分離を保持。

### `dva-c03-d2-060` — PASS（正答 A）

全4選択肢を読み、A「IAM認証の新バッチには `rds_iam` 専用ユーザー、旧パスワードバッチには `rds_iam` なしの最小権限ユーザーを分ける」が正しいと確認。B〜Dは同一ユーザーでの方式併用、トークンの恒久保存、誤った自動復帰のため不適。公式RDS資料の `rds_iam` とパスワード認証の排他、IAM優先の説明と一致。

## 10言語の個別意味照合

各セルは、同一IDの `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-056 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-057 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-058 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-059 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-060 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-061`以降。


<a id="audit-kaq-audit-dva-c03-d2-061-065"></a>
### kaq-audit-dva-c03-d2-061-065.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-061〜065）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-061`〜`dva-c03-d2-065`（全て `revision: 1`）。`d2-060`直後の配列順5問。同IDの別銀行・archive・practiceは対象外。
- 日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` 各ファイルについて、`prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を個別に実読した（5問×10言語=50件）。選択肢・正答・解説の意味を日本語正本と照合し、構造件数検査と混同していない。
- 教材ソースは変更していない。`d2-066`以降は未監査。

## AWS公式一次資料

- [Bedrockアクショングループ関数の呼び出し前にユーザー同意を得る](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/agents-userconfirmation.html): 変更操作の関数呼び出し前に確認を要求し、拒否時は関数を実行しない。
- [CloudWatch LogsをKMSで暗号化](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/encrypt-log-data-kms.html): `kms:EncryptionContext:aws:logs:arn` に対象ロググループARNを指定し、CloudWatch LogsサービスのKMS許可を限定できる。
- [S3パブリックアクセスブロック](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/access-control-block-public-access.html) / [S3公開アクセス付与](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/granting-public-access.html): アカウントとバケットのBlock Public Access設定を評価し、どちらかでブロックされる。公開ポリシー保存も阻止される。
- [CloudFrontレスポンスヘッダーポリシー](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html) / [ヘッダー追加・削除](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html): HSTS等のビューアーレスポンスヘッダーをポリシーで追加し、対象キャッシュビヘイビアに関連付けられる。キャッシュからの応答にも適用される。
- [API Gateway HTTP API JWTオーソライザー](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-jwt-authorizer.html): `kid`に一致するJWKS公開鍵で署名検証し、公開鍵を最大2時間ベストエフォートでキャッシュするため、ローテーション時は旧新鍵の猶予期間を設ける。

## ID別判定

### `dva-c03-d2-061` — PASS（正答 D）

全4選択肢を読み、D「取消アクションのアクショングループでユーザー確認を有効化」が、関数実行前に確認し拒否時に実行しない要件に合致すると確認。A/B/Cは実行前の制御にならない。公式資料の `requireConfirmation=ENABLED` と同意/拒否の動作に一致。reason/conceptも実行前承認と会話指示・呼び出し前提の分離を保持。

### `dva-c03-d2-062` — PASS（正答 D）

全4選択肢を読み、D「キー許可の `kms:EncryptionContext:aws:logs:arn` を対象ロググループARNに `ArnEquals` で限定」が正しいと確認。A/B/Cはロググループ単位の利用範囲を保証しない。公式CloudWatch Logs資料のキー、値、サービスPrincipal許可の例と一致。

### `dva-c03-d2-063` — PASS（正答 B）

全4選択肢を読み、B「アカウント側の `BlockPublicPolicy` が実効し、公開バケットポリシーを設定できない」が正しいと確認。Aはバケット側が優先すると誤り、C/DはBlock Public Accessの対象を誤認。公式資料のアカウント/バケット設定評価と一致。reason/conceptも上位設定とバケット表示だけでは実効値を決められない意味を保持。

### `dva-c03-d2-064` — PASS（正答 D）

全4選択肢を読み、D「対象キャッシュビヘイビアへHSTSを含むレスポンスヘッダーポリシーを関連付け」が正しいと確認。A/Cはリクエストまたはキャッシュキーの設定、BはHTTPSリダイレクトとHSTSを混同。公式資料のビューアーレスポンスへのHSTS追加、キャッシュ/オリジン応答双方への適用と一致。

### `dva-c03-d2-065` — PASS（正答 D）

全4選択肢を読み、D「新鍵を先にJWKSへ公開し、API Gatewayの公開鍵キャッシュと既発行トークンの有効期間を見込んで旧新鍵を併存」が正しいと確認。Aは旧トークンを失効させ、Bは同一kid差し替え、Cは署名検証を無効化するため不適。公式資料の `kid`一致、JWKSキャッシュ、鍵ローテーション猶予期間と一致。

## 10言語の個別意味照合

各セルは、同一IDの `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-061 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-062 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-063 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-064 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-065 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-066`以降。


<a id="audit-kaq-audit-dva-c03-d2-066-070"></a>
### kaq-audit-dva-c03-d2-066-070.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-066〜070）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-066`〜`dva-c03-d2-070`（全て `revision: 1`）。`d2-065`直後の配列順5問。同IDの別銀行・archive・practiceは対象外。
- 日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` 各ファイルの `prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を個別に実読した（5問×10言語=50件）。意味照合は構造件数検査と分けて実施した。
- 教材ソースは変更していない。`d2-071`以降は未監査。

## AWS公式一次資料

- [EC2インスタンスメタデータオプション](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html): IMDSエンドポイントを有効にしたまま `HttpTokens=required` とし、IMDSv2トークンを必須化できる。
- [IAMポリシー変数とタグ](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html): `aws:PrincipalTag/...` をResource ARNのリソース部分に展開でき、セッションタグ等に応じてS3オブジェクトパスを限定できる。
- [KMSデフォルトキーポリシー](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html):キー管理者とキー利用者を分け、鍵管理操作と暗号操作を別ステートメント/Principalで制御できる。管理者はキーポリシー変更を通じて権限を変更できるため分離が必要。
- [Cognitoトークン取り消し](https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/token-revocation.html) / [JWT検証](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html):署名・有効期限だけのローカル検証では取り消し済みJWTを受け入れ得るため、失効状態確認等が必要。
- [Cognitoトークン生成前Lambdaトリガー](https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/user-pool-lambda-pre-token-generation.html): `V2_0` でアクセストークンの `accessTokenGeneration.scopesToSuppress` を使い、発行時にスコープを抑制できる。

## ID別判定

### `dva-c03-d2-066` — PASS（正答 A）

全4選択肢を読み、A「`HttpEndpoint=enabled`を維持し、対象インスタンスの`HttpTokens=required`」が既存インスタンスプロファイル利用を残しつつIMDSv1を拒否する要件に合致。B/C/Dはメタデータ設定を満たさない。公式資料のIMDSv2必須設定と一致。reason/conceptも認証情報経路を残しつつトークン方式を制限する意味を保持。

### `dva-c03-d2-067` — PASS（正答 A,C）

全5選択肢を読み、A「信頼した認証基盤からProject割当IDをセッションタグで渡す」とC「Resourceを`projects/${aws:PrincipalTag/Project}/*`に限定」が正しいと確認。B/D/Eはクライアント命名やバケット全体許可、誤ったResourceTag参照であり制御にならない。公式IAMポリシー変数資料のPrincipalTagをResource ARNへ展開する例と一致。

### `dva-c03-d2-068` — PASS（正答 D）

全4選択肢を読み、D「管理用ステートメントは鍵管理操作、アプリ用ステートメントは必要な暗号操作」と分離する設計が正しいと確認。A/Bは暗号操作を実現せず、Cは管理者へ`kms:*`を与え通常セッションの暗号操作を許す。公式KMS資料のkey administrator/key user分離と一致。

### `dva-c03-d2-069` — PASS（正答 C）

全4選択肢を読み、C「独自APIの認可時にセッションまたはトークンの失効状態をサーバー側記録で確認」が正しいと確認。A/Dは署名・期限検証だけで失効を検知できず、Bは署名鍵変更ではない。公式Cognito資料が、JWTライブラリの署名・期限検証だけでは失効済みトークンが使用可能と説明する内容に一致。

### `dva-c03-d2-070` — PASS（正答 D）

全4選択肢を読み、D「V2_0事前トークン生成トリガーで契約を検査し、`accessTokenGeneration.scopesToSuppress`へ`reports/read`を追加」が正しいと確認。Aはクライアント任せ、BはIDトークン変更、Cは発行後アクセストークンを変更しないため不適。公式資料のV2_0と`scopesToSuppress`に一致。reason/conceptもサーバー側の発行時制御とAPI側の再検査を保持。

## 10言語の個別意味照合

各セルは、同一IDの `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-066 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-067 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-068 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-069 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-070 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-071`以降。


<a id="audit-kaq-audit-dva-c03-d2-071-075"></a>
### kaq-audit-dva-c03-d2-071-075.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-071〜075）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-071`〜`dva-c03-d2-075`（全て `revision: 1`）。`d2-070`直後の配列順5問。同IDの別銀行・archive・practiceは対象外。
- 日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` 各ファイルの `prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を個別に実読した（5問×10言語=50件）。意味照合は構造件数検査と分けて実施した。
- 教材ソースは変更していない。`d2-076`以降は未監査。

## AWS公式一次資料

- [S3バケットキーによるSSE-KMSコスト削減](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/bucket-key.html): 通常のSSE-KMSはオブジェクトARN、S3 Bucket Key有効時はバケットARNを `aws:s3:arn` 暗号化コンテキストに使うため、既存KMS条件を移行するには両方を考慮する。
- [SSE-KMSの使用](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/UsingKMSEncryption.html): デフォルト暗号化を使うリクエストと、明示的に方式/キーを指定するリクエストをバケットポリシーの条件で制御できる。
- [SCP評価](https://docs.aws.amazon.com/ja_jp/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html): 組織のSCPはアカウント内許可の上限であり、明示的DenyはIAMロールのAllowに優先する。
- [LambdaでSecrets Managerシークレットを使用](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/with-secrets-manager.html): AWS Parameters and Secrets Lambda ExtensionはHTTPエンドポイントを提供し、実行環境内にキャッシュする。Secrets Manager TTLの既定値は300秒で調整可能。
- [カスタムポリシーでCloudFront署名付きURLを作成](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html): `DateLessThan`と`IpAddress`（IPv4 CIDR）を対象リソースとともに署名ポリシーへ含められる。

## ID別判定

### `dva-c03-d2-071` — PASS（正答 A）

全4選択肢を読み、A「対象バケット自身のARNを新しい許可に加え、既存オブジェクトARN条件を維持」が、S3 Bucket Key移行後の新規書込みと既存読取りを両立する正答と確認。B/C/Dは対象外への拡大または既存データの読取り破壊になる。公式資料のオブジェクトARNからバケットARNへの暗号化コンテキスト変更と一致。reason/conceptも両ARNの併存を保持。

### `dva-c03-d2-072` — PASS（正答 B）

全4選択肢を読み、B「暗号化ヘッダーが完全省略された既定利用、またはSSE-KMS方式とキーK ARNが一致する場合以外を `s3:PutObject` で明示Deny」が正しいと確認。A/C/Dは暗号化方式・キー指定の強制にならない。公式資料の完全なキーARN一致、Null/方式条件の説明と一致。reason/conceptも両ヘッダーなし、両方指定、片方のみ指定の区別を保持。

### `dva-c03-d2-073` — PASS（正答 A）

全4選択肢を読み、A「親OUのSCPによる `iam:CreateUser` 明示Denyは、メンバーアカウントのロールAllow追加後も優先」が正しいと確認。B〜DはSCP制約を上書きできると誤認。公式SCP評価の明示Deny優先と一致。

### `dva-c03-d2-074` — PASS（正答 A）

全4選択肢を読み、A「AWS Parameters and Secrets Lambda Extensionを追加し、実行ロールに対象シークレット取得権限を付与してローカルHTTPエンドポイントを利用」が正しいと確認。B〜Dは平文秘密の配置または漏えい経路になる。公式資料のランタイム非依存HTTP、実行環境キャッシュ、TTL設定と一致。reason/conceptもローテーションと遅延の調整を保持。

### `dva-c03-d2-075` — PASS（正答 D）

全4選択肢を読み、D「対象ファイルをResourceにし、有効期限と `IpAddress` 条件を含むカスタムポリシーで署名付きURLを発行」が正しいと確認。AはIP制限を署名しない、Bは署名なし、Cは認可にならない。公式資料の期限と単一IPv4 CIDRをカスタムポリシーへ含める仕様と一致。

## 10言語の個別意味照合

各セルは、同一IDの `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-071 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-072 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-073 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-074 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-075 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-076`以降。


<a id="audit-kaq-audit-dva-c03-d2-076-080"></a>
### kaq-audit-dva-c03-d2-076-080.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-076〜080）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- 対象ID: `dva-c03-d2-076`〜`dva-c03-d2-080`（全て `revision: 1`）。`d2-075`直後の配列順5問。同IDの別銀行・archive・practiceは対象外。
- 日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` 各ファイルの `prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を個別に実読した（5問×10言語=50件）。意味照合は構造件数検査と分けて実施した。
- 教材ソースは変更していない。`d2-081`以降は未監査。

## AWS公式一次資料

- [IAM Access Analyzerポリシー生成](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-policy-generation.html): 指定ロールとCloudTrail活動期間から使用アクションのポリシー候補を生成し、未実行経路は別途レビュー・補完する。
- [AssumeRoleでのSourceIdentity監視](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_control-access_monitor.html): SourceIdentityは設定後変更できずロールチェーンで維持され、`sts:SetSourceIdentity`と信頼ポリシーで要求でき、CloudTrailで確認できる。
- [WebSocket APIのLambda REQUESTオーソライザー](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-lambda-auth.html): Lambdaオーソライザーは `$connect` ルートにのみ使用できるため、接続後の業務操作認可は統合処理側で行う。
- [RDS IAMデータベースアクセス用IAMポリシー](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.IAMPolicy.html): `rds-db:connect`のResourceは `arn:aws:rds-db:...:dbuser:DbiResourceId/db-user-name` 形式で、表示用DBインスタンス名ではない。
- [Secrets Managerリソースベースポリシー](https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/auth-and-access_resource-policies.html): `PutResourcePolicy`の`BlockPublicPolicy=true`で、広い公開アクセスを含むポリシーの適用を拒否できる。

## ID別判定

### `dva-c03-d2-076` — PASS（正答 B）

全4選択肢を読み、B「IAM Access Analyzerのポリシー生成で対象ロールとCloudTrail活動期間を指定し、生成候補をレビュー」が正しいと確認。A/C/DはCloudTrail活動から候補を生成する機能ではない。公式資料の活動期間指定、生成後レビュー、未実行権限の補完と一致。

### `dva-c03-d2-077` — PASS（正答 D）

全4選択肢を読み、D「初回ロールでSourceIdentityを設定・要求し、連鎖先信頼ポリシーに`sts:SetSourceIdentity`を許可してCloudTrailで確認」が正しいと確認。A/B/Cは固定IDを改変不能な形でロールチェーンへ伝播できない。公式SourceIdentity資料と一致。

### `dva-c03-d2-078` — PASS（正答 A）

全4選択肢を読み、A「`$connect`で認証して利用者と接続IDを関連付け、各メッセージ統合処理で現在のチャンネル権限を検査」が正しいと確認。公式資料上、Lambdaオーソライザーは`$connect`のみなので、接続後の操作認可を統合側で再評価する必要がある。

### `dva-c03-d2-079` — PASS（正答 B）

全4選択肢を読み、B「`rds-db:connect` Resourceのdbuser ARNに不変のDbiResourceIdとDBユーザー`reporting`を指定」が正しいと確認。Aは`rds:`と`rds-db:`を混同、C/DはARN要件を満たさない。公式ARN形式・Resource IDの不変性と一致。

### `dva-c03-d2-080` — PASS（正答 A）

全4選択肢を読み、A「具体的Principalを確認し、`PutResourcePolicy`で`BlockPublicPolicy=true`を指定」が正しいと確認。B/C/Dは更新時の公開ポリシー拒否にならない。公式Secrets Manager資料のリソースポリシー検証とBlockPublicPolicyパラメータに一致。

## 10言語の個別意味照合

各セルは、同一IDの `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-076 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-077 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-078 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-079 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-080 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。未監査範囲は同ファイルの `d2-081`以降。


<a id="audit-kaq-audit-dva-c03-d3-001-005"></a>
### kaq-audit-dva-c03-d3-001-005.md

# DVA-C03 mock-2026-11 監査台帳（d3-001〜d3-005）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 全配列326問を既存台帳のID集合と突合した結果、DVA-C03の最初の未監査範囲は `dva-c03-d3-001` だった（先頭の `dva-c02-practice-01`〜`10` は別資格の項目であり、今回の DVA-C03 監査対象から除外）。
- 対象 ID: `dva-c03-d3-001`〜`dva-c03-d3-005`（全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [ECR イメージタグの可変性](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/image-tag-mutability.html)
- [AppConfig デプロイ戦略](https://docs.aws.amazon.com/ja_jp/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html)
- [ECS デプロイサーキットブレーカー](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/deployment-circuit-breaker.html)
- [Lambda コンテナイメージ](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/python-image.html)
- [SAM CLI sync](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/using-sam-cli-sync.html)

## 問題別判定

- `dva-c03-d3-001` — PASS（B）。ECR を `IMMUTABLE_WITH_EXCLUSION` にし、可変を許す除外フィルターへ `dev-latest` を指定する。
- `dva-c03-d3-002` — PASS（C）。AppConfig 環境のモニターへ CloudWatch アラームと監視ロールを登録し、Bake time 15分で100%配布後の自動ロールバック期間を設ける。
- `dva-c03-d3-003` — PASS（D）。初回サービスに完了済みデプロイがないためロールバック先がなく、失敗後は新タスクを起動せず停止する。
- `dva-c03-d3-004` — PASS（A）。同じイメージ URI で `UpdateFunctionCode` を実行し、Lambda が新タグのダイジェストを解決した後に検証する。
- `dva-c03-d3-005` — PASS（C）。専用開発スタックに `sam sync --watch` を実行し、AWS上へ変更を同期する。本番パイプラインは別のまま維持する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-001 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-002 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-003 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-004 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-005 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は `d3-006` 以降。


<a id="audit-kaq-audit-dva-c03-d3-006-010"></a>
### kaq-audit-dva-c03-d3-006-010.md

# DVA-C03 mock-2026-11 監査台帳（d3-006〜d3-010）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-006`〜`dva-c03-d3-010`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CloudFormation UpdateReplacePolicy](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html)
- [CodeDeploy AppSpec hooks](https://docs.aws.amazon.com/ja_jp/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)
- [CodePipeline 実行モード](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/concepts-how-it-works.html)
- [CodeBuild buildspec](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/build-spec-ref.html)
- [CloudFormation 継続ロールバック](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html)

## 問題別判定

- `dva-c03-d3-006` — PASS（B）。置換時の旧 RDS を Snapshot にしてから削除する `UpdateReplacePolicy: Snapshot` を指定する。
- `dva-c03-d3-007` — PASS（B、D）。BeforeAllowTraffic で新バージョン修飾 ARN を試験し、フック結果を `PutLifecycleEventHookExecutionStatus` で報告する。
- `dva-c03-d3-008` — PASS（A）。CodePipeline 実行モードを QUEUED にし、共有ステージで到着順に候補を処理する。
- `dva-c03-d3-009` — PASS（C）。テストを commands、診断を同じフェーズの finally に置き、失敗を維持しつつ診断を必ず実行する。
- `dva-c03-d3-010` — PASS（A）。継続ロールバックでスキップした実リソースを確認し、テンプレート期待状態と整合させてから次の更新を行う。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-006 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-007 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-008 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-009 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-010 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-011 以降。


<a id="audit-kaq-audit-dva-c03-d3-011-015"></a>
### kaq-audit-dva-c03-d3-011-015.md

# DVA-C03 mock-2026-11 監査台帳（d3-011〜d3-015）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-011`〜`dva-c03-d3-015`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [API Gateway UpdateStage](https://docs.aws.amazon.com/ja_jp/apigateway/latest/api/API_UpdateStage.html)
- [AppConfig 設定プロファイルのバリデーター](https://docs.aws.amazon.com/ja_jp/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html)
- [CodePipeline アクション変数](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/actions-variables.html)
- [CodeBuild runtime-versions](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/runtime-versions.html)
- [CodeBuild テストレポート](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/test-reporting.html)

## 問題別判定

- `dva-c03-d3-011` — PASS（D）。prod の deploymentId を test 検証済みIDへ切り替え、未検証の編集を新規デプロイへ取り込まず昇格する。
- `dva-c03-d3-012` — PASS（B）。自由形式 JSON の開始/終了関係を検査する Lambda バリデーターを登録し、配布前に拒否する。
- `dva-c03-d3-013` — PASS（A、C）。CodeBuild buildspec の `exported-variables` で値を公開し、CodeBuild アクション名前空間付き変数を承認アクションのカスタム情報から参照する。
- `dva-c03-d3-014` — PASS（B）。buildspec の install/runtime-versions で対応する Python 版を指定する。
- `dva-c03-d3-015` — PASS（C）。レポートグループの元結果を S3 へエクスポートし、バケット側の保持期間で30日超の監査を可能にする。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-011 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-012 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-013 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-014 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-015 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-016 以降。


<a id="audit-kaq-audit-dva-c03-d3-016-020"></a>
### kaq-audit-dva-c03-d3-016-020.md

# DVA-C03 mock-2026-11 監査台帳（d3-016〜d3-020）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-016`〜`dva-c03-d3-020`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CodeBuild バッチビルドの buildspec](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/batch-build-buildspec.html)
- [CodePipeline トリガー](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/pipelines-triggers.html)
- [CodePipeline CloudFormation アクション](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/action-reference-CloudFormation.html)
- [SAM CLI コンテナビルド](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/serverless-sam-cli-using-build.html)
- [Lambda レイヤー](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/chapter-layers.html)

## 問題別判定

- `dva-c03-d3-016` — PASS（A）。CodeBuild batch build の build-matrix に SDK 版と機能設定の動的プロパティを列挙し、組合せごとに独立ビルドを作る。
- `dva-c03-d3-017` — PASS（D）。同一 push フィルターで main include、services/orders/ include、Markdown exclude を指定し、ブランチとパス条件を併用する。
- `dva-c03-d3-018` — PASS（B）。一意な変更セットを作成して手動承認後、同じスタック名・変更セット名で CHANGE_SET_EXECUTE する。
- `dva-c03-d3-019` — PASS（C）。対象ランタイム/アーキテクチャ互換のコンテナで `sam build --use-container` を実行し、ZIP成果物を構築する。
- `dva-c03-d3-020` — PASS（A）。修正版を新レイヤーバージョンとして発行し、検証関数だけを新バージョンARNへ変更する。他関数は旧版を継続する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-016 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-017 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-018 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-019 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-020 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-021 以降。


<a id="audit-kaq-audit-dva-c03-d3-021-025"></a>
### kaq-audit-dva-c03-d3-021-025.md

# DVA-C03 mock-2026-11 監査台帳（d3-021〜d3-025）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-021`〜`dva-c03-d3-025`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [ECS Secrets Manager 環境変数](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html)
- [CloudFormation リソースの手動インポート](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/import-resources-manually.html)
- [CDK テスト](https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/testing.html)
- [SAM CLI generate-event](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/using-sam-cli-local-generate-event.html)
- [ECR ライフサイクルポリシーのプレビュー](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/lpp_creation.html)

## 問題別判定

- `dva-c03-d3-021` — PASS（B）。Secrets Manager の起動時注入は既存タスクへ自動反映されないため、ECS サービスの強制デプロイでタスクを置き換える。
- `dva-c03-d3-022` — PASS（A、D）。既存バケットに対応する定義と `DeletionPolicy: Retain` をテンプレートへ追加し、物理バケット名を識別子として CloudFormation import を実行する。
- `dva-c03-d3-023` — PASS（C）。`Template.fromStack` と `hasResourceProperties` で対象 SQS の可視性タイムアウトだけを合成結果から検査する。
- `dva-c03-d3-024` — PASS（A）。`sam local generate-event` で S3 イベント JSON を生成し、`sam local invoke` に渡してローカル関数入力を検査する。
- `dva-c03-d3-025` — PASS（D）。ECR ライフサイクルポリシーの preview で期限切れ候補を確認してから適用する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-021 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-022 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-023 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-024 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-025 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-026 以降。


<a id="audit-kaq-audit-dva-c03-d3-026-030"></a>
### kaq-audit-dva-c03-d3-026-030.md

# DVA-C03 mock-2026-11 監査台帳（d3-026〜d3-030）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-026`〜`dva-c03-d3-030`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CodeDeploy AppSpec hooks](https://docs.aws.amazon.com/ja_jp/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)
- [AppConfig Data API GetLatestConfiguration](https://docs.aws.amazon.com/ja_jp/appconfig/2019-10-09/APIReference/API_appconfigdata_GetLatestConfiguration.html)
- [CloudFormation スタックリソース保護](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html)
- [CloudFormation Secrets Manager 動的参照](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/dynamic-references-secretsmanager.html)
- [CloudFormation ImportValue](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-importvalue.html)

## 問題別判定

- `dva-c03-d3-026` — PASS（B）。ApplicationStop は前回成功デプロイ済みリビジョンの AppSpec/スクリプトで実行される。
- `dva-c03-d3-027` — PASS（B、D）。各応答の NextPollConfigurationToken と指定間隔を使い、空本文では直前の設定キャッシュを保持する。
- `dva-c03-d3-028` — PASS（A）。対象論理IDへのスタックポリシー `Update:Replace` を Deny し、他の更新は Allow する。
- `dva-c03-d3-029` — PASS（C）。DB資格情報に Secrets Manager JSON キーへのバージョン未指定動的参照を設定し、作成時の現在版を解決する。
- `dva-c03-d3-030` — PASS（B）。新しい名前でエクスポートし、利用スタックを移行後、旧インポートがなくなってから旧出力を削除する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-026 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-027 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-028 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-029 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-030 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-031 以降。


<a id="audit-kaq-audit-dva-c03-d3-031-035"></a>
### kaq-audit-dva-c03-d3-031-035.md

# DVA-C03 mock-2026-11 監査台帳（d3-031〜d3-035）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-031`〜`dva-c03-d3-035`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CDK ブートストラップ](https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/bootstrapping.html)
- [CDK Aspects](https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/aspects.html)
- [SAM cfn-lint 検証](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/validate-cfn-lint.html)
- [SAM ネストされたアプリケーション](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/sam-resource-application.html)
- [Lambda Python レイヤー](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/python-layers.html)

## 問題別判定

- `dva-c03-d3-031` — PASS（D）。対象アカウント・リージョンを `cdk bootstrap` し、アセットバケット等の配備基盤を用意してからデプロイする。
- `dva-c03-d3-032` — PASS（B）。対象スコープへ CDK Aspect を登録し、`visit` でリソース型・プロパティを合成時検査する。
- `dva-c03-d3-033` — PASS（C）。`sam validate --lint` で cfn-lint をCI実行し、CloudFormation リソース定義を配備前に検査する。
- `dva-c03-d3-034` — PASS（A）。共有テンプレートを `AWS::Serverless::Application` として親から参照し、Parameters で環境値を渡す。
- `dva-c03-d3-035` — PASS（B）。Lambda レイヤー ZIP のルートに `python/` を置き、その下に互換 Python 依存を配置する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-031 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-032 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-033 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-034 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-035 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-036 以降。


<a id="audit-kaq-audit-dva-c03-d3-036-040"></a>
### kaq-audit-dva-c03-d3-036-040.md

# DVA-C03 mock-2026-11 監査台帳（d3-036〜d3-040）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-036`〜`dva-c03-d3-040`（未監査集合と正本配列を照合した次の5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CodeBuild S3 キャッシュ](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/caching-s3.html)
- [CodeBuild VPC サポート](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/vpc-support.html)
- [CodePipeline CodeStarConnection ソース](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/action-reference-CodestarConnectionSource.html)
- [ECR レプリケーションのバックフィル](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/replication-backfill.html)
- [ECS デプロイタイプ](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/deployment-type-ecs.html)

## 問題別判定

- `dva-c03-d3-036` — PASS（C）。S3 キャッシュのキーに lockfile ハッシュを含め、別ホストで再利用しつつ依存変更時は別キャッシュにする。
- `dva-c03-d3-037` — PASS（B）。プライベートサブネット＋NAT で公開パッケージへ出し、ビルド用SGからRDSへのVPC内通信を許可する。
- `dva-c03-d3-038` — PASS（D）。接続ソース出力に `CODEBUILD_CLONE_REF` を選び、対応する CodeBuild アクションで Git 履歴を取得する。
- `dva-c03-d3-039` — PASS（A）。宛先リージョン・レジストリを指定して ECR replication backfill を開始し、既存ルールに合う旧イメージを配置する。
- `dva-c03-d3-040` — PASS（B）。desiredCount 4 に対して minimumHealthyPercent 100、maximumPercent 125 とし、4を維持して最大5タスクまで先行起動する。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-036 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-037 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-038 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-039 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-040 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で意味脱落・追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査候補は d3-041 以降。


<a id="audit-kaq-audit-dva-c03-d3-041-d4-011-014"></a>
### kaq-audit-dva-c03-d3-041-d4-011-014.md

# DVA-C03 mock-2026-11 監査台帳（d3-041、d4-011〜d4-014）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`。対象は `dva-c03-d3-041`（revision 1）と `dva-c03-d4-011`〜`dva-c03-d4-014`（各revision 1）。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json` の同ID。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- `d3-041`は正本に存在するが従来台帳に実読証跡がなかったため、今回明示的に監査した。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [CloudWatchアラームの欠落データ](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html): `notBreaching`は欠落をしきい値内として扱う。d4-011のAを支持。
- [ElastiCacheの接続エンドポイント](https://docs.aws.amazon.com/ja_jp/AmazonElastiCache/latest/dg/Endpoints.html): クラスターモード有効Valkey/Redis OSSでは設定エンドポイントとクラスタ対応クライアントを使う。d4-012のBを支持。
- [RDS Proxyの固定の回避](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html): セッション状態への依存が多重化を阻害するため、要求ごとの値をSQL入力へ移す。d4-013のCを支持。
- [DynamoDB Query API](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_Query.html): Queryの消費容量情報とテーブル/インデックスの内訳指定を確認。d4-014のAを支持。
- [ECS ContainerDependency](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/APIReference/API_ContainerDependency.html): `HEALTHY`は依存コンテナのDocker health check成功後に起動を許可し、task起動時だけ確認される。d3-041のDを支持。

## 問題別判定

- `dva-c03-d3-041` — **PASS**。正答D。プロキシのhealth check成功を条件にアプリを開始する`dependsOn: HEALTHY`。全翻訳でSTART/COMPLETE/startPeriodとの差異と、起動後障害対応は別である点を保持。
- `dva-c03-d4-011` — **PASS**。正答A。エラー時だけ発行するカスタム指標の欠落は`notBreaching`として扱う。全翻訳でignore/breaching/missingとの違いを保持。
- `dva-c03-d4-012` — **PASS**。正答B。クラスターモード対応クライアントを設定エンドポイントへ接続し、スロット情報から担当ノードを追跡する。全翻訳で固定ノード、リードレプリカ、DNS TTLとの差異を保持。
- `dva-c03-d4-013` — **PASS**。正答C。テナントIDを各SQLのバインド値へ移し、セッション変数へのSET/参照を除去してRDS Proxyのピン留めを避ける。全翻訳で共通初期化、除外設定、timeout延長との違いを保持。
- `dva-c03-d4-014` — **PASS**。正答A。`ReturnConsumedCapacity=INDEXES`でテーブルとインデックスの消費容量内訳を返す。全翻訳でTOTAL/COUNT/ProjectionExpressionとの差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-041 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-011 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-012 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-013 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-014 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-015` 以降。


<a id="audit-kaq-audit-dva-c03-d3-044-048"></a>
### kaq-audit-dva-c03-d3-044-048.md

# DVA-C03 mock-2026-11 監査台帳（d3-044〜d3-048）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-044`〜`dva-c03-d3-048`（5問、全て revision 1）
- 各問題について日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` の9翻訳を個別に読み、prompt、全選択肢、正答、explanation、`learning.reason`、`learning.concept` を照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [AWS CDK コンテキスト](https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/context.html): `cdk.context.json` は環境検索結果をキャッシュし、予測可能な合成のためソース管理する。
- [AWS CDK リソース](https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/resources.html): `Bucket.fromBucketName` 等で既存リソースを参照できる。
- [CloudFormation DependsOn 属性](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/TemplateReference/aws-attribute-dependson.html): 暗黙の依存関係で足りない場合、明示指定したリソースの作成完了後に作成させる。
- [CloudFormation DeletionPolicy 属性](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html): `RetainExceptOnCreate` は通常削除時に保持し、作成ロールバック時にその作成物を削除する。
- [CodeBuild ビルド仕様リファレンス](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/build-spec-ref.html): `base-directory` の内容をアーティファクトのルートにし、`discard-paths: no` はディレクトリ構造を保持する。

## 問題別判定

### `dva-c03-d3-044` — PASS（正答 A）

CDK の既存 VPC lookup 結果を CI 間で再現する条件に対し、`cdk.context.json` を確認してバージョン管理し、更新は意図した時だけ行う A が正しい。毎回削除、CDK のみの固定、lockfile のみでは context lookup の再現性を保証しない。9翻訳も同じ対象（context cache）、操作（commit/update intentionally）、理由を保持した。

### `dva-c03-d3-045` — PASS（正答 D）

別チーム管理の S3 バケットをこのスタックが作成・削除・置換しない条件に対し、`Bucket.fromBucketName` 等で参照し、名前を Lambda に渡す D が正しい。宣言・import・同じ `AWS::S3::Bucket` 定義の複製は所有権または管理範囲を誤る。9翻訳も参照（proxy/reference）とスタック管理しない条件を保持した。

### `dva-c03-d3-046` — PASS（正答 C）

VPC gateway attachment の完了前に route を作らない必要があるため、Route に `AWS::EC2::VPCGatewayAttachment` の論理 ID を `DependsOn` として指定する C が正しい。テンプレート上の順序や単なる参照だけでは attachment 完了を表さない。9翻訳も対象リソース、明示依存、作成順の理由を保持した。

### `dva-c03-d3-047` — PASS（正答 A）

通常の削除ではデータ資源を保持し、初回作成のロールバックで未使用の新規資源だけを削除する条件に `DeletionPolicy: RetainExceptOnCreate` の A が正しい。`Retain` はロールバック時も保持し、`Delete` は通常削除で失われ、`Snapshot` は要件を満たさない。9翻訳も保持と create rollback 時削除の対比を保持した。

### `dva-c03-d3-048` — PASS（正答 C）

CodeBuild の `dist/` 配下をアーカイブのルートにし、`assets/` 等の相対構造を保つには `base-directory: dist`、配下全体、`discard-paths: no` の C が正しい。`dist` を files に含めるとルートがずれ、`discard-paths: yes` は階層を平坦化し、テスト出力だけでは要件を満たさない。9翻訳も artifact root、descendants、相対パス保持の意味を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-044 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-045 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-046 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-047 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-048 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、数値・サービス名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d3-049`。


<a id="audit-kaq-audit-dva-c03-d3-049-053"></a>
### kaq-audit-dva-c03-d3-049-053.md

# DVA-C03 mock-2026-11 監査台帳（d3-049〜d3-053）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-049`〜`dva-c03-d3-053`（5問、全て revision 1）
- 日本語正本と9翻訳を、各問の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` まで個別に読み照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CodeBuild ビルド仕様リファレンス](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/build-spec-ref.html): `env/secrets-manager` の reference-key で JSON キーを指定し、サービスロール権限で実行時取得する。
- [CodePipeline アクションの宣言](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/action-requirements.html): 同じ `runOrder` は並行、より大きい番号は前の番号の完了後に実行する。
- [CodePipeline DeploymentWindow ルール](https://docs.aws.amazon.com/codepipeline/latest/userguide/rule-reference-DeploymentWindow.html): 指定した曜日・時刻・タイムゾーンのデプロイウィンドウでステージへの進入を制御する。
- [Amazon ECR でのイメージの再タグ付け](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/image-retag.html): `BatchGetImage` でマニフェストを取得し、`PutImage` で別タグを付けられる。
- [AWS AppConfig マルチバリアント機能フラグ](https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-multi-variant-feature-flags.html): リクエストコンテキストをルール評価し、対応するバリアントまたは既定値を返す。

## 問題別判定

### `dva-c03-d3-049` — PASS（正答 A、D）

秘密値をソース・成果物へ入れず、CodeBuild のテスト時だけ環境変数で使う条件に対し、A（`env/secrets-manager` でシークレットと JSON キーを対応付ける）と D（サービスロールに取得権限、必要なら KMS 復号権限）が正しい。B/C/E は平文・成果物・承認欄に秘密値を置くため要件と安全な取得経路を満たさない。9翻訳も2つの正答、JSON キー参照、実行主体の権限、秘密値をログ・成果物へ出さない理由を保持した。

### `dva-c03-d3-050` — PASS（正答 D）

同一ステージ内で単体テストと契約テストを並行開始し、両方の成功後に集計する条件に対し、両テストを `runOrder=1`、集計を `runOrder=2` とする D が正しい。同じ番号を3件にする A は集計が待たず、1/2/3 の B はテストを直列化し、C は実行モードとアクション順を混同する。9翻訳もこの依存順序と CodePipeline 実行間並行との区別を保持した。

### `dva-c03-d3-051` — PASS（正答 D）

ビルド・テストは随時実行しつつ本番ステージだけを運用チームの曜日・時刻で制限する条件に対し、開始前条件へ `DeploymentWindow` と曜日・時刻・タイムゾーンを指定する D が正しい。A は前段まで止め、B は開始後制御、C はファイル名を条件と誤認する。9翻訳も本番進入前に評価すること、前段の実行を止めないこと、タイムゾーン指定を保持した。

### `dva-c03-d3-052` — PASS（正答 C）

既存 ECR イメージを再ビルド・レイヤーダウンロードせず同じ内容へ `prod` タグを追加するには、`BatchGetImage` で既存マニフェストを読み `PutImage` で新タグを付ける C が正しい。A は再ビルド、B はタグ名だけで実体がなく、D はスキャンとタグ付けを混同する。9翻訳もマニフェストだけで既存レイヤーを再利用する意味を保持した。

### `dva-c03-d3-053` — PASS（正答 A）

同一環境・同一機能フラグで利用者区分ごとに値を返す条件に対し、マルチバリアントフラグへ区分ルールと既定値を定義し、取得時に区分をコンテキストで渡す A が正しい。B はオン・オフのみ、C は配備後観測時間、D は監視名であり、要求コンテキストによる値選択にならない。9翻訳もバリアント、ルール、コンテキスト、既定値の関係を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-049 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-050 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-051 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-052 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-053 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d3-054`。


<a id="audit-kaq-audit-dva-c03-d3-054-058"></a>
### kaq-audit-dva-c03-d3-054-058.md

# DVA-C03 mock-2026-11 監査台帳（d3-054〜d3-058）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-054`〜`dva-c03-d3-058`（5問、全て revision 1）
- 日本語正本と9翻訳について、各問の prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [Parameter Store のパラメータラベル](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/sysman-paramstore-labels.html): ラベルは特定バージョンのエイリアスで、同じラベルを別版へ移動できる。
- [CodeArtifact パッケージオリジンコントロール](https://docs.aws.amazon.com/ja_jp/codeartifact/latest/ug/package-origin-controls.html): `Publish` と `Upstream` をパッケージ単位で `ALLOW/BLOCK` 制御する。
- [Lambda 関数バージョン](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/configuration-versions.html): 公開バージョンはコードと設定の不変スナップショットで、`$LATEST` は上書きされる。
- [CodeBuild GitHub webhook](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/github-webhook.html): イベント、`BASE_REF`/`HEAD_REF` 等を同一フィルターグループで組み合わせて起動条件を絞る。
- [CodePipeline クロスリージョンアクション](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/actions-create-cross-region.html): アクションのリージョンごとに同一アカウントの artifact bucket を `artifactStores` に登録し、アクションの `Region` を指定する。

## 問題別判定

### `dva-c03-d3-054` — PASS（正答 D）

Parameter Store の版をアプリ再配備なしに運用で切り替える条件に対し、検証済み版へラベルを付け、名前とラベルで取得し、承認時にラベルを移動する D が正しい。無指定取得、旧版の上書き、アプリへの版番号ハードコードは固定参照または履歴保持の要件を満たさない。9翻訳もラベルが値の複製ではなく版を指すことを保持した。

### `dva-c03-d3-055` — PASS（正答 D）

対象パッケージだけ内部発行を許可し、同名版の上流取り込みを拒否するには、パッケージオリジン制御で `Publish=ALLOW`、`Upstream=BLOCK` とする D が正しい。リポジトリ全体の上流削除や認証トークン短縮は他パッケージへの影響または誤った制御になる。9翻訳も直接発行と上流取り込みを別制御する意味を保持した。

### `dva-c03-d3-056` — PASS（正答 C）

QA開始時のコードと設定を固定し、承認後にその版だけを本番へ向けるには、QA前にバージョンを発行してそのARNでテストし、承認後に本番エイリアスを同じ番号へ更新する C が正しい。`$LATEST` は更新で変わり、レイヤーだけの固定では不十分。9翻訳も不変の公開版と変更可能な `$LATEST`、エイリアス昇格の関係を保持した。

### `dva-c03-d3-057` — PASS（正答 C）

GitHub の main 宛 PR の作成・更新だけを起動するには、同一フィルターグループに `PULL_REQUEST_CREATED`、`PULL_REQUEST_UPDATED` と `BASE_REF=^refs/heads/main$` を設定する C が正しい。`HEAD_REF` は送信元、別グループは OR 条件となるため要件を満たさない。9翻訳も宛先と送信元の区別、同一グループでの AND 条件を保持した。

### `dva-c03-d3-058` — PASS（正答 A、D）

東京のパイプラインから大阪のデプロイへ成果物を渡すには、大阪の同一アカウントに artifact bucket を用意して `artifactStores` の大阪エントリーへ登録し（A）、アクションの `Region` を大阪にする（D）。東京ストアのみ、バケット名だけの作成、公開 URL はクロスリージョン設定を満たさない。9翻訳もリージョン別ストアとアクションリージョンの対応を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-054 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-055 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-056 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-057 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-058 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d3-059`。


<a id="audit-kaq-audit-dva-c03-d3-059-063"></a>
### kaq-audit-dva-c03-d3-059-063.md

# DVA-C03 mock-2026-11 監査台帳（d3-059〜d3-063）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-059`〜`dva-c03-d3-063`（5問、全て revision 1）
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CodePipeline ソース改訂オーバーライド](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-trigger-source-overrides.html): 手動実行時にソースアクション名、改訂種別、改訂値を指定できる。
- [CloudFormation CreationPolicy 属性](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html): `cfn-signal` の成功シグナル数とタイムアウトで作成完了を制御する。
- [CloudFormation スタックドリフト](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html): 実リソースとテンプレートの期待値の差を変更適用なしで検出する。
- [SAM `sam local start-api`](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/using-sam-cli-local-start-api.html): SAM の API ルートをローカル HTTP サーバー経由で Lambda と結び付けてテストする。
- [CodeBuild ビルド仕様リファレンス](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/build-spec-ref.html): `secondary-artifacts` の識別子ごとに別成果物を定義する。

## 問題別判定

### `dva-c03-d3-059` — PASS（正答 A）

main の先端を動かさず特定 CodeCommit コミットで一度だけ実行するには、`StartPipelineExecution` の `sourceRevisions` でソースアクション名、`COMMIT_ID`、コミット ID を指定する A が正しい。実行名やタグ変更は取得ソースの改訂を指定しない。9翻訳も実行 ID・アクション名・Git コミット ID の区別を保持した。

### `dva-c03-d3-060` — PASS（正答 B、D）

2台の初期化成功を待ち、期限超過時は失敗にするには、各インスタンスから `cfn-signal` を送り（B）、ASG に `CreationPolicy.ResourceSignal` の `Count=2` と運用上限の `Timeout` を設定する（D）。`DependsOn`、`DeletionPolicy`、固定 sleep は初期化結果を判定しない。9翻訳もシグナル件数と待機時間の意味を保持した。

### `dva-c03-d3-061` — PASS（正答 B）

稼働中リソースを変更せず CloudFormation 管理定義との差を確認するには、ドリフト検出を開始し、完了後に実際値と期待値を比較する B が正しい。CloudTrail 抽出、テンプレート妥当性、別スタック作成では実環境との差を調べられない。9翻訳も対応リソース・プロパティの範囲と変更非適用を保持した。

### `dva-c03-d3-062` — PASS（正答 D）

フロントエンドからローカル HTTP で GET/POST し、SAM のルートから正しい Lambda への変換を確認するには `sam local start-api` を使う D が正しい。`sam local invoke` は直接呼び出し、`sam validate` は構文検証、S3 成果物 URL は API ルーティングを提供しない。9翻訳も HTTP ルート検証と単体関数呼び出しの違いを保持した。

### `dva-c03-d3-063` — PASS（正答 D）

一度のビルドから配布用バイナリと内部保管用デバッグ記号を別成果物で渡すには、`secondary-artifacts` の識別子・ファイル集合を定義し CodePipeline の出力名を合わせる D が正しい。作業ディレクトリ継承、キャッシュ、単一 ZIP は名前付き独立成果物にならない。9翻訳も成果物識別子と後続アクション入力名の対応を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-059 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-060 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-061 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-062 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-063 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d3-064`。


<a id="audit-kaq-audit-dva-c03-d3-064-068"></a>
### kaq-audit-dva-c03-d3-064-068.md

# DVA-C03 mock-2026-11 監査台帳（d3-064〜d3-068）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d3-064`〜`dva-c03-d3-068`（5問、全て revision 1）
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CodeBuild ビルド仕様リファレンス](https://docs.aws.amazon.com/ja_jp/codebuild/latest/userguide/build-spec-ref.html): 環境変数の優先順位は開始時の上書き、プロジェクト、buildspec の順。
- [AWS AppConfig 拡張機能](https://docs.aws.amazon.com/ja_jp/appconfig/latest/userguide/working-with-appconfig-extensions-creating-custom-extensions.html): `ON_DEPLOYMENT_COMPLETE` の拡張アクションを設定できる。
- [CodeDeploy AppSpec files](https://docs.aws.amazon.com/ja_jp/codedeploy/latest/userguide/reference-appspec-file-structure-files.html): `file_exists_behavior` の `OVERWRITE` は既存ファイルをリビジョンで置換する。
- [ECS タスク定義パラメータ](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/task_definition_parameters_ec2.html): ECR イメージはタグまたは `repository@digest` で指定できる。
- [AWS SAM CLI 設定ファイル](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/serverless-sam-cli-config.html): 名前付き環境のコマンドパラメータを `samconfig.toml` に保存し `--config-env` で選択できる。

## 問題別判定

### `dva-c03-d3-064` — PASS（正答 B）

StartBuild API で今回だけ同名環境変数を上書きした場合、開始時の `staging` がプロジェクト `preprod` と buildspec `test` より優先されるため B が正しい。9翻訳も実行時・プロジェクト・buildspec の優先順位を保持した。

### `dva-c03-d3-065` — PASS（正答 D）

アプリ改修なしで AppConfig の配布完了だけを台帳へ記録するには、`ON_DEPLOYMENT_COMPLETE` で更新 Lambda を呼ぶ拡張を関連付ける D が正しい。スキーマ、Git コミット、各クライアント取得は配布完了フックにならない。9翻訳も配布ライフサイクルと設定取得の分離を保持した。

### `dva-c03-d3-066` — PASS（正答 C）

EC2 インプレース配備で既存の同名ファイルをリビジョンの内容へ置換するには、AppSpec の `file_exists_behavior: OVERWRITE` を設定する C が正しい。`RETAIN` は既存を残し、`DISALLOW` は失敗させる。9翻訳も既存ファイルの扱いとリビジョン優先を保持した。

### `dva-c03-d3-067` — PASS（正答 C）

可変 `latest` タグではなく検証済みイメージを固定するには、ECR URI と `sha256` ダイジェストを `@` で指定する C が正しい。タグ名、再起動、タスク定義リビジョンだけでは内容を固定できない。9翻訳もタグとダイジェストの保証範囲の差を保持した。

### `dva-c03-d3-068` — PASS（正答 C）

同じ SAM テンプレートから環境別の stack name、region、parameter を再現するには、`samconfig.toml` の名前付き環境を定義し `sam deploy --config-env` で選ぶ C が正しい。テンプレート複製、配備後手修正、認証情報の成果物埋め込みは再現性・安全性を損なう。9翻訳も設定ファイルと明示的な環境選択を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-064 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-065 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-066 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-067 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-068 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d3-069`。


<a id="audit-kaq-audit-dva-c03-d4-001-005"></a>
### kaq-audit-dva-c03-d4-001-005.md

# DVA-C03 mock-2026-11 監査台帳（d4-001〜d4-005）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- revision: 5問とも `revision: 1`。対象は `dva-c03-d4-001`〜`dva-c03-d4-005`。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json` の同ID。
- 日本語正本と各9翻訳について、IDごとに prompt、全choices（本文と各選択肢の explanation）、correct、learning.reason、learning.concept を個別に実読した。構造・件数だけの照合ではなく、各言語の意味、正答、誤答理由を日本語正本と突き合わせた。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [Lambda 同時実行のモニタリング](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/monitoring-concurrency.html): `ClaimedAccountConcurrency` はオンデマンド呼び出しに利用できない同時実行量で、`UnreservedConcurrentExecutions` と割当済み同時実行の合計として説明される。d4-001のDを支持。
- [CloudWatch 埋め込みメトリクス形式](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format_Specification.html): 構造化ログからメトリクスを抽出するEMF仕様。ディメンションを集計粒度に限定し、requestIdをログプロパティに残すというd4-002のA,Dを支持。
- [DAXおよびDynamoDBの整合性モデル](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/DAX.consistency.html): DAXの項目キャッシュとクエリ結果キャッシュ、強い整合性の扱いを確認。ベーステーブルの強い整合性Queryを必要な確認だけに適用するd4-003のBを支持。
- [SQSイベントソースマッピングのスケーリング動作の設定](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/services-sqs-scaling.html): 標準SQSイベントソースの最大同時実行数設定を確認。d4-004のMaximumConcurrency 12/20と関数予約済み同時実行数32（C）を支持。
- [API Gatewayのディメンションとメトリクス](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html): API GatewayのLatency/IntegrationLatencyを含むメトリクス定義を確認。総時間だけ増え統合時間が不変ならAPI Gatewayの統合前後を先に調べるd4-005のAを支持。

## 問題別判定

- `dva-c03-d4-001` — **PASS**。正答D。`ClaimedAccountConcurrency` は予約済み・プロビジョニング済み等によりオンデマンドへ割当できない容量を含む。各翻訳で「実行中の数」と「新規オンデマンド容量」を区別し、Dの根拠とA〜Cの誤りを保持。
- `dva-c03-d4-002` — **PASS**。正答A,D。service/environmentをEMFディメンションとして集約し、requestIdは構造化ログの検索項目に残す。各翻訳で高カーディナリティのrequestIdをディメンションにしない理由、A,Dの二つの正答を保持。
- `dva-c03-d4-003` — **PASS**。正答B。管理者確認のベーステーブルQueryだけ`ConsistentRead=true`にし、通常一覧のキャッシュを変更しない。DAXのQuery結果キャッシュと強整合性読み取りの違い、GSIではない条件を各翻訳で保持。
- `dva-c03-d4-004` — **PASS**。正答C。SQSマッピングごとのMaximumConcurrencyを12/20、関数予約済み同時実行数を合計32にする。各翻訳でバッチサイズと同時実行数を混同せず、関数全体枠20では合計を収容できない理由を保持。
- `dva-c03-d4-005` — **PASS**。正答A。LatencyはAPI Gateway受信から応答まで、IntegrationLatencyはバックエンド統合区間なので、差分増加は統合前後のAPI Gateway処理から調べる。各翻訳で外部ネットワークやLambda処理時間と断定しない根拠を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-001 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-002 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-003 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-004 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-005 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-006` 以降。


<a id="audit-kaq-audit-dva-c03-d4-006-010"></a>
### kaq-audit-dva-c03-d4-006-010.md

# DVA-C03 mock-2026-11 監査台帳（d4-006〜d4-010）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-006`〜`dva-c03-d4-010`、全件 `revision: 1`。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [CloudWatch Logs filterIndex](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-FilterIndex.html): 指定フィールドの索引があるロググループだけに探索を限定し、値に一致しないイベントもスキップできる。d4-006のCを支持。
- [Lambda関数のメモリ設定](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/configuration-memory.html): メモリに比例してCPU割当も増える。d4-007のベンチマーク比較の前提を支持。
- [ECSサービス定義パラメータ](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/service_definition_parameters.html): ECSサービスの `healthCheckGracePeriodSeconds` を確認。d4-008のAを支持。
- [DynamoDBスロットリングの診断](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html): `ThrottlingReasons` のResourceType/OperationType/LimitTypeとリソースARN、`IndexWriteKeyRangeThroughputExceeded`の意味を確認。d4-009のBを支持。
- [Lambda関数のメトリクスのタイプ](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/monitoring-metrics-types.html): 呼び出し・スロットリングメトリクスの意味を確認。d4-010のD（`ProvisionedConcurrencySpilloverInvocations`）を支持。

## 問題別判定

- `dva-c03-d4-006` — **PASS**。正答C。`filterIndex requestId = 対象ID`で索引のあるStandardロググループへ探索を限定する。通常filter、like、先行statsとの差異を全翻訳で保持。
- `dva-c03-d4-007` — **PASS**。正答B。500ms以内の候補でGB秒を比較し、0.5GB×0.4秒=0.20GB秒の512MBが最小。全翻訳で数値・単位・制約を保持。
- `dva-c03-d4-008` — **PASS**。正答A。ECSサービスの`healthCheckGracePeriodSeconds`だけで起動直後の交換判断を猶予し、定常時のALB検知を遅らせない。全翻訳でALB、コンテナ`startPeriod`、deregistration delayとの違いを保持。
- `dva-c03-d4-009` — **PASS**。正答B。Index始まりの理由コードとGSI ARNから、PENDINGへ集中するGSIキー範囲の書き込み上限を先に調査する。全翻訳でGSIの背圧と基表全体使用量の違いを保持。
- `dva-c03-d4-010` — **PASS**。正答D。Provisioned Concurrency枠から標準同時実行へあふれて実際に処理された呼び出しは`ProvisionedConcurrencySpilloverInvocations`で数える。全翻訳でInvocations、Utilization、Throttlesとの違いを保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-006 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-007 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-008 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-009 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-010 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。`dva-c03-d3-041`は正本に存在するが既存台帳に実読証跡がないため未監査として別バッチに明示する。


<a id="audit-kaq-audit-dva-c03-d4-015-019"></a>
### kaq-audit-dva-c03-d4-015-019.md

# DVA-C03 mock-2026-11 監査台帳（d4-015〜d4-019）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-015`〜`dva-c03-d4-019`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [CloudWatchメトリクス数式](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/using-metric-math.html): Lambdaの`Errors/Invocations`でエラー率を作る例を確認。d4-015のBを支持。
- [Lambda SnapStartでの一意性](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/snapstart-uniqueness.html): スナップショットの一意データは複数環境で再利用され得るため、復元後に生成する。d4-016のDを支持。
- [Lambdaネットワーク問題のトラブルシューティング](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/troubleshooting-networking.html): VPCのENI制限と設定再利用の調査対象を確認。d4-017のBを支持。
- [SQS可視性タイムアウト](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html): 受信後メッセージは可視性タイムアウト中もキューに残り、処理後のDeleteMessageが必要。d4-018のCを支持。
- [ECSサービスデプロイ状態変更イベント](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/ecs_service_deployment_events.html): サーキットブレーカー有効時の`SERVICE_DEPLOYMENT_FAILED`イベントを確認。d4-019のBを支持。

## 問題別判定

- `dva-c03-d4-015` — **PASS**。正答B。同一対象・期間の`Errors` Sumを`Invocations` Sumで割り、流量差を正規化する。全翻訳で分子・分母、同一期間、メトリクス数式の意味を保持。
- `dva-c03-d4-016` — **PASS**。正答D。SnapStart復元後の`afterRestore`で環境ごとにUUIDを生成し、チェックポイント前の値を複製しない。全翻訳で一意性とフックの時点を保持。
- `dva-c03-d4-017` — **PASS**。正答B。ENI使用数・クォータを確認し、同一サブネット/セキュリティグループ組合せを必要範囲で再利用する。全翻訳でReserved Concurrency、メモリ、NATとの差異を保持。
- `dva-c03-d4-018` — **PASS**。正答C。長いポーリングで上限時に明示的OverLimitが出ない場合があるため、完了処理とDeleteMessage成功率を先に確認する。全翻訳で可視性タイムアウトと処理中枠の関係を保持。
- `dva-c03-d4-019` — **PASS**。正答B。EventBridgeで対象サービスの`ECS Deployment State Change`かつ`SERVICE_DEPLOYMENT_FAILED`を通知する。全翻訳でタスク停止、CPU、UpdateService受理との差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-015 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-016 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-017 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-018 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-019 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-020` 以降。


<a id="audit-kaq-audit-dva-c03-d4-020-024"></a>
### kaq-audit-dva-c03-d4-020-024.md

# DVA-C03 mock-2026-11 監査台帳（d4-020〜d4-024）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-020`〜`dva-c03-d4-024`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [AWS X-Rayの概念](https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html): 注釈とメタデータ、フィルター式の概念を確認。検索属性はアノテーションに置くd4-020のCを支持。
- [RDS Proxy接続に関する考慮事項](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/rds-proxy-connections.html): `ConnectionBorrowTimeout`が接続貸出待ちを制御することを確認。d4-021のCを支持。
- [Step Functionsのredrive](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/redrive-executions.html): 失敗ステップから同じ入力で継続し、成功ステップを再実行しない仕様を確認。d4-022のBを支持。
- [LambdaでKinesis Data Streamsを処理](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/with-kinesis.html): シャード単位のバッチ処理とイベントソースマッピングを確認。d4-023のA（ParallelizationFactor）を支持。
- [CloudFrontのキャッシュキー制御](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html): キャッシュポリシーでヘッダーをキャッシュキーへ含める仕様を確認。d4-024のDを支持。

## 問題別判定

- `dva-c03-d4-020` — **PASS**。正答C。再検索する区分をX-Rayアノテーションのキー/値として記録し、メタデータと区別する。全翻訳で検索可能性と機密値の記録範囲を保持。
- `dva-c03-d4-021` — **PASS**。正答C。DB接続貸出待ちに`ConnectionBorrowTimeout`を設定し、SQL実行タイムアウトと分離する。全翻訳でIdleClientTimeout、MaxIdleConnectionsPercentとの差異を保持。
- `dva-c03-d4-022` — **PASS**。正答B。Standard workflowの失敗実行を`RedriveExecution`で再開し、成功済みステップを再実行しない。全翻訳で同じ入力・定義・実行継続の意味を保持。
- `dva-c03-d4-023` — **PASS**。正答A。イベントソースマッピングの`ParallelizationFactor`を増やし、同一パーティションキーの順序を維持しつつシャード内の並列バッチ処理を増やす。全翻訳で開始位置・Reserved Concurrency・重複購読との差異を保持。
- `dva-c03-d4-024` — **PASS**。正答D。CloudFrontキャッシュポリシーのキーへ`X-Site-Language`を含め、言語別に応答を分離する。全翻訳でオリジンリクエスト/レスポンスヘッダー、TTLとの違いを保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-020 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-021 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-022 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-023 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-024 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-025` 以降。


<a id="audit-kaq-audit-dva-c03-d4-025-029"></a>
### kaq-audit-dva-c03-d4-025-029.md

# DVA-C03 mock-2026-11 監査台帳（d4-025〜d4-029）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-025`〜`dva-c03-d4-029`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [HTTP API Lambda統合のトラブルシューティング](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-troubleshooting-lambda.html): `$context.integrationErrorMessage`をアクセスログへ追加する手順を確認。d4-025のBを支持。
- [ECS OutOfMemoryErrorのトラブルシューティング](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/out-of-memory.html): コンテナ割当メモリ超過で停止することを確認。d4-026のCを支持。
- [Fargateタスク定義パラメータ](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/task_definition_parameters.html): ランタイムプラットフォームとタスク定義の対応を確認。d4-027のD（linux/arm64を含むマルチアーキテクチャイメージ）を支持。
- [CloudWatch Logs Insightsのstats](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html): `stats`と`bin(5m)`によるグループ化を確認。d4-028のBを支持。
- [DynamoDBのメトリクスとディメンション](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/metrics-dimensions.html): CloudWatchのDynamoDBメトリクス一覧を確認。d4-029のTTL固有削除件数指標`TimeToLiveDeletedItemCount`の利用を支持。

## 問題別判定

- `dva-c03-d4-025` — **PASS**。正答B。Lambdaへ到達しないHTTP API統合エラーを`$context.integrationErrorMessage`でアクセスログに記録する。全翻訳で本文を記録しない条件と他の変数との差異を保持。
- `dva-c03-d4-026` — **PASS**。正答C。コンテナ固有のmemory hard limitを330MiB＋余裕へ上げ、サイドカーとタスク全体の予算内で確認する。全翻訳でreservation/CPU/ALB猶予との違いを保持。
- `dva-c03-d4-027` — **PASS**。正答D。linux/arm64を含むマルチアーキテクチャイメージを発行し、ARM64タスクが参照する。全翻訳でタグ変更、保持期間、X86_64への復帰との差異を保持。
- `dva-c03-d4-028` — **PASS**。正答B。CloudWatch Logs Insightsの`stats pct(durationMs,95) by route, bin(5m)`でルート別・5分別95パーセンタイルを得る。全翻訳で平均・最大・件数との違いを保持。
- `dva-c03-d4-029` — **PASS**。正答A。TableNameディメンションの`TimeToLiveDeletedItemCount`をSumで確認し、TTLによる実削除数だけを観測する。全翻訳でItemCount差分、APIレイテンシー、書き込み容量との差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-025 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-026 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-027 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-028 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-029 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-030` 以降。


<a id="audit-kaq-audit-dva-c03-d4-030-034"></a>
### kaq-audit-dva-c03-d4-030-034.md

# DVA-C03 mock-2026-11 監査台帳（d4-030〜d4-034）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-030`〜`dva-c03-d4-034`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [ECS用Container Insights強化オブザーバビリティ](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Container-Insights-enhanced-observability-metrics-ECS.html): タスク・コンテナレベルの詳細メトリクスを確認。d4-030のCを支持。
- [Lambdaログレベルフィルタリング](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html): JSONログ形式とアプリ/システムログの個別レベル設定を確認。d4-031のA,Cを支持。
- [CloudWatch異常検出](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html): 履歴から正常ベースラインと期待範囲を作る仕様を確認。d4-032のDを支持。
- [SQSデッドレターキュー](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html): DLQの保持期間設計とメッセージ移動を確認。d4-033のCを支持。
- [CloudFrontオリジンフェイルオーバー](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html): オリジングループの切り替え条件を確認。d4-034のBを支持。

## 問題別判定

- `dva-c03-d4-030` — **PASS**。正答C。拡張Container InsightsでTaskId/ContainerName粒度の`ContainerCpuUtilization`を確認する。全翻訳でサービス集計、停止イベント、割当値との違いを保持。
- `dva-c03-d4-031` — **PASS**。正答A,C。JSONログ形式にし、ApplicationLogLevel=ERROR/SystemLogLevel=INFOを設定する。全翻訳でアプリとシステムの別フィルター、保持期間・検索表示との差異を保持。
- `dva-c03-d4-032` — **PASS**。正答D。CloudWatch異常検知の周期的な通常帯に基づくアラームを使う。全翻訳で固定閾値、欠落データ、単一最大値との差異を保持。
- `dva-c03-d4-033` — **PASS**。正答C。標準キューの元送信時刻を考慮し、元キュー最大4日＋DLQ調査3日で少なくとも7日を設定する。全翻訳でDLQ移動後の見かけの経過時間との差異を保持。
- `dva-c03-d4-034` — **PASS**。正答B。CloudFrontオリジンフェイルオーバーはGET/HEAD/OPTIONS対象で、POSTの書き込み回復は別設計とする。全翻訳でメソッド許可・TTL・タイムアウトとの差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-030 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-031 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-032 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-033 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-034 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-035` 以降。


<a id="audit-kaq-audit-dva-c03-d4-035-039"></a>
### kaq-audit-dva-c03-d4-035-039.md

# DVA-C03 mock-2026-11 監査台帳（d4-035〜d4-039）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-035`〜`dva-c03-d4-039`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [Step FunctionsのCloudWatch Logs実行履歴](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/cw-logs.html): ExpressワークフローはCloudWatch Logs設定が必要で、ログレベルと実行データ記録を分けられる。d4-035のCを支持。
- [X-Ray SDKからOpenTelemetryへの移行](https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-sdk-migration.html): OTel計装とX-Ray送信先の移行方針を確認。d4-036のBを支持。
- [RDS SSL/TLS証明書ローテーション](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL-certificate-rotation.html): サーバー証明書更新前にクライアント/アプリを新CAへ更新する手順を確認。d4-037のAを支持。
- [Valkey/Redis OSSメトリクス](https://docs.aws.amazon.com/ja_jp/AmazonElastiCache/latest/dg/CacheMetrics.Redis.html): ノード単位の`Evictions`等のメトリクスを確認。d4-038のCを支持。
- [API Gatewayゲートウェイレスポンスタイプ](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/supported-gateway-response-types.html): API Gateway側の429応答種別と使用量クォータ切り分けの前提を確認。d4-039のBを支持。

## 問題別判定

- `dva-c03-d4-035` — **PASS**。正答C。ExpressワークフローのCloudWatch Logs記録をALL、実行データ記録を無効にして状態遷移を残す。全翻訳で入力/出力本文を送らない条件とメトリクスとの差異を保持。
- `dva-c03-d4-036` — **PASS**。正答B。OpenTelemetryで計装し、X-Rayを送信先とするコレクター等で文脈伝播を検証する。全翻訳でSDKログ設定や固定トレースIDとの差異を保持。
- `dva-c03-d4-037` — **PASS**。正答A。更新前に新旧CAを信頼するバンドルを配布し、TLS検証を有効なまま証明書を切り替える。全翻訳でIAM資格情報や検証無効化との差異を保持。
- `dva-c03-d4-038` — **PASS**。正答C。ノードの`Evictions`をメモリ使用率・期限切れ指標と同時刻比較し、容量による追い出しとTTLを分離する。全翻訳でCacheHits、CPU、接続数との差異を保持。
- `dva-c03-d4-039` — **PASS**。正答B。対象APIキーの使用量と使用量プランの期間クォータ/リセット時期を確認する。全翻訳で429のQUOTA_EXCEEDEDとバースト、Lambda枠、再試行との差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-035 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-036 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-037 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-038 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-039 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-040` 以降。


<a id="audit-kaq-audit-dva-c03-d4-040-044"></a>
### kaq-audit-dva-c03-d4-040-044.md

# DVA-C03 mock-2026-11 監査台帳（d4-040〜d4-044）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-040`〜`dva-c03-d4-044`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [CloudWatch SLO](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html): SLOのエラーバジェットとバーンレートを確認。99.9%目標・0.8%不良なら8倍となるd4-040のDを支持。
- [S3パフォーマンス最適化](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/optimizing-performance.html): 高い新規リクエストレートへのスケールは段階的で503 Slow Downが一時的に発生し得ること、複数プレフィックスと並列化を確認。d4-041のBを支持。
- [Node.js Lambdaログ](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/nodejs-logging.html): REPORTログの初期化・実行時間の確認導線を確認。d4-042のDを支持。
- [Lambdaランタイム更新](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/runtimes-update.html): ランタイムバージョンARNと更新モードを確認。d4-043のAを支持。
- [API Gatewayのディメンションとメトリクス](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html): REST APIの詳細メトリクスとリソース/メソッド粒度を確認。d4-044のAを支持。

## 問題別判定

- `dva-c03-d4-040` — **PASS**。正答D。観測不良率0.8%を許容不良率0.1%で割ったバーンレート8と、予算残量を混同しない。全翻訳で数値・割合・解釈を保持。
- `dva-c03-d4-041` — **PASS**。正答B。S3の段階的スケールを前提に送信を漸増し、503を待機・ジッター付きバックオフで再試行し、必要ならプレフィックス分散する。全翻訳で権限問題・タイムアウト延長との差異を保持。
- `dva-c03-d4-042` — **PASS**。正答D。REPORTの`Init Duration`と`Duration`を分けて確認し、初期化遅延と業務処理を切り分ける。全翻訳でMemory Size、Invocations、Max Memory Usedとの差異を保持。
- `dva-c03-d4-043` — **PASS**。正答A。更新モードを一時的にManualにし、既知の正常なランタイムバージョンARNへ戻して互換性問題を切り分ける。全翻訳でFunction update、再デプロイ、エイリアス名との差異を保持。
- `dva-c03-d4-044` — **PASS**。正答A。対象ステージ/メソッドで詳細CloudWatchメトリクスを有効化し、リソースとHTTPメソッドのディメンションで監視する。全翻訳で本文ログ、API名変更、キャッシュとの差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-040 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-041 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-042 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-043 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-044 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-045` 以降。


<a id="audit-kaq-audit-dva-c03-d4-045-049"></a>
### kaq-audit-dva-c03-d4-045-049.md

# DVA-C03 mock-2026-11 監査台帳（d4-045〜d4-049）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-045`〜`dva-c03-d4-049`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [CloudFront標準ログリファレンス](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/standard-logs-reference.html): `sc-status`等の標準ログフィールドを確認。d4-045のC（成功応答開始後のクライアント切断）を支持。
- [ECS LogConfiguration](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/APIReference/API_LogConfiguration.html): Fargateの`awslogs`設定を確認。d4-046のAのストリーム命名規則を支持。
- [ECRインターフェイスVPCエンドポイント](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/vpc-endpoints.html): ECR API/DKRとS3ゲートウェイエンドポイントの組合せを確認。d4-047のCを支持。
- [DynamoDBメトリクスとディメンション](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/metrics-dimensions.html): `WriteThrottleEvents`等のメトリクスを確認。d4-048のD（項目単位とバッチ全体の差異）を支持。
- [Auroraリーダーエンドポイント](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html): 接続要求単位でレプリカへ分散し、既存接続内の個別クエリは分散しない仕様を確認。d4-049のAを支持。

## 問題別判定

- `dva-c03-d4-045` — **PASS**。正答C。`sc-status=200`でも、応答開始後にクライアントが全バイト受信前に切断すると最終結果がErrorになることを示す。全翻訳で応答コードと送信完了結果を区別。
- `dva-c03-d4-046` — **PASS**。正答A。`awslogs-stream-prefix/container-name/task-id`のストリーム名を探す。全翻訳でサービス名・リビジョン・タスク名との違いを保持。
- `dva-c03-d4-047` — **PASS**。正答C。ECRレイヤー取得に使うS3への経路と、S3ゲートウェイエンドポイントのルートテーブル関連付けを確認する。全翻訳でECR API/DKR認証と実データ転送を分離。
- `dva-c03-d4-048` — **PASS**。正答D。個別に制限された書き込みは`WriteThrottleEvents`に現れ、バッチ全体の`ThrottledRequests`だけでは部分的制限を捉えられない。全翻訳で要求単位と操作単位を区別。
- `dva-c03-d4-049` — **PASS**。正答A。リーダーエンドポイントから複数の物理接続を確立し、接続単位の負荷分散を利用する。全翻訳で一接続内のSQL分散やDNS TTL変更との差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-045 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-046 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-047 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-048 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-049 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-050` 以降。


<a id="audit-kaq-audit-dva-c03-d4-050-054"></a>
### kaq-audit-dva-c03-d4-050-054.md

# DVA-C03 mock-2026-11 監査台帳（d4-050〜d4-054）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象は `dva-c03-d4-050`〜`dva-c03-d4-054`、全件revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳をIDごとに個別実読し、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを意味照合した。構造・件数だけの判定ではない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [CloudWatch Database Insights DBインスタンスダッシュボード](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Database-Insights-Database-Instance-Dashboard.html): DB Loadを待機イベント別・Top SQL等で分析する導線を確認。d4-050のDを支持。
- [Step Functions CloudWatchメトリクス](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/procedure-cw-metrics.html): Standardの状態遷移スロットリングを`ExecutionThrottled`で確認する前提を確認。d4-051のCを支持。
- [Valkey/Redis OSSメトリクス](https://docs.aws.amazon.com/ja_jp/AmazonElastiCache/latest/dg/CacheMetrics.Redis.html): `EngineCPUUtilization`はホスト全体とは別のエンジンCPU指標であることを確認。d4-052のAを支持。
- [CloudWatch複合アラーム](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html): 既存アラームをAND/ORで組み合わせ、複合アラームへアクションを設定できる。d4-053のDを支持。
- [CloudWatch Synthetics Canary](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html): 顧客トラフィックがない場合でも公開HTTP/HTTPS経路を定期検証できる。d4-054のAを支持。

## 問題別判定

- `dva-c03-d4-050` — **PASS**。正答D。障害時間帯のDB Loadを待機イベント別に表示し、同じ時間窓のTop SQLを調べる。全翻訳でCPUのみの判断や接続数、CloudTrailとの差異を保持。
- `dva-c03-d4-051` — **PASS**。正答C。Standardワークフローの状態遷移スロットリングは`ExecutionThrottled`で確認する。全翻訳でStartExecution、Lambda Duration、Express指標との差異を保持。
- `dva-c03-d4-052` — **PASS**。正答A。4 vCPU超のValkeyノードで`EngineCPUUtilization`を`CPUUtilization`と比較する。全翻訳でホスト全体CPU、NetworkBytesIn、Evictionsとの違いを保持。
- `dva-c03-d4-053` — **PASS**。正答D。既存のレイテンシ・エラー率アラームをANDで結ぶ複合アラームへページングを設定する。全翻訳でORや単位の異なる加算との差異を保持。
- `dva-c03-d4-054` — **PASS**。正答A。CloudWatch Synthetics Canaryで公開HTTPSの読み取りAPIを定期実行し、結果をアラームへ接続する。全翻訳で実トラフィック、EC2状態、DNSのみの監視との差異を保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-050 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-051 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-052 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-053 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-054 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

5問×10言語=50件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。未監査集合の次は `dva-c03-d4-055` 以降。


<a id="audit-kaq-audit-dva-c03-d4-055"></a>
### kaq-audit-dva-c03-d4-055.md

# DVA-C03 mock-2026-11 監査台帳（d4-055）

## 対象と方法

- 正本: `public/courses/dva-c03/mock-2026-11.json`、対象 `dva-c03-d4-055`、revision 1。
- 翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`。
- 日本語正本＋9翻訳について、prompt、全choices（本文・explanation）、correct、learning.reason、learning.conceptを個別実読し、意味照合した。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式日本語一次資料

- [Amazon EventBridgeのモニタリング](https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-monitoring.html): `RetryInvocationAttempts`は再試行回数、`FailedInvocations`は完全に失敗した呼び出しで、再試行後に成功した呼び出しは後者に含まれない。正答Aを支持。

## 判定

- `dva-c03-d4-055` — **PASS**。正答A。再試行回数と最終的な完全失敗を別指標で確認する。全翻訳で「再試行後に成功し得る」「RetryInvocationAttemptsを永久失敗数とみなさない」という意味、4選択肢、reason/conceptを保持。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-055 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

1問×10言語=10件を個別実読し、意味・選択肢・正答・解説・learning.reason/conceptの脱落・追加・誤訳は確認されなかった。


<a id="audit-kaq-audit-dva-c03-d4-060-064"></a>
### kaq-audit-dva-c03-d4-060-064.md

# DVA-C03 mock-2026-11 監査台帳（d4-060〜d4-064）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d4-060`〜`dva-c03-d4-064`（5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [API Gateway Lambda プロキシ統合](https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html): Lambda は `statusCode` と文字列化した `body` 等のプロキシ応答形式を返す。
- [CloudFront エラーキャッシュ有効期限](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-expiration.html): カスタムエラー応答の Error Caching Minimum TTL を個別に設定する。
- [DynamoDB Contributor Insights](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/contributorinsights.html): アクセスの多いキーやスロットルされたキーの上位を可視化する。
- [ECS Fargate タスクネットワーク](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/fargate-task-networking.html): `awsvpc` でタスクごとに ENI とプライベート IP を使用する。
- [Kinesis CloudWatch 監視](https://docs.aws.amazon.com/ja_jp/streams/latest/dev/monitoring-with-cloudwatch.html): `IteratorAgeMilliseconds` と読み取りスロットリング指標で遅延と容量超過を確認する。

## 問題別判定

### `dva-c03-d4-060` — PASS（正答 C）

Lambda プロキシ統合で関数実行は成功しても API Gateway が解釈できず 502 になるため、トップレベル数値 `statusCode` と JSON 文字列 `body` を返す C が正しい。タイムアウトやキャッシュでは応答形式不正を直せない。9翻訳もプロキシ応答の包み方を保持した。

### `dva-c03-d4-061` — PASS（正答 C）

正常レスポンス TTL を維持しつつ 404 の保持を短くするには、カスタムエラー応答の Error Caching Minimum TTL を下げ、オリジンのエラーキャッシュ期間も確認する C が正しい。圧縮、200 変換、正常 Default TTL 変更は 404 専用設定にならない。9翻訳も正常応答とエラー応答の TTL 分離を保持した。

### `dva-c03-d4-062` — PASS（正答 B）

アプリログへ主キーを追加せず負荷・スロットル上位キーを知るには DynamoDB Contributor Insights を有効化する B が正しい。PITR、項目コレクションメトリクス、テーブル総量ではキー別順位を得られない。9翻訳もキー別ランキングとテーブル総量の区別を保持した。

### `dva-c03-d4-063` — PASS（正答 A）

Fargate タスクの ENI 用 IP が不足しているため、同 VPC 内の利用可能 IP がある別サブネットを用意しサービスの配置候補へ加える A が正しい。vCPU 枠、CPU 削減、bridge 変更ではサブネットの IP 枯渇を解消しない。9翻訳も ENI/IP 消費と CPU・イメージの独立性を保持した。

### `dva-c03-d4-064` — PASS（正答 D）

同一シャードの共有読み取り容量スロットリングでコンシューマーが追いつかず、読み取り失敗と `IteratorAgeMilliseconds` 上昇が併発したと解釈する D が正しい。PutRecord、CPU負荷、保持期限では読み取り指標の組み合わせを説明できない。9翻訳も読み取り側と書き込み側の区別、同時刻・同一シャードの相関を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-060 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-061 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-062 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-063 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-064 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d4-065`。


<a id="audit-kaq-audit-dva-c03-d4-065-069"></a>
### kaq-audit-dva-c03-d4-065-069.md

# DVA-C03 mock-2026-11 監査台帳（d4-065〜d4-069）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象 ID: `dva-c03-d4-065`〜`dva-c03-d4-069`（5問、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [S3 メトリクス設定](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/metrics-configurations.html): プレフィックス等でリクエストメトリクスの対象を絞れる。
- [Bedrock サービスクォータ](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/quotas.html): モデル別の要求・トークンクォータを確認し、超過時は再試行を制御する。
- [Lambda メトリクスの種類](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/monitoring-metrics-types.html): `PostRuntimeExtensionsDuration` はランタイム終了後の拡張処理時間を示す。
- [X-Ray サンプリングルール](https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-console-sampling.html): Reservoir と Fixed rate を組み合わせてサンプリングする。
- [OpenSearch Service スローログ](https://docs.aws.amazon.com/ja_jp/opensearch-service/latest/developerguide/createdomain-configure-slow-logs.html): ドメインから検索スローログを公開し、インデックスの Query/Fetch 閾値を設定する。

## 問題別判定

### `dva-c03-d4-065` — PASS（正答 C）

assets/ だけのレイテンシと 5xx を追加料金の対象範囲を限定して収集するには、S3 リクエストメトリクスで assets/ のプレフィックスフィルターを設定する C が正しい。Inventory、BucketSizeBytes、全バケット集計では要求単位の対象分離にならない。9翻訳もストレージ量と要求メトリクスの差を保持した。

### `dva-c03-d4-066` — PASS（正答 C）

短時間の Bedrock ThrottlingException を上限内で処理するには、クォータに合わせてキュー・同時実行数を調整し、指数バックオフとジッターで再試行する C が正しい。即時全件再送、出力だけの削減、タイムアウト延長では入力集中・要求数上限を解消しない。9翻訳も負荷平滑化と再試行の意味を保持した。

### `dva-c03-d4-067` — PASS（正答 D）

ハンドラー区間ではなく拡張の終了後処理時間の増加を測るには `PostRuntimeExtensionsDuration` を確認する D が正しい。Throttles、Logs 保持、Errors は処理時間を表さない。9翻訳も初期化・ハンドラー・拡張後処理の切り分けを保持した。

### `dva-c03-d4-068` — PASS（正答 D）

各秒の最初の1件を確保し、追加要求の5%をサンプリングするには Reservoir size 1、Fixed rate 0.05 の D が正しい。固定率1.0、Reservoir 0、固定枠5では要件の低負荷・高負荷双方を満たさない。9翻訳も固定枠と追加割合の組み合わせを保持した。

### `dva-c03-d4-069` — PASS（正答 A、C）

OpenSearch の検索処理をインデックス・シャード単位で閾値超過時に記録するには、ドメインから CloudWatch Logs への検索スローログ公開を有効にし（A）、対象インデックスで Query/Fetch 閾値を設定する（C）。監査ログ、インデクシングスローログ、ドメイン全体時間では検索内部の対象を特定できない。9翻訳も監査ログと検索スローログの用途差を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d4-065 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-066 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-067 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-068 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-069 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d4-070`。


<a id="audit-kaq-audit-dva-c03-d4-070-end"></a>
### kaq-audit-dva-c03-d4-070-end.md

# DVA-C03 mock-2026-11 監査台帳（d4-069 後）

## 対象確認

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- `dva-c03-d4-069` の配列位置は 325（0-based）、ファイル長は 326。
- `dva-c03-d4-069` が配列末尾であり、後続の `d4-070` 以降の5問は実在しない。
- したがって、今回実読・照合できる後続問題は 0問（10言語×0=0件）。不存在のIDについて教材・翻訳を推測して監査していない。
- 教材・翻訳・索引は変更していない。

## 結論

この mock ファイルの DVA-C03 配列は `dva-c03-d4-069` で終了している。次の問題は存在しないため、後続5問の監査は完了条件の対象外。親監査へ「後続IDなし」と報告する。


<a id="audit-kaq-audit-dva-c03-next-069-059"></a>
### kaq-audit-dva-c03-next-069-059.md

# DVA-C03 mock-2026-11 監査台帳（配列順次の5問）

## 対象と方法

- 対象ファイル: `public/courses/dva-c03/mock-2026-11.json`
- 対象配列: `dva-c03-d3-069`, `dva-c03-d4-056`〜`dva-c03-d4-059`（d3-069 の直後の5項目、全て revision 1）
- 翻訳ファイル: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dva-c03/mock-2026-11.json`
- 日本語正本と9翻訳について、prompt、全選択肢、選択肢別 explanation、正答、`learning.reason`、`learning.concept` を個別に実読・照合した（5問×10言語=50件）。
- 教材・翻訳・索引は変更していない。

## AWS公式一次資料

- [CloudFormation 条件関数](https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html): `AWS::NoValue` は条件が false の場合にプロパティを削除する。
- [CloudWatch パーセンタイルの低サンプル数](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/percentiles-with-low-samples.html): `EvaluateLowSampleCountPercentile=ignore` で少数サンプル時の状態変更を抑制する。
- [CloudWatch Logs Live Tail](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/CloudWatchLogs_LiveTail.html): 指定ロググループをフィルターし、新しく到着するログをライブ表示する。
- [SQS CloudWatch メトリクス](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html): 標準キューの最古メッセージ年齢は個別メッセージの受信回数や処理成功を直接表さない。
- [ECS コンテナヘルスチェック](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/healthcheck.html): `CMD` は直接実行、`CMD-SHELL` はコンテナのシェル経由で実行する。

## 問題別判定

### `dva-c03-d3-069` — PASS（正答 B）

本番だけ既存スナップショットを使い、検証では `DBSnapshotIdentifier` 自体を渡さない条件に対し、`Fn::If` で本番は ID、検証は `AWS::NoValue` を返す B が正しい。null/空文字はプロパティ省略にならず、リソース Condition は空 DB まで消す。9翻訳もプロパティ削除と空文字の差を保持した。

### `dva-c03-d4-056` — PASS（正答 B）

p99 の少数サンプルでアラーム状態を変えず、十分なサンプル時は検出するには `EvaluateLowSampleCountPercentile=ignore` の B が正しい。評価期間変更、欠損データ設定、Average 変更では少数パーセンタイルの問題を解決しない。9翻訳も低サンプル数と欠損データの区別を保持した。

### `dva-c03-d4-057` — PASS（正答 B）

配備後30分だけ複数ロググループの新着 ERROR 行を一画面で追うには CloudWatch Logs Live Tail セッションを使う B が正しい。メトリクス集計、単発取得、保持期間変更ではライブ行表示にならない。9翻訳も一時セッション、複数ロググループ、フィルターパターンを保持した。

### `dva-c03-d4-058` — PASS（正答 D）

標準 SQS の最古メッセージ年齢が下がっても処理不能メッセージの成功・削除を意味しないため、再受信メッセージが指標から外れる場合を考慮して受信・失敗記録と DLQ を確認する D が正しい。年齢を受信回数や FIFO 完了と解釈しない。9翻訳も標準キューの順序保証なしと指標の非同一性を保持した。

### `dva-c03-d4-059` — PASS（正答 A）

環境変数展開と論理演算子を使う ECS health check には `CMD-SHELL` の A が正しい。`CMD` はシェルを介さず、試行回数・開始猶予では評価方式は変わらない。9翻訳も CMD と CMD-SHELL の実行方式の差を保持した。

## 言語別個別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d3-069 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-056 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-057 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-058 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d4-059 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

50/50件で、設問・全選択肢・正答・解説・`learning.reason`・`learning.concept` の意味脱落、追加、サービス名・設定名・正答不一致は確認されなかった。次の未監査配列項目は `dva-c03-d4-060`。


<a id="audit-kaq-audit-dva-c03-next-081-043"></a>
### kaq-audit-dva-c03-next-081-043.md

# #239 DVA-C03 mock-2026-11 個別教材監査（d2-081〜083、配列次順d3-042〜043）

## 対象と方法

- 対象正本: `public/courses/dva-c03/mock-2026-11.json`
- `d2-080`直後の配列順5問を実在配列から選定した。対象は `dva-c03-d2-081`、`dva-c03-d2-082`、`dva-c03-d2-083`、続く `dva-c03-d3-042`、`dva-c03-d3-043`（いずれも `revision: 1`）。`d2-084`/`d2-085`はこのファイルに存在しないため対象外。同IDの別銀行・archive・practiceは対象外。
- 日本語正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` 各ファイルの `prompt`、全選択肢、`correct`、`learning.reason`、`learning.concept`、`source`を個別に実読した（5問×10言語=50件）。意味照合は構造件数検査と分けて実施した。
- 教材ソースは変更していない。mockファイルの次の未監査配列要素は `dva-c03-d3-044`。

## AWS公式一次資料

- [Lambda SQSイベントソースマッピング](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/services-sqs-configure.html): LambdaとSQSは別アカウントでも同一リージョンで利用でき、実行ロールのSQS読取り権限に加え、クロスアカウントではキュー側リソースポリシーも必要。
- [AppSync GraphQLの認可](https://docs.aws.amazon.com/ja_jp/appsync/latest/devguide/security-authz.html): 追加の`AWS_IAM`認可と`@aws_iam`フィールドディレクティブで対象Mutation/返却型フィールドを限定し、IAMポリシーのGraphQLフィールドARNと組み合わせる。
- [Parameter Storeのパスアクセス制限](https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-restrict-parameter-access.html): `GetParametersByPath`は親パス許可で子孫を返し得るため、機密設定を別階層へ分離し、専用パスだけを再帰許可する。
- [Lambda環境変数の更新](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html): 環境変数全体を取得・マージして送信し、`RevisionId`を指定して競合時の無条件上書きを防ぐ。
- [SAM `sam package`](https://docs.aws.amazon.com/ja_jp/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-package.html): ローカル成果物をS3へアップロードし、ローカル参照をS3参照へ置換したテンプレートを出力する。

## ID別判定

### `dva-c03-d2-081` — PASS（正答 A）

全4選択肢を読み、A「アカウントBのSQSキューポリシーでアカウントAのLambda実行ロールに対象キューの必要操作を許可」が正しいと確認。B〜Dはキュー側許可またはLambda直接呼出しの責務を誤認。公式のクロスアカウントSQSイベントソース要件と一致。reason/conceptもポーリングと直接Invokeの違いを保持。

### `dva-c03-d2-082` — PASS（正答 C,D）

全5選択肢を読み、C「対象Mutationと返却型の必要フィールドへ`@aws_iam`」、D「実行ロールの`appsync:GraphQL`を対象MutationフィールドARNに限定」が正しいと確認。A/B/Eは共有資格情報、無関係権限、全体API_KEY化で要件を満たさない。公式AppSyncの追加認可・フィールドディレクティブ・フィールドARN説明と一致。

### `dva-c03-d2-083` — PASS（正答 D）

全4選択肢を読み、D「アプリ設定と機密設定を祖先・子孫関係にならない別パスへ分離し、専用パスだけを再帰許可」が正しいと確認。公式資料の親パスへの`GetParametersByPath`許可は明示拒否された子も返し得るという挙動と一致。Aは実際に子を漏えい、B/Cは階層認可問題を解決しない。

### `dva-c03-d3-042` — PASS（正答 A,D）

全5選択肢を読み、A「取得した既存Variablesへ追加値をマージして全体を送信」とD「取得時のRevisionIdを更新要求へ指定し、競合時は再取得・再マージ」が正しいと確認。B/C/Eは全体置換、競合無視、権限上限変更であり不適。公式Lambda環境変数の全体置換とRevisionId条件に一致。

### `dva-c03-d3-043` — PASS（正答 D）

全4選択肢を読み、D「`sam package`でZIPをS3へアップロードし、S3参照へ書換えたテンプレートを出力」が正しいと確認。A/Bは参照変換を行わず、Cは承認前にデプロイするため不適。公式SAM資料のpackageの動作と一致。

## 10言語の個別意味照合

各セルは、同一IDの `prompt`、全選択肢、正答、`explanation`、`learning.reason`、`learning.concept` を実読し、日本語正本との意味差を確認した結果。

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| d2-081 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-082 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d2-083 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-042 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| d3-043 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

### 結論

対象50件は意味の脱落・追加、条件、サービス名、正答の不一致を確認せず全件PASS。`d2-084`/`d2-085`は実在せず、未監査の次要素は `dva-c03-d3-044`。


<a id="audit-kaq-audit-dva-c03-practice-01-10-current"></a>
### kaq-audit-dva-c03-practice-01-10-current.md

# DVA-C03 mock-2026-11 旧practice-01〜10現行版監査

## 対象と比較

- 現行対象: `public/courses/dva-c03/mock-2026-11.json` の先頭10問（IDは`dva-c02-practice-01`〜`10`）。
- 比較元: 旧監査台帳 `kaq-audit-dva-01-05.md` と `kaq-audit-dva-06-10.md` が対象にした `public/courses/dva-c02/mock-2026-11.json` およびその9翻訳。
- 10言語×10問について、旧ファイルと現行ファイルのID・revision・prompt・全choices/各explanation・correct・learning.reason/concept・source・表示メタデータを比較し、差分セルは現行DVA-C03の内容を個別実読した。
- revisionは全10言語・全10問で完全一致（practice-01〜06は2、practice-07〜10は1）。
- 完全一致セルは0/100。現行正本の日本語は設問本文・choices・正答・learningが旧版と同じで、`source`/`examDomain`/`similarityGroup`が差分。現行9翻訳はprompt、choices、learningおよび表示メタデータに翻訳差分があるため、旧翻訳の実読証拠を現行翻訳へ流用していない。
- 教材・翻訳・索引ファイルは変更していない。

## AWS公式一次資料（現行source照合）

- [Lambda SQS部分バッチ](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/services-sqs-errorhandling.html) — practice-01
- [Lambdaエイリアスのトラフィック分割](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/configuring-alias-routing.html) — practice-02
- [DynamoDB条件付き書き込み](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/APIReference/API_PutItem.html) — practice-03
- [S3署名付きURL](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/PresignedUrlUploadObject.html) — practice-04
- [ECSタスクIAMロール](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/task-iam-roles.html) — practice-05
- [AWS Well-Architected外部API冪等性](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel04-bp04.html) — practice-06
- [Kinesis部分バッチ失敗報告](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/services-kinesis-batchfailurereporting.html) — practice-07
- [DynamoDB Streams](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Streams.html) — practice-08
- [AWS X-Rayの概念](https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html) — practice-09
- [DynamoDB楽観的ロック](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/BestPractices_OptimisticLocking.html) — practice-10

## 現行版の問題別判定

- `dva-c02-practice-01` — **PASS**、正答A。`ReportBatchItemFailures`で失敗メッセージIDを返し、成功分を再試行しない。現行10言語の差分翻訳も部分失敗・DLQ・冪等性を保持。
- `dva-c02-practice-02` — **PASS**、正答D。発行済みバージョンとエイリアス重み付きルーティングで一部配信・即時復帰を実現。現行10言語で同じ条件とCodeDeploy補足を保持。
- `dva-c02-practice-03` — **PASS**、正答A。`PutItem`と`attribute_not_exists`条件で初回登録だけを原子的に許可。現行10言語で競合と再送上書き防止を保持。
- `dva-c02-practice-04` — **PASS**、正答C。指定キー・PUT・期限を束ねた署名付きURLを発行。現行10言語で認証情報非配布、10分期限、PUT/GET差を保持。
- `dva-c02-practice-05` — **PASS**、正答A。DynamoDB権限をアプリのtask roleへ付与し、execution roleと分離。現行10言語で決済/集計タスクの権限差を保持。
- `dva-c02-practice-06` — **PASS**、正答C。同一冪等キーで外部決済を再試行。現行10言語で成功後応答消失と再試行の不確実性を保持。
- `dva-c02-practice-07` — **PASS**、正答B。Kinesisの失敗sequence numberを返して4件目以降を再処理。現行10言語でSQSのmessage IDとの違いを保持。
- `dva-c02-practice-08` — **PASS**、正答B。DynamoDB Streamsで確定変更をイベント化し、受信側を冪等化。現行10言語で二重書きの片側成功問題を保持。
- `dva-c02-practice-09` — **PASS**、正答A。サービス間trace contextを伝播しX-Rayで要求単位の遅延区間を特定。現行10言語でp99と分散トレースの意味を保持。
- `dva-c02-practice-10` — **PASS**、正答A。読み込んだ版番号を条件に原子的更新し、競合時に再読込。現行10言語で無条件更新との差を保持。

## 言語別個別判定

| ID範囲 | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW |
|---|---|---|---|---|---|---|---|---|---|---|
| practice-01〜05 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| practice-06〜10 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 結論

旧DVA-C02監査はrevisionのみ一致し、現行DVA-C03の9翻訳本文等は一致しなかったため、旧証跡を流用せず現行100セルを実読・一次資料照合した。現行10問×10言語=100件はすべてPASS。
