# AIF-C01 first10 revised gate evidence

- reviewer: `/root/content_audit`; independent reread: `/root/recovery_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/scs-saa-aif-audit-20261216` / `fde385659b39259dc7e4aaf9cf18a2e88c96d5c6`
- scope: current `aif-c01-practice-01` through `-10`, revision/correct answer and all 10 locale assets
- status change: practice-01/08/09 promoted from partial to reviewed; no content or translation change

## Asset SHA-256

- ja SHA-256: b7e17536c26a919e99fc44a115a6438e8b7e29e27a73f0d739ad2bf5e6fedc57
- en SHA-256: 7b5467a3aa83c85915211655e3c1994de8e090f5f59408ae37209f17be8d232c
- de SHA-256: a38245d09ec6ed7a80adc355c80e938215a3ef2b5052e76ed8c5c32137e62593
- es SHA-256: db5f3fe060f20a82549faea048c673e72ba13d26dfd7b1f746a590f9f7dc9814
- fr SHA-256: 9e0e298805d93866935185db7e754bc002697bfb821aacc7d02ea05c114f8c7f
- it SHA-256: 9e9d623ec9fc9e9d734a890c89e79d7d9b81fbe2e6ffe46d04ffa76e9a774298
- ko SHA-256: 8d15544b54409e41269cdb445d846efab8fa9980e802fde538bd5c7b93c732db
- pt SHA-256: 4d7a116120735ffb966a5bb8ebb629336f3075c201cc4e2ec6879c3e9235ffac
- zh-CN SHA-256: 13170806e76b2bc32cb2304b140a18e3982388de511e89a359d6bd7192cea7d3
- zh-TW SHA-256: ca546d9be29ae8015cefbed8f24093315da82e812df10a03655d0f72904f6edb

## 2026-12-19 設問と訳文の再確認

- 01 は30日以内の解約の有無から確率を推定し、施策のしきい値を後で変える条件を維持した。予測対象は解約の有無なので、教師あり二値分類の B が該当する。
- 02 は偽造請求が全体の 1% で、見逃しを重視する。10言語で実際に偽造だった請求を分母とする割合を問い、正答は再現率の A。偽造と判定した請求を分母に変えると適合率になる。
- 01 の訳文、03〜10 の全言語、10問の選択肢・理由・解説・採点キーは改訂前と一致。上記の識別値は改訂後の配信ファイルに対応する。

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
