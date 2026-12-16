# AIF-C01 mock-2026-11 先頭10問 self audit

- reviewer: `/root/content_audit`（自己監査。独立レビューではない）
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/clf-dva-audit-20261216` / `70302253559efd1d770e7e17b9901f72a20c35ea`
- source: `public/courses/aif-c01/mock-2026-11.json`
- scope: 配列先頭10問、正本と9翻訳の prompt、全 choices text/explanation、learning.reason/concept、正答を個別確認。未監査の自己監査であり、正式 reviewed ではない。

## asset SHA-256

正本 `ff0106cae07d639eddff3540cdd0a04fb2ee3833b845fd64da2550c3cffc2124`。

| locale | SHA-256 |
|---|---|
| en | `7129580c4df41f0fe2566b2323a60c9c8270f47430f48f8213cb8b0f97edb2ed` |
| de | `9538f8e840666b18c785c716b9a894db701572a46916e4fa566ae2d89559219e` |
| es | `85e18ea9b4ca4899ae359a0827a87b64ef6870e09d726891ddd62eb20b2ae2f0` |
| fr | `5c87d0f29557f36fcaa8462481414d7cfd153afe2a00bedbdd5de6de94dd876e` |
| it | `d6f93ce3245fac4774193b82cb68e761c216e592e69b78f1dea51b3b9c1df56d` |
| ko | `e2ea4f7f51637b8c5217bc3e82c3cef60c152bea48f0e2916256bb8bab4b08a1` |
| pt | `c756e70f8fdd83617d09b960c08e1b9b57349c777d3e33cd8e78ae2a305e8736` |
| zh-CN | `076f9e8df56f40442602a9897d51e4f8e6f51b92349115cdc045de3f22662160` |
| zh-TW | `bb3e58de0ab2e64b9d6ba55d86a792be012a5916728a4ecd6e5c2d97f2d00d73` |

## ID別照合

| ID / rev / 正答 | 内容・learningの直接判定 | AWS一次資料と条件変更 |
|---|---|---|
| `aif-c01-practice-01` / 2 / B | 二値の解約有無を教師あり分類し、確率と運用閾値を分離。A/C/Dはクラスタ番号、介入方策、未提供の日数で不適。10言語とも「期間内の有無」「確率と閾値の分離」を保持。 | 試験ガイドはAI/ML基礎の枠組みを直接支持するが、確率校正の細部は補助根拠不足。条件変更: 日数ラベルが与えられるなら回帰、介入報酬なら強化学習へ変わる。`https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01.html`。**partial** |
| `aif-c01-practice-02` / 2 / A | 不均衡1%で「既知の偽造を何件拾うか」は偽造クラスrecall。Bはaccuracy、Cはprecision、Dは正常recall。10言語ともこの区別と手動審査容量のlearningを保持。 | 試験ガイドだけではrecall定義の直接本文が不足。SageMaker Clarifyのbinary recall定義を補助根拠とする。`https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html`、試験ガイド。条件変更: 見逃しでなく警告の正しさならprecision、全体の正しさならaccuracy。**partial** |
| `aif-c01-practice-03` / 3 / A | 有効日・閲覧権限でRAG検索し該当箇所と出典を提示。B/C/Dは更新・版・アクセスを保証しない。10言語とも「有効版/権限/出典」を保持。 | AWS試験ガイドdomain3のRAG説明が直接支持。`https://docs.aws.amazon.com/ja_jp/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html`。条件変更: 固定版のみならfine-tuning、出典不要ならcacheの余地はあるが版管理は必要。**PASS (self-audit)** |
| `aif-c01-practice-04` / 2 / B | モデル外の共通入出力コンテンツポリシーと拒否/誤拒否テスト。A/C/Dは有害性制御にならない。10言語ともinput/output双方、false refusal、model-independentを保持。 | Bedrock Guardrailsは入力・出力を評価し、block/detectを設定可能。`https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html`。条件変更: 出力だけならoutput filter、認可問題ならIAM等で別制御。**PASS (self-audit)** |
| `aif-c01-practice-05` / 2 / B | 属性群別の適格者見逃し率と各群sample sizeを比較。Aは人数のみ、Cはproxyを除けず、Dは群間差を隠す。10言語とも群別false-negativeとsample-sizeの境界を保持。 | SageMaker Clarify post-training biasはqualified applicantsのfacet間recall差を直接扱う。`https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-post-training-bias.html`。条件変更: 見逃しでなく警告のprecision差を問うならprecision系指標。**PASS (self-audit)** |
| `aif-c01-practice-06` / 3 / C | 顧客単位でtrain/validation/final testを分離し、validationで選択後にfinal test。同一顧客の漏洩とtest選択を避ける。10言語ともcustomer-level splitとcandidate/final分離を保持。 | AWS規範ガイダンスが3分割、validationで選択、testingを最後に評価、重複/漏洩回避を直接支持。`https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html`。条件変更: 顧客が既知なら顧客単位でなく問い合わせ単位も可能だが、本問の未知顧客条件では不可。**PASS (self-audit)** |
| `aif-c01-practice-07` / 2 / B | 代表商品でモデル別input/output token数を測り、単価と月間生成数を掛ける。A/C/Dは出力料金・単位・管理型推論課金を落とす。10言語ともinput/output tokenと分布のlearningを保持。 | Bedrock料金ページがinput/output token別課金を直接支持。`https://aws.amazon.com/jp/bedrock/pricing/`。条件変更: 固定料金/Provisioned throughputならtoken従量式は変わる。**PASS (self-audit)** |
| `aif-c01-practice-08` / 2 / D | 送信許可済み文書を事前承認してdataset化し、版と担当者を記録。A/B/Cは送信前禁止または追跡要件を満たさない。10言語とも事前許可・版・担当者の3点を保持。 | Bedrock評価はcustom dataset/評価ジョブを直接支持するが、社内送信禁止・担当者台帳は設問運用要件の推論。`https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/evaluation.html`。条件変更: 内部完結評価なら外部送信許可工程は不要。**partial (運用部分は推論)** |
| `aif-c01-practice-09` / 2 / D | モデル選択に使っていない後続連続期間をtestにし、予測時点で利用可能な情報だけ入力。A/B/Cは独立性・未来情報漏洩を破る。10言語とも時系列順序とavailabilityを保持。 | Forecastはbacktestでtrain/test分割し観測値と予測を比較することを直接支持。`https://docs.aws.amazon.com/ja_jp/forecast/latest/dg/metrics.html`。後続期間・未来情報禁止は設問適用推論。条件変更: ランダムIIDなら時系列分割は不要。**partial (適用推論)** |
| `aif-c01-practice-10` / 2 / C | 3組の入出力例をpromptへ入れるfew-shotをまず試し、同じvalidation inputで形式遵守率を比較。A/B/Dは例をモデルへ渡さない/再学習条件違反。10言語ともfew-shotとfine-tuningの差を保持。 | Bedrockのfew-shot文書はinput-response例をpromptへ入れると出力改善することを直接支持。`https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html`。条件変更: 重み更新を許可すればfine-tuning、例がないならzero-shot。**PASS (self-audit)** |

## 全localeの判定境界

`en/de/es/fr/it/ko/pt/zh-CN/zh-TW`を各IDについてprompt、A-D全text/explanation、learning.reason/conceptまで確認した。全localeで正答は正本と一致し、上表の境界語（01: churn/label/threshold、02: recall/precision、03: effective-version/access/citation、04: input/output/refusal、05: missed-qualified/group-size、06: customer split/validation/final test、07: input-output tokens/rates、08: pre-approval/version/owner、09: later period/available-at-time、10: examples/prompt/no retraining）が保持されていた。翻訳上の意味欠落は見つからなかった。

## 判定

これは自己監査のscratchであり、正式レビュー済みとは扱わない。内容・翻訳の重大な誤りは見つからなかったが、`practice-01`、`practice-02`、`practice-08`、`practice-09`はAWS一次資料が設問の全技術/運用主張を直接支持する範囲に不足または推論が残るためpartialとした。未確認をPASSへ昇格していない。
