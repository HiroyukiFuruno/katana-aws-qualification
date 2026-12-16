# AIF-C01 first 10 independent recovery audit

- reviewer: `/root/recovery_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/clf-dva-audit-20261216` / `70302253559efd1d770e7e17b9901f72a20c35ea`
- source: `public/courses/aif-c01/mock-2026-11.json` and the matching 9 locale assets
- scope: `aif-c01-practice-01` through `-10`; current prompt, every choice text/explanation, learning.reason/concept, revision, correct answer, and source alignment were independently read. This is scratch evidence; no formal ledger promotion.
- tracked files were not modified.

## Current asset SHA-256

| locale | SHA-256 |
|---|---|
| ja | `ff0106cae07d639eddff3540cdd0a04fb2ee3833b845fd64da2550c3cffc2124` |
| en | `7129580c4df41f0fe2566b2323a60c9c8270f47430f48f8213cb8b0f97edb2ed` |
| de | `9538f8e840666b18c785c716b9a894db701572a46916e4fa566ae2d89559219e` |
| es | `85e18ea9b4ca4899ae359a0827a87b64ef6870e09d726891ddd62eb20b2ae2f0` |
| fr | `5c87d0f29557f36fcaa8462481414d7cfd153afe2a00bedbdd5de6de94dd876e` |
| it | `d6f93ce3245fac4774193b82cb68e761c216e592e69b78f1dea51b3b9c1df56d` |
| ko | `e2ea4f7f51637b8c5217bc3e82c3cef60c152bea48f0e2916256bb8bab4b08a1` |
| pt | `c756e70f8fdd83617d09b960c08e1b9b57349c777d3e33cd8e78ae2a305e8736` |
| zh-CN | `076f9e8df56f40442602a9897d51e4f8e6f51b92349115cdc045de3f22662160` |
| zh-TW | `bb3e58de0ab2e64b9d6ba55d86a792be012a5916728a4ecd6e5c2d97f2d00d73` |

## Independent ID-level reading

All ten locale records were read. Every locale has the same ID, the same correct choice, the same decisive conditions, non-empty prompt/choices/explanations/learning, and the revision shown below. No translation reverses the answer or drops the decisive boundary.

| ID | revision / correct | 10-locale meaning boundary | AWS direct fact vs scenario inference | result |
|---|---:|---|---|---|
| practice-01 | 2 / B | churn-within-30-days is a binary label; probability output is separate from an operating threshold; regression needs days, which are absent | AWS exam guide supports the AI/ML framing; the calibration/threshold detail is not directly stated on that page | **partial source coverage**, no content defect |
| practice-02 | 2 / A | recall is the fraction of actual fraud detected; accuracy, precision, and legitimate-class recall answer different questions | SageMaker accuracy documentation directly defines recall as TP/(TP+FN); manual-review capacity is an operational inference | **PASS semantic**, inference clearly separated |
| practice-03 | 3 / A | retrieve policy effective at answer time and authorized for the employee, pass relevant text, expose citation; fixed fine-tune/cache/date-only alternatives fail | AWS AI Practitioner domain material directly supports RAG/current source/citation framing; version and authorization filtering are application requirements | **PASS semantic** |
| practice-04 | 2 / B | common input/output policy, refusal and false-refusal testing, independent of model weights; truncation/logging/temperature are not equivalent | Bedrock Guardrails directly supports filtering harmful user inputs and model outputs; false-refusal evaluation is scenario application | **PASS semantic** |
| practice-05 | 2 / B | compare missed-qualified-candidate rate by demographic group and inspect group sample size; overall accuracy or dropping attributes is insufficient | SageMaker Clarify directly supports group bias metrics and choosing metrics for the use case | **PASS semantic** |
| practice-06 | 3 / C | split by customer into train/validation/final test; select with validation, evaluate once on unseen customers; do not split individual inquiries | AWS guidance directly supports 3-way split, leakage prevention, and unavailable-feature/duplicate concerns | **PASS semantic** |
| practice-07 | 2 / B | measure input and output tokens per representative model, apply each rate and monthly volume; request count/GPU hours alone are wrong | Bedrock pricing directly supports separate token-based input/output pricing; representative distribution is scenario methodology | **PASS semantic** |
| practice-08 | 2 / D | pre-approve only documents allowed for external transmission, then record dataset version and evaluator; deletion after sending is too late | Bedrock evaluation docs directly support custom evaluation datasets/jobs; legal pre-approval and provenance are explicit problem constraints plus operational inference, not AWS product claims | **PASS semantic; source scope noted** |
| practice-09 | 2 / D | reserve a later contiguous period not used for selection and use only data available at each prediction time; no random mixing/future leakage | Amazon Forecast directly supports backtesting and comparing predictions with test observations; chronological availability is the scenario application | **PASS semantic; source scope noted** |
| practice-10 | 2 / C | include three input/output examples in the prompt and compare compliance on the same validation inputs; this is few-shot, not retraining/vector storage alone | Bedrock prompt guidance directly supports clear examples and output format; same-input comparison is evaluation design inference | **PASS semantic** |

## Locale boundary confirmation

The same decisive boundaries were read in `en`, `de`, `es`, `fr`, `it`, `ko`, `pt`, `zh-CN`, and `zh-TW`: `01` binary label/probability/threshold; `02` recall versus precision/accuracy; `03` effective version/access/citation; `04` input/output/refusal; `05` group false-negative/sample size; `06` customer-level split and validation versus final test; `07` input/output tokens and rates; `08` pre-approval/version/evaluator; `09` later period and information availability; `10` examples in prompt without retraining. Prompts, A-D choices, each explanation, and both learning fields were checked rather than only IDs or non-empty values.

## Findings and limits

- No P0/P1 content or translation defect was found in the ten questions.
- `practice-01` remains partial only because the cited certification page does not directly establish every calibration/threshold detail; this is not a wrong-answer finding.
- `practice-02`'s metric definition is directly supported by SageMaker; its manual-review-capacity statement is operational inference, not a missing AWS fact.
- `practice-08` and `practice-09` contain explicit scenario constraints. AWS pages support the product/evaluation facts; the pre-approval/provenance and chronological no-future-data rules are marked as application inference, not falsely presented as AWS quotations.
- Formal ledger/evidence gate was not changed or run; later AIF questions remain unreviewed.
