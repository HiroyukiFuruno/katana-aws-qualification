# AIF-C01 first10 出典再照合（scratch）

- reviewer: `/root/plans_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/clf-dva-audit-20261216` / `70302253559efd1d770e7e17b9901f72a20c35ea`
- 対象: `aif-c01-practice-01`〜`practice-10`, revisionは01/02/04/05/07/08/09/10が2、03/06が3
- 初回 `/root/content_audit` と独立 `/root/recovery_audit` の両報告を照合し、現行10言語の正答・条件境界を維持したままAWS一次資料を再読した。正式ledger/PR312 tracked fileは変更していない。
- 判定更新: 当時の本再照合では `practice-01` をPARTIAL（試験ガイドだけでは校正/閾値の直接根拠不足）と記録した。その後、SageMaker公式の確率出力・確率から分類へのthreshold変換・検証データでのthreshold calibrationを追加確認し、独立10言語再読でも内容欠陥がないことを確認したため、正式証跡では `practice-01` をreviewedへ更新した。`practice-08`/`practice-09`も、AWS直接事実と設問に明記されたscenario前提/適用推論を分離でき、内容欠陥がないため同じ更新対象とした。旧判定は履歴として保持する。

## ID別判定

| ID | 正答 | 一次資料 | 判定 | 根拠と推論の境界 |
|---|---|---|---|---|
| practice-01 | B | SageMaker Autopilot metrics validation / Linear Learner | 当時PARTIAL→現行reviewed | SageMaker公式が確率出力、threshold比較、validation時のcalibrationを直接支持。通信会社の介入コストは設問scenarioの適用でありAWS機能要件とは区別する。 |
| practice-02 | A | https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html | PASS | AWS本文がrecall = TP/(TP+FN)、false negative、precision/accuracyを直接定義。偽造見逃しを減らす目的でrecallを選ぶのは設問適用。 |
| practice-03 | A | https://docs.aws.amazon.com/ja_jp/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html | PASS | RAG・最新情報・出典提示の枠組みを直接支持。権限/有効版フィルターは問題条件への適用。 |
| practice-04 | B | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html | PASS | Guardrailsのinput/output filteringを直接支持。false-refusalテストは運用評価の推論。 |
| practice-05 | B | https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-post-training-bias.html | PASS | 群別bias/recall評価を直接支持。sample size確認は監査上の適用。 |
| practice-06 | C | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html | PASS | train/validation/test分割とleakage防止を直接支持。顧客単位は問題条件への適用。 |
| practice-07 | B | https://aws.amazon.com/jp/bedrock/pricing/ | PASS | input/output token別料金を直接支持。代表分布で月額推計は方法論上の推論。 |
| practice-08 | D | https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/evaluation.html | PARTIAL（意味PASS） | custom evaluation dataset/jobは直接支持。外部送信の事前承認、版、担当者台帳は設問の運用条件でありAWS機能の直接主張ではない。推論として明記すれば内容欠陥なし。 |
| practice-09 | D | https://docs.aws.amazon.com/ja_jp/forecast/latest/dg/metrics.html | PARTIAL（意味PASS） | Forecastのbacktestとtrain/test比較は直接支持。後続連続期間・予測時点で利用可能な情報だけという時系列評価条件はシナリオ適用推論。 |
| practice-10 | C | https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html | PASS | few-shot例をpromptへ入れる直接支持。同じvalidation inputで比較するのは評価設計の推論。 |

## 特に再確認した4問

### practice-01

現行10言語で「30日以内の解約有無をlabel」「確率出力と運用thresholdを分離」「日数予測ではない」の境界を確認した。当時はAWS試験ガイドだけを根拠にPARTIALとしたが、後続確認でSageMaker公式が二値分類の確率出力、確率から分類へのthreshold変換、検証セットでのthreshold calibrationを直接説明していることを確認した。通信会社の介入コストは設問scenarioの適用推論として明記し、内容欠陥なし・現行判定reviewedへ更新した。

### practice-02

SageMaker Accuracyの本文を再読した。classification recallは `TP/(TP+FN)`、false negativeは正解labelを予測できなかった入力と定義され、precisionとaccuracyも別に定義されている。したがって「既知の偽造を何件拾うか」は偽造クラスrecallであり、正答Aを直接支持する。手動レビュー容量はシナリオ制約であり、AWS製品機能の主張ではない。

### practice-08

Bedrock evaluation本文はcustom prompt dataset/evaluation jobと人間評価を直接支持するが、社内文書を外部送信する前の法務承認・dataset version・evaluator記録はAWSサービス仕様ではない。問題文がその運用条件を明示しているため、Dの意味は妥当。ただし「AWSが事前承認を要求する」と読める説明にしない。現報告のpartial分類を維持する。

### practice-09

Forecast本文はbacktestでtrain/testを分け、test観測値と予測を比較すると直接説明する。後続連続期間を選び予測時点のavailabilityを守ることは時系列リークを避けるシナリオ設計であり、Forecast本文の直接引用ではない。Dは意味PASSだが、AWS直接事実と推論を明記する限りsource不足による未完扱いは不要。

## 結論

- 10言語の意味境界・正答にP0/P1の翻訳/教材欠陥はない。
- `practice-01`は校正/閾値の一次根拠不足でPARTIALを維持。
- `practice-02`はSageMaker公式本文で直接支持できPASS。
- `practice-08`と`practice-09`は意味PASS。AWS製品事実と設問固有の運用推論を分離すれば、運用条件そのものをAWS直接事実と偽装する必要はない。
- 正式ledger/evidence、教材、tracked fileは変更していない。

## 後続更新（現行正式証跡との整合）

上記の`practice-01`/`practice-08`/`practice-09`のPARTIAL表記は、この出典再照合時点の履歴である。後続のSageMaker公式資料追加確認と独立10言語再読により、AWS直接事実とscenario前提/適用推論を分離でき、3問とも内容欠陥がないことを確認した。現行の正式`docs/reviews/20261216-aif-c01-first10-gate/{evidence.md,ledger.json}`では3問を含む10問すべてを`reviewed`としている。
