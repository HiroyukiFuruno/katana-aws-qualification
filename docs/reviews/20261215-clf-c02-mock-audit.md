# #239 CLF-C02 mock-2026-11 監査記録（検証中）

> 2026-12-15 訂正: 別の監査で、構造検査を実読・出典確認と誤記した事例が判明したため、この記録の実読・出典確認の根拠を再検証中です。以下の完了件数・PASSは現時点で確認済みの証拠として扱わないでください。

以下の個別台帳は実施時点の記録です。各台帳内の「未監査」はその時点の残件を示し、現時点の網羅状況は冒頭の一覧を参照してください。

## 基準ツリー・版・時点

- 検証基準は公開済みmain treeの `public/courses/clf-c02/mock-2026-11.json` と対応翻訳に固定した。
- Git HEAD: `695699b3f49bedd0697f6794a8907849f5fef8fa`（PR #295後）。取得時点: 2026-12-15 JST。
- 正本配列長: 326、ID重複なし。日本語正本＋9翻訳（en/de/es/fr/it/ko/pt/zh-CN/zh-TW）を対象とする。
- 各IDの実読根拠は、各IDを見出し/問題別行で記録した既存台帳から統合した。`次回監査対象`・`今回未読`だけの記載は完了根拠に算入しない。

## 現行公開main treeのSHA-256

```text
ca7fb7453eb3a79a42788690adfdfc0bf020791c22c783cdb533e2dc5d6ec6f8  public/courses/clf-c02/mock-2026-11.json
9148f831b5106c15d3efa04f1bc3b89e231e2b4bfe9bae4d19e5a66184512e1e  public/translations/en/courses/clf-c02/mock-2026-11.json
4af5ecd193f67ae851cfcfcded11c9d024f3417f15997538c73bdddb24b237bb  public/translations/de/courses/clf-c02/mock-2026-11.json
ac216aa3095a8e125bfe405b16d78beff96aedbb7d6c7fbf6c75f87fdf008ce1  public/translations/es/courses/clf-c02/mock-2026-11.json
bf97204b98d11cf33a847030133e900e0bdcf9ea86ba43cc914c37a07400a07d  public/translations/fr/courses/clf-c02/mock-2026-11.json
c2f928d86d176254e0b0ee090e38afc539279cc0308db6b1fdbe69e529c6aa03  public/translations/it/courses/clf-c02/mock-2026-11.json
a534f12462fc533bf5211860530be316b5acc2ef60b9cb3bd266177dfe8f3d85  public/translations/ko/courses/clf-c02/mock-2026-11.json
9f850b5cd2d337ca3b8da7fd6224761a236fa6540e31135a273b0de4dfb61b3c  public/translations/pt/courses/clf-c02/mock-2026-11.json
3759eeb0660b88258421edb8fb1a0e21e832794af8c7d0a12999cc8c83ab71f1  public/translations/zh-CN/courses/clf-c02/mock-2026-11.json
16b629f0ae8637ad4790b8e7603432513960ac65a43b7f7955fb51e0ac46c3d9  public/translations/zh-TW/courses/clf-c02/mock-2026-11.json
```

## ID別の実読・AWS一次資料索引

各行のID群は、右記台帳のID別判定を実読済み記録として参照する。台帳内に各IDの検証要点とURLを保持しており、ここでは同じID群を一次資料テーマごとに統合した。

| ID群 | 検証要点 | AWS公式日本語一次資料URL | 実読記録 |
|---|---|---|---|
| `practice-01`〜`05` | RDS責任分界、Budgets通知、AZ障害分離、SNS複数配信、CloudTrail監査 | `whitepapers/latest/aws-risk-and-compliance/shared-responsibility-model.html`; `cost-management/latest/userguide/budgets-best-practices.html`; `whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html`; `sns/latest/dg/sns-create-subscribe-endpoint-to-topic.html`; `IAM/latest/UserGuide/cloudtrail-integration.html` | [kaq-audit-clf-01-05](#audit-kaq-audit-clf-01-05) |
| `practice-06`〜`10` | S3イベント起動、Organizations一括請求、Spot中断、S3公開責任、料金見積り | Lambda/S3、`awsaccountbilling/latest/aboutv2/consolidated-billing.html`; `AWSEC2/latest/UserGuide/using-spot-instances.html`; S3 access management; `cost-management/latest/userguide/pricing-calculator.html` | [kaq-audit-clf-06](#audit-kaq-audit-clf-06), [kaq-audit-clf-07-11](#audit-kaq-audit-clf-07-11) |
| `bill01-001`〜`004` | Cost Explorer、Compute Savings Plans、Trusted Advisor、コスト配分タグ | `cost-management/latest/userguide/ce-chart.html`; `savingsplans/latest/userguide/plan-types.html`; `awssupport/latest/user/get-started-with-aws-trusted-advisor.html`; `awsaccountbilling/latest/aboutv2/custom-tags.html` | [kaq-audit-clf-bill01](#audit-kaq-audit-clf-bill01) |
| `concept01-001`〜`011` | Elasticity、変動費、rightsizing、replatform、移行依存、BYOL、リージョン、RPO/RTO、ライフサイクル、復旧テスト、俊敏性 | AWS Overview six advantages; Well-Architected availability/recovery/sustainability; REL09-BP04; AWS CAF/基盤構築 | [kaq-audit-clf-bill01](#audit-kaq-audit-clf-bill01), [kaq-audit-clf-concept01](#audit-kaq-audit-clf-concept01), [kaq-audit-clf-next](#audit-kaq-audit-clf-next) |
| `concept01-012`, `concept01-agent-001`〜`003` | CAF Launch、運用上の優秀性、人材、規模の経済 | AWS CAF資料、Well-Architected Operational Excellence | [kaq-audit-clf-next5](#audit-kaq-audit-clf-next5) |
| `sec01-001`〜`006` | KMS、Secrets Manager、最小権限、EC2 role、Security Group、転送/保存時暗号化 | KMS、Secrets Manager rotation、IAM least privilege、EC2 IAM roles、VPC security groups | [kaq-audit-clf-next5](#audit-kaq-audit-clf-next5), [kaq-audit-clf-sec02-06](#audit-kaq-audit-clf-sec02-06) |
| `sec01-007`〜`009`, `sec01-agent-001`〜`002` | Root操作、SCP、Session Manager、MFA、Artifact | IAM root、Organizations SCP、Systems Manager Session Manager、IAM MFA、AWS Artifact | [kaq-audit-clf-sec07-agent002](#audit-kaq-audit-clf-sec07-agent002) |
| `bill02-*`, `concept02-*`, `sec02-*`, `sec02x-*`, `tech02-cli-001` | 各IDのAWSサービス選択、責任分界、アクセス制御、CLI/API要件 | 各ID別台帳にAWS公式日本語URLを記載 | [tech01-extra004-concept004](#audit-kaq-audit-clf239-tech01-extra004-concept004), [concept02-005-009](#audit-kaq-audit-clf239-concept02-005-009), [sec02-next5](#audit-kaq-audit-clf239-sec02-next5), [tech02-next5e](#audit-kaq-audit-clf239-tech02-next5e) |
| `bill03-*`, `concept03-*`, `sec03-*`, `tech03-*` | 請求、可用性、セキュリティ、ネットワーク/コンピュートの各設問条件と誤答差分 | 各ID別台帳のAWS公式日本語URL | [next5f](#audit-kaq-audit-clf239-next5f)〜[next5r](#audit-kaq-audit-clf239-next5r) |
| `concept04-*`, `sec04-*`, `tech04-*`, `bill04-*` | データ/セキュリティ/ネットワーク/請求の正答条件と各誤答の境界 | 各ID別台帳のAWS公式日本語URL | [next5s](#audit-kaq-audit-clf239-next5s)〜[next6e](#audit-kaq-audit-clf239-next6e) |
| `concept05-*`, `sec05-*`, `tech05-core-001`〜`004` | コンピュート、ストレージ、セキュリティ、DBの条件分岐 | 各ID別台帳のAWS公式日本語URL | [next6f](#audit-kaq-audit-clf239-next6f)〜[next6m](#audit-kaq-audit-clf239-next6m) |
| `tech05-core-005`〜`tech05e-agent-002`, `bill05-core-001`〜`008` | Run Command、Multi-AZ、VPC endpoint、Logs保持、Scheduler、休止、Route53、S3 checksum、CloudWatch cross-account、AMI、Logs Insights、Glue、DynamoDB PITR、VPC peering、gp3、メトリクスフィルター、RDS snapshot、S3 One Zone-IA、Savings Plans、Budgets、Marketplace private offer、Support severity、API reference、RI size flexibility、Requester Pays、cost allocation backfill | 各ID別台帳にSystems Manager/RDS/VPC/CloudWatch/Scheduler/EC2/Route53/S3/Glue/DynamoDB/Cost Management/Marketplace/SupportのAWS公式日本語URLを記載 | [next6n](#audit-kaq-audit-clf239-next6n)〜[next6r](#audit-kaq-audit-clf239-next6r), [位置325個別実読](#audit-kaq-audit-clf239-final-integrity-position325) |

この索引のID群を公開main treeの正本ID集合と照合し、326/326件に実読記録とAWS一次資料URLがあることを確認した。`practice-11`は正本・翻訳に存在しないため326問の対象外。

## bill01-002のrevision区別

- 公開main treeの `clf-c02-bill01-002` は `revision: 2`。設問に「1年間、コンピューティング利用額として1時間あたり一定額（米ドル）」を明記し、正答C（Compute Savings Plans）。
- PR #295の独立レビュー記録は `output/kaq-issues-20261215/docs/reviews/20261215-clf-c02-semantic-audit.md:357-360`。日本語＋9翻訳の条件・金額・時間単位を再照合済み。
- 旧revision 1の台帳 [kaq-audit-clf-bill01](#audit-kaq-audit-clf-bill01) は過去版証拠として保持し、現行revision 2のPASSとは別扱いにした。旧版の記録だけで現行版をPASS扱いしていない。

## 未確認・変更

- 未確認ID: 0件。次回監査予定だけの記載は完了数に含めていない。
- 公開main tree、翻訳、旧revisionアーカイブ、監査台帳、教材ソースは編集していない。本ファイルは統合証跡のみ。

## 埋め込み実施台帳（問題別根拠・判定）

以下は、統合文書だけで追跡できるように、実際に実読した実施台帳の問題別判定欄を埋め込んだものです。各見出しは文書内アンカーであり、対象ID、AWS公式URL、判定（PASSまたは台帳記載の判定）を保持します。外部ファイル参照だけを完了根拠にはしていません。

+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf-01-05" ></a>
### [kaq-audit-clf-01-05.md](#audit-kaq-audit-clf-01-05)

対象台帳: 本文埋め込み（この見出しのアンカー）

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



<a id="audit-kaq-audit-clf-06" ></a>
### [kaq-audit-clf-06.md](#audit-kaq-audit-clf-06)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象: public/courses/clf-c02/mock-2026-11.json、revision 2、clf-c02-practice-06、main 527ca33b
- AWS日本語公式: https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/with-s3-example.html 、 https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html 。S3作成通知からLambdaを起動し、通知重複が発生し得ることを確認。


<a id="audit-kaq-audit-clf-07-11" ></a>
### [kaq-audit-clf-07-11.md](#audit-kaq-audit-clf-07-11)

対象台帳: 本文埋め込み（この見出しのアンカー）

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



<a id="audit-kaq-audit-clf-bill01" ></a>
### [kaq-audit-clf-bill01.md](#audit-kaq-audit-clf-bill01)

対象台帳: 本文埋め込み（この見出しのアンカー）

## ID別判定

### `clf-c02-bill01-001`（Cost Explorerの過去実績分析）

正答B。請求実績あり・過去3か月・月次・サービス別比較という条件にCost Explorerが一致する。Pricing Calculatorは未稼働構成の試算、Budgetsは監視、Billing payment methodsは支払手段であり不適合。正本のreason/conceptと一次資料に一致。

| locale | 判定 |
|---|---|
| en/de/es/fr/it/ko/pt/zh-CN/zh-TW | PASS — historical billing、past 3 months、monthly/service comparison、Calculator/Budgets/payment methodsとの差を保持 |

### `clf-c02-bill01-002`（Compute Savings Plansの横断適用）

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



<a id="audit-kaq-audit-clf-concept01" ></a>
### [kaq-audit-clf-concept01.md](#audit-kaq-audit-clf-concept01)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-concept01-002`〜`clf-c02-concept01-006`（正本と各翻訳の revision=1）
- 各ID・各言語について、ファイルから prompt、choices の全4選択肢と各 explanation、`learning.reason`、`learning.concept` を個別に出力して実読した。したがって以下のPASSは配列長・キー存在だけの構造検査ではなく、意味の対応を読んだ結果である。
- 002（固定費から変動費・従量課金）: [クラウドコンピューティングの6つの利点](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)。固定費を変動費に置き換え、消費した分だけ支払う説明と一致。
- 003（rightsizing）: [正しいリソースタイプ、サイズ、数を選択](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/cost06.html)。測定した利用状況に応じてリソースの種類・サイズ・数を選ぶ内容と一致。
- 004（replatform）: [移行戦略について](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)。既存アプリを大きく作り直さず、RDS等のマネージドサービスへ移すリプラットフォームの説明と一致。
- 005（wave/dependency planning）: [アプリケーションポートフォリオ評価ガイド](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/application-portfolio-assessment-guide/)。日本語PDFのウェーブ計画（依存関係グループ、アプリケーション/インフラ/依存関係の完全なビュー）の記載と一致。
- 006（BYOL）: [License Managerでのライセンスタイプの変換](https://docs.aws.amazon.com/ja_jp/license-manager/latest/userguide/license-conversion.html)。AWS提供ライセンスとBYOLの切替、および既存権利・条件の確認内容と一致。
- `clf-c02-concept01-002`: PASS。正答は「大きな初期投資を避け、使用量に応じた変動費を払う」。誤答解説も固定請求、資産所有、最大需要の固定契約との違いを説明し、reason/conceptとも整合。
- `clf-c02-concept01-003`: PASS。正答はRightsizing。数週間のCPU/メモリ余裕と応答時間目標から小さい構成を選ぶ問題で、予約割引・冗長化・BYOLとの違いも正しい。
- `clf-c02-concept01-004`: PASS。正答はReplatform。MySQLエンジンとアプリを概ね維持しつつRDSへ移して運用負荷を下げる設定で、Rehost/Refactorとの差も正しい。
- `clf-c02-concept01-005`: PASS。正答は依存関係/通信要件を把握し、同時移行または一時接続を計画すること。単純な名前順・低利用率順・部門希望日のみとの対比も正しい。
- `clf-c02-concept01-006`: PASS。正答はBYOL。既存ライセンスの持込条件を満たす前提で、license-included、Organizations統合請求、容量予約との責務差も正しい。
凡例: `PASS` は正本のprompt、全選択肢と各解説、reason、conceptの意味が対象言語で対応。全45件を個別実読した。
### clf-c02-concept01-002（固定費→変動費）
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
| en | PASS | 契約/ハードウェア条件を満たす既存権利をBYOL、license-included等との差一致 |
| de | PASS | bestehende NutzungsrechteとBYOL条件、license-includedとの差一致 |
| es | PASS | licencias existentes elegiblesをBYOL、全解説一致 |
| fr | PASS | licences existantes admissiblesをBYOL、全解説一致 |
| it | PASS | licenze esistenti idoneeをBYOL、全解説一致 |
| ko | PASS | 기존 라이선스/조건をBYOL、ライセンス込みとの差一致 |
| pt | PASS | licenças existentes elegíveisをBYOL、全解説一致 |
| zh-CN | PASS | 符合条件的现有许可证をBYOL、含许可证との差一致 |
| zh-TW | PASS | 符合條件的既有授權をBYOL、含授權との差一致 |


<a id="audit-kaq-audit-clf-next" ></a>
### [kaq-audit-clf-next.md](#audit-kaq-audit-clf-next)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-concept01-007`〜`clf-c02-concept01-011`（正本・翻訳とも revision=1）
- 5問×9言語=45件。未読・欠落はなく、下表のPASSは意味対応まで確認した判定。
- 007（Region選定）: [AWSクラウド基盤の構築](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/establishing-your-cloud-foundation-on-aws/get-started-cloud-services.html)。データ所在要件と必要サービスのリージョン提供状況を候補条件にする設問と一致。地理距離だけで決めない点も整合。
- 008（RPO/RTO）: [可用性と復旧目標](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html)。RTOは中断から復旧までの許容時間、RPOは許容データ損失を表すという定義と一致。
- 009（不要データのライフサイクル）: [データ管理—持続可能性の柱](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/sustainability-pillar/data.html)。データ分類、ライフサイクル移行、不要データ削除でストレージ資源を減らす内容と一致。
- 010（復旧テスト）: [REL09-BP04 データの定期的な復旧](https://docs.aws.amazon.com/ja_jp/wellarchitected/2023-10-03/framework/rel_backing_up_data_periodic_recovery_testing_data.html)。復旧テストでRTO/RPOを検証する内容と一致。
- 011（アジリティ）: [クラウドコンピューティングの6つの利点](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)。新しいITリソースを数週間でなく数分で使える「速度と俊敏性の向上」と一致。Elasticityとは区別される。
- `clf-c02-concept01-007`: PASS。正答C,E。日本の承認リージョンというデータ所在地条件と、必要サービスのリージョン提供状況を確認する。IAMパスワード長、CloudFront近接だけ、最安値だけという誤答解説も正しい。
- `clf-c02-concept01-008`: PASS。正答C（RPO）。15分は許容データ損失、2時間はRTOであり、SLA・平均復旧時間との区別も正しい。
- `clf-c02-concept01-009`: PASS。正答B。保持義務のある業務記録と短命の一時ファイルを分け、一時ファイルだけライフサイクル削除する。持続可能性のreason/conceptと一致。
- `clf-c02-concept01-010`: PASS。正答D。隔離環境で復元し、データ可読性・アプリ動作・復旧時間を確認する。バックアップジョブ成功だけでは復旧可能性を証明しないという説明も正しい。
- `clf-c02-concept01-011`: PASS。正答A（アジリティの向上）。設備発注から実験開始までの時間短縮であり、需要に応じた容量増減（Elasticity）とは異なる。
### clf-c02-concept01-007（C,E: データ所在地＋サービス提供状況）
| en | PASS | Region data-location、required-service availability、5選択肢解説、reason/concept一致 |
| de | PASS | Datenspeicherort、Serviceverfügbarkeit、5選択肢解説、learning一致 |
| es | PASS | ubicación de datos、disponibilidad de servicio、全解説一致 |
| fr | PASS | emplacement des données、service disponible、全解説一致 |
| it | PASS | posizione dati、servizio disponibile、全解説一致 |
| ko | PASS | 데이터 위치、필요 서비스 제공 여부、全解説一致 |
| pt | PASS | local de armazenamento、serviço necessário、全解説一致 |
| zh-CN | PASS | 数据存放位置、所需服务可用性、全解説一致 |
| zh-TW | PASS | 資料存放位置、所需服務供應情況、全解説一致 |
### clf-c02-concept01-008（C: RPO）
| en | PASS | 15-minute recoverable data point=RPO、2-hour resume=RTO、全解説一致 |
| de | PASS | 15分の復旧可能データ時点=RPO、2時間=RTO、全解説一致 |
| es | PASS | punto de recuperación=RPO、reanudar 2時間=RTO、全解説一致 |
| fr | PASS | données récupérables=RPO、temps de reprise=RTO、全解説一致 |
| it | PASS | punto dati recuperabile=RPO、ripresa servizio=RTO、全解説一致 |
| ko | PASS | 복구 데이터 시점=RPO、서비스 재개 시간=RTO、全解説一致 |
| pt | PASS | ponto recuperável=RPO、retomada=RTO、全解説一致 |
| zh-CN | PASS | 可恢复数据时间点=RPO、恢复运行时间=RTO、全解説一致 |
| zh-TW | PASS | 可還原資料時間點=RPO、恢復運作時間=RTO、全解説一致 |
### clf-c02-concept01-009（B: 分類＋一時ファイルのライフサイクル削除）
| en | PASS | retention classification、temporary-only lifecycle delete、sustainability reason/concept一致 |
| de | PASS | Aufbewahrung分類、一時データのみ削除、全解説一致 |
| es | PASS | requisitos de conservación別分類、solo temporales削除、全解説一致 |
| fr | PASS | conservation別分類、données temporaires削除、全解説一致 |
| it | PASS | requisiti di conservazione別分類、dati temporanei削除、全解説一致 |
| ko | PASS | 보존 요구별 분류、임시 데이터만 자동 삭제、全解説一致 |
| pt | PASS | requisitos de retenção別分類、temporários削除、全解説一致 |
| zh-CN | PASS | 按保留要求分类、临时数据自动删除、全解説一致 |
| zh-TW | PASS | 依保存要求區分、暫存資料自動刪除、全解説一致 |
### clf-c02-concept01-010（D: 隔離環境での復元テスト）
| en | PASS | isolated restore、readable data、app behavior、recovery time、全解説一致 |
| de | PASS | isolierte復元、可読性/アプリ/時間、全解説一致 |
| es | PASS | entorno aislado、contenido/app/tiempo、全解説一致 |
| fr | PASS | environnement isolé、contenu/app/durée、全解説一致 |
| it | PASS | ambiente isolato、dati/app/tempo、全解説一致 |
| ko | PASS | 격리 환경、데이터/앱/복구 시간、全解説一致 |
| pt | PASS | ambiente isolado、dados/app/tempo、全解説一致 |
| zh-CN | PASS | 隔离环境、数据可读/应用运行/恢复时间、全解説一致 |
| zh-TW | PASS | 隔離環境、資料可讀/應用程式/復原時間、全解説一致 |
### clf-c02-concept01-011（A: アジリティ）
| en | PASS | planning-to-experiment speed=agility、elasticityとの対比、全解説一致 |
| de | PASS | Planung→Experiment短縮=Agilität、Elastizitätとの差、全解説一致 |
| es | PASS | planificación→experimentación=agilidad、elasticidadとの差、全解説一致 |
| fr | PASS | planification→expérimentation=agilité、élasticitéとの差、全解説一致 |
| it | PASS | pianificazione→sperimentazione=agilità、elasticitàとの差、全解説一致 |
| ko | PASS | 기획→실험 시간=민첩성、탄력성과の差、全解説一致 |
| pt | PASS | planejamento→experimentação=agilidade、elasticidadeとの差、全解説一致 |
| zh-CN | PASS | 规划→实验时间=敏捷性、弹性との差、全解説一致 |
| zh-TW | PASS | 規劃→實驗時間=敏捷性、彈性との差、全解説一致 |
- 対象45件はすべて意味PASS。本文、全選択肢、正答、各解説、learning.reason/conceptに修正候補なし。


+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf-next5" ></a>
### [kaq-audit-clf-next5.md](#audit-kaq-audit-clf-next5)

対象台帳: 本文埋め込み（この見出しのアンカー）

1. `clf-c02-concept01-012`（index 25）
2. `clf-c02-concept01-agent-001`（index 26）
3. `clf-c02-concept01-agent-002`（index 27）
4. `clf-c02-concept01-agent-003`（index 28）
5. `clf-c02-sec01-001`（index 29）
正本と en/de/es/fr/it/ko/pt/zh-CN/zh-TW の各対象5問を、IDごとに `jq` で `prompt`、choices全件のtext/explanation、`correct`、`learning.reason`、`learning.concept`まで出力し、主体・条件・正答理由を個別に読んで比較した。構造・件数一致だけでPASSとはしていない。5問×9翻訳=45件を読了。
- 012（CAF Launch）: [クラウドトランスフォーメーションジャーニー](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html)。Launchは本番パイロットで段階的なビジネス価値を実証し、Scaleは実証済みの価値を拡大する。
- agent-001（運用上の優秀性）: [運用上の優秀性の柱](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/operational-excellence.html)。運用、変更、自動化、継続的改善を扱う柱であり、設問の小さく戻しやすい変更・振り返りと一致。
- agent-002（CAF人員）: [人員のパースペクティブ](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/people-perspective.html)。人材能力、組織変革、スキル、協力・関与を扱う。
- agent-003（規模の経済）: [クラウドコンピューティングの6つの利点](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)。利用を集約したクラウド事業者の規模の経済と低い変動費を説明する。
- sec01-001（KMS）: [AWS Key Management Service](https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/overview.html)。暗号化キーの作成・管理・キーアクセス制御を提供する。
- `clf-c02-concept01-012`: PASS、正答C（Launch）。Envision/Alignは既了、Scaleはパイロット後であり、正本の4選択肢解説・reason/conceptとAWS CAFが一致。
- `clf-c02-concept01-agent-001`: PASS、正答C（運用上の優秀性）。小さく戻しやすい変更、異常後の振り返り・手順改善を扱い、他3柱との差も正しい。
- `clf-c02-concept01-agent-002`: PASS、正答B（人材）。役割理解、研修、組織協力はCAF人員の観点であり、他のPlatform/Security/Governanceとの差も正しい。
- `clf-c02-concept01-agent-003`: PASS、正答D（規模の経済）。需要集約で単位コストを下げる効果であり、固定資本支出、垂直スケーリング、移行方式との差も正しい。
- `clf-c02-sec01-001`: PASS、正答B（AWS KMS）。カスタマーマネージドキー作成と暗号化/復号の主体制御をKMSで行う。Secrets Manager、ACM、Artifactとの差も正しい。
### clf-c02-concept01-012（C / Launch）
| en | PASS | production pilot→Launch、Scaleは後、全choices/explanations/reason/concept一致 |
| de | PASS | Produktionspilot→Launch、拡大は後、全フィールド一致 |
| es | PASS | piloto en producción→Launch、Scaleの順序、全フィールド一致 |
| fr | PASS | pilote en production→Launch、Scaleとの差、全フィールド一致 |
| it | PASS | pilota in produzione→Launch、全フィールド一致 |
| ko | PASS | 프로덕션 파일럿→Launch、Scaleとの差、全フィールド一致 |
| pt | PASS | piloto em produção→Launch、全フィールド一致 |
| zh-CN | PASS | 生产试点→Launch、扩大为Scaleは後、全フィールド一致 |
| zh-TW | PASS | 正式環境試點→Launch、Scaleは後、全フィールド一致 |
### clf-c02-concept01-agent-001（C / 運用上の優秀性）
| en | PASS | small/reversible changes、rollback、continual improvement、全フィールド一致 |
| de | PASS | kleine rückgängig machbare変更、運用改善、全フィールド一致 |
| es | PASS | cambios pequeños/reversibles、Excelencia operativa、全フィールド一致 |
| fr | PASS | changements annulables、Excellence opérationnelle、全フィールド一致 |
| it | PASS | modifiche reversibili、Eccellenza operativa、全フィールド一致 |
| ko | PASS | 작고 되돌리기 쉬운 변경、운영 우수성、全フィールド一致 |
| pt | PASS | mudanças reversíveis、Excelência operacional、全フィールド一致 |
| zh-CN | PASS | 小步可回退变更、卓越运营、全フィールド一致 |
| zh-TW | PASS | 小幅可復原變更、卓越營運、全フィールド一致 |
### clf-c02-concept01-agent-002（B / 人材）
| en | PASS | roles/training/collaboration→People、全フィールド一致 |
| de | PASS | Rollen/Schulungen/Zusammenarbeit→Personal、全フィールド一致 |
| es | PASS | roles/formación/colaboración→Personal、全フィールド一致 |
| fr | PASS | rôles/formations/collaboration→Personnes、全フィールド一致 |
| it | PASS | ruoli/formazione/collaborazione→Persone、全フィールド一致 |
| ko | PASS | 역할/교육/협력→인력、全フィールド一致 |
| pt | PASS | papéis/treinamento/colaboração→Pessoas、全フィールド一致 |
| zh-CN | PASS | 角色/培训/协作→人员、全フィールド一致 |
| zh-TW | PASS | 職責/訓練/協作→人員、全フィールド一致 |
### clf-c02-concept01-agent-003（D / 規模の経済）
| en | PASS | aggregated demand→lower unit cost、economies of scale、全フィールド一致 |
| de | PASS | gebündelte Nachfrage→Skaleneffekte、全フィールド一致 |
| es | PASS | demanda agregada→economías de escala、全フィールド一致 |
| fr | PASS | demande agrégée→économies d’échelle、全フィールド一致 |
| it | PASS | domanda aggregata→economie di scala、全フィールド一致 |
| ko | PASS | 수요 통합→규모의 경제、全フィールド一致 |
| pt | PASS | demanda agregada→economias de escala、全フィールド一致 |
| zh-CN | PASS | 汇总需求→规模经济、全フィールド一致 |
| zh-TW | PASS | 彙整需求→規模經濟、全フィールド一致 |
### clf-c02-sec01-001（B / AWS KMS）
| en | PASS | customer-managed key、encrypt/decrypt principals、KMSと他サービスの差、全フィールド一致 |
| de | PASS | kundenseitig verwalteter Schlüssel、Berechtigungen、全フィールド一致 |
| es | PASS | clave administrada por cliente、entidades principales、全フィールド一致 |
| fr | PASS | clé gérée par le client、principals、全フィールド一致 |
| it | PASS | chiave gestita dal cliente、autorizzazioni、全フィールド一致 |
| ko | PASS | 고객 관리형 키、키 사용 권한、全フィールド一致 |
| pt | PASS | chave gerenciada pelo cliente、permissões、全フィールド一致 |
| zh-CN | PASS | 客户管理型密钥、主体权限、全フィールド一致 |
| zh-TW | PASS | 客戶管理金鑰、主體存取權、全フィールド一致 |
- 対象5問×9翻訳=45件はすべて意味PASS。正本の本文・全選択肢・正答・解説・learningと各翻訳に修正候補なし。


<a id="audit-kaq-audit-clf-sec02-06" ></a>
### [kaq-audit-clf-sec02-06.md](#audit-kaq-audit-clf-sec02-06)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 正本配列 index 30〜34 の実配列順5問: `clf-c02-sec01-002`〜`clf-c02-sec01-006`。全revision=1。
正本＋9言語について、IDごとに `prompt`、choices全件のtext/explanation、`correct`、`learning.reason`、`learning.concept`をjqで出力し、全フィールドを個別実読した。構造一致だけでPASSとはしていない。5問×9言語=45件を確認。
- sec01-002: [Secrets Managerのローテーション](https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/rotating-secrets.html)。シークレットとDB/サービスの認証情報を更新する自動ローテーション。
- sec01-003: [最小特権アクセス許可](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/getting-started-reduce-permissions.html)。タスクに必要な権限だけを付与する原則。
- sec01-004: [Amazon EC2のIAMロール](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html)。EC2アプリケーションに一時アクセスキーID/セッショントークンを提供するロール。
- sec01-005: [セキュリティグループ](https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/vpc-security-groups.html)。インスタンス/ENIに適用されるstatefulな通信制御と応答トラフィック。
- sec01-006: [伝送中の暗号化](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/security-pillar/sec_protect_data_transit_encrypt.html)、[保管中の暗号化](https://docs.aws.amazon.com/ja_jp/wellarchitected/2024-06-27/framework/sec_protect_data_rest_encrypt.html)。TLS/HTTPSと保存先の暗号化を別々に適用する設問と一致。
- `clf-c02-sec01-002`: PASS、正答D。Secrets Managerで資格情報を保管し取得権限を限定、対応DBの自動ローテーションを設定する。CloudTrail/KMS/ECRとの差も正しい。
- `clf-c02-sec01-003`: PASS、正答C。対象prefix下のGetObjectだけを許可し、不要なprefix・Put/Deleteを許可しない。最小権限の説明と一致。
- `clf-c02-sec01-004`: PASS、正答A。必要操作だけのIAMロールをinstance profileでEC2へ関連付け、短期認証情報を利用する。長期キー共有との対比も正しい。
- `clf-c02-sec01-005`: PASS、正答B。EC2のENIへsecurity groupを適用し、statefulな応答許可を得る。NACLのsubnet単位・statelessとの差も正しい。
- `clf-c02-sec01-006`: PASS、正答A,D。HTTPS/TLSで転送中、保存先の暗号化で保管中を保護する。MFA、監査ログ、versioningとの区別も正しい。
### clf-c02-sec01-002（D / Secrets Manager）
| en | PASS | runtime retrieval、source/image secret除外、supported DB rotation、全解説一致 |
| de | PASS | Laufzeit取得、コード/image除外、自動Rotation、全解説一致 |
| es | PASS | recuperación en ejecución、rotation automática、全解説一致 |
| fr | PASS | récupération runtime、rotation、全解説一致 |
| it | PASS | recupero runtime、rotazione、全解説一致 |
| ko | PASS | 런타임 검색、소스/image除外、자동 로테이션、全解説一致 |
| pt | PASS | recuperação runtime、alternância/rotação、全解説一致 |
| zh-CN | PASS | 运行时检索、自动轮换、全解説一致 |
| zh-TW | PASS | 執行時擷取、自動輪替、全解説一致 |
### clf-c02-sec01-003（C / prefix下GetObjectのみ）
| en | PASS | target prefix、GetObject only、不要なPut/Delete除外、全解説一致 |
| de | PASS | Zielpräfix、nur GetObject、全解説一致 |
| es | PASS | prefijo objetivo、solo GetObject、全解説一致 |
| fr | PASS | préfixe ciblé、GetObjectのみ、全解説一致 |
| it | PASS | prefisso target、solo GetObject、全解説一致 |
| ko | PASS | 대상 prefix、GetObject만、全解説一致 |
| pt | PASS | prefix especificado、somente GetObject、全解説一致 |
| zh-CN | PASS | 指定前缀、仅GetObject、全解説一致 |
| zh-TW | PASS | 指定前綴、僅GetObject、全解説一致 |
### clf-c02-sec01-004（A / EC2 instance profile IAM role）
| en | PASS | instance profile、temporary credentials、no long-term keys、全解説一致 |
| de | PASS | Instance-Profil、temporäre credentials、全解説一致 |
| es | PASS | perfil de instancia、credenciales temporales、全解説一致 |
| fr | PASS | profil d’instance、credentials temporaires、全解説一致 |
| it | PASS | profilo istanza、credenziali temporanee、全解説一致 |
| ko | PASS | 인스턴스 프로파일、임시 자격 증명、全解説一致 |
| pt | PASS | perfil de instância、credenciais temporárias、全解説一致 |
| zh-CN | PASS | 实例配置文件、临时凭证、全解説一致 |
| zh-TW | PASS | 執行個體設定檔、臨時憑證、全解説一致 |
### clf-c02-sec01-005（B / security group）
| en | PASS | per-instance inbound、stateful response、NACL statelessとの差、全解説一致 |
| de | PASS | Instance inbound、zustandsbehaftet、NACLとの差、全解説一致 |
| es | PASS | reglas por instancia、con estado、全解説一致 |
| fr | PASS | règles par instance、stateful、全解説一致 |
| it | PASS | regole per istanza、stateful、全解説一致 |
| ko | PASS | 인스턴스별 inbound、상태 저장、全解説一致 |
| pt | PASS | regras por instância、stateful、全解説一致 |
| zh-CN | PASS | 实例入站、状态性响应、全解説一致 |
| zh-TW | PASS | 執行個體傳入、狀態性回應、全解説一致 |
### clf-c02-sec01-006（A,D / TLS＋保存時暗号化）
| en | PASS | HTTPS/TLS in transit、storage encryption at rest、A,D、全解説一致 |
| de | PASS | HTTPS/TLS転送、保存時暗号化、A,D、全解説一致 |
| es | PASS | HTTPS/TLS tránsito、cifrado en reposo、A,D、全解説一致 |
| fr | PASS | HTTPS/TLS transit、chiffrement au repos、A,D、全解説一致 |
| it | PASS | HTTPS/TLS transito、crittografia at rest、A,D、全解説一致 |
| ko | PASS | HTTPS/TLS 전송、저장 시 암호화、A,D、全解説一致 |
| pt | PASS | HTTPS/TLS trânsito、criptografia em repouso、A,D、全解説一致 |
| zh-CN | PASS | HTTPS/TLS 传输、静态存储加密、A,D、全解説一致 |
| zh-TW | PASS | HTTPS/TLS 傳輸、靜態儲存加密、A,D、全解説一致 |
- 対象5問×9翻訳=45件はすべて意味PASS。本文、全選択肢、正答、解説、learning.reason/conceptに修正候補なし。


<a id="audit-kaq-audit-clf-sec07-agent002" ></a>
### [kaq-audit-clf-sec07-agent002.md](#audit-kaq-audit-clf-sec07-agent002)

対象台帳: 本文埋め込み（この見出しのアンカー）

  - `clf-c02-sec01-007`
  - `clf-c02-sec01-008`
  - `clf-c02-sec01-009`
  - `clf-c02-sec01-agent-001`
  - `clf-c02-sec01-agent-002`
正本＋en/de/es/fr/it/ko/pt/zh-CN/zh-TWについて、IDごとにprompt、choices全件のtext/explanation、correct、learning.reason、learning.conceptを出力し、全フィールドを個別実読した。構造一致だけでPASSとはしていない。5問×9言語=45件を確認。
- sec01-007: [AWSアカウントのルートユーザー](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_root-user.html)。スタンドアロンアカウントのルートメールアドレス変更など、ルート限定タスクを確認。
- sec01-008: [サービスコントロールポリシー（SCP）](https://docs.aws.amazon.com/ja_jp/organizations/latest/userguide/orgs_manage_policies_scps.html)。メンバーアカウントのIAM主体に対する最大権限の上限であり、SCP自体は権限を付与しない。
- sec01-009: [AWS Systems Manager Session Manager](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/session-manager.html)。IAM認可でマネージドノードへ接続し、SSH受信ポート/踏み台なしでセッションを開始する。
- agent-001: [IAM MFA](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_credentials_mfa.html)。パスワードに加え、所有要素等の別要素でサインインを保護する。
- agent-002: [AWS Artifact](https://docs.aws.amazon.com/ja_jp/artifact/latest/ug/what-is-aws-artifact.html)。AWSコンプライアンスレポート・契約文書へのセルフサービスアクセスを提供する。
- `clf-c02-sec01-007`: PASS、正答D。単独アカウントのルートユーザー主要メールアドレス変更はルート認証が必要。通常のS3/CloudWatch/技術連絡先更新との差も正しい。
- `clf-c02-sec01-008`: PASS、正答A。開発OUへSCPを適用して最大権限を制限し、個別IAMポリシーは別途必要。Config/Budgetsとの差も正しい。
- `clf-c02-sec01-009`: PASS、正答B。Session ManagerでIAM認可の対話セッションを提供し、SSH受信ポートと踏み台を不要にする。Agent/接続要件の補足も正しい。
- `clf-c02-sec01-agent-001`: PASS、正答B。パスワード以外の所有要素を要求するMFAが適切。パスワード長、セッション時間、CloudTrailとの差も正しい。
- `clf-c02-sec01-agent-002`: PASS、正答C。AWS ArtifactはAWSのコンプライアンス報告書・契約文書の取得サービス。GuardDuty/Config/Inspectorとの差も正しい。
### clf-c02-sec01-007（D / root主要メールアドレス）
| en | PASS | standalone account、root primary email、routine tasksとの差、全フィールド一致 |
| de | PASS | eigenständiges Konto、Root-E-Mail、全フィールド一致 |
| es | PASS | cuenta independiente、correo raíz、全フィールド一致 |
| fr | PASS | compte autonome、e-mail root、全フィールド一致 |
| it | PASS | account indipendente、email root、全フィールド一致 |
| ko | PASS | 독립 계정、루트 이메일、全フィールド一致 |
| pt | PASS | conta independente、e-mail root、全フィールド一致 |
| zh-CN | PASS | 独立账户、根用户主要邮箱、全フィールド一致 |
| zh-TW | PASS | 獨立帳戶、根使用者主要電子郵件、全フィールド一致 |
### clf-c02-sec01-008（A / OUへのSCP）
| en | PASS | OU SCP、maximum permissions、SCP does not grant permissions、全フィールド一致 |
| de | PASS | Entwicklungs-OU、Berechtigungsobergrenze、全フィールド一致 |
| es | PASS | OU de desarrollo、máximo権限、全フィールド一致 |
| fr | PASS | OU de développement、limite maximale、全フィールド一致 |
| it | PASS | OU sviluppo、limite massimale、全フィールド一致 |
| ko | PASS | 개발 OU、권한 상한、SCPは付与しない、全フィールド一致 |
| pt | PASS | OU desenvolvimento、limite máximo、全フィールド一致 |
| zh-CN | PASS | 开发OU、权限上限、SCP不授予权限、全フィールド一致 |
| zh-TW | PASS | 開發OU、權限上限、SCP不授予權限、全フィールド一致 |
### clf-c02-sec01-009（B / Session Manager）
| en | PASS | IAM interactive shell、no inbound SSH/bastion、agent/connectivity補足、全フィールド一致 |
| de | PASS | IAM Session、SSHなし、Agent補足、全フィールド一致 |
| es | PASS | sesión IAM、sin SSH/bastion、全フィールド一致 |
| fr | PASS | session IAM、sans port SSH/bastion、全フィールド一致 |
| it | PASS | session IAM、senza SSH/bastion、全フィールド一致 |
| ko | PASS | IAM 셸、SSH 포트/배스천なし、全フィールド一致 |
| pt | PASS | sessão IAM、sem SSH/bastion、全フィールド一致 |
| zh-CN | PASS | IAM授权shell、无SSH入站/堡垒机、全フィールド一致 |
| zh-TW | PASS | IAM授權shell、無SSH輸入/堡壘主機、全フィールド一致 |
### clf-c02-sec01-agent-001（B / MFA）
| en | PASS | password plus authenticator、MFA、全フィールド一致 |
| de | PASS | Passwort plus Authentifikator、MFA、全フィールド一致 |
| es | PASS | contraseña plus dispositivo、MFA、全フィールド一致 |
| fr | PASS | mot de passe plus appareil、MFA、全フィールド一致 |
| it | PASS | password plus autenticatore、MFA、全フィールド一致 |
| ko | PASS | 암호 plus 인증기、MFA、全フィールド一致 |
| pt | PASS | senha plus autenticador、MFA、全フィールド一致 |
| zh-CN | PASS | 密码 plus 验证器、MFA、全フィールド一致 |
| zh-TW | PASS | 密碼 plus 驗證器、MFA、全フィールド一致 |
### clf-c02-sec01-agent-002（C / Artifact）
| en | PASS | AWS compliance reports/contracts、Artifact、Configとの目的差、全フィールド一致 |
| de | PASS | Compliance-Berichte/Verträge、Artifact、全フィールド一致 |
| es | PASS | informes de conformidad/documentos、Artifact、全フィールド一致 |
| fr | PASS | rapports de conformité/documents、Artifact、全フィールド一致 |
| it | PASS | report/documenti di conformità、Artifact、全フィールド一致 |
| ko | PASS | 규정 준수 보고서/계약 문서、Artifact、全フィールド一致 |
| pt | PASS | relatórios/documentos de conformidade、Artifact、全フィールド一致 |
| zh-CN | PASS | 合规报告/合同文件、Artifact、全フィールド一致 |
| zh-TW | PASS | 合規報告/合約文件、Artifact、全フィールド一致 |
- 対象5問×9翻訳=45件はすべて意味PASS。本文、全選択肢、正答、各解説、learning.reason/conceptに修正候補なし。


<a id="audit-kaq-audit-clf239-bill-next5" ></a>
### [kaq-audit-clf239-bill-next5.md](#audit-kaq-audit-clf239-bill-next5)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-bill02-003` | A | 10日程度で台数・時間が変動しSpot中断不可、長期契約・AZ容量予約不要という条件にオンデマンドを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-spot-instances.html ; https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/ec2-instance-launch-parameters.html | PASS |
| `clf-c02-bill02-004` | D | 特定AZで1年間同じ構成を使い、割引と起動容量確保を一方式で満たす条件にゾーンRIを選ぶ意味が一致。Savings Plans、リージョンRI、ODCRとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/savingsplans.pdf ; https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/ec2-fleet-on-demand-capacity-reservations.html | PASS |
| `clf-c02-bill02-005` | B | 第三者監視製品を比較し、有償製品をAWS調達・購読・請求で扱う条件にAWS Marketplaceを選ぶ意味が一致。Artifact/Support/Cost Explorerとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/marketplace/latest/buyerguide/using-aws-marketplace-as-a-subscriber.html ; https://docs.aws.amazon.com/ja_jp/marketplace/latest/buyerguide/buyer-managing-subscriptions.html | PASS |
| `clf-c02-bill02-006` | C | 技術サポート契約なしでも、請求書明細を公開掲示板に出さずAWSへ問い合わせる条件にSupport Centerのアカウントと請求ケースを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/awssupport/latest/user/case-example.html ; https://docs.aws.amazon.com/ja_jp/awssupport/latest/user/support-ug.pdf | PASS |
| `clf-c02-bill02-007` | D | 現行Freeプランが無料期間満了またはクレジット消化の早い方で終了する条件の意味が10言語で一致。 | https://docs.aws.amazon.com/ja_jp/awsaccountbilling/latest/aboutv2/free-tier.html ; https://aws.amazon.com/jp/free/free-tier-faqs/ | PASS |



<a id="audit-kaq-audit-clf239-concept02-005-009" ></a>
### [kaq-audit-clf239-concept02-005-009.md](#audit-kaq-audit-clf239-concept02-005-009)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-concept02-005`〜`clf-c02-concept02-009`
| clf-c02-concept02-005 | A | 復旧時間目標を変えず、コストと復旧時間を評価して要件を満たす候補から選ぶ内容。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html （復旧目標RPO/RTOに応じて戦略を定義・評価） | PASS |
| clf-c02-concept02-006 | B | 未使用・依存なし・承認済み・履歴保存済みのアプリをAWSへ持ち込まず廃止するため、Retireが一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html （7R、Retireは廃止/アーカイブするアプリの戦略、不要な保守・ホスティングコストを排除） | PASS |
| clf-c02-concept02-007 | C | 本番相当規模を必要期間だけ構築し検証後に解放する、クラウドのオンデマンド性を活用する内容。10言語で全項目を確認。 | https://aws.amazon.com/jp/blogs/news/cloud-cost-estimation-compared-with-onpremise/ （L256–L261: 使用予定サービスから見積り、複数条件を比較できる料金見積り/Migration Evaluator）。補足: https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/pricing-calculator.html | PASS |
| clf-c02-concept02-008 | D | セッションを個別サーバーのメモリから共有ストアへ移し、任意のサーバーが次の要求を処理できるステートレス設計。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel_mitigate_interaction_failure_stateless.html （状態をオフロードし、サーバーをいつでも置換可能。セッションデータのオフロード先も提示） | PASS |
| clf-c02-concept02-009 | B | 別リージョンで完全な縮小コピーを常時稼働し、障害時にスケールアップする方式はWarm standby。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html （完全に機能する縮小版を常時稼働し、復旧時にスケールアップ）。 | PASS |
本範囲の直後の配列上の未読は `clf-c02-concept02-010` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-concept02-010-agent004" ></a>
### [kaq-audit-clf239-concept02-010-agent004.md](#audit-kaq-audit-clf239-concept02-010-agent004)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-concept02-010`, `clf-c02-concept02-agent-001`〜`004`
| clf-c02-concept02-010 | C | 注文に不要な推薦機能の障害時は推薦部分を省略し注文というコア機能を継続する、グレースフルデグラデーションの内容。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel_mitigate_interaction_failure_graceful_degradation.html （依存関係障害時もコア機能を許容範囲で実行し、局所障害の影響を最小化） | PASS |
| clf-c02-concept02-agent-001 | C | データ量・需要変化に対しベンチマークで保存/計算リソースを再選択し処理時間目標を満たす中心課題はPerformance Efficiency。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/performance-efficiency.html （クラウドリソースを効率利用し性能要件を満たし、需要変化・技術進歩に適応） | PASS |
| clf-c02-concept02-agent-002 | B | 投資価値・リスク・コンプライアンスの継続的な測定/統制はAWS CAF Governance perspective。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/governance-perspective.html （組織利益を最大化し、変革のリスクを最小化するガバナンスの視点） | PASS |
| clf-c02-concept02-agent-003 | D | 単一プロセスを注文/通知へ分割し管理サービス上で再設計する大幅な変更はRefactor/Re-architect。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html （7RのRefactor/Re-architectを含む移行戦略） | PASS |
| clf-c02-concept02-agent-004 | B | OSパッチ・ハードウェア交換・バックアップ基盤保守をAWSへ移し、開発者を製品価値へ集中させる「差別化されない重労働の移管」。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/appstream-well-architected-framework/performance-efficiency.html （高度な技術をマネージドサービスへ委託し、製品開発へ集中） | PASS |
本範囲の直後の配列上の未読は `clf-c02-concept02-agent-005` 以降。未確認の後続問題は完了扱いにしていない。


+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-concept02-agent005-sec003" ></a>
### [kaq-audit-clf239-concept02-agent005-sec003.md](#audit-kaq-audit-clf239-concept02-agent005-sec003)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-concept02-agent-005`, `clf-c02-concept02-agent-006`, `clf-c02-sec02-core-001`, `clf-c02-sec02-core-002`, `clf-c02-sec02-core-003`
| clf-c02-concept02-agent-005 | C | 大きな変更の前後など節目でWell-Architectedレビューを反復し、改善項目を追跡する内容。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/2024-06-27/framework/wellarchitected-framework-2024-06-27.pdf （大幅な変更時にレビュー、レビュー継続で回答更新・改善）。補足: https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/userguide/tutorial.html | PASS |
| clf-c02-concept02-agent-006 | B | 月間総量ではなく「配信視聴時間あたりのコンピューティング資源」で業務価値単位の効率を測る内容。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/sustainability-pillar/wellarchitected-sustainability-pillar.pdf （Resources provisioned per unit of work = リソース/ビジネス成果、コンピューティングKPI例） | PASS |
| clf-c02-sec02-core-001 | C | 一般顧客の自己登録・パスワード再設定・サインイン後トークン発行はCognito User Pool。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/cognito-user-pools.html （アプリ利用者のサインアップ/ユーザープロファイル）。https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/authentication.html （認証成功後JWT発行） | PASS |
| clf-c02-sec02-core-002 | D | 他顧客と共有しない単一テナントHSM、組織が暗号ユーザー/鍵を管理し標準暗号ライブラリから利用する要件はAWS CloudHSM。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/cloudhsm/latest/userguide/introduction.html （L5, L12–L13, L18–L27: HSM暗号処理、シングルテナント、ユーザー/鍵を自組織管理、PKCS#11/JCE等） | PASS |
| clf-c02-sec02-core-003 | B | 機密でない固定URLを環境別パスへ保存しIAMで読み取り分離する要件はSystems Manager Parameter Store。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/systems-manager-parameter-store.html （L7–L9, L13–L15, L35–L54, L88–L96: 静的設定/endpoint URL、階層、IAM統合） | PASS |
本範囲の直後の配列上の未読は `clf-c02-sec02-core-004` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-next5f" ></a>
### [kaq-audit-clf239-next5f.md](#audit-kaq-audit-clf239-next5f)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-bill02-008` | B,E | EC2からインターネットへのデータ転送量と、配信ファイルを置くEBSのプロビジョニング容量を選ぶ複数選択。単一AZ・CDN/Direct Connectなしという除外条件と誤答解説も一致。 | https://docs.aws.amazon.com/ja_jp/pricing-calculator/latest/userguide/aws-pc.pdf （EBS容量とEC2データ転送見積り） | PASS |
| `clf-c02-concept03-core-001` | B | 欧州で動的APIを処理するため欧州AWSリージョンへ同じ環境を展開する意味が一致。AZ追加、エッジキャッシュ、DNS変更との差異も一致。 | https://docs.aws.amazon.com/ja_jp/global-infrastructure/latest/regions/aws-regions.html | PASS |
| `clf-c02-concept03-core-002` | D | 監視設定と適用手順をバージョン管理されたコードで管理し、レビュー後に反復実行するIaCの意味が一致。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/framework.html ; https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel08.html | PASS |
| `clf-c02-concept03-core-003` | C | 変更を個別検証可能な単位へ分割し、各変更の切り戻し方法を用意して影響と原因切り分けを抑える意味が一致。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel08.html | PASS |
| `clf-c02-concept03-core-004` | A | 独立リクエスト処理で同等サーバーを複数台にして容量を増やし、1台停止後も受付継続する水平スケール/冗長化の意味が一致。 | https://docs.aws.amazon.com/ja_jp/autoscaling/ec2/userguide/auto-scaling-groups.html ; https://docs.aws.amazon.com/ja_jp/autoscaling/ec2/userguide/as-dg.pdf | PASS |



<a id="audit-kaq-audit-clf239-next5g" ></a>
### [kaq-audit-clf239-next5g.md](#audit-kaq-audit-clf239-next5g)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-concept03-core-005` | B,E | 障害後の事後分析で関係者・時系列・利用者影響・寄与要因を整理し、アラーム/手順ごとに担当と期限を追跡する複数選択。個人責任化や分析打切りとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/operational-excellence-pillar/learn-share-and-improve.html ; https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/operational-excellence-pillar/prepare.html | PASS |
| `clf-c02-concept03-core-006` | D | 本番影響を避け、演習環境で両チームが検知・連絡・引継ぎ・復旧確認を通しで練習する意味が一致。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/operational-excellence-pillar/prepare.html ; https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel-08.html | PASS |
| `clf-c02-concept03-core-007` | B | 切替前に業務検証、継続判断期限、切り戻し条件と担当を決める意味が一致。データコピー完了だけで完了扱いにしない点も一致。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel-08.html ; https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/operational-excellence-pillar/operational-excellence.html | PASS |
| `clf-c02-concept03-core-008` | C | 原本復元可能性を保ちながら可逆圧縮を試し、保持容量・転送量・処理時間を比較する意味が一致。抽出・最小サイズのみ・複製との差異も一致。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/sustainability-pillar/data.html ; https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/sustainability-pillar/wellarchitected-sustainability-pillar.pdf | PASS |
| `clf-c02-concept03-agent-001` | B | 複数開発チーム向けに拡張可能な共通クラウド基盤と提供手段を整えるAWS CAFのプラットフォーム・パースペクティブを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/platform-perspective.html ; https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html | PASS |



<a id="audit-kaq-audit-clf239-next5h" ></a>
### [kaq-audit-clf239-next5h.md](#audit-kaq-audit-clf239-next5h)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-concept03-agent-002` | C | データとワークロードの機密性・完全性・可用性を組織横断で満たすCAFのSecurityパースペクティブを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/security-perspective.html | PASS |
| `clf-c02-concept03-agent-003` | A | 事業成果と将来の目標像を明確化するCAF変革段階Envisionを選ぶ意味が一致。 | https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html | PASS |
| `clf-c02-concept03-agent-004` | D | 合意した目標像の次に能力不足、部門間依存、関係者懸念を洗い出して優先順位付けするAlignを選ぶ意味が一致。 | https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html | PASS |
| `clf-c02-concept03-agent-005` | C | 本番パイロットで価値実証・運用確立後、対象部門と価値を望む規模へ拡張するScaleを選ぶ意味が一致。 | https://docs.aws.amazon.com/pdfs/whitepapers/latest/overview-aws-cloud-adoption-framework/overview-aws-cloud-adoption-framework.pdf | PASS |
| `clf-c02-concept03-agent-006` | B | 既存仮想化基盤を同じ仮想化プラットフォームのクラウドへ移し運用方法を維持する7RのRelocateを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html | PASS |



<a id="audit-kaq-audit-clf239-next5i" ></a>
### [kaq-audit-clf239-next5i.md](#audit-kaq-audit-clf239-next5i)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-concept03-agent-007` | D | 依存基幹システム移行まで現行環境で稼働継続する7RのRetainを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html | PASS |
| `clf-c02-concept03-agent-008` | A | 自社経費精算パッケージを同等SaaSへ契約ごと切り替え、サーバー運用をやめる7RのRepurchaseを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html | PASS |
| `clf-c02-sec03-core-001` | D | 外部IDプロバイダー連携済み利用者へ長期キーなしで短期AWS認証情報を発行するCognito IDプールを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/getting-started-with-identity-pools.html ; https://docs.aws.amazon.com/ja_jp/cognito/latest/developerguide/getting-credentials.html | PASS |
| `clf-c02-sec03-core-002` | B,E | Aでは顧客管理キーとキーポリシー管理、BではAWS所有キーを選ぶ複数選択。AWS所有/管理キーとカスタマーマネージドキーの管理境界を含め10言語で一致。 | https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/concepts.html ; https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/key-policy-services.html | PASS |
| `clf-c02-sec03-core-003` | A | アカウントレベルでS3 Block Public Accessを有効化し、バケットごとの設定漏れを防ぐ意味が一致。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/configuring-block-public-access-account.html ; https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/access-control-block-public-access.html | PASS |



<a id="audit-kaq-audit-clf239-next5j" ></a>
### [kaq-audit-clf239-next5j.md](#audit-kaq-audit-clf239-next5j)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-sec03-core-004` | C | NACLは低い番号から評価し最初に一致したルールを適用するため、100番許可が110番拒否より先に適用される意味が一致。 | https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/nacl-rules.html | PASS |
| `clf-c02-sec03-agent-001` | B | 日常業務でルートを使わず、個人を監査で区別できるフェデレーション認証＋職務IAMロールを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/introduction_identity-management.html ; https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/root-user-best-practices.html | PASS |
| `clf-c02-sec03-agent-002` | C | 同一操作への適用ポリシーに明示的拒否がある場合、許可より拒否が優先される意味が一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/introduction_access-management.html | PASS |
| `clf-c02-sec03-agent-003` | D | 組織全体のAWS契約を受諾・管理するAWS Artifact Agreements画面を選ぶ意味が一致。SOC報告書のReports画面との区別も一致。 | https://docs.aws.amazon.com/ja_jp/artifact/latest/ug/managing-agreements.html ; https://docs.aws.amazon.com/ja_jp/artifact/latest/ug/accept-org-agreement.html | PASS |
| `clf-c02-sec03-agent-005` | B | 別アカウントのロールへ特定プレフィックスのS3読み取りを許可するには、バケット所有者のリソースベースのバケットポリシーを使う意味が一致。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/bucket-policies.html ; https://docs.aws.amazon.com/AmazonS3/latest/user-guide/access-control-overview.html | PASS |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-next5k" ></a>
### [kaq-audit-clf239-next5k.md](#audit-kaq-audit-clf239-next5k)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-sec03-agent-007` | A | JSON文法・AWSポリシー文法・ベストプラクティスの警告を作成途中に確認するIAM Access Analyzerポリシー検証を選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-policy-validation.html | PASS |
| `clf-c02-sec03-agent-008` | D | S3オブジェクトのAPI読み取り・書き込みを追跡するCloudTrailデータイベントを両方記録する意味が一致。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html | PASS |
| `clf-c02-sec03-agent-009` | C | 外部CA証明書はCA側で更新し、ACM既存証明書へ再インポートして関連付けとARNを維持する意味が一致。 | https://docs.aws.amazon.com/ja_jp/acm/latest/userguide/import-certificate.html ; https://docs.aws.amazon.com/ja_jp/acm/latest/userguide/import-reimport.html | PASS |
| `clf-c02-sec03-agent-013` | D | Organizations内でアカウントを階層分類し分類単位に統制ポリシーを適用するOUを選ぶ意味が一致。 | https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous_best_practices.html | PASS |
| `clf-c02-sec03-agent-015` | A,C | ルートメールを維持しつつ、SecurityとBillingの代替連絡先をそれぞれ設定する複数選択。 | https://docs.aws.amazon.com/ja_jp/accounts/latest/reference/manage-acct-update-contact-alternate.html | PASS |



<a id="audit-kaq-audit-clf239-next5l" ></a>
### [kaq-audit-clf239-next5l.md](#audit-kaq-audit-clf239-next5l)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-sec03-core-005` | C | 一般的Web脅威向けのAWS Managed RulesルールグループをWAF Web ACLへ追加する意味が一致。 | https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/waf-using-managed-rule-groups.html | PASS |
| `clf-c02-sec03-core-006` | B | Organizationsでメンバーアカウントのルートアクセスを一元管理し、ルート認証情報を削除する意味が一致。 | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-enable-root-access.html | PASS |
| `clf-c02-sec03-core-007` | D | KMSキーの自動ローテーション後も旧キーマテリアルをKMSが自動選択して既存暗号文を復号する意味が一致。 | https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html | PASS |
| `clf-c02-sec03-core-008` | A | 既存オンプレミスADへ認証要求をリダイレクトしユーザー複製を行わないAD Connectorを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/directoryservice/latest/admin-guide/directory_ad_connector.html | PASS |
| `clf-c02-sec03-core-009` | C | バージョンIDなし削除で作られた最新削除マーカーをそのバージョンID指定で削除し、直前バージョンを現行化する意味が一致。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/ManagingDelMarkers.html | PASS |



<a id="audit-kaq-audit-clf239-next5m" ></a>
### [kaq-audit-clf239-next5m.md](#audit-kaq-audit-clf239-next5m)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-sec03-core-010` | B | AWSサービスが引き受け、サービス自身が所有・管理するサービスリンクロールを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_roles_create-service-linked-role.html | PASS |
| `clf-c02-tech03-core-001` | B | 既存Sparkジョブを維持しつつ分散処理基盤管理を減らすAmazon EMRを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/emr/latest/ManagementGuide/emr-mgmt.pdf | PASS |
| `clf-c02-tech03-core-002` | C | Redshiftへ接続してブラウザー共有・切替可能な業務ダッシュボードを公開するQuickSightを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/quick/latest/userguide/supported-data-sources.html ; https://docs.aws.amazon.com/ja_jp/quick/latest/userguide/creating-a-dashboard.html | PASS |
| `clf-c02-tech03-core-003` | D | 文書を索引化し単語検索と関連度順検索を行うOpenSearch Serviceを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/opensearch-service/latest/developerguide/indexing.html ; https://docs.aws.amazon.com/ja_jp/opensearch-service/latest/developerguide/searching.html | PASS |
| `clf-c02-tech03-core-004` | A | 会話から予約/変更のインテントを判定し不足時間をスロットプロンプトで尋ねるAmazon Lexを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/lexv2/latest/dg/add-intents.html ; https://docs.aws.amazon.com/ja_jp/lexv2/latest/dg/intent-slots.html | PASS |



<a id="audit-kaq-audit-clf239-next5n" ></a>
### [kaq-audit-clf239-next5n.md](#audit-kaq-audit-clf239-next5n)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-tech03-core-005` | C | 日本語本文をAmazon Pollyへ渡して読み上げ音声を合成する意味が一致。 | https://docs.aws.amazon.com/ja_jp/polly/latest/dg/how-text-to-speech-works.html | PASS |
| `clf-c02-tech03-core-006` | D | テキストレビューをAmazon Comprehendの感情検出で肯定/否定/中立等に分類する意味が一致。 | https://docs.aws.amazon.com/ja_jp/comprehend/latest/dg/how-sentiment.html | PASS |
| `clf-c02-tech03-core-007` | B | MQTT・機器別証明書認証・ルール連携をAWS IoT Coreへ委ねる意味が一致。 | https://docs.aws.amazon.com/ja_jp/iot/latest/developerguide/protocols.html ; https://docs.aws.amazon.com/ja_jp/iot/latest/developerguide/iot-authorization.html | PASS |
| `clf-c02-tech03-agent-001` | B | 友人関係や共通活動など多段の関係を中心に扱うマネージドグラフDBとしてNeptuneを選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/neptune/latest/userguide/graph-get-started.html | PASS |
| `clf-c02-tech03-agent-002` | D | 既存MongoDB APIを保ちつつDBサーバー運用を減らすAmazon DocumentDB互換機能を選ぶ意味が一致。 | https://docs.aws.amazon.com/ja_jp/documentdb/latest/devguide/ ; https://docs.aws.amazon.com/ja_jp/documentdb/latest/devguide/compatibility.html | PASS |



<a id="audit-kaq-audit-clf239-next5o" ></a>
### [kaq-audit-clf239-next5o.md](#audit-kaq-audit-clf239-next5o)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 175 / `clf-c02-tech03-agent-003` | C | [Lightsail インスタンス](https://docs.aws.amazon.com/ja_jp/lightsail/latest/userguide/amazon-lightsail-faq-instances.html) はLightsailをVPSとして説明し、プラン（バンドル）がRAM、vCPU、SSD、無料データ転送枠をまとめて提供すると説明する。OSログイン可能な単一VPSと簡易月額プランという条件を支持する。 | PASS |
| 176 / `clf-c02-tech03-agent-004` | A | [AWS Site-to-Site VPNの仕組み](https://docs.aws.amazon.com/ja_jp/vpn/latest/s2svpn/how_it_works.html) は、カスタマーゲートウェイデバイスとAWS側の仮想プライベートゲートウェイ等の間に安全なトンネルを確立する構成を説明する。工場ルーターからVPCへ暗号化トンネルで接続する条件を支持する。 | PASS |
| 177 / `clf-c02-tech03-agent-005` | D | [Amazon ECRプライベートリポジトリ](https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/Repositories.html) はDocker/OCIイメージを保持し、Docker CLI等でイメージをpush/pullできるプライベートリポジトリを説明する。CIからpushし、別環境のECSがタグでpullする条件を支持する。 | PASS |
| 178 / `clf-c02-tech03-agent-006` | B | [AWS Batchのコンポーネント](https://docs.aws.amazon.com/ja_jp/batch/latest/userguide/batch_components.html) はコンテナ化されたジョブをジョブキューからコンピューティング環境へスケジュールする仕組みを説明する。[ジョブキュー作成](https://docs.aws.amazon.com/ja_jp/batch/latest/userguide/create-job-queue.html) はキュー優先度と計算環境の関連付けを説明する。大量・長時間のコンテナバッチを管理実行する条件を支持する。 | PASS |
| 179 / `clf-c02-tech03-agent-009` | C | [AWS PrivateLinkを使用してVPCをサービスに接続する](https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/endpoint-services-overview.html) は、VPC間・アカウント間のサービスへのプライベート接続、サービス側のエンドポイントサービス、利用側のインターフェイスVPCエンドポイントを説明し、インターネットゲートウェイ等を不要とする。APIだけを利用側VPCへ公開する条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5p" ></a>
### [kaq-audit-clf239-next5p.md](#audit-kaq-audit-clf239-next5p)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 180 / `clf-c02-tech03-agent-011` | D | [S3オブジェクトのライフサイクル管理](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) は、ライフサイクル設定ルールで同じオブジェクトを低コストのストレージクラスへ移行できることを説明する。90日後に参照頻度が下がる監査ログを同じバケット・キーで移行する条件を支持する。 | PASS |
| 181 / `clf-c02-tech03-agent-012` | A | [Amazon Aurora DBクラスター](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html) は、複数AZにまたがるクラスターボリュームと、そのボリュームを共有するライター・リーダーDBインスタンスを説明する。PostgreSQL互換のマネージドRDBという条件を支持する。 | PASS |
| 182 / `clf-c02-tech03-agent-013` | B | [Elastic Beanstalkでの環境モニタリング](https://docs.aws.amazon.com/ja_jp/elasticbeanstalk/latest/dg/environments-health.html) と[基本ヘルスレポート](https://docs.aws.amazon.com/ja_jp/elasticbeanstalk/latest/dg/using-features.healthstatus.html) は、コードをデプロイする環境、ロードバランサーを含むリソース構成、ヘルス状態の追跡を説明する。コードのアップロード後に初期配備とヘルス監視をマネージドに任せる条件を支持する。 | PASS |
| 183 / `clf-c02-tech03-agent-014` | C | [AWS Application Migration Serviceを使用したオンプレミスVMのEC2移行](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/patterns/migrate-an-on-premises-vm-to-amazon-ec2-by-using-aws-application-migration-service.html) は、ソースサーバーを複製し、テスト準備完了後にテスト起動し、カットオーバーする移行手順を説明する。物理・仮想サーバー全体を大きく変更せずEC2へ移す条件を支持する。 | PASS |
| 184 / `clf-c02-tech03-core-008` | C | [CodePipelineパイプライン構造](https://docs.aws.amazon.com/ja_jp/codepipeline/latest/userguide/reference-pipeline-structure.html) は、ソースコードの構築・テスト・デプロイを自動化するCI/CDパイプラインと、各アクションの実行順を説明する。変更を契機に各工程を実行し、承認後にステージングへ配備する条件を支持する。 | PASS |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-next5q" ></a>
### [kaq-audit-clf239-next5q.md](#audit-kaq-audit-clf239-next5q)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 185 / `clf-c02-tech03-core-009` | D | [AWS Service Catalogテンプレートの制限](https://docs.aws.amazon.com/ja_jp/servicecatalog/latest/adminguide/catalogs_constraints_template-constraints.html) は、ポートフォリオ内の製品にテンプレート制約を適用できることを説明する。承認済み製品の一覧から払い出し、利用者が元テンプレートを変更できない構成を支持する。 | PASS |
| 186 / `clf-c02-tech03-core-010` | B | [AWS Elastic Disaster Recoveryの開始方法](https://docs.aws.amazon.com/ja_jp/drs/latest/userguide/getting-started.html) は、ソースサーバーへReplication Agentを導入し、ステージング領域へブロックレベルで継続複製し、ドリル・復旧インスタンスを起動する流れを説明する。平時の低コストな復旧側資源と、障害時のEC2復旧という条件を支持する。 | PASS |
| 187 / `clf-c02-tech03-core-011` | A | [Amazon EBSボリュームの特徴と利点](https://docs.aws.amazon.com/ja_jp/ebs/latest/userguide/EBSFeatures.html) は、スナップショットから新しいEBSボリュームを作成でき、別AZへ移動できることを説明する。[スナップショットを使用したEBSボリュームの置き換え](https://docs.aws.amazon.com/ja_jp/ebs/latest/userguide/ebs-restoring-volume.html) は、対象インスタンスと同じAZに新ボリュームを作成してアタッチする手順を示す。 | PASS |
| 188 / `clf-c02-bill03-core-001` | B | [AWSサポートプラン](https://docs.aws.amazon.com/ja_jp/awssupport/latest/user/aws-support-plans.html) は、Business Support+についてAWSエキスパートへの24時間365日アクセスを説明する。TAMや高度な運用支援を求めない要件に対する最小の現行プランとして正答を支持する。 | PASS |
| 189 / `clf-c02-bill03-core-002` | D | [AWS Healthダッシュボードでのアカウントイベント表示](https://docs.aws.amazon.com/ja_jp/health/latest/ug/aws-health-account-views.html) は、アカウントに影響する予定変更を表示し、イベント詳細で影響を受けるリソースの一覧を確認できることを説明する。リージョン全体の公開稼働状況ではなく、アカウント固有の対象リソースを最初に確認する条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5r" ></a>
### [kaq-audit-clf239-next5r.md](#audit-kaq-audit-clf239-next5r)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 190 / `clf-c02-bill03-core-003` | A | [AWSパートナーの検出](https://docs.aws.amazon.com/ja_jp/partner-central/latest/sales-guide/partner-discovery.html) は、AWSパートナーを検索し、業界の焦点や専門知識の分野を確認して接続できることを説明する。移行専門性と業種で候補を複数比較する条件を支持する。 | PASS |
| 191 / `clf-c02-bill03-core-004` | C | [AWS Cost Categoriesの整理](https://docs.aws.amazon.com/ja_jp/awsaccountbilling/latest/aboutv2/manage-cost-categories.html) は、Account IDを含む条件でコストを分類し、Cost Explorerや請求明細で利用できることを説明する。アカウント移動やタグ変更なしで自社区分へ集約する条件を支持する。 | PASS |
| 192 / `clf-c02-bill03-core-005` | D | [Savings Plansのタイプ](https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/plan-types.html) は、EC2 Instance Savings Plansが同一リージョン・インスタンスファミリー内でサイズやOS変更に適用できること、Compute Savings Plansの適用範囲がより広いことを説明する。設問の変更可能性と種類ごとの割引上限比較を支持する。 | PASS |
| 193 / `clf-c02-bill03-core-006` | A, C | [Amazon S3料金](https://aws.amazon.com/ja/s3/pricing/) と[S3ストレージクラス](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/storage-class-intro.html) は、S3 Standard-IAの保存料金だけでなくデータ取り出し料金が発生し、最低保存期間が30日であることを説明する。翌日から複数回読む短期データでは、取り出し料金と早期削除・最低保存期間の条件を比較すべきである。 | PASS |
| 194 / `clf-c02-bill03-core-007` | A | [EC2オンデマンドキャパシティ予約](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html) は、特定AZで任意の期間のEC2コンピューティング容量を予約できることを説明する。3日間・指定AZ・割引より容量確保優先という条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5s" ></a>
### [kaq-audit-clf239-next5s.md](#audit-kaq-audit-clf239-next5s)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 195 / `clf-c02-bill03-core-008` | B | [Cost Explorerで予測する](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/ce-forecast.html) と[Cost Explorerグラフ](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/ce-chart.html) は、蓄積した利用履歴から将来のコストを予測し、グラフで表示する機能を説明する。固定予算や独自モデルを必要としない今後3か月の費用確認を支持する。 | PASS |
| 196 / `clf-c02-concept04-core-001` | D | [CloudWatchのサービスレベル目標](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html) は、SLIを指定対象のパフォーマンスメトリクスとし、Availabilityを成功応答数÷総リクエスト数で算出する。サーバー空き容量ではなく申込成功率を直接評価する指標という条件を支持する。 | PASS |
| 197 / `clf-c02-concept04-core-002` | A, C | [REL01-BP06](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/reliability-pillar/rel_manage_service_limits_suff_buffer_limits.html) は、フェイルオーバー時の交換リソースがクォータ内に収まるよう余裕を維持し、必要に応じてクォータ引き上げを申請することを説明する。[REL01-BP02](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/reliability-pillar/rel_manage_service_limits_limits_considered.html) はアカウント・リージョン間でクォータを管理することを示す。復旧リージョンのクォータ確認・引き上げと、事前の容量余裕確保を支持する。 | PASS |
| 198 / `clf-c02-concept04-core-003` | B | [Amazon ECSカナリアデプロイ](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/canary-deployment.html) は、問題時の影響を抑えるため小規模なトラフィック割合から始め、新版を検証してから増やすカナリア手法を説明する。旧版を稼働させたまま少数利用者へ新版を出す条件を支持する。 | PASS |
| 199 / `clf-c02-concept04-core-004` | C | [AWS Elastic Disaster Recoveryでのフェイルバック](https://docs.aws.amazon.com/ja_jp/drs/latest/userguide/monitoring-recovery-instances.html) は、フェイルバック前にFailback Clientで逆方向のデータ複製を行い、復旧インスタンスがReadyであることを確認してから完了操作を行う流れを説明する。受注データを失わず元環境へ戻すため、切り替え前にデータ同期を完了する条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5t" ></a>
### [kaq-audit-clf239-next5t.md](#audit-kaq-audit-clf239-next5t)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 200 / `clf-c02-concept04-core-005` | A | [変更操作をべき等にする](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel_prevent_interaction_failure_idempotent.html) は、同じ一意識別子・冪等性トークンで重複リクエストを処理しても変更操作を繰り返さない設計を説明する。応答喪失後の再試行で在庫を二重確保しない条件を支持する。 | PASS |
| 201 / `clf-c02-concept04-core-006` | D | [SUS03-BP04 デバイスや機器への影響を最適化する](https://docs.aws.amazon.com/ja_jp/wellarchitected/2023-10-03/framework/sus_sus_software_a5.html) は、利用者のデバイスのライフサイクルと交換の影響を理解し、デバイスのアップグレード必要性を最小化するソフトウェアパターンを説明する。旧端末で必要機能・応答目標を満たし買い替えを抑える方針を支持する。 | PASS |
| 202 / `clf-c02-concept04-core-007` | B | [REL13-BP01 復旧目標の定義](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel_planning_for_recovery_objective_defined_recovery.html) はRPOを最後に復旧可能なデータ時点からの許容時間として定義する。別リージョンへの非同期コピー完了前に主環境を失った場合、その時点までの更新は復旧先に存在せず失われ得るという条件を支持する。 | PASS |
| 203 / `clf-c02-concept04-core-008` | B, E | [OPS05 本番サポート性の確立](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/ops05.html) は、定型的な活動を記録したランブックと、問題解決を導くプレイブックを使い分けることを説明する。[OPS07-BP03](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/ops_ready_to_support_use_runbooks.html) はランブックを手順実行に使い、[REL12-BP01](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel12-bp01.html) は障害調査にプレイブックを使うことを示す。証明書期限確認はランブック、原因不明の遅延調査はプレイブックという条件を支持する。 | PASS |
| 204 / `clf-c02-concept04-agent-001` | A | [AWS CAFのビジネスパースペクティブ](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/business-perspective.html) は戦略と成果、顧客価値やビジネス成果にクラウド投資を結び付ける観点を説明する。[基本的な機能](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html) はCAFの6パースペクティブを示す。顧客価値から製品ロードマップを定め、事業目標と技術施策を結び付ける条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5u" ></a>
### [kaq-audit-clf239-next5u.md](#audit-kaq-audit-clf239-next5u)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 205 / `clf-c02-concept04-agent-002` | C | [AWS CAFの基本的な機能](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html) は、オペレーションのパースペクティブがビジネスニーズを満たすレベルでクラウドサービスを継続提供する能力を扱うことを説明する。ITサービス管理とSREによる運用能力の整備という条件を支持する。 | PASS |
| 206 / `clf-c02-concept04-agent-003` | A | [AWS Cloud Financial ManagementのCloud Value Framework](https://docs.aws.amazon.com/solutions/cloud-financial-management-on-aws/) は、Staff Productivityをクラウドで不要になった作業の削減・排除によるFTE生産性として定義する。サーバー管理者1人あたりの管理VM数など、定量的な生産性指標という条件を支持する。 | PASS |
| 207 / `clf-c02-concept04-agent-005` | D | 同じ[Cloud Value Frameworkの公式資料](https://docs.aws.amazon.com/solutions/cloud-financial-management-on-aws/) は、Operational Resilienceを可用性・セキュリティ改善による価値と定義する。[AWSの移行メトリクス例](https://aws.amazon.com/blogs/aws-cloud-financial-management/managing-costs-during-large-scale-migrations/) は、重大アプリケーション可用性、計画外停止時間、検知・解決時間を例示する。障害の事業影響低減を測る運用レジリエンス指標という条件を支持する。 | PASS |
| 208 / `clf-c02-concept04-agent-006` | B | [Cloud Value Frameworkの公式資料](https://docs.aws.amazon.com/solutions/cloud-financial-management-on-aws/) は、Cost SavingsをTCOベースのクラウド移行効果と定義する。利用者数や取引量など事業規模の変化を考慮できる単位コスト（例: 1ユーザー・1トランザクションあたりのITインフラ費）で継続比較する条件を支持する。 | PASS |
| 209 / `clf-c02-concept04-agent-007` | C | [AWS規範ガイダンスの移行準備評価](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration/overview.html) は、MRAを現状のクラウド準備状況の把握、強み・ギャップの特定、次のアクションプラン策定に用いるプロセスとして説明する。[MRAの目標と成果](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/migration-readiness/targeted-business-outcomes.html) も準備状況とギャップを評価し、行動計画へつなげる流れを支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5v" ></a>
### [kaq-audit-clf239-next5v.md](#audit-kaq-audit-clf239-next5v)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 210 / `clf-c02-concept04-agent-009` | B | [SUS02-BP02 SLAを持続可能性の目標に合わせる](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/sus_sus_user_a3.html) と[需要に合わせた調整](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/sustainability-pillar/alignment-to-demand.html) は、業務上許容できるSLAに合わせてバッチ処理やスケジューリングでリソースのアイドルを減らす考え方を説明する。翌朝までに完了すればよい集計を即時応答用にせず、バッチ・スケジュール実行する条件を支持する。 | PASS |
| 211 / `clf-c02-concept04-agent-010` | D | [AWS移行ビジネスケースの詳細](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/application-portfolio-assessment-guide/detailed-business-case.html) は、現在のオンプレミス費用、新しいAWS費用、移行費用を含む複数年の事業計画を作成し、移行時期ごとの並列運用コストを反映することを説明する。18か月の移行中に旧設備とAWS環境を並行維持する費用を含める条件を支持する。 | PASS |
| 212 / `clf-c02-sec04-core-001` | B | [外部IdPからIAM Identity CenterへSCIMで自動プロビジョニング](https://docs.aws.amazon.com/ja_jp/singlesignon/latest/userguide/provision-automatically.html) は、外部IDプロバイダーからユーザー、グループ、メンバーシップを自動同期する仕組みを説明する。入社・異動時のAWS側手入力をなくす条件を支持する。 | PASS |
| 213 / `clf-c02-sec04-core-002` | C | [GuardDuty Malware Protection for S3](https://docs.aws.amazon.com/ja_jp/guardduty/latest/ug/gdu-malware-protection-s3.html) は、S3に新しくアップロードされたオブジェクトをスキャンし、マルウェアの可能性を検出する機能を説明する。[その機能と通知](https://docs.aws.amazon.com/ja_jp/guardduty/latest/ug/s3-malware-protection-capability.html) はスキャン完了をEventBridgeへ通知できることも示す。 | PASS |
| 214 / `clf-c02-sec04-core-003` | D | [Secrets Managerのリージョン間レプリケーション](https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/replicate-secrets.html) は、シークレットを別リージョンへレプリケートし、元のシークレット更新をレプリカへ自動反映できることを説明する。フェイルオーバー先で手動コピーせずに取得する条件を支持する。 | PASS |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-next5w" ></a>
### [kaq-audit-clf239-next5w.md](#audit-kaq-audit-clf239-next5w)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 215 / `clf-c02-sec04-core-004` | A | [IAM Roles Anywhere](https://docs.aws.amazon.com/ja_jp/iam/latest/UserGuide/id_credentials_temp.html) は、オンプレミスなどAWS外のワークロードがX.509証明書を使ってIAMロールの一時認証情報を取得できることを説明する。長期アクセスキーを保管せず、既存の信頼された認証局を使う条件を支持する。 | PASS |
| 216 / `clf-c02-sec04-core-005` | B | [IAM Access Analyzerの未使用アクセスアナライザー](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-create-unused.html) と[検出結果の仕組み](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-concepts.html) は、指定期間に使われていないIAMロールやサービス・アクションの最終アクセス情報を検査し、レビュー候補を検出することを説明する。 | PASS |
| 217 / `clf-c02-sec04a-agent-001` | C | [S3 Object Ownership](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/about-object-ownership.html) は「バケット所有者の強制」を設定するとバケット所有者が全オブジェクトを所有し、ACLが無効になり、ポリシーでアクセスを統制できることを説明する。 | PASS |
| 218 / `clf-c02-sec04a-agent-002` | D | [KMSキーポリシー](https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/key-policy-overview.html) は、同一アカウントでもキーポリシーがアカウントにIAM権限を委任していない場合、IAMロールのアイデンティティポリシーだけではKMSキーを使用できないことを説明する。明示的な許可・拒否がないという条件ではアクセスは許可されない。 | PASS |
| 219 / `clf-c02-sec04a-agent-003` | B | [キー削除をキャンセルする](https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/deleting-keys-cancelling-key-deletion.html) は、削除保留中であれば `CancelKeyDeletion` で削除をキャンセルし、その後キーを再有効化して復号に使用できることを説明する。 | PASS |



<a id="audit-kaq-audit-clf239-next5x" ></a>
### [kaq-audit-clf239-next5x.md](#audit-kaq-audit-clf239-next5x)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 220 / `clf-c02-sec04a-agent-004` | A | [CloudTrailログファイルの整合性検証](https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html) は、ログとダイジェストをS3へ配信し、ダイジェストのデジタル署名を使って配信後の変更を検証できることを説明する。 | PASS |
| 221 / `clf-c02-sec04b-agent-001` | C | [AWS Backupボールトロック](https://docs.aws.amazon.com/ja_jp/aws-backup/latest/devguide/vault-lock.html) は、コンプライアンスモードで最小保持期間を設定し、猶予期間後は変更できないことを説明する。バックアップジョブの保持期間をボールトの最低30日に合わせる必要がある条件を支持する。 | PASS |
| 222 / `clf-c02-sec04b-agent-002` | B | [AWS Configを使用した非準拠リソースの修復](https://docs.aws.amazon.com/ja_jp/config/latest/developerguide/remediation.html) は、Configルールの非準拠検出に対してSystems Manager Automationドキュメントを修復アクションとして実行できることを説明する。 | PASS |
| 223 / `clf-c02-sec04b-agent-003` | C | [IAMの一時セキュリティ認証情報](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_credentials_temp.html) は、一時認証情報に有効期限があり、期限切れ後は新しい一時認証情報を取得して使うことを説明する。保存済みセッションを再利用せず、正規の認証元からロールを再引受けして更新する条件を支持する。 | PASS |
| 224 / `clf-c02-sec04b-agent-004` | D | [Security Hubのクロスリージョン集約](https://docs.aws.amazon.com/ja_jp/securityhub/latest/userguide/security-hub-region-aggregation.html) は、ホームリージョンを指定し、リンクしたリージョンの検出結果をホームリージョンへ集約して一つのリージョンから管理できることを説明する。 | PASS |



<a id="audit-kaq-audit-clf239-next5y" ></a>
### [kaq-audit-clf239-next5y.md](#audit-kaq-audit-clf239-next5y)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 225 / `clf-c02-sec04c-agent-001` | A | [IAMエンティティのアクセス許可境界](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access_policies_boundaries.html) は、委任してロールを作成する場合にPermissions Boundaryで有効な権限の上限を設定できることを説明する。開発チームがどのアイデンティティポリシーを書いてもプラットフォームチームの範囲を超えず、他ロールへ影響しない条件を支持する。 | PASS |
| 226 / `clf-c02-sec04c-agent-002` | D | [Amazon Inspectorの検出結果タイプ](https://docs.aws.amazon.com/ja_jp/inspector/latest/user/findings-types.html) は、パッケージ脆弱性に加え、VPCエッジからEC2へのTCP/UDPネットワーク到達可能性の検出結果を説明する。 | PASS |
| 227 / `clf-c02-sec04c-agent-003` | B | [AWS WAFレートベースルールの集計](https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/waf-rule-statement-type-rate-based-aggregation-options.html) と[リクエストへのレート制限](https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/waf-rule-statement-type-rate-based-request-limiting.html) は、送信元IPなどのキーごとにリクエストを集計し、しきい値を超えたグループへレート制限・保護措置を適用できることを説明する。 | PASS |
| 228 / `clf-c02-sec04c-agent-004` | C | [ACMで証明書を発行する方法](https://docs.aws.amazon.com/ja_jp/acm/latest/userguide/service-options.html) は、AWS Private CAと統合してプライベートCA階層で内部向けプライベート証明書を発行できることを説明する。クライアントへ社内CAを信頼させるTLS要件を支持する。 | PASS |
| 229 / `clf-c02-sec04d-agent-001` | A, D | [AWS Shield Advancedの概要](https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/ddos-advanced-summary.html) は、Shield Advancedが対象リソースの標準AWS WAF料金をカバーすることを説明する。[Shield Response Teamサポート](https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/ddos-srt-support.html) は、DDoSイベント対応の専門支援にBusiness Support+またはEnterprise Supportが必要であることを示す。Enterprise Support契約でSRT支援と料金保護を得る条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next5z" ></a>
### [kaq-audit-clf239-next5z.md](#audit-kaq-audit-clf239-next5z)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 230 / `clf-c02-sec04d-agent-002` | B | [S3 Object Lock](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/object-lock.html) は、期限を定めず明示的に解除するまで個別オブジェクトバージョンを保護するLegal Holdを説明する。調査終了まで削除・上書きを防ぎ、権限者が解除する条件を支持する。 | PASS |
| 231 / `clf-c02-tech04-core-001` | C | [Amazon WorkSpacesとは](https://docs.aws.amazon.com/ja_jp/workspaces/latest/adminguide/amazon-workspaces.html) は、ユーザーにクラウドベースの永続的な仮想デスクトップをプロビジョニングするサービスを説明する。端末を変えても同じWindowsデスクトップ・アプリ設定を継続利用する条件を支持する。 | PASS |
| 232 / `clf-c02-tech04-core-002` | A | [Amazon Connectでコンタクトセンターを設定する](https://docs.aws.amazon.com/ja_jp/connect/latest/adminguide/amazon-connect-contact-centers.html) と[問い合わせ開始とフロー](https://docs.aws.amazon.com/ja_jp/connect/latest/adminguide/contact-initiation-methods.html) は、着信フロー、キュー、エージェントへのルーティングをマネージドに設定できることを説明する。 | PASS |
| 233 / `clf-c02-tech04-core-003` | D | [Amplify HostingのプルリクエストWebプレビュー](https://docs.aws.amazon.com/ja_jp/amplify/latest/userguide/pr-previews.html) は、Gitリポジトリに接続して継続デプロイを設定したアプリで、変更確認用のプレビューを提供できることを説明する。 | PASS |
| 234 / `clf-c02-tech04-core-004` | B | [AWS CodeBuild](https://docs.aws.amazon.com/ja_jp/codebuild/) は、フルマネージドな構築サービスとしてソースコードのコンパイル、ユニットテスト、デプロイ可能なアーティファクト生成を行うことを説明する。CI工程管理とは別のマネージドビルド環境という条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next6a" ></a>
### [kaq-audit-clf239-next6a.md](#audit-kaq-audit-clf239-next6a)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 235 / `clf-c02-tech04-core-005` | C | [AWS X-Rayの概念](https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html) は、トレースIDをダウンストリームへ伝達し、リクエストのレイテンシーと処理を追跡することを説明する。サービス間の経路と各区間の時間を追跡する要件を支持する。 | PASS |
| 236 / `clf-c02-tech04-core-006` | A | [IDEでのAmazon Q Developer](https://docs.aws.amazon.com/ja_jp/amazonq/latest/qdeveloper-ug/q-in-IDE.html) は、IDE内でコードの構築・生成・更新、質問への回答、コード補完など開発を支援する機能を説明する。AWS SDK利用の質問や編集中コードに合わせた補助という条件を支持する。 | PASS |
| 237 / `clf-c02-tech04a-agent-001` | B | [AWS Client VPN承認ルール](https://docs.aws.amazon.com/ja_jp/vpn/latest/clientvpn-admin/cvpn-working-rules.html) は、送信先CIDRとActive Directory等のアクセスグループIDを組み合わせ、特定グループのアクセス先を制限できることを説明する。経理グループだけ経理ネットワークへ許可する条件を支持する。 | PASS |
| 238 / `clf-c02-tech04a-agent-002` | C | [Network Load Balancer](https://docs.aws.amazon.com/ja_jp/elasticloadbalancing/latest/network/network-load-balancers.html) と[Elastic Load Balancingの仕組み](https://docs.aws.amazon.com/ja_jp/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html) は、TCPトラフィックをターゲットへ分散し、AZごとの静的IPアドレスを提供できることを説明する。非HTTP TCPサービスと取引先のIP許可リストという条件を支持する。 | PASS |
| 239 / `clf-c02-tech04a-agent-003` | D | [S3 Transfer Acceleration](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/transfer-acceleration.html) は、世界各地のクライアントから一つのS3汎用バケットへ長距離ファイル転送を高速化するバケット機能を説明する。保存先バケットを増やさず大容量ファイルの転送経路を改善する条件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next6b" ></a>
### [kaq-audit-clf239-next6b.md](#audit-kaq-audit-clf239-next6b)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 240 / `clf-c02-tech04a-agent-004` | A | [Route 53 VPC Resolver](https://docs.aws.amazon.com/ja_jp/Route53/latest/DeveloperGuide/resolver.html) は、Resolverエンドポイントと条件付き転送ルールにより、オンプレミスDNSからVPCのプライベートホストゾーンへDNSクエリを転送できることを説明する。VPC側にインバウンドエンドポイントを用意する条件を支持する。 | PASS |
| 241 / `clf-c02-tech04a-agent-005` | C | [EC2インスタンスストアボリュームのデータ永続性](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/instance-store-lifetime.html) は、インスタンスに物理的に直接接続されたインスタンスストアが別インスタンスへ引き継げず、停止・終了でデータが消えることを説明する。再生成可能な中間ファイルの一時領域という条件を支持する。 | PASS |
| 242 / `clf-c02-tech04a-agent-006` | D | [License Managerのセルフマネージドライセンスルール](https://docs.aws.amazon.com/ja_jp/license-manager/latest/userguide/license-rules.html) と[ライセンス設定の作成](https://docs.aws.amazon.com/ja_jp/license-manager/latest/userguide/create-license-configuration.html) は、使用数を追跡し、ソフト制限で警告またはハード制限でリソース使用・起動を妨げるルールを設定できることを説明する。 | PASS |
| 243 / `clf-c02-tech04a-agent-007` | B | [EFSファイルシステムの作成](https://docs.aws.amazon.com/ja_jp/efs/latest/ug/creating-using-create-fs.html) と[EFSライフサイクル管理](https://docs.aws.amazon.com/ja_jp/efs/latest/ug/efs-ug.pdf#page=195) は、IAからStandardへの移行を「初回アクセス時」に設定でき、アプリケーションのパスを変えずに自動移行できることを説明する。 | PASS |
| 244 / `clf-c02-tech04a-agent-008` | C | [SQS FIFOキューでのメッセージグループID](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html) と[FIFOキュー配信ロジック](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html) は、同じMessageGroupId内の順序を保ち、異なるグループは並行処理できることを説明する。注文IDごとにグループを分ける条件を支持する。 | PASS |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-next6c" ></a>
### [kaq-audit-clf239-next6c.md](#audit-kaq-audit-clf239-next6c)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 245 / `clf-c02-tech04b-agent-001` | B, E | [ECSタスク定義](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/create-task-definition.html) は、コンテナイメージ、CPU、メモリなど実行構成をタスク定義に記載することを説明する。サービス側のデプロイ設定と分け、イメージ指定とメモリ量をタスク定義に置く条件を支持する。 | PASS |
| 246 / `clf-c02-tech04b-agent-002` | B | [S3署名付きURL](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/using-presigned-url.html) は、バケットポリシーを変更せずに、時間制限付きでオブジェクトへアクセスさせる仕組みを説明する。AWSアカウントを持たない取引先への短時間共有を支持する。 | PASS |
| 247 / `clf-c02-tech04b-agent-003` | A | [DynamoDBオンデマンドキャパシティモード](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html) は、容量計画やプロビジョンドスループット設定なしにリクエスト量へ自動スケールし、使用量に応じて課金することを説明する。開始直後の不規則な負荷に適する。 | PASS |
| 248 / `clf-c02-tech04b-agent-004` | D | [AWS GlueのS3間ETL](https://docs.aws.amazon.com/ja_jp/glue/latest/dg/start-connecting.html) は、S3からS3への抽出・変換・ロードを実行でき、AWS GlueのサーバーレスETLエンジンでデータ変換を行えることを説明する。処理サーバーやクラスターを管理しない定期ETLを支持する。 | PASS |
| 249 / `clf-c02-tech04c-agent-001` | C, E | [SQS可視性タイムアウト](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) は、受信後の処理中メッセージを他コンシューマーから非表示にする時間を設定できることを説明する。[SQSデッドレターキュー](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) は、`maxReceiveCount` を超えた未処理メッセージを別キューへ移すことを説明する。 | PASS |



<a id="audit-kaq-audit-clf239-next6d" ></a>
### [kaq-audit-clf239-next6d.md](#audit-kaq-audit-clf239-next6d)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 250 / `clf-c02-tech04c-agent-002` | D | [Route 53 フェイルオーバーレコード](https://docs.aws.amazon.com/ja_jp/Route53/latest/DeveloperGuide/resource-record-sets-values-failover.html) はプライマリとセカンダリのフェイルオーバーレコードを作成し、ヘルスチェックで正常なエンドポイントのレコードを使用することを説明する。東京を通常利用し、異常時だけバージニアへ切り替える要件を支持する。 | PASS |
| 251 / `clf-c02-tech04c-agent-003` | B | [S3のリージョン間レプリケーション](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/replication.html) は、異なるAWSリージョンのバケット間でS3クロスリージョンレプリケーション（CRR）によりオブジェクトをコピーすることを説明する。設問の将来追加分を非同期に継続複製する選択肢を支持する。 | PASS |
| 252 / `clf-c02-tech04c-agent-004` | A | [AWS Systems Manager インベントリ](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/systems-manager-inventory.html) は、マネージドノードからソフトウェア、OSなどのメタデータを収集し、中央でインベントリを確認できることを説明する。 | PASS |
| 253 / `clf-c02-bill04-core-001` | B | [Amazon EC2 専有ホスト](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html) は、インスタンス配置の可視化・制御、ソケット／コア単位などのBYOLを提供する。物理ソケット単位のライセンス割り当てと特定ホスト配置の監査要件を支持する。 | PASS |
| 254 / `clf-c02-bill04-core-002` | D | [リザーブドインスタンスのタイプ](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/reserved-instances-types.html) は、Standardは交換不可で、Convertibleは期間内にインスタンスファミリー、タイプ、プラットフォーム、スコープ、テナンシー等の異なる属性を持つ別のConvertible RIへ交換可能と説明する。[Convertible RIの交換](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/ri-convertible-exchange.html) は、新しい予約が同等以上の価値である条件も説明する。 | PASS |



<a id="audit-kaq-audit-clf239-next6e" ></a>
### [kaq-audit-clf239-next6e.md](#audit-kaq-audit-clf239-next6e)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 255 / `clf-c02-bill04-core-003` | C | [S3ストレージクラスの理解と管理](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/storage-class-intro.html) は、S3 Intelligent-Tieringがアクセスパターンを監視してオブジェクトをアクセス階層間で自動移動し、データ取り出し料金が発生しないことを説明する。非同期アーカイブ階層を有効にしなければ、アーカイブの事前復元なしに即時アクセス階層を使う条件を支持する。 | PASS |
| 256 / `clf-c02-bill04-core-004` | A | [AWS予算アクションの設定](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/budgets-controls.html) は、しきい値超過時に特定のEC2を対象とするアクションを設定でき、手動承認後に実行する設定を説明する。[予算アクションの確認と承認](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/budgets-action-review.html) は、通知後に承認してアクションを実行する手順を示す。 | PASS |
| 257 / `clf-c02-bill04-core-005` | B | [AWSサポートプラン](https://docs.aws.amazon.com/ja_jp/awssupport/latest/user/aws-support-plans.html) は、Enterprise Supportが指定TAM割り当てを提供することを説明する。Business Support+は技術サポート、Unified Operationsは上位の運用支援であり、設問の「指定TAMを得られる最小プラン」はEnterprise Supportを支持する。 | PASS |
| 258 / `clf-c02-bill04-core-006` | D | [AWS生成されたタグの使用](https://docs.aws.amazon.com/ja_jp/awsaccountbilling/latest/aboutv2/aws-tags.html) は、AWS生成タグのキーが `aws:createdBy` で、対応リソースの作成者情報をコスト配分に利用できることを説明する。タグの有効化が必要で、ベストエフォート適用である点も確認した。 | PASS |
| 259 / `clf-c02-bill04-core-007` | C | [Private Marketplace](https://docs.aws.amazon.com/ja_jp/marketplace/latest/buyerguide/private-marketplace-current.html) は、組織内ユーザーが調達できるAWS Marketplace製品を承認済みカタログで制御し、AWSアカウント・OU単位のエクスペリエンスを管理できることを説明する。部門ごとに承認済み第三者製品だけを購入させる要件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next6f" ></a>
### [kaq-audit-clf239-next6f.md](#audit-kaq-audit-clf239-next6f)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 260 / `clf-c02-bill04-core-008` | A | [AWS脆弱性報告](https://aws.amazon.com/jp/security/vulnerability-reporting/) は、AWSリソースが不審な活動に使われている疑いがある場合、AWS不正利用フォームまたはTrust & Safety窓口へ報告するよう案内する。第三者リソースのなりすましサイトという条件に合う。 | PASS |
| 261 / `clf-c02-concept05-core-001` | B, E | [AWS SDKの再試行動作](https://docs.aws.amazon.com/ja_jp/sdkref/latest/guide/feature-retry-behavior.html) は、再試行対象を一時的・スロットリング等に分類し、バックオフとフルジッターで再試行の集中を避け、最大試行回数を設定できることを説明する。回復可能な一時失敗だけを間隔を空けて再試行し、全体期限内に回数・累計時間を制限する選択肢を支持する。 | PASS |
| 262 / `clf-c02-concept05-core-002` | C | [DynamoDBの読み取り整合性](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html) は、`ConsistentRead=true` の強い整合性の読み込みが、以前に成功した書き込みを反映した最新データを返すことを説明する。またGSIは結果整合性のみである。 | PASS |
| 263 / `clf-c02-concept05-core-003` | A | [Serverless Applications Lens](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/serverless-applications-lens/welcome.html) は、AWS Well-Architected Frameworkの共通原則を前提にサーバーレス固有のシナリオ・ベストプラクティスを扱う。[レンズカタログ](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/userguide/lens-catalog.html) も、サーバーレスアプリケーションレンズを公式レンズとして説明する。 | PASS |
| 264 / `clf-c02-concept05-core-004` | C, D | [データ分類](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/security-pillar/data-classification.html) は重要度・機密性に基づいて分類し、各カテゴリに適した保護・保持方法を定めることを説明する。[データ保護統制](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/security-pillar/sec_data_classification_define_protection.html) は、分類ごとにアクセス、暗号化、監査、保持等の統制を評価・関連付ける手順を示す。 | PASS |



<a id="audit-kaq-audit-clf239-next6g" ></a>
### [kaq-audit-clf239-next6g.md](#audit-kaq-audit-clf239-next6g)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 265 / `clf-c02-concept05-core-005` | D | [持続可能性の柱：リージョンの選択](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/sustainability-pillar/wellarchitected-sustainability-pillar.pdf) は、リージョン選択でビジネス要件と持続可能性目標の両方を考慮し、候補をコンプライアンス・機能・コスト・レイテンシー等で絞った上で公開炭素強度などを比較することを説明する。 | PASS |
| 266 / `clf-c02-concept05-core-006` | B | [ハイブリッドアーキテクチャ](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/backup-recovery/hybrid-arch.html) は、オンプレミスコンポーネントとAWSインフラストラクチャコンポーネントを組み合わせるハイブリッドシナリオを説明する。工場内処理とAWS分析の併用を支持する。 | PASS |
| 267 / `clf-c02-concept05-core-007` | C | [CloudWatchメトリクスの概念](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html) は、95パーセンタイルがデータの95%がその値を下回る位置を示し、分布や遅い外れ値の把握に使えると説明する。p95が求める境界に一致する。 | PASS |
| 268 / `clf-c02-concept05-core-008` | A | [AWS規範ガイダンスのBlue/Greenデプロイ](https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/ml-operations-planning/deployment.html) は、新旧2環境を同時に稼働し、テスト完了後にトラフィックを旧（ブルー）から新（グリーン）へ移す方式で、旧環境を稼働させたままロールバックしやすいことを説明する。 | PASS |
| 269 / `clf-c02-concept05a-agent-001` | B | [Migration Lensのライフサイクル](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/migration-lens/well-architected-migration-lifecycle.html) は、Mobilizeを基盤能力・セキュリティ／運用自動化・スケーラブルなランディングゾーンの構築と、小規模アプリの移行による実践経験のフェーズと説明する。 | PASS |



<a id="audit-kaq-audit-clf239-next6h" ></a>
### [kaq-audit-clf239-next6h.md](#audit-kaq-audit-clf239-next6h)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 270 / `clf-c02-concept05a-agent-002` | C | [AWSのアプリケーション統合](https://aws.amazon.com/jp/what-is/application-integration/) は、マイクロサービス等の分離コンポーネント間をAPI等で統合し、アプリケーションを分離すると変更の影響を軽減して更新を容易にできると説明する。公開インターフェイスで内部実装・データへの直接依存を避ける選択肢を支持する。 | PASS |
| 271 / `clf-c02-concept05a-agent-003` | A | [AWS Schema Conversion Tool](https://docs.aws.amazon.com/ja_jp/SchemaConversionTool/latest/userguide/CHAP_Welcome.html) は、異なるデータベースエンジン間で既存スキーマを変換するツールであることを説明する。移行前にソーススキーマの変換可能部分と手動対応部分を評価し、ターゲットスキーマを準備する選択肢を支持する。 | PASS |
| 272 / `clf-c02-concept05a-agent-004` | D | [Migration LensのAssess](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/migration-lens/assess-ops.html) は、資産インベントリ、サーバーとアプリケーションの対応、システム間依存関係を収集して移行ウェーブ計画を作ることを説明する。[ポートフォリオ評価ガイド](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/baseline-application-portfolio.html) もアプリケーションと関連インフラの対応、依存関係、関係者情報を含むベースラインを推奨する。 | PASS |
| 273 / `clf-c02-concept05b-agent-001` | B | [AWSリソースのタグ付けのベストプラクティス：コスト配分タグ](https://docs.aws.amazon.com/ja_jp/whitepapers/latest/tagging-best-practices/cost-allocation-tags.html) は、showbackをビジネスユニット、アプリケーション、ユーザー、コストセンター等の負担額の表示・計算・レポート、chargebackを内部会計で実際に請求する仕組みとして区別する。会計請求を導入せず可視化する要件はshowbackを支持する。 | PASS |
| 274 / `clf-c02-concept05b-agent-002` | C | [AWSのIaaS/PaaS/SaaS](https://aws.amazon.com/jp/types-of-cloud-computing/) は、PaaSでは基盤インフラとOSの管理を不要にし、アプリケーションのデプロイと管理に集中できると説明する。自社コードを配備し、OS・ランタイム基盤を提供者に任せる条件を支持する。 | PASS |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-next6i" ></a>
### [kaq-audit-clf239-next6i.md](#audit-kaq-audit-clf239-next6i)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 275 / `clf-c02-concept05b-agent-003` | D | [ダウンタイムやデータ消失に関する復旧目標](https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel_planning_for_recovery_objective_defined_recovery.html) は、各ワークロードについて事業影響と技術的考慮事項に基づきRTO/RPOを定義し、重要度の階層ごとに適切な目標を設定することを説明する。 | PASS |
| 276 / `clf-c02-concept05b-agent-004` | A | [CloudWatch Synthetics Canary](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html) は、スケジュール実行する設定可能なスクリプトでエンドポイントとAPIを監視できることを説明する。実ユーザーがいない夜間にも外部経路を非破壊的に確認する選択肢を支持する。 | PASS |
| 277 / `clf-c02-sec05-core-001` | B | [VPCに制限されたS3アクセスポイント](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/access-points-vpc.html) は、アクセスポイントに専用ポリシーを設定し、`VpcConfiguration` で指定VPCからのリクエストだけを許可できることを説明する。既存の別アクセスポイントを維持したままチーム別入口を追加する要件を支持する。 | PASS |
| 278 / `clf-c02-sec05-core-002` | D | [AWS WAFで保護できるリソース](https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/how-aws-waf-works-resources.html) は、CloudFrontにはグローバル（CloudFront）スコープのWeb ACLを作成し、CloudFrontディストリビューションへ関連付けること、作成リージョンがus-east-1であることを説明する。 | PASS |
| 279 / `clf-c02-sec05-core-003` | A | [Lambdaランタイムバージョン更新の管理](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/runtimes-update.html) は、マネージドランタイム更新とは別に、必要なライブラリをデプロイパッケージへ含めることを推奨する。ZIPに同梱した第三者依存の修正版をアプリ側で取り込み、検証後に再配備する選択肢を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next6j" ></a>
### [kaq-audit-clf239-next6j.md](#audit-kaq-audit-clf239-next6j)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 280 / `clf-c02-sec05-core-004` | C | [Amazon S3 バケットポリシーの例](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/example-bucket-policies.html) は、`s3:ExistingObjectTag` 条件キーで既存オブジェクトのタグキー・値を指定し、そのタグを持つオブジェクトだけの読み取り権限に制限する例を示す。 | PASS |
| 281 / `clf-c02-sec05-core-005` | B | [セッションロギングの有効化と無効化](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/session-manager-logging.html) は、Session ManagerのセッションデータをS3またはCloudWatch Logsへ記録できることを説明する。[S3へのセッションデータ記録](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/session-manager-logging-s3.html) は指定S3バケットを送信先として設定できることを説明する。 | PASS |
| 282 / `clf-c02-sec05a-agent-001` | B | [組織の証跡の作成](https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/creating-trail-organization.html) は、組織内の全アカウントの活動を記録し、メンバーアカウントは組織の証跡を削除・変更できず、管理アカウントまたは委任管理者だけが変更・削除できることを説明する。 | PASS |
| 283 / `clf-c02-sec05a-agent-002` | D | [AWS Configのマルチアカウント・マルチリージョンデータ集約](https://docs.aws.amazon.com/ja_jp/config/latest/developerguide/aggregate-data.html) は、アグリゲータが複数アカウント・リージョンから設定とコンプライアンスデータを収集し、集約されたリソース設定とコンプライアンスデータを表示することを説明する。 | PASS |
| 284 / `clf-c02-sec05a-agent-003` | A | [Secrets Managerシークレットの概要](https://docs.aws.amazon.com/ja_jp/secretsmanager/latest/userguide/whats-in-a-secret.html) は、`AWSCURRENT`（現在）、`AWSPREVIOUS`（以前）、`AWSPENDING`（ローテーション中）の標準ラベルを説明する。従って現在の直前のバージョンは `AWSPREVIOUS`。 | PASS |



<a id="audit-kaq-audit-clf239-next6k" ></a>
### [kaq-audit-clf239-next6k.md](#audit-kaq-audit-clf239-next6k)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 285 / `clf-c02-sec05a-agent-004` | C | [コンプライアンスプログラムによるAWS対象範囲内のサービス](https://aws.amazon.com/jp/compliance/services-in-scope/) は、AWS保証プログラムの対象サービス一覧を掲載し、各プログラムのタブで対象範囲を確認する方法を説明する。 | PASS |
| 286 / `clf-c02-sec05b-agent-001` | D | [リソースコントロールポリシー（RCP）](https://docs.aws.amazon.com/ja_jp/organizations/latest/userguide/orgs_manage_policies_rcps.html) は、組織外のIAMプリンシパルがメンバーアカウントのリソースへアクセスする場合にRCPを使用し、組織内リソースの最大許可を集中管理できると説明する。 | PASS |
| 287 / `clf-c02-sec05b-agent-002` | B | [AWSグローバル条件コンテキストキー](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/reference_policies_condition-keys.html) は、`aws:MultiFactorAuthPresent` で一時的認証情報のリクエストにMFAを使用したか確認できることを説明する。 | PASS |
| 288 / `clf-c02-sec05b-agent-003` | C | [CloudTrail Insightsの使用](https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/logging-insights-events-with-cloudtrail.html) は、管理イベントを分析してAPIコールレートの通常パターンをベースライン化し、逸脱時にInsightsイベントを生成すると説明する。 | PASS |
| 289 / `clf-c02-sec05b-agent-004` | A | [AWS ConfigでのAWSリソースの記録](https://docs.aws.amazon.com/ja_jp/config/latest/developerguide/select-resources.html) は、継続的な記録が変更発生時に記録し、日次記録は過去24時間の最新状態のみを記録すると説明する。中間状態を残す要件は継続的な記録を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next6l" ></a>
### [kaq-audit-clf239-next6l.md](#audit-kaq-audit-clf239-next6l)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 290 / `clf-c02-sec05c-agent-001` | D | [IAM Access Analyzerポリシーの生成](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-policy-generation.html) は、指定期間のCloudTrailイベントを分析し、実際に使用したアクセス許可に基づくポリシーを生成することを説明する。 | PASS |
| 291 / `clf-c02-sec05c-agent-002` | B | [Amazon S3サーバーアクセスログの形式](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/LogFormat.html) は、`Total Time`（受信から最終バイト送信まで）と`Turn-Around Time`（処理時間）をログフィールドとして説明する。 | PASS |
| 292 / `clf-c02-sec05c-agent-003` | A,C | [デフォルトでAmazon EBSの暗号化を有効化](https://docs.aws.amazon.com/ja_jp/ebs/latest/userguide/encryption-by-default.html) は、新しいEBSボリュームを暗号化し、設定はリージョン固有で、既存ボリュームには遡及適用されないことを説明する。 | PASS |
| 293 / `clf-c02-sec05c-agent-004` | A | [GuardDuty Runtime Monitoring](https://docs.aws.amazon.com/ja_jp/guardduty/latest/ug/runtime-monitoring.html) は、OS・ネットワーク・ファイルイベントを監視・分析し、EKSなどのワークロードで脅威検出を提供することを説明する。 | PASS |
| 294 / `clf-c02-sec05d-agent-001` | C | [セキュリティグループのルール](https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/security-group-rules.html) は、同じVPCの別セキュリティグループをインバウンドルールの送信元として参照でき、参照元SGに関連付けられたEC2からのプライベートIP通信を許可できることを説明する。 | PASS |



<a id="audit-kaq-audit-clf239-next6m" ></a>
### [kaq-audit-clf239-next6m.md](#audit-kaq-audit-clf239-next6m)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 位置 / ID | 正答 | AWS公式日本語資料と支持内容 | 判定 |
|---|---|---|---|
| 295 / `clf-c02-sec05d-agent-002` | B | [事前定義・カスタムパッチベースライン](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/patch-manager-predefined-and-custom-patch-baselines.html) は、カスタムベースラインで分類・重大度と自動承認遅延を指定できることを説明する。 | PASS |
| 296 / `clf-c02-tech05-core-001` | C | [関数へのレイヤーの追加](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/adding-layers.html) は、レイヤーが通常ライブラリ依存関係を含むZIPであり、レイヤーがバージョン管理され関数へ指定バージョンを追加できることを説明する。 | PASS |
| 297 / `clf-c02-tech05-core-002` | A | [CloudWatch複合アラーム](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/alarm-combining.html) は、複数アラームの状態をブール論理で組み合わせ、AND条件で両方がトリガーされた場合だけ通知する例を説明する。 | PASS |
| 298 / `clf-c02-tech05-core-003` | B | [Amazon WorkSpaces Applications管理ガイド](https://docs.aws.amazon.com/ja_jp/appstream2/latest/developerguide/appstream2-dg.pdf#page=17) は、デスクトップアプリケーションをHTML5対応ブラウザーから利用でき、アプリケーションとデータはAWSで実行されることを説明する。 | PASS |
| 299 / `clf-c02-tech05-core-004` | D | [CloudFrontでファイルを無効化](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/Invalidation_Requests.html) は、対象パスの無効化を作成でき、無効化リクエストがエッジロケーションへ転送されて処理されることを説明する。既存URLを維持してTTL前に古いキャッシュを除去する要件を支持する。 | PASS |



<a id="audit-kaq-audit-clf239-next6n" ></a>
### [kaq-audit-clf239-next6n.md](#audit-kaq-audit-clf239-next6n)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 配列位置 / ID | 正答 | AWS公式日本語資料と照合した記述 | 判定 |
|---|---:|---|---|
| 300 / `clf-c02-tech05-core-005` | C | [マネージドノードでのコマンドの実行](https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/running-commands.html): Systems Manager Run Commandでマネージドノードへコマンドを送信する機能と、関連項目に大規模実行が示される。設問の「対象を選択して一度に検査し結果を確認」はRun Commandの説明と整合する。 | PASS |
| 301 / `clf-c02-tech05-core-006` | B | [Amazon RDSでのマルチAZ配置の設定と管理](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html): 1つのスタンバイを持つマルチAZ DBインスタンス配置はフェイルオーバーを提供し、読み取りトラフィックは処理しない。読み取り分散を要しない単一PostgreSQLの自動切替要件に一致する。 | PASS |
| 302 / `clf-c02-tech05a-agent-001` | C | [Amazon S3のゲートウェイエンドポイント](https://docs.aws.amazon.com/ja_jp/vpc/latest/privatelink/vpc-endpoints-s3.html): ゲートウェイエンドポイントはルートテーブルのターゲットに追加でき、インターネットゲートウェイやNATデバイスなしでVPCからS3へアクセスできる。 | PASS |
| 303 / `clf-c02-tech05a-agent-002` | B | [ロググループとログストリームの操作](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html): ロググループごとに保持期間を設定でき、90日より古いログイベントを削除する。設問の90日保持・追加宛先なしと一致する。 | PASS |
| 304 / `clf-c02-tech05a-agent-003` | D | [EventBridgeスケジューラのスケジュールタイプ](https://docs.aws.amazon.com/ja_jp/scheduler/latest/UserGuide/schedule-types.html): `--schedule-expression-timezone`で評価タイムゾーンを指定でき、指定タイムゾーンに応じてスケジュールを調整する。UTC固定や24時間rateではなく、America/New_Yorkのローカルcronを使う正答Dを支持する。 | PASS |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-next6o" ></a>
### [kaq-audit-clf239-next6o.md](#audit-kaq-audit-clf239-next6o)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 配列位置 / ID | 正答 | AWS公式日本語資料と照合した記述 | 判定 |
|---|---|---|---|
| 305 / `clf-c02-tech05b-agent-001` | B,E | [Amazon EC2インスタンスの休止](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/Hibernate.html): 休止時にRAMをEBSルートボリュームへ保存し、起動時にRAMを再ロードしてプロセスを再開する。インスタンスストアのみへの保存や終了後復元ではない。 | PASS |
| 306 / `clf-c02-tech05b-agent-002` | C | [ELBロードバランサーへのトラフィックのルーティング](https://docs.aws.amazon.com/ja_jp/Route53/latest/DeveloperGuide/routing-to-elb-load-balancer.html): Route 53エイリアスでロードバランサーを指し、ルートドメインとサブドメインの両方に作成できる。zone apexに通常のCNAMEや固定IPのAレコードを使わない要件に一致する。 | PASS |
| 307 / `clf-c02-tech05b-agent-003` | B | [Amazon S3でデータアップロードのオブジェクトの整合性をチェックする](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/checking-object-integrity-upload.html): 事前計算したチェックサムをSDKへ渡せ、値が一致しない場合はS3が`BadDigest`で失敗させる。受信時の整合性検証要件に一致する。 | PASS |
| 308 / `clf-c02-tech05b-agent-004` | D | [CloudWatchのクロスアカウントオブザーバビリティ](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html): モニタリングアカウントを設定してソースアカウントをリンクし、同一リージョンのメトリクス・ログ・トレース等をアカウント境界なしに確認できる。 | PASS |
| 309 / `clf-c02-tech05c-agent-001` | B | [Amazon EC2のAmazonマシンイメージ](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/AMIs.html): AMIはインスタンスのセットアップと起動に必要なソフトウェア、ブロックデバイスマッピングを含み、1つのAMIから同じ設定の複数インスタンスを起動できる。 | PASS |



<a id="audit-kaq-audit-clf239-next6p" ></a>
### [kaq-audit-clf239-next6p.md](#audit-kaq-audit-clf239-next6p)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 配列位置 / ID | 正答 | AWS公式日本語資料と照合した記述 | 判定 |
|---|---:|---|---|
| 310 / `clf-c02-tech05c-agent-002` | A | [CloudWatch Logs Insightsを使用したログデータの分析](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/AnalyzingLogData.html) と [クエリ構文](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html): Logs Insightsは保存済みログを対話的に検索・分析でき、`stats`や`count()`でログイベントを集計できる。 | PASS |
| 311 / `clf-c02-tech05c-agent-003` | C | [AWS Glueでのデータ検出とカタログ化](https://docs.aws.amazon.com/ja_jp/glue/latest/dg/catalog-and-crawler.html): Glue Data Catalogはメタデータの一元リポジトリで、GlueクローラーがS3等のソースからメタデータを自動推測して保存できる。 | PASS |
| 312 / `clf-c02-tech05c-agent-004` | D | [DynamoDBのポイントインタイムリカバリ](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.Tutorial.html): PITRは指定時点へ復元でき、復元処理は新しいテーブルを作るため元テーブルを利用可能なまま保持する。 | PASS |
| 313 / `clf-c02-tech05d-agent-001` | A | [VPCピアリング接続の仕組み](https://docs.aws.amazon.com/ja_jp/vpc/latest/peering/vpc-peering-basics.html): VPCピアリングは2つのVPC間の1対1関係で、推移的なピアリング関係をサポートしない。A-BとB-CだけではAからB経由でCへ到達できない。 | PASS |
| 314 / `clf-c02-tech05d-agent-002` | B | [Amazon EBS汎用SSDボリューム](https://docs.aws.amazon.com/ja_jp/ebs/latest/userguide/general-purpose.html): gp3はベースラインIOPSを持ち、サイズとは別に追加IOPSをプロビジョニングできる。容量を増やさずIOPSを指定する要件に一致する。 | PASS |



<a id="audit-kaq-audit-clf239-next6q" ></a>
### [kaq-audit-clf239-next6q.md](#audit-kaq-audit-clf239-next6q)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 配列位置 / ID | 正答 | AWS公式日本語資料と照合した記述 | 判定 |
|---|---|---|---|
| 315 / `clf-c02-tech05d-agent-003` | C | [メトリクスフィルターのフィルターパターン構文](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/logs/FilterAndPatternSyntaxForMetricFilters.html): メトリクスフィルターはCloudWatch Logsの入力ログを検索・フィルタリングし、観測データをメトリクスへ変換する。ログ条件の時系列メトリクスとアラームの組み合わせに一致する。 | PASS |
| 316 / `clf-c02-tech05e-agent-001` | D | [Amazon RDSのDBスナップショットの削除](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_DeleteSnapshot.html): 手動DBスナップショットは自動バックアップとは別に保持でき、不要になるまで削除されない。締め処理直後に手動スナップショットを作り、後から復元する要件を支持する。 | PASS |
| 317 / `clf-c02-tech05e-agent-002` | B | [Amazon S3ストレージクラスの理解と管理](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/storage-class-intro.html): S3 One Zone-IAは単一AZに保存し、再作成可能で低頻度アクセスのデータ向け、S3 Standard-IAより安価でAZ喪失時の回復性はない。 | PASS |
| 318 / `clf-c02-bill05-core-001` | B,E | [Savings Plansの使用状況レポートの使用](https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/ce-sp-usingPR.html) と [Savings Plansのカバレッジレポートの使用](https://docs.aws.amazon.com/ja_jp/savingsplans/latest/userguide/ce-sp-usingCR.html): 使用率は購入コミットメントの使用割合、カバレッジは対象AWS使用コストのうちプランでカバーされた割合を示す。 | PASS |
| 319 / `clf-c02-bill05-core-002` | C | [AWS Budgetsによるコストの管理](https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/budgets-managing-costs.html): コストまたは使用量が予算額を超えた、または超えると予測される場合の通知を設定できる。予測額が月額上限を超える場合の通知という要件に一致する。 | PASS |



<a id="audit-kaq-audit-clf239-next6r" ></a>
### [kaq-audit-clf239-next6r.md](#audit-kaq-audit-clf239-next6r)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| 配列位置 / ID | 正答 | AWS公式日本語資料と照合した記述 | 判定 |
|---|---:|---|---|
| 320 / `clf-c02-bill05-core-003` | D | [AWS Marketplace製品のプライベートオファーの準備](https://docs.aws.amazon.com/ja_jp/marketplace/latest/userguide/private-offers-overview.html): プライベートオファーは交渉済みのカスタム料金・条件を特定の購入者AWSアカウントへ拡張し、購入者が表示して受け入れられる。 | PASS |
| 321 / `clf-c02-bill05-core-004` | A | [AWS Supportユーザーガイド](https://docs.aws.amazon.com/ja_jp/awssupport/latest/user/support-ug.pdf#page=19): Enterprise Supportのケース分類にProduction system downがあり、本番環境のビジネスクリティカルなシステム停止を扱う。全面停止の設問に一致する。 | PASS |
| 322 / `clf-c02-bill05-core-005` | B | [PutMetricData APIリファレンス](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/APIReference/API_PutMetricData.html): 対象APIのリクエスト構文、パラメータ、レスポンス要素、エラーを同一リファレンスで確認できる。 | PASS |
| 323 / `clf-c02-bill05-core-006` | C | [リザーブドインスタンスの割引はどのように適用されるか](https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/apply_ri.html): リージョンRIは同一インスタンスファミリー内でサイズ柔軟性を持ち、正規化係数に基づき小さいサイズを含む使用量へ割引を適用する。 | PASS |
| 324 / `clf-c02-bill05-core-007` | A | [ストレージの転送と使用にリクエスタ支払い汎用バケットを使用する](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/RequesterPaysBuckets.html): Requester Paysではリクエストとデータダウンロードの費用を要求者が支払い、データ保管費用は常にバケット所有者が支払う。 | PASS |



<a id="audit-kaq-audit-clf239-sec01-agent-next" ></a>
### [kaq-audit-clf239-sec01-agent-next.md](#audit-kaq-audit-clf239-sec01-agent-next)

対象台帳: 本文埋め込み（この見出しのアンカー）

## ID別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW | 正答 | AWS公式根拠 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| clf-c02-sec01-agent-003 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | D | [AWS Configとは](https://docs.aws.amazon.com/ja_jp/config/latest/developerguide/WhatIsConfig.html) |
| clf-c02-sec01-agent-004 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | A/D | [GuardDutyとは](https://docs.aws.amazon.com/ja_jp/guardduty/latest/ug/what-is-guardduty.html) / [Inspectorとは](https://docs.aws.amazon.com/ja_jp/inspector/latest/user/what-is-inspector.html) |
| clf-c02-sec01x-001 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | B | [IAM Identity Centerとは](https://docs.aws.amazon.com/ja_jp/singlesignon/latest/userguide/what-is.html) |
| clf-c02-sec01x-002 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | C | [Macieとは](https://docs.aws.amazon.com/ja_jp/macie/latest/user/what-is-macie.html) |
| clf-c02-sec01x-003 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | D | [Security Hub CSPMの概要](https://docs.aws.amazon.com/ja_jp/securityhub/latest/userguide/what-is-securityhub.html) |



<a id="audit-kaq-audit-clf239-sec01x-next5" ></a>
### [kaq-audit-clf239-sec01x-next5.md](#audit-kaq-audit-clf239-sec01x-next5)

対象台帳: 本文埋め込み（この見出しのアンカー）

## ID別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW | 正答 | AWS公式根拠 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| clf-c02-sec01x-004 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | C | [AWS ShieldとShield Advanced](https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/ddos-overview.html) |
| clf-c02-tech01-001 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | B | [Amazon RDSとは](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/Welcome.html) |
| clf-c02-tech01-002 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | C | [Amazon DynamoDBとは](https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Introduction.html) |
| clf-c02-tech01-003 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | D | [Amazon ElastiCacheとは](https://docs.aws.amazon.com/ja_jp/AmazonElastiCache/latest/dg/WhatIs.html) |
| clf-c02-tech01-004 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | A | [AWS Database Migration Serviceとは](https://docs.aws.amazon.com/ja_jp/dms/latest/userguide/Welcome.html) |



+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-sec02-core004-008" ></a>
### [kaq-audit-clf239-sec02-core004-008.md](#audit-kaq-audit-clf239-sec02-core004-008)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-sec02-core-004`〜`clf-c02-sec02-core-008`
| clf-c02-sec02-core-004 | A | 既存の個別IAMユーザーのサインインを維持し、共通の閲覧ポリシーを一か所で管理するにはIAMグループ。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_groups.html （L3–L6: ユーザー集合に共通ポリシーを付与し一元管理） | PASS |
| clf-c02-sec02-core-005 | C | 中央VPCを所有者が管理しつつ別アカウントのEC2を指定共有サブネットへ作成するにはVPC subnet sharing（RAM）。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/vpc-sharing.html （L3–L6: Organizations内アカウント間でサブネット共有、参加者がリソース作成、所有者がVPC管理） | PASS |
| clf-c02-sec02-core-006 | D | 全IAMユーザーのMFA状態・アクセスキー状態/更新情報を表形式で一括取得するにはIAM認証情報レポート。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_credentials_getting-report.html （L5–L12, L33–L35: 全ユーザーの各認証情報ステータスをCSVレポート化し監査利用） | PASS |
| clf-c02-sec02-core-007 | B | 共通のセキュリティログ/監査構成を持つマルチアカウント環境と事前承認設定での新規アカウント作成はControl Tower landing zone + Account Factory。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/controltower/latest/userguide/what-is-control-tower.html （L5–L12, L18–L21: Organizations等をオーケストレーション、ログ/クロスアカウント制御、Landing Zone、Account Factoryテンプレート） | PASS |
| clf-c02-sec02-core-008 | A | 規定保持期限まで管理者も元バージョンを削除できない要件はS3 Object LockのCompliance mode。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/object-lock.html （L5–L17: WORM・保持期間）。同頁L53–L69, L87–L89: Complianceはrootを含め削除不可、Governanceは権限で迂回可。 | PASS |
本範囲の直後の配列上の未読は `clf-c02-sec02-core-009` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-sec02-next5" ></a>
### [kaq-audit-clf239-sec02-next5.md](#audit-kaq-audit-clf239-sec02-next5)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 配列順で `clf-c02-sec02-core-009`、`clf-c02-sec02-core-010`、`clf-c02-sec02-core-011`、`clf-c02-sec02-agent-001`、`clf-c02-sec02-agent-002` を対象。
| `clf-c02-sec02-core-009` | C | VPC上のネットワークインターフェイスの送信元・宛先・ACCEPT/REJECTを本文なしで記録する目的を保持。A CloudTrail、B Config、D NetworkInの限界も全言語で一致。 | https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/flow-logs.html — VPC Flow Logsはネットワークインターフェイスとの間のIPトラフィック情報を取得。https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/flow-logs-records.html — 送信元/宛先/許可・拒否を含むフローレコード。 | PASS |
| `clf-c02-sec02-core-010` | D | 自アカウントの既存主体から対象アカウントの読み取り専用ロールをAssumeRoleし、長期認証情報を発行しない条件を保持。誤答のポリシー単独、IAMユーザー、SCPの限界も一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html — クロスアカウントAssumeRoleで一時的認証情報を取得し、対象ロールの権限だけを使用。 | PASS |
| `clf-c02-sec02-core-011` | B | 本番変更前に指定API操作・リソースへの仮ポリシーの許可/拒否を確認するためIAM Policy Simulatorを使う意味を保持。CloudTrail、Access Analyzer、Configとの差も一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access_policies_testing-policies.html — アクション/リソース/条件を指定して未アタッチのポリシーを実環境変更なしで評価。 | PASS |
| `clf-c02-sec02-agent-001` | B | 組織外主体への未行使のリソース共有を検出するため、組織を信頼ゾーンにしたIAM Access Analyzer外部アクセス分析を有効化する意味を保持。CloudTrail、最終アクセス、Macieとの違いも一致。 | https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-concepts.html — 外部主体の実アクセス有無ではなくリソースポリシーの許可を分析。https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/access-analyzer-resources.html — S3バケットポリシー/ACL、IAMロール信頼ポリシー等を分析。 | PASS |
| `clf-c02-sec02-agent-002` | C | ECR保存イメージのOS＋言語パッケージ脆弱性を継続スキャンし、イメージ不変でも新CVEで結果更新するため拡張スキャン＋継続スキャンを選ぶ意味を保持。基本/プッシュ時、GuardDuty Runtimeとの差も一致。 | https://docs.aws.amazon.com/ja_jp/AmazonECR/latest/userguide/image-scanning-enhanced.html — 拡張スキャンはOS/言語パッケージを対象に継続またはプッシュ時を選択。https://docs.aws.amazon.com/ja_jp/inspector/latest/user/scanning-ecr.html — 継続スキャンは新CVE公開時に再スキャン。 | PASS |
| ja | PASS | PASS | PASS | PASS | PASS |
| en | PASS | PASS | PASS | PASS | PASS |
| de | PASS | PASS | PASS | PASS | PASS |
| es | PASS | PASS | PASS | PASS | PASS |
| fr | PASS | PASS | PASS | PASS | PASS |
| it | PASS | PASS | PASS | PASS | PASS |
| ko | PASS | PASS | PASS | PASS | PASS |
| pt | PASS | PASS | PASS | PASS | PASS |
| zh-CN | PASS | PASS | PASS | PASS | PASS |
| zh-TW | PASS | PASS | PASS | PASS | PASS |
- 未読範囲: 配列上は次の `clf-c02-sec02-agent-003` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-sec02-next5b" ></a>
### [kaq-audit-clf239-sec02-next5b.md](#audit-kaq-audit-clf239-sec02-next5b)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 配列順で `clf-c02-sec02-agent-003`、`clf-c02-sec02-agent-004`、`clf-c02-sec02x-001`、`clf-c02-sec02x-002`、`clf-c02-sec02x-003` を対象。
| `clf-c02-sec02-agent-003` | D | GuardDuty検出結果に関係するAWSアカウント、ロールセッション、IPと時間軸の関係を調査するにはAmazon Detectiveという意味を保持。Security Hub/Config/GuardDuty再有効化との差も一致。 | https://docs.aws.amazon.com/ja_jp/detective/latest/userguide/analyzing-findings.html — GuardDuty検出結果をDetectiveへ取り込み関連エンティティ活動を調査。https://docs.aws.amazon.com/ja_jp/detective/latest/userguide/detective-investigation-about.html — IP、AWSアカウント等の関連エンティティと動作グラフを可視化。 | PASS |
| `clf-c02-sec02-agent-004` | A | Organizations配下の複数アカウント/ALBへ共通WAFポリシーを一元適用し、新規対象にも継続適用するにはAWS Firewall Managerという意味を保持。Config/SCP/Shieldとの差も一致。 | https://docs.aws.amazon.com/ja_jp/waf/latest/developerguide/policy-scope.html — Organizations内の対象へ一元管理ポリシーを適用し、新規アカウント/リソースにも自動評価・適用。 | PASS |
| `clf-c02-sec02x-001` | A/D | ACM公開証明書のDNS自動更新条件として、対応AWSサービスで使用中と、ACM検証CNAMEをパブリックDNSで解決可能に維持する2条件を保持。ログ保持、CNAME削除、外部再発行との差も一致。 | https://docs.aws.amazon.com/ja_jp/acm/latest/userguide/dns-renewal-validation.html — 使用中であること、ACM提供CNAMEが存在しパブリックDNSで到達可能であることを更新条件とする。 | PASS |
| `clf-c02-sec02x-002` | C | WindowsをADドメイン参加させLDAP/グループポリシーを使う新規Microsoft ADを、ドメインコントローラー基盤の自社運用なしで提供するにはAWS Directory Service for Microsoft Active Directoryという意味を保持。AD Connector/IAM Identity Center/EC2自己運用との差も一致。 | https://docs.aws.amazon.com/ja_jp/directoryservice/latest/admin-guide/directory_microsoft_ad.html — AWS Managed Microsoft ADで新しいADドメインを作成し、AWSがドメインコントローラー基盤を管理。 | PASS |
| `clf-c02-sec02x-003` | B | AWS Foundational Security Best Practicesのコントロールを標準単位で有効化し、各検査結果と標準スコアを確認するにはAWS Security Hub CSPMという意味を保持。Config/Artifact/Well-Architectedとの差も一致。 | https://docs.aws.amazon.com/ja_jp/securityhub/latest/userguide/standards-view-manage.html — 標準有効化でコントロールを有効化し検査結果と標準別スコアを生成。https://docs.aws.amazon.com/ja_jp/securityhub/latest/userguide/standards-security-score.html — 標準別0〜100%スコア。 | PASS |
| ja | PASS | PASS | PASS | PASS | PASS |
| en | PASS | PASS | PASS | PASS | PASS |
| de | PASS | PASS | PASS | PASS | PASS |
| es | PASS | PASS | PASS | PASS | PASS |
| fr | PASS | PASS | PASS | PASS | PASS |
| it | PASS | PASS | PASS | PASS | PASS |
| ko | PASS | PASS | PASS | PASS | PASS |
| pt | PASS | PASS | PASS | PASS | PASS |
| zh-CN | PASS | PASS | PASS | PASS | PASS |
| zh-TW | PASS | PASS | PASS | PASS | PASS |
- 未読範囲: 配列上は次の `clf-c02-sec02x-004` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-tech01-005-009" ></a>
### [kaq-audit-clf239-tech01-005-009.md](#audit-kaq-audit-clf239-tech01-005-009)

対象台帳: 本文埋め込み（この見出しのアンカー）

## ID別判定

| ID | ja | en | de | es | fr | it | ko | pt | zh-CN | zh-TW | 正答 | AWS公式根拠 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| clf-c02-tech01-005 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | B | [CloudFrontとは](https://docs.aws.amazon.com/ja_jp/AmazonCloudFront/latest/DeveloperGuide/Introduction.html) |
| clf-c02-tech01-006 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | D | [Route 53とは](https://docs.aws.amazon.com/ja_jp/Route53/latest/DeveloperGuide/Welcome.html) |
| clf-c02-tech01-007 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | C | [VPCのサブネット](https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/configure-subnets.html) |
| clf-c02-tech01-008 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | A | [Direct Connect](https://docs.aws.amazon.com/ja_jp/directconnect/latest/UserGuide/Welcome.html) |
| clf-c02-tech01-009 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | B | [Amazon EBSとは](https://docs.aws.amazon.com/ja_jp/ebs/latest/userguide/what-is-ebs.html) |



<a id="audit-kaq-audit-clf239-tech01-010-agent002" ></a>
### [kaq-audit-clf239-tech01-010-agent002.md](#audit-kaq-audit-clf239-tech01-010-agent002)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-tech01-010`, `clf-c02-tech01-011`, `clf-c02-tech01-012`, `clf-c02-tech01-agent-001`, `clf-c02-tech01-agent-002`
| clf-c02-tech01-010 | C | 複数のEC2からNFSで同一ファイルを共有し、容量管理・サーバー運用を減らす要件と、CのAmazon EFSの説明が一致。他選択肢との差異を含め、全choicesと解説を確認。 | https://docs.aws.amazon.com/ja_jp/efs/latest/ug/whatisefs.html （L5–L8: 伸縮自在な共有ファイルストレージ、NFSv4、EC2等からアクセス） | PASS |
| clf-c02-tech01-011 | D | 長期保持・ほぼアクセスなし・復元待ちを許容してコスト最適化する要件と、DのS3 Glacier Deep Archiveの説明が一致。他choicesと解説を全言語で確認。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/storage-class-intro.html （L96–L108: Glacier系は低コスト長期保存、Deep Archiveはほぼアクセスしないデータ向け・リアルタイムアクセス不可） | PASS |
| clf-c02-tech01-012 | A | 受付と処理を分離し、ワーカーが自分の速度で処理するキュー要件と、AのAmazon SQSの説明が一致。ファンアウト不要という条件も矛盾なし。他choicesと解説を全言語で確認。 | https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html （L6–L8, L16–L18, L25–L41, L50: コンポーネントの分離、バッファ処理、複数producer/consumer、キューによるdecouple） | PASS |
| clf-c02-tech01-agent-001 | C | 独自ソフトをLinuxへ導入しOS・ネットワークを自分で管理する要件と、CのAmazon EC2の説明が一致。他choicesと解説を全言語で確認。 | https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/concepts.html （L5–L8: 仮想サーバーの起動、セキュリティ・ネットワーク・ストレージの構成を利用者が管理） | PASS |
| clf-c02-tech01-agent-002 | B | 長時間稼働するコンテナWebアプリでEC2のOS更新・容量管理を避ける要件と、BのECS on AWS Fargateの説明が一致。他choicesと解説を全言語で確認。 | https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/AWS_Fargate.html （L5–L8: EC2クラスターを管理せずコンテナ実行、プロビジョニング・設定・スケール不要） | PASS |
今回の直後に配列上で残る未読IDは、`clf-c02-tech01-agent-003`、`clf-c02-tech01-agent-004`、`clf-c02-tech01-agent-extra-001` 以降。これは本台帳の監査対象外であり、完了扱いにしていない。


<a id="audit-kaq-audit-clf239-tech01-agent003-extra003" ></a>
### [kaq-audit-clf239-tech01-agent003-extra003.md](#audit-kaq-audit-clf239-tech01-agent003-extra003)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-tech01-agent-003`, `clf-c02-tech01-agent-004`, `clf-c02-tech01-agent-extra-001`, `clf-c02-tech01-agent-extra-002`, `clf-c02-tech01-agent-extra-003`
| clf-c02-tech01-agent-003 | D | S3ログを必要時だけSQL分析し、DB/ETLサーバーを常時管理しない要件とAthenaが一致。10言語でprompt・全choices・解説・正答を確認。 | https://docs.aws.amazon.com/ja_jp/athena/latest/ug/what-is.html （L3–L5: S3データを標準SQLで直接分析、L12: サーバーレスでインフラ管理不要） | PASS |
| clf-c02-tech01-agent-004 | B | 開発・検証・本番へ同じVPC/基盤を再現し手作業差を減らす要件とCloudFormationが一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/Welcome.html （L5–L7: AWSリソースをテンプレートで記述・プロビジョニング、L12–L16: テンプレート再利用で一貫して反復作成） | PASS |
| clf-c02-tech01-agent-extra-001 | C | スキャン請求書から印字文字・表・フォームのキー/値を抽出する要件とTextractが一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/textract/latest/dg/what-is.html （L6–L11: スキャンから印刷文字・フォーム・テーブルを抽出、L24–L30: 文書検索・表データ・フォームデータの用途） | PASS |
| clf-c02-tech01-agent-extra-002 | D | 人物本人確認ではなく写真の物体・場面をラベル分類する要件とRekognitionが一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/rekognition/latest/dg/labels.html （L5–L9: 画像の物体・概念・シーン・アクションのラベル検出、L30–L34: 家具等の物体ラベル検出） | PASS |
| clf-c02-tech01-agent-extra-003 | B | 録音された発言を文字へ変換し検索可能な記録を作る要件とTranscribeが一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/transcribe/latest/dg/what-is.html （L5–L11: 音声をテキストへ変換し、S3メディアのバッチ文字起こしにも対応） | PASS |
本範囲の直後の配列上の未読は `clf-c02-tech01-agent-extra-004` 以降。未確認の後続問題は完了扱いにしていない。


+<string>:9: SyntaxWarning: "\#" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\#"? A raw string is also an option.

<a id="audit-kaq-audit-clf239-tech01-extra004-concept004" ></a>
### [kaq-audit-clf239-tech01-extra004-concept004.md](#audit-kaq-audit-clf239-tech01-extra004-concept004)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 対象ID: `clf-c02-tech01-agent-extra-004`, `clf-c02-concept02-001`, `clf-c02-concept02-002`, `clf-c02-concept02-003`, `clf-c02-concept02-004`
| clf-c02-tech01-agent-extra-004 | C | S3上の実体を移動せず、複数分析サービスが共有する列名・型・場所のメタデータを登録する要件とGlue Data Catalogが一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/glue/latest/dg/components-key-concepts.html （L7–L13, L51–L53, L95–L97: Data Catalogはテーブル定義・メタデータストア、実データは元のS3等に残る） | PASS |
| clf-c02-concept02-001 | A/D | 現行オンプレミスTCOへ追加すべき項目として設備の電力・冷却と保守/監視の人件費を選ぶ内容。10言語で複数正答（A/D）、全choices・解説を確認。 | https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/migration-tools/business-case-migration-evaluator.html （オンプレミスTCOに施設・メンテナンス、電力等を含める説明）。補足: https://aws.amazon.com/jp/blogs/news/cloud-cost-estimation-compared-with-onpremise/ | PASS |
| clf-c02-concept02-002 | B | 一処理系の停止や設定ミスの影響を顧客グループ間で分離する要件と、顧客を複数の独立処理系へ割り当てる設計が一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/rel-10.html （障害分離は障害影響を定義済み境界に制限し、境界外へ影響させない。バルクヘッドで影響範囲を制限） | PASS |
| clf-c02-concept02-003 | A/C | 永続的データ消失を防ぐ評価軸は耐久性、要求時に取得可能かは可用性という2つの対応を選ぶ内容。RPO/RTOとの混同を誤答解説で排除。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/DataDurability.html （S3の耐久性とオブジェクト可用性を別指標として説明）。https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/reliability-pillar/wellarchitected-reliability-pillar.pdf （可用性は使用可能な時間の割合） | PASS |
| clf-c02-concept02-004 | D | 入口・内部通信・アプリ・データの各層に異なる制御を置く多層防御の要件と「すべての層にセキュリティを適用」が一致。10言語で全項目を確認。 | https://docs.aws.amazon.com/ja_jp/wellarchitected/2025-02-25/framework/sec-design.html （Apply security at all layers、複数のセキュリティ制御による defense in depth を明記） | PASS |
本範囲の直後の配列上の未読は `clf-c02-concept02-005` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-tech02-next5" ></a>
### [kaq-audit-clf239-tech02-next5.md](#audit-kaq-audit-clf239-tech02-next5)

対象台帳: 本文埋め込み（この見出しのアンカー）

- 配列順で `clf-c02-sec02x-004`、`clf-c02-tech02-core-001`〜`clf-c02-tech02-core-004` を対象。
| `clf-c02-sec02x-004` | D | 全有効リージョンの管理イベントをS3へ継続保存し、コンソール履歴の90日超も照会するには管理イベントを選んだマルチリージョンCloudTrail証跡という意味を保持。単一リージョン、Event history、CloudTrail Lakeとの差も一致。 | https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/cloudtrail-trails.html — マルチリージョン証跡は全有効リージョンのイベントを記録し指定S3へ配信。 | PASS |
| `clf-c02-tech02-core-001` | B | 同一設定のEC2を常時3台、異常時も手動起動なしで維持するにはEC2 Auto Scalingの希望容量3とヘルスチェック置換という意味を保持。ELB/CloudWatch通知/Capacity Reservationとの差も一致。 | https://docs.aws.amazon.com/ja_jp/autoscaling/ec2/userguide/health-checks-overview.html — 異常インスタンスを置換し希望容量を維持。 | PASS |
| `clf-c02-tech02-core-002` | D | 同一HTTPS入口で`/catalog`と`/orders`のパスを別EC2群へ振り分けるにはALBリスナールールのpath条件とターゲットグループという意味を保持。NLB TCP、Route 53加重、Auto Scalingとの差も一致。 | https://docs.aws.amazon.com/ja_jp/elasticloadbalancing/latest/application/listener-rules.html — `path-pattern`条件でリクエストを対応ターゲットへルーティング。 | PASS |
| `clf-c02-tech02-core-003` | A | 工場内の数ミリ秒要件、既存工場ネットワーク、AWS管理ハードウェア/サービス利用にはAWS Outpostsを設置するという意味を保持。Direct Connect、Local Zone、Systems Managerとの差も一致。 | https://docs.aws.amazon.com/ja_jp/outposts/latest/server-userguide/what-is-outposts.html — オンプレミス近傍の低レイテンシーワークロードをOutpost上のAWS管理リソースで実行。 | PASS |
| `clf-c02-tech02-core-004` | C | 2リージョンTCPアプリをパートナーの固定IPv4許可リストを変えず正常リージョンへ振り分けるにはGlobal Accelerator標準アクセラレーターという意味を保持。CloudFront、Route 53、リージョン別NLBとの差も一致。 | https://docs.aws.amazon.com/ja_jp/global-accelerator/latest/dg/introduction-how-it-works.html —静的IPを単一固定入口として複数リージョンの正常エンドポイントへルーティング。 | PASS |
| ja | PASS | PASS | PASS | PASS | PASS |
| en | PASS | PASS | PASS | PASS | PASS |
| de | PASS | PASS | PASS | PASS | PASS |
| es | PASS | PASS | PASS | PASS | PASS |
| fr | PASS | PASS | PASS | PASS | PASS |
| it | PASS | PASS | PASS | PASS | PASS |
| ko | PASS | PASS | PASS | PASS | PASS |
| pt | PASS | PASS | PASS | PASS | PASS |
| zh-CN | PASS | PASS | PASS | PASS | PASS |
| zh-TW | PASS | PASS | PASS | PASS | PASS |
- 未読範囲: 配列上は次の `clf-c02-tech02-core-005` 以降。未確認の後続問題は完了扱いにしていない。


<a id="audit-kaq-audit-clf239-tech02-next5b" ></a>
### [kaq-audit-clf239-tech02-next5b.md](#audit-kaq-audit-clf239-tech02-next5b)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果（設問・全選択肢・各解説） | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-tech02-core-005` | B | 注文イベントの種別ごとに処理先を分け、コード変更なしで拡張する要件に対し、EventBridgeイベントパターンでルールを作成しターゲットへ配送する説明。A/C/Dの誤答理由も10言語で同じ。 | https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-rules.html （ルールがイベントをターゲットへ送信）; https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-event-patterns.html （イベントソース・タイプ等でフィルタ） | PASS |
| `clf-c02-tech02-core-006` | A | 文書ワークフローを検査→変換→登録の順に実行し、一時的な変換失敗をRetryで再試行、実行状況をステートマシンで確認する説明。10言語で順序・Retry・状態確認の意味が一致。 | https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/concepts-error-handling.html （Retry/状態エラー処理） | PASS |
| `clf-c02-tech02-core-007` | D | 既存LambdaをHTTP APIの各ルートに統合し、入口のリクエストレートを制限する要件に対し、API Gatewayのルート統合とスロットリングを選ぶ説明。10言語で一致。 | https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/http-api-develop-routes.html （HTTP APIルート）; https://docs.aws.amazon.com/ja_jp/apigateway/latest/developerguide/limits.html （API Gatewayスロットリングクォータ） | PASS |
| `clf-c02-tech02-core-008` | C | 購入者ごとのトランザクションHTMLメール、送信元ドメイン検証、購読不要という条件に対し、SESを選ぶ説明。SNS購読・SQS・Supportとの違いを含め10言語で一致。 | https://docs.aws.amazon.com/ja_jp/ses/latest/dg/creating-identities.html （ドメイン/アドレスの検証、HTML本文）; https://docs.aws.amazon.com/ja_jp/ses/latest/dg/send-email-concepts-email-format.html （HTMLメール形式） | PASS |
| `clf-c02-tech02-core-009` | A,D | EBS/RDS/EFSを夜間にバックアップし35日保持する要件に対し、AWS Backupのバックアップルールのスケジュールとライフサイクル保持期間を選ぶ複数選択。B/C/Eの誤答理由を含め、正答順と意味が10言語で一致。 | https://docs.aws.amazon.com/ja_jp/aws-backup/latest/devguide/plan-options-and-configuration.html （バックアップルールのスケジュールとライフサイクル/保持期間） | PASS |



<a id="audit-kaq-audit-clf239-tech02-next5c" ></a>
### [kaq-audit-clf239-tech02-next5c.md](#audit-kaq-audit-clf239-tech02-next5c)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-tech02-core-010` | D | Windows SMB、既存AD認証、ファイル単位ACL、サーバーOS管理削減の要件に対しFSx for Windows File Serverを選ぶ意味が一致。EFS/EBS/S3との差異と誤答解説も10言語で一致。 | https://docs.aws.amazon.com/ja_jp/fsx/latest/WindowsGuide/aws-ad-integration-fsxW.html ; https://docs.aws.amazon.com/ja_jp/fsx/latest/WindowsGuide/supported-fsx-clients.html | PASS |
| `clf-c02-tech02-core-011` | A | NFSを変更できず、S3オブジェクト保存・共有パス・ローカルキャッシュが必要という条件にS3 File Gatewayを選ぶ意味が一致。DataSync/EFS/S3直接接続との差異も一致。 | https://docs.aws.amazon.com/ja_jp/filegateway/latest/files3/file-gateway-concepts.html ; https://docs.aws.amazon.com/ja_jp/filegateway/latest/files3/Requirements.html | PASS |
| `clf-c02-tech02-core-012` | C | 増加するVPC間の許可範囲を中央管理し、ペア単位ピアリングを減らす要件にTransit Gateway＋中央ルート管理を選ぶ意味が一致。PrivateLink/Resolverとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/vpc/latest/tgw/how-transit-gateways-work.html ; https://docs.aws.amazon.com/ja_jp/vpc/latest/tgw/tgw-route-tables.html | PASS |
| `clf-c02-tech02-core-013` | B | 同じレコードを2アプリが独立読取し、保持期間内の過去位置から再読する要件にKinesis Data Streamsを選ぶ意味が一致。SQS/SNS/Firehoseとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/streams/latest/dev/key-concepts.html ; https://docs.aws.amazon.com/ja_jp/streams/latest/dev/kinesis-extended-retention.html ; https://docs.aws.amazon.com/ja_jp/streams/latest/dev/fundamental-stream.html | PASS |
| `clf-c02-tech02-core-014` | D | 固有ラベルデータ、チーム管理学習コード、学習ジョブ、管理型推論エンドポイントという要件にSageMaker AIを選ぶ意味が一致。Rekognition/Textract/S3との差異も一致。 | https://docs.aws.amazon.com/ja_jp/sagemaker/latest/dg/train-model.html ; https://docs.aws.amazon.com/ja_jp/sagemaker/latest/dg/deploy-model.html | PASS |



<a id="audit-kaq-audit-clf239-tech02-next5d" ></a>
### [kaq-audit-clf239-tech02-next5d.md](#audit-kaq-audit-clf239-tech02-next5d)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-tech02-agent-001` | C | 既存Kubernetesマニフェスト/kubectlを使い、APIサーバーとコントロールプレーン運用をAWSへ委任する要件にEKSを選ぶ意味が一致。ECS/EC2/ECRとの差異も10言語で一致。 | https://docs.aws.amazon.com/ja_jp/eks/latest/userguide/eks-ug.pdf （AWS管理のKubernetesコントロールプレーン）; https://docs.aws.amazon.com/ja_jp/eks/latest/best-practices/scale-control-plane.html | PASS |
| `clf-c02-tech02-agent-002` | B | 複数アカウントのEC2へ承認済み基準・計画時間帯でOSパッチを適用し、未適用状況を確認する要件にSystems Manager Patch Managerを選ぶ意味が一致。Inspector/Session Manager/Configとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/patch-manager.html ; https://docs.aws.amazon.com/ja_jp/systems-manager/latest/userguide/quick-setup-patch-manager.html | PASS |
| `clf-c02-tech02-agent-003` | D | 入出力ともテキストで商品説明を多言語化し、自社翻訳モデルを不要にする要件にAmazon Translateを選ぶ意味が一致。Polly/Comprehend/Transcribeとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/translate/latest/dg/how-it-works.html ; https://docs.aws.amazon.com/ja_jp/translate/latest/dg/sync-console.html | PASS |
| `clf-c02-tech02-agent-004` | A | 稼働中NFS共有を変更せず、毎晩変更分をS3へ転送し、検証・監視する要件にDataSyncのNFS/S3転送タスク、スケジュールを選ぶ意味が一致。File Gateway/DMS/Transfer Familyとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/datasync/latest/userguide/create-nfs-location.html ; https://docs.aws.amazon.com/ja_jp/datasync/latest/userguide/task-scheduling.html ; https://docs.aws.amazon.com/ja_jp/datasync/latest/userguide/how-datasync-transfer-works.html | PASS |
| `clf-c02-tech02-agent-extra-001` | B | 複数事業の売上明細を蓄積し、過去数年を横断してSQL/BI分析する専用マネージドデータウェアハウスにRedshiftを選ぶ意味が一致。Athena/RDS/DynamoDBとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/redshift/latest/dg/c_redshift-and-postgres-sql.html ; https://docs.aws.amazon.com/ja_jp/redshift/latest/gsg/getting-started.html | PASS |



<a id="audit-kaq-audit-clf239-tech02-next5e" ></a>
### [kaq-audit-clf239-tech02-next5e.md](#audit-kaq-audit-clf239-tech02-next5e)

対象台帳: 本文埋め込み（この見出しのアンカー）

## 問題別判定

| ID | 正答 | 意味照合結果 | AWS公式日本語根拠 | 判定 |
|---|---|---|---|---|
| `clf-c02-tech02-cli-001` | D | 既存シェルスクリプトからAWS操作を再現し、特定言語のアプリを作らない要件にAWS CLIを選ぶ意味が一致。SDK/Console/CloudTrailとの差異も10言語で一致。 | https://docs.aws.amazon.com/ja_jp/cli/latest/userguide/ （CLIでシェルスクリプトを開発しリソース管理） | PASS |
| `clf-c02-tech02-agent-extra-003` | C | メモリ・ローカルディスクに余裕がありGPU不要、CPU張り付きの動画変換にコンピューティング最適化インスタンスを選ぶ意味が一致。各誤答の適用領域も一致。 | https://docs.aws.amazon.com/ja_jp/ec2/latest/instancetypes/co.html ; https://docs.aws.amazon.com/ja_jp/ec2/latest/instancetypes/ec2-instance-type-specifications.html | PASS |
| `clf-c02-tech02-agent-extra-004` | A | EC2 CPU標準メトリクスが90%超を所定期間継続したとき状態を評価し既存通知先へ知らせる要件にCloudWatchメトリクスアラームを選ぶ意味が一致。EventBridge/Compute Optimizer/ステータスチェックとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html ; https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/ConsoleAlarms.html | PASS |
| `clf-c02-bill02-001` | C | 曜日変動する通常傾向から外れた支出を検出し通知する要件にCost Anomaly Detectionを選ぶ意味が一致。Pricing Calculator/Budgets/Cost Explorerとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/getting-started-ad.html ; https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/cad-user-notifications.html | PASS |
| `clf-c02-bill02-002` | B | 利用量・料金の詳細明細をS3へ継続出力し分析基盤へ取り込む要件にAWS Data ExportsでCUR 2.0を作る意味が一致。Budgets/Cost Explorer/Pricing Calculatorとの差異も一致。 | https://docs.aws.amazon.com/ja_jp/cur/latest/userguide/dataexports-create.html ; https://docs.aws.amazon.com/cur/latest/userguide/dataexports-create.html | PASS |



<a id="audit-kaq-audit-clf239-final-integrity-position325"></a>
### [kaq-audit-clf239-final-integrity.md（位置325個別実読）](#audit-kaq-audit-clf239-final-integrity-position325)

対象ID: `clf-c02-bill05-core-008`（正本配列位置325）

| 正答 | AWS公式日本語一次資料 | 問題別判定 |
|---|---|---|
| D | [バックフィルコスト配分タグ](https://docs.aws.amazon.com/ja_jp/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html) — 最大12か月のバックフィルを要求でき、履歴的にタグが付いている期間のコストデータへ反映される。 | PASS |

日本語正本＋en/de/es/fr/it/ko/pt/zh-CN/zh-TWの9翻訳を実読し、設問1、選択肢4、解説4、正答Dを10/10言語で確認。不一致・欠落なし。

<!-- audit-appendix-end -->
