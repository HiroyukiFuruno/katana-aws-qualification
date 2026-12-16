# AIF-C01 first10 revised gate evidence

- reviewer: `/root/content_audit`; independent reread: `/root/recovery_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/scs-saa-aif-audit-20261216` / `fde385659b39259dc7e4aaf9cf18a2e88c96d5c6`
- scope: current `aif-c01-practice-01` through `-10`, revision/correct answer and all 10 locale assets
- status change: practice-01/08/09 promoted from partial to reviewed; no content or translation change

## Asset SHA-256

- ja SHA-256: ff0106cae07d639eddff3540cdd0a04fb2ee3833b845fd64da2550c3cffc2124
- en SHA-256: 7129580c4df41f0fe2566b2323a60c9c8270f47430f48f8213cb8b0f97edb2ed
- de SHA-256: 9538f8e840666b18c785c716b9a894db701572a46916e4fa566ae2d89559219e
- es SHA-256: 85e18ea9b4ca4899ae359a0827a87b64ef6870e09d726891ddd62eb20b2ae2f0
- fr SHA-256: 5c87d0f29557f36fcaa8462481414d7cfd153afe2a00bedbdd5de6de94dd876e
- it SHA-256: d6f93ce3245fac4774193b82cb68e761c216e592e69b78f1dea51b3b9c1df56d
- ko SHA-256: e2ea4f7f51637b8c5217bc3e82c3cef60c152bea48f0e2916256bb8bab4b08a1
- pt SHA-256: c756e70f8fdd83617d09b960c08e1b9b57349c777d3e33cd8e78ae2a305e8736
- zh-CN SHA-256: 076f9e8df56f40442602a9897d51e4f8e6f51b92349115cdc045de3f22662160
- zh-TW SHA-256: bb3e58de0ab2e64b9d6ba55d86a792be012a5916728a4ecd6e5c2d97f2d00d73

## aif-c01-practice-01

- revision: 2 / correct: B
- AWS根拠: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html — probability outputs and threshold mapping
- AWS direct facts: SageMaker documents probability outputs for binary classification, probability-to-class threshold mapping, and validation calibration for finding the threshold ([Autopilot metrics](https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html), [Linear Learner](https://docs.aws.amazon.com/sagemaker/latest/dg/ll_how-it-works.html), [hyperparameters](https://docs.aws.amazon.com/sagemaker/latest/dg/ll_hyperparameters.html)).
- scenario application: telecom intervention cost and later threshold change are supplied by the prompt; they are not claimed as AWS product requirements. This supports supervised binary classification and separate probability/decision threshold.
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## aif-c01-practice-02

- revision: 2 / correct: A
- AWS根拠: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html — recall definition
- AWS direct facts: SageMaker defines recall as TP/(TP+FN); the fraud-missed objective selects recall. Manual-review capacity is scenario application.
- AWS source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## aif-c01-practice-03

- revision: 3 / correct: A
- AWS根拠: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html — RAG and citation framing
- AWS direct facts: the AI Practitioner domain material supports RAG/current source/citation framing; version and authorization filters are prompt requirements.
- AWS source: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## aif-c01-practice-04

- revision: 2 / correct: B
- AWS根拠: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html — input/output filtering
- AWS direct facts: Bedrock Guardrails filter harmful inputs and outputs; false-refusal evaluation is scenario application.
- AWS source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## aif-c01-practice-05

- revision: 2 / correct: B
- AWS根拠: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-post-training-bias.html — group bias metrics
- AWS direct facts: SageMaker Clarify supports group bias metrics; sample-size inspection is audit application.
- AWS source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-post-training-bias.html
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## aif-c01-practice-06

- revision: 3 / correct: C
- AWS根拠: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html — split and leakage guidance
- AWS direct facts: AWS guidance supports train/validation/test splitting and leakage prevention; customer-level grouping applies the prompt condition.
- AWS source: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## aif-c01-practice-07

- revision: 2 / correct: B
- AWS根拠: https://aws.amazon.com/jp/bedrock/pricing/ — input/output token pricing
- AWS direct facts: Bedrock pricing distinguishes input/output token rates; representative monthly distribution is scenario methodology.
- AWS source: https://aws.amazon.com/jp/bedrock/pricing/
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## aif-c01-practice-08

- revision: 2 / correct: D
- AWS根拠: https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/evaluation.html — evaluation datasets and jobs
- AWS direct facts: Bedrock evaluation supports custom datasets and evaluation jobs ([evaluation guide](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/evaluation.html)).
- scenario premise/inference: the prompt itself requires legal pre-approval for externally transmissible documents and later identification of evaluator and dataset version. D enforces those stated constraints; this is not asserted as an AWS product requirement. No content defect remains.
|ja|確認済み|確認済み|確認済み|D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|D|確認済み|PASS|

## aif-c01-practice-09

- revision: 2 / correct: D
- AWS根拠: https://docs.aws.amazon.com/ja_jp/forecast/latest/dg/metrics.html — backtesting and test observations
- AWS direct facts: Amazon Forecast documents backtesting and comparing forecasts to test observations ([metrics](https://docs.aws.amazon.com/ja_jp/forecast/latest/dg/metrics.html)).
- scenario premise/inference: the prompt requires a later contiguous period and only information available at each forecast time. That is the correct no-future-leakage application for the stated time-series setting, not a claim that the AWS page prescribes every split. No content defect remains.
|ja|確認済み|確認済み|確認済み|D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|D|確認済み|PASS|

## aif-c01-practice-10

- revision: 2 / correct: C
- AWS根拠: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html — prompt examples
- AWS direct facts: Bedrock prompt guidance supports including examples; same-input comparison is evaluation design inference.
- AWS source: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|
