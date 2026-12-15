# CLF-C02 問題バンクの段階監査（2026-12-15）

関連: Issue #239。対象は `mock-2026-11.json` の practice-01〜10、bill01-001〜004、concept01-001〜006 の計20問。対象ファイルの全326問および他の資格・版の監査は未完了。別ファイルの同一IDを混同しない。

日本語正本に対し各翻訳の設問、全選択肢、各選択肢の解説、正答、learning.reason/conceptを照合し、該当AWS公式資料を確認した。19問は重大な意味の不一致なし。`clf-c02-bill01-002` の英語表現 `fixed amount of usage` が日本語の金額コミットメントと一致するか、時間当たり米ドルという単位を含め再確認中。以下の当該問のPASS判定は保留とする。ネイティブ話者による自然さの専門校閲は未実施。次の各節は実施時点の問題単位の証跡であり、他の問題の完了を意味しない。

## 監査対象のファイルSHA-256

- `public/courses/clf-c02/mock-2026-11.json`: `efd9f312c3d9d85d825eefc8d66ec817862dc88e6e172e92391ef7c4c22f5ede`
- `public/translations/en/courses/clf-c02/mock-2026-11.json`: `ee3910b3b8ba5813cac6976f8064f742c3130da233efcdf0f80b9e297c181b05`
- `public/translations/de/courses/clf-c02/mock-2026-11.json`: `d5b2f1f567ca343ecb52496322f986d77204c67d714e8b27e76aed6ea83b9d13`
- `public/translations/es/courses/clf-c02/mock-2026-11.json`: `7cef7403ade896791b3142e5fc9cfd094e4ba3c2fc47fa47f2771fe6e9a9b33c`
- `public/translations/fr/courses/clf-c02/mock-2026-11.json`: `361cf09dff5ac56945e29ffb58964324d86b6fbbda09315d2fd12601480e9af4`
- `public/translations/it/courses/clf-c02/mock-2026-11.json`: `d79e2fd18086a8c8688889de4b52cb07c907273b428a33052549100bd225d7f5`
- `public/translations/ko/courses/clf-c02/mock-2026-11.json`: `8b704106ff2b7a4fdff5170b80d2852bf1e9154a1be17ab897765e49af3573ae`
- `public/translations/pt/courses/clf-c02/mock-2026-11.json`: `f8b351204b12a5f4c6b22ed759cc417925b5f6564bf5e48947f6868d6f856396`
- `public/translations/zh-CN/courses/clf-c02/mock-2026-11.json`: `e14a69daefdf9bf7b411dbe6edffd837ea47e0fd510a6bf4a6f22972ae6f90c4`
- `public/translations/zh-TW/courses/clf-c02/mock-2026-11.json`: `d7e0cd023ea1ad98dae84a663284601abbbb51b42d362de528f33273c5ba4cbe`

# #239 CLF-C02 mock-2026-11 `clf-c02-practice-01`〜`05` 個別意味監査

## 対象の訂正

この台帳の対象は `public/courses/clf-c02/mock-2026-11.json` です。同じIDを持つ `public/courses/clf-c02/questions.json` は別コンテンツであり、前回の監査（practice-01がEC2ゲストOSのみ）とは別物です。今回のmock版practice-01は「EC2上DBからRDS for PostgreSQLへの移行」です。

- 正本: `public/courses/clf-c02/mock-2026-11.json`
- 翻訳: `public/translations/<locale>/courses/clf-c02/mock-2026-11.json`
- 対象locale: en/de/es/fr/it/ko/pt/zh-CN/zh-TW（9言語）
- 方法: 正本5問と各locale同IDについて、prompt、全選択肢text、各explanation、learning.reason、learning.conceptを個別に読み、主体・対象・条件・正答理由を対照。構造一致だけで意味PASSにはしていない。
- 結論: 5問×9言語=45件すべてPASS。正答・条件の意味逆転、選択肢解説の矛盾、learningの欠落なし。

## AWS日本語公式一次資料との照合

正本のsourceは5問ともAWS公式試験ガイドだが、設問の直接根拠として以下のサービス別一次資料を実読した。

- practice-01: [RDS責任共有](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/Welcome.html)、[DBユーザーへのアクセス制御](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/UsingWithRDS.html)、[責任共有モデル](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-risk-and-compliance/shared-responsibility-model.html) — AWSがホストOS/仮想化を管理し、利用者がゲスト/データアクセスを管理。
- practice-02: [AWS Budgets ベストプラクティス](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/budgets-best-practices.html) — actual alert thresholdと通知先、cost allocation tagによる範囲、通知と自動停止の区別。
- practice-03: [AZ障害分離境界](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html) — AZは独立した障害分離境界。複数AZとロードバランサーで継続性を確保。
- practice-04: [SNS topic subscription](https://docs.aws.amazon.com/ja_jp/sns/latest/dg/sns-create-subscribe-endpoint-to-topic.html) — SNS topicにEmailとSQS endpointを購読し、1 publishを複数protocolへ配信。
- practice-05: [CloudTrailによるIAM/STS API記録](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/cloudtrail-integration.html) — DeleteRole等のAPI、時刻、呼び出し元principal/sessionを記録。

## ID別判定

### `clf-c02-practice-01`（EC2→RDS責任分界）

正答D。RDSでは基盤OSをAWSが保守し、作成したDBユーザーの権限は利用者が決める。A/Cは責任逆転、BはEC2自己管理をRDSへ誤適用。正本のreason/conceptとAWS資料が一致。

| locale | 判定 |
|---|---|
| en | PASS — RDS underlying OS=AWS、DB user permissions=customer |
| de | PASS — zugrunde liegendes OS=AWS、DB user permissions=Kunde |
| es | PASS — sistema operativo subyacente=AWS、permisos de usuarios=cliente |
| fr | PASS — système sous-jacent=AWS、permissions utilisateurs=client |
| it | PASS — sistema operativo sottostante=AWS、permessi utenti=cliente |
| ko | PASS — 기본 OS=AWS、DB 사용자 권한=고객 |
| pt | PASS — sistema operacional subjacente=AWS、permissões=cliente |
| zh-CN | PASS — 底层操作系统=AWS、数据库用户权限=客户 |
| zh-TW | PASS — 底層作業系統=AWS、資料庫使用者權限=客戶 |

### `clf-c02-practice-02`（チーム別Budgets）

正答C。cost allocation tagでチーム別AWS Budgetを作り、actual spend thresholdと通知先を個別設定する。Aは分析のみ、Bは異常検知、Dはチーム別条件分離不可。reason/conceptも保持。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — team tag scope、80% budget、actual-spend alert、team recipient、no forced stopを保持 |

### `clf-c02-practice-03`（AZ障害時のALB継続）

正答A。複数AZのEC2を複数AZ対応ALBへ登録し、health checkで異常targetを除外する。B/Dは同一AZ、Cは復元中に継続不可。reason/conceptも保持。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — stateless、single Region、no DNS switch、multi-AZ EC2+ALB、health check除外を保持 |

### `clf-c02-practice-04`（SNS標準topicの複数protocol配信）

正答D。SNS標準topicへ確認済みEmailとSQSを購読し、送信側は単一publishで宛先リストを持たない。AはFIFOの直接Email不可、BはEmailを直接EventBridge target不可、CはSQSにEmail subscription不可。reason/conceptも保持。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — verified email + one SQS、single API publish、SNS fan-outとFIFO/SQS/EventBridgeの差を保持 |

### `clf-c02-practice-05`（DeleteRole監査）

正答C。CloudTrail DeleteRole管理イベントでAPI名・正確な時刻・呼び出しprincipal/sessionを確認する。Aはcredential状態、Bは構成履歴、DはAWSサービスイベントであり操作主体のAPI監査ではない。reason/conceptも保持。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — DeleteRole、exact time、caller/session、Configとの使い分けを保持 |

## 修正提案

- 設問・選択肢・正答・解説・翻訳の修正は不要（45件PASS）。
- ただし正本5問の`source.url`/`source.label`は試験ガイド一覧であり、直接根拠のサービス別日本語一次資料ではない。上記URLへsource metadataを差し替えることを提案する。本文・採点キー・翻訳の意味は変更しない。
- 前回の`questions.json`監査結果はこのmock版の判定に流用しない。


# #239 CLF-C02 個別監査

- 対象: public/courses/clf-c02/mock-2026-11.json、revision 2、clf-c02-practice-06、main 527ca33b
- 日本語正本と en/de/es/fr/it/ko/pt/zh-CN/zh-TW のprompt、全choices・explanation、correct、learning.reason/conceptを個別確認。S3画像到着、数秒処理、常駐回避、A-Cの理由、D正答、重複と冪等性の意味の逆転・欠落は確認されなかった。
- AWS日本語公式: https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/with-s3-example.html 、 https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html 。S3作成通知からLambdaを起動し、通知重複が発生し得ることを確認。
- 変更不要。残りの全問題は未監査。


# #239 CLF-C02 mock-2026-11 `clf-c02-practice-07`〜`11` 個別意味監査

## 対象

- 正本: `public/courses/clf-c02/mock-2026-11.json`
- 翻訳: `public/translations/<locale>/courses/clf-c02/mock-2026-11.json`
- 対象locale: en/de/es/fr/it/ko/pt/zh-CN/zh-TW（9言語）
- 同IDの `public/courses/clf-c02/questions.json` は別コンテンツのため対象外。
- 実在確認: mock正本と9翻訳のいずれにも`clf-c02-practice-11`は存在しない。したがってpractice-11は未提供・未監査であり、PASS扱いにしない。
- 方法: mock正本の各問と9locale同IDについて、prompt、全choicesのtext/explanation、learning.reason、learning.conceptを個別読解し、主体・対象・条件・正答理由を対照。構造一致だけで意味PASSにはしていない。

## AWS日本語公式一次資料

正本のsourceは試験ガイドURLのため、設問の直接根拠として次を確認した。

- practice-07: [AWS Organizationsの一括請求](https://docs.aws.amazon.com/ja_jp/awsaccountbilling/latest/aboutv2/consolidated-billing.html) — 複数アカウントを分離したまま管理アカウントが一括支払いし、コスト追跡・割引共有を扱う。
- practice-08: [EC2 Spot Instances](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-spot-instances.html)、[Spot interruption](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/spot-interruptions.html) — 未使用capacityを低料金で利用する一方、中断可能。チェックポイント/再開可能なworkloadに適合。
- practice-09: [責任共有モデル](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-risk-and-compliance/shared-responsibility-model.html)、[S3アクセス管理](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/access-management.html) — 物理基盤はAWS、bucket公開設定/権限は利用者。
- practice-10: [AWS料金見積りツール](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/pricing-calculator.html) — 実リソースを作らずplanned usageから構成別見積りを作成。

## ID別判定

### `clf-c02-practice-07`（Organizations一括請求）

revision 1。正答D。子会社アカウントを維持しながら管理アカウントへ一括請求し、アカウント別費用と組織単位の割引共有を扱う。A〜Cは請求集約またはアカウント分離要件を満たさない。AWS一次資料と一致。

| locale | 判定 |
|---|---|
| en | PASS — separate accounts、one bill、per-account tracking、organization-level discountを保持 |
| de | PASS — getrennte Konten、konsolidierte Rechnung、Kosten je Konto、Sicherheitsgrenzenを保持 |
| es | PASS — cuentas independientes、facturación consolidada、seguimiento por cuenta、límites por cuentaを保持 |
| fr | PASS — comptes distincts、facturation regroupée、suivi par compte、frontières de sécuritéを保持 |
| it | PASS — account separati、fatturazione consolidata、costi per account、limiti di sicurezzaを保持 |
| ko | PASS — 계정 분리、통합 결제、계정별 비용追跡、보안 경계를保持 |
| pt | PASS — contas separadas、faturamento consolidado、custos por conta、limites de segurançaを保持 |
| zh-CN | PASS — 账户独立、账单合并、按账户追踪、账户安全边界を保持 |
| zh-TW | PASS — 帳戶分開、整合帳單、依帳戶追蹤、安全邊界を保持 |

### `clf-c02-practice-08`（中断可能なSpot batch）

revision 1。正答A。毎時checkpoint、別instance再開、費用優先という条件からSpot Instances。Dedicated Hostsは専有要件なし、Capacity Reservationは単価割引なし、Savings Planは継続commitmentで不適合。AWS一次資料と一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — checkpoint、interrupt-tolerant、lower price、Dedicated/Reservation/Savings Planとの差を保持 |

### `clf-c02-practice-09`（S3公開設定の責任）

revision 1。正答B。物理media保護はAWS、bucket public-access設定とpermissionは利用者。A/C/Dは責任境界を逆転または混同。S3 access managementと責任共有資料と一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — physical media=AWS、bucket public access/permissions=customer、support planで責任移転なしを保持 |

### `clf-c02-practice-10`（移行前の料金見積り）

revision 1。正答D。AWS利用実績がなくplanned EC2/S3構成を比較するためPricing Calculator。Budgetsは監視、Artifactはcompliance documents、Cost Explorerは既存実績分析であり不適合。AWS料金見積りツール資料と一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — no usage history、planned configuration、Pricing Calculator、Budgets/Artifact/Cost Explorerとの差を保持 |

### `clf-c02-practice-11`

| 対象 | 判定 |
|---|---|
| mock正本 | 未提供 — ファイル内にIDなし |
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | 未提供 — 各mock翻訳ファイルにもIDなし |

## 修正提案・残課題

1. practice-07〜10の本文・choices・解説・learning・翻訳は修正不要（36件PASS）。
2. `source.url`/`source.label`は4問とも試験ガイドURLのため、上記のサービス別日本語一次資料へsource metadataを差し替えることを提案する。本文・正答・翻訳の意味は変更しない。
3. practice-11はmock-2026-11の正本・翻訳に存在しない。Issueの対象件数に含めるなら、まず正本追加の要件を確定し、別作業として作成・翻訳・監査する必要がある。現時点で推測して補完しない。


# #239 CLF-C02 mock-2026-11 個別意味監査

対象は `public/courses/clf-c02/mock-2026-11.json` の次の5問のみです（同IDの別ファイルは対象外）。`public/translations/<locale>/courses/clf-c02/mock-2026-11.json` の en/de/es/fr/it/ko/pt/zh-CN/zh-TW も照合しました。

方法: 日本語正本と各翻訳について、prompt、全choicesのtext/explanation、learning.reason/conceptをIDごとに個別読解し、主体・対象・条件・正答理由を対照しました。構造一致だけでPASSにはしていません。

## AWS日本語一次資料

- `clf-c02-bill01-001` revision 1: [Cost Explorerグラフ](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/ce-chart.html)、[Cost Explorerでデータを探索](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/ce-exploring-data.html)。過去期間を月次・サービス別に比較できる。
- `clf-c02-bill01-002` revision 1: [Savings Plansのタイプ](https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/plan-types.html)。Compute Savings PlansはEC2・Fargate・Lambdaに適用できる。
- `clf-c02-bill01-003` revision 1: [Trusted Advisorの推奨チェック](https://docs.aws.amazon.com/ja_jp/awssupport/latest/user/get-started-with-aws-trusted-advisor.html)。Cost optimizationで未使用リソース等の削減機会をレコメンドする。サポートプラン等で範囲が変わる。
- `clf-c02-bill01-004` revision 1: [ユーザー定義のコスト配分タグ](https://docs.aws.amazon.com/ja_jp/awsaccountbilling/latest/aboutv2/custom-tags.html)。既存resource tagをBilling and Cost Managementでcost allocation tagとして有効化して初めて費用追跡に利用できる。
- `clf-c02-concept01-001` revision 1: [AWS概要・クラウドの利点](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)。需要変動に応じて容量を増減するelasticityを説明する。

## ID別判定

### `clf-c02-bill01-001`（Cost Explorerの過去実績分析）

正答B。請求実績あり・過去3か月・月次・サービス別比較という条件にCost Explorerが一致する。Pricing Calculatorは未稼働構成の試算、Budgetsは監視、Billing payment methodsは支払手段であり不適合。正本のreason/conceptと一次資料に一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — historical billing、past 3 months、monthly/service comparison、Calculator/Budgets/payment methodsとの差を保持 |

### `clf-c02-bill01-002`（Compute Savings Plansの横断適用）

> 追記: 固定額の単位が英語などで曖昧なため、この問のPASS判定は保留し、原文と9言語の修正を検討する。 [AWS公式: 1時間あたりUSDでのコミットメント](https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/sp-ris.html)。

正答C。EC2からFargate/Lambdaへ移行しても同じ利用額commitmentを適用したい条件にCompute Savings Plansが一致。EC2 Instance SPは対象が狭く、Capacity Reservationは割引でなく、Database SPは計算用途でない。一次資料に一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — EC2/Fargate/Lambda、one-year usage commitment、Compute/EC2 Instance/Capacity/Databaseの差を保持 |

### `clf-c02-bill01-003`（Trusted Advisorコスト最適化）

正答D。費用内訳ではなくAWS推奨チェックで未使用リソース等を見つける条件にTrusted Advisor cost optimization checksが一致。Cost Explorer/Budgets/Pricing Calculatorの役割も正しく区別。サポートプランで範囲が変わる説明も一次資料と一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — recommendation checks、unused resources、support-plan coverage、recommendationと実変更の区別を保持 |

### `clf-c02-bill01-004`（コスト配分タグ有効化）

正答A。resourceにDepartment tagが既にあっても、Billing and Cost Managementでuser-defined cost allocation tagを有効化する必要がある。IAM条件、名前変更、Budget threshold変更では請求集計軸にならない。一次資料と一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — existing Department tag、Billing activation、future aggregation、IAM/name/budgetとの差を保持 |

### `clf-c02-concept01-001`（Elasticity）

正答B。昼夜の需要変動に合わせて容量を増減する設計はelasticity。High availability、data residency、capacity reservationと混同しない説明になっている。一次資料と一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — demand-based increase/decrease、elasticityとscalability/HA/residency/reservationの区別を保持 |

## 結論・未読

- 5問×9言語=45件すべてPASS。本文、全選択肢、各解説、learning.reason/conceptの意味逆転・欠落なし。
- 指定5問以外は今回未読・未監査。特に同じIDの `questions.json` は別コンテンツであり、今回の判定に含めていない。
- 5問のsource metadataは、今回確認したサービス別AWS日本語一次資料へ差し替えると根拠が直接化する。ただし設問本文・正答・翻訳の修正は不要。


# #239 CLF-C02 mock-2026-11 concept01-002〜006 監査

## 対象と方法

- 対象正本: `public/courses/clf-c02/mock-2026-11.json`
- 対象翻訳: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/clf-c02/mock-2026-11.json`
- 対象ID: `clf-c02-concept01-002`〜`clf-c02-concept01-006`（正本と各翻訳の revision=1）
- この監査は同名IDを持つ `public/courses/clf-c02/questions.json` ではなく、上記 mock ファイルのみを対象とした。
- 各ID・各言語について、ファイルから prompt、choices の全4選択肢と各 explanation、`learning.reason`、`learning.concept` を個別に出力して実読した。したがって以下のPASSは配列長・キー存在だけの構造検査ではなく、意味の対応を読んだ結果である。
- 機械的な補助確認: 各対象ファイルを `jq` でID選択し、`id/revision/prompt/choices[*].text/choices[*].explanation/learning.reason/learning.concept` を出力。5 ID×9言語=45レコードを確認。

## AWS公式一次資料

- 002（固定費から変動費・従量課金）: [クラウドコンピューティングの6つの利点](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)。固定費を変動費に置き換え、消費した分だけ支払う説明と一致。
- 003（rightsizing）: [正しいリソースタイプ、サイズ、数を選択](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/cost06.html)。測定した利用状況に応じてリソースの種類・サイズ・数を選ぶ内容と一致。
- 004（replatform）: [移行戦略について](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)。既存アプリを大きく作り直さず、RDS等のマネージドサービスへ移すリプラットフォームの説明と一致。
- 005（wave/dependency planning）: [アプリケーションポートフォリオ評価ガイド](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/application-portfolio-assessment-guide/)。日本語PDFのウェーブ計画（依存関係グループ、アプリケーション/インフラ/依存関係の完全なビュー）の記載と一致。
- 006（BYOL）: [License Managerでのライセンスタイプの変換](https://docs.aws.amazon.com/ja_jp/license-manager/latest/userguide/license-conversion.html)。AWS提供ライセンスとBYOLの切替、および既存権利・条件の確認内容と一致。

## 正本の判定

- `clf-c02-concept01-002`: PASS。正答は「大きな初期投資を避け、使用量に応じた変動費を払う」。誤答解説も固定請求、資産所有、最大需要の固定契約との違いを説明し、reason/conceptとも整合。
- `clf-c02-concept01-003`: PASS。正答はRightsizing。数週間のCPU/メモリ余裕と応答時間目標から小さい構成を選ぶ問題で、予約割引・冗長化・BYOLとの違いも正しい。
- `clf-c02-concept01-004`: PASS。正答はReplatform。MySQLエンジンとアプリを概ね維持しつつRDSへ移して運用負荷を下げる設定で、Rehost/Refactorとの差も正しい。
- `clf-c02-concept01-005`: PASS。正答は依存関係/通信要件を把握し、同時移行または一時接続を計画すること。単純な名前順・低利用率順・部門希望日のみとの対比も正しい。
- `clf-c02-concept01-006`: PASS。正答はBYOL。既存ライセンスの持込条件を満たす前提で、license-included、Organizations統合請求、容量予約との責務差も正しい。

## 翻訳の個別判定（ID×言語）

凡例: `PASS` は正本のprompt、全選択肢と各解説、reason、conceptの意味が対象言語で対応。全45件を個別実読した。

### clf-c02-concept01-002（固定費→変動費）

| 言語 | 判定 | 確認要点 |
|---|---|---|
| en | PASS | upfront投資回避・usage-linked variable cost、4選択肢解説、reason/concept一致 |
| de | PASS | 初期固定費から利用量/時間連動の変動費、4選択肢解説一致 |
| es | PASS | inversión inicial回避・costos variables según uso、解説一致 |
| fr | PASS | investissement initial回避・coûts variables、解説一致 |
| it | PASS | investimento iniziale回避・costi variabili、解説一致 |
| ko | PASS | 선행 고정비→사용량 연동 변동비、解説一致 |
| pt | PASS | investimento inicial回避・custos variáveis、解説一致 |
| zh-CN | PASS | 前期投入回避・按使用量可变成本、解説一致 |
| zh-TW | PASS | 預先投入回避・依使用量變動成本、解説一致 |

### clf-c02-concept01-003（rightsizing）

| 言語 | 判定 | 確認要点 |
|---|---|---|
| en | PASS | measured CPU/memory headroomとresponse targetから適正サイズ、代替選択肢の差も一致 |
| de | PASS | Messwerte/Anforderungenに基づくRightsizing、予約割引等との差一致 |
| es | PASS | mediciones/requisitosに基づくdimensionamiento、全解説一致 |
| fr | PASS | mesures/exigencesに基づくdimensionnement、全解説一致 |
| it | PASS | misurazioni/requisitiに基づくrightsizing、全解説一致 |
| ko | PASS | 측정값/요구 사항に基づく적정 규모 조정、全解説一致 |
| pt | PASS | medições/requisitosに基づくdimensionamento、全解説一致 |
| zh-CN | PASS | 实测利用率/响应目标による適切な規模調整、全解説一致 |
| zh-TW | PASS | 實測/回應目標による適當調整資源規模、全解説一致 |

### clf-c02-concept01-004（RDSへのreplatform）

| 言語 | 判定 | 確認要点 |
|---|---|---|
| en | PASS | self-managed MySQL→RDS、アプリ再設計なし、Replatformの理由と他戦略との差一致 |
| de | PASS | MySQL→RDS・限定変更・運用改善、Rehost/Refactorとの差一致 |
| es | PASS | MySQL autoadministrada→servicio administrado、Replatform一致 |
| fr | PASS | base autogérée→service géré、replatformingの説明一致 |
| it | PASS | database autogestito→servizio gestito、replatformingの説明一致 |
| ko | PASS | 자체 운영 DB→관리형 서비스、리플랫폼と他選択肢との差一致 |
| pt | PASS | banco autogerenciado→serviço gerenciado、replatforming一致 |
| zh-CN | PASS | 自行管理MySQL→RDS、有限改动の重新平台化、全解説一致 |
| zh-TW | PASS | 自我管理MySQL→受管服務、重新平台化、全解説一致 |

### clf-c02-concept01-005（依存関係に基づく移行ウェーブ）

| 言語 | 判定 | 確認要点 |
|---|---|---|
| en | PASS | app/DB dependency mapping、同時移行/一時接続、wave境界の説明一致 |
| de | PASS | Abhängigkeiten/Kommunikation、共同移行・一時接続、wave要件一致 |
| es | PASS | dependencias/conectividad、移行順序・wave間接続の説明一致 |
| fr | PASS | dépendances/connectivité、システム共同移行とwave境界一致 |
| it | PASS | dipendenze/connettività、wave間接続の説明一致 |
| ko | PASS | 의존 관계/통신 요건、同時移行・一時接続、wave境界一致 |
| pt | PASS | dependências/conectividade、移行順序と一時接続一致 |
| zh-CN | PASS | 应用/数据库依赖、共同迁移・临时连接、波次边界一致 |
| zh-TW | PASS | 應用程式/資料庫相依、共同移轉・暫時連線、波次邊界一致 |

### clf-c02-concept01-006（BYOL）

| 言語 | 判定 | 確認要点 |
|---|---|---|
| en | PASS | 契約/ハードウェア条件を満たす既存権利をBYOL、license-included等との差一致 |
| de | PASS | bestehende NutzungsrechteとBYOL条件、license-includedとの差一致 |
| es | PASS | licencias existentes elegiblesをBYOL、全解説一致 |
| fr | PASS | licences existantes admissiblesをBYOL、全解説一致 |
| it | PASS | licenze esistenti idoneeをBYOL、全解説一致 |
| ko | PASS | 기존 라이선스/조건をBYOL、ライセンス込みとの差一致 |
| pt | PASS | licenças existentes elegíveisをBYOL、全解説一致 |
| zh-CN | PASS | 符合条件的现有许可证をBYOL、含许可证との差一致 |
| zh-TW | PASS | 符合條件的既有授權をBYOL、含授權との差一致 |

## 残課題・未検証範囲

- 対象5問×9言語=45件は、意味照合まで完了し、修正候補なし。
- 今回未監査: `mock-2026-11.json` の他ID、同IDでも別内容の `questions.json`、および基礎学習/他資格の設問。
- 今回は教材ソースを変更していない。AWS一次資料の更新日・将来のサービス仕様変更まで継続監視したものではない。

## 2026-12-15 訂正と履歴の保持

`clf-c02-bill01-002` は Savings Plans の約束を、米ドル建ての1時間あたりの利用額と明示する改訂2へ更新した。日本語と9言語の設問文を修正し、選択肢・正答・解説は維持した。独立レビューで10言語の条件と意味を照合した。旧改訂1は各言語の既存アーカイブへ原文どおり追加し、学習履歴の索引に改訂1と2を登録した。

- 根拠: [Savings Plans とリザーブドインスタンスの比較](https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/sp-ris.html)、[Savings Plans の購入](https://docs.aws.amazon.com/savingsplans/latest/userguide/purchase-sp-direct.html)
- 独立レビュー: セッション `01a27869-87f3-7910-9c47-38cce911079f`。9翻訳の設問・選択肢・解説と金額・時間単位を照合。
- 既存アーカイブを含め、変更対象以外の設問が不変であることと、10言語の改訂1が元ファイルと完全一致することを機械的に照合した。改訂1と2がそれぞれアーカイブと現行問題に解決されることを索引で確認した。
- 公開翻訳整合性検査 `bun run i18n:content:published` と問題検査 `bun run content:check` は成功。全問題の監査完了を意味しない。
