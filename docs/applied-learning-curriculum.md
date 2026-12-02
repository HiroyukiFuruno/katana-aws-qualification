# 応用学習のサービス別カリキュラム

運用担当者や設計者が、実務の要件を読んで AWS の構成や対応を選び、理由と確認方法を説明できるようにする。サービスを選ぶと短い教材と練習に進む。条件を変えた課題で必須の判断をすべて確認した時点で、単元の学習完了を記録する。

## 公開中の事例と新しい単元

| 公開中の事例 | 補助演習として参照する単元 | 事例で見直すところ |
| --- | --- | --- |
| 非公開のアプリケーションから S3 を使う | VPC、IAM、S3、EC2・Elastic Load Balancing | 利用者から ALB、アプリから S3 までの各接続と権限の境界 |
| 注文 API の遅延を調べる | CloudWatch、ECS、RDS for PostgreSQL | 同じ操作の比較、タスクと依存先の観測点、DB 接続待ち |
| 段階的なデプロイを安全に戻す | EC2・Elastic Load Balancing、CloudWatch、RDS for PostgreSQL | 対象範囲を限った変更、停止条件、共有データの復旧 |

公開順は VPC、IAM、S3、EC2・Elastic Load Balancing、CloudWatch を先行の目安とする。単元ごとに検証を終えた段階で公開する。既存カタログにある RDS for PostgreSQL と ECS も、それぞれの設計判断と確認問題を持つ単元として追加する。デプロイの停止条件は既存事例から各単元の判断へつなぐ。 [現行の応用学習](https://kaq.katana-projects.org/ja/study/applied/) [親Issue #151](https://github.com/HiroyukiFuruno/katana-aws-qualification/issues/151)

## 先行する五つの単元

| 単元 | 学習後にできる実務判断 | 前提の基礎単元 | 図で説明する関係 | 条件を変えた確認と実務での確かめ方 |
| --- | --- | --- | --- | --- |
| Amazon VPC（#157） | 非公開 EC2 で S3 向けの接続と外部 HTTPS 向けの接続を設計し、片側の AZ だけで起きる通信失敗を調べる。 | 通信の基礎、CIDR とサブネット、ルーティングと接続 | リージョン、VPC、AZ、サブネットを分け、EC2 から S3 のゲートウェイエンドポイント、ゾーン NAT ゲートウェイ、インターネットゲートウェイへの経路を区別する。 | 両側で同じ資格情報を使用する条件で、サブネットに関連付く経路と要求・応答を比較する。S3 からの HTTP 403 では到達先と選ばれた経路を確認したうえで権限の評価に進む。 |
| AWS IAM（#158） | ECS のアプリケーションが必要な S3 オブジェクトを読み取れるように、一時的な認証情報と最小権限を設計する。 | 認証と認可、主要 AWS サービス | ECS タスク、IAM ロール、S3 の境界を示し、タスクがロールを引き受ける条件と認証後の API の許可を分ける。 | ロール取得に失敗する条件と、取得後に S3 への読み取りが拒否される条件で、異なるポリシーを確認する。許可対象と範囲外のアクセスを個別に試験する。 |
| Amazon S3（#159） | 非公開の業務ファイルにアクセスさせ、暗号化、誤削除からの復旧を要件に合わせて設計する。 | 認証と認可、データ保護、主要 AWS サービス | アプリケーションの実行主体、バケット・オブジェクト、鍵の所有・認可の境界を置く。バージョンと削除マーカーの関係を別の比較図で示す。 | ブロックパブリックアクセスを保ったまま、アプリの権限を確認する。鍵の許可が失われた条件や削除マーカーを作成した条件では、それぞれの復旧手順を選ぶ。 |
| Amazon EC2・Elastic Load Balancing（#160） | 公開 ALB と非公開 EC2 を複数 AZ に配置し、利用者への配信を続けながら異常なターゲットを調べる。 | 主要 AWS サービス、CIDR とサブネット、ルーティングと接続 | ALB が受ける接続と EC2 へ開く接続、リスナー、ターゲットグループ、正常性の確認を分ける。 | 一方の AZ のターゲットだけが異常になる条件で、正常性チェックの理由、許可する通信、変更の順序を選ぶ。各 AZ の正常性と利用者の応答を確認する。 |
| Amazon CloudWatch（#161） | 注文 API の同じ操作、集計期間、リクエスト数を揃え、遅延の原因候補を絞り込む。 | 監視と改善、テストと品質ゲート、主要 AWS サービス | ALB、アプリ、依存先ごとに、リクエストが通る場所と計測する場所を区別する。 | リクエストが減った場合と計測が止まった場合の見分け方を答える。接続待ちが増えた別条件ではメトリクス、ログ、トレースの比較対象と停止条件を選ぶ。 |

単元ごとの仕様は公式日本語資料で確かめる。 [ECS タスクの IAM ロール](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/task-iam-roles.html) [S3 のバージョニングの動作](https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/versioning-workflows.html) [ALB のターゲットの正常性](https://docs.aws.amazon.com/ja_jp/elasticloadbalancing/latest/application/target-group-health-checks.html) [アラームの欠落データ](https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html)

## VPC のスライド構成と検証

1. 事業の要件を読み、S3 上の添付ファイルと外部 HTTPS API の二つの宛先に分ける。章題、構成の目的、判断する前提を同じ導入にまとめる。
2. 2つの AZ のサブネットに EC2 と各ゾーンの NAT ゲートウェイを置き、VPC と S3 の境界を構成図でたどる。
3. S3 のプレフィックスリストからゲートウェイエンドポイントへ到達する経路と、それ以外の外部 IPv4 通信を互いに比較する。
4. 宛先への経路、要求と応答の許可、API の認可を順に確認する。両方の AZ で同じオブジェクトと操作を使って比較する方法を練習する。
5. 独立した問題で、片方の AZ の S3 接続だけがタイムアウトする条件と、S3 が明示的に HTTP 403 を返す条件を使う。各問題に送信元、宛先、各 AZ の結果、比較すべき設定を明記する。解説前に行動と理由を回答する。
6. 定着の確認では後日、別リージョンの S3 とオンプレミスへの接続を扱い、ゲートウェイエンドポイントが使える境界と次の設計判断を確かめる。

受け入れでは、構成図で経路と設定の関係をたどれること、選択肢ごとに設問の前提から正誤を説明できること、到達と認可の結果が一致することを照合する。比較する経路や明確な AWS サービスの応答を問題に示し、たとえば VPC エンドポイントへの経路が欠けると必ずタイムアウトするという前提は置かない。 [Amazon VPC](https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/what-is-amazon-vpc.html) [S3 のゲートウェイエンドポイント](https://docs.aws.amazon.com/ja_jp/vpc/latest/privatelink/vpc-endpoints-s3.html) [NAT ゲートウェイ](https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/vpc-nat-gateway.html)

## 後続のサービス

| 単元 | 実務で扱う判断 | 既存教材との接続 |
| --- | --- | --- |
| Amazon RDS for PostgreSQL（#174） | データの誤更新が起きたとき、復元可能な時点と業務の制約を照合し、復元先を検証して接続を切り替える。 | 注文 API、デプロイと復旧。 [時点復元の日本語資料](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_PIT.html) |
| Amazon ECS（#175） | 一部のタスクでだけ応答が悪化したとき、タスク定義、正常なタスク、依存先を比較し、どの変更を戻すか判断する。 | 注文 API、CloudWatch 単元。 [ECS のデプロイの日本語資料](https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/deployment-type-ecs.html) |

## 資格別学習との対応

- **VPC**　SAA-C03 のセキュアなアーキテクチャの設計と、SOA-C03 のネットワークとコンテンツ配信のうち、経路の設計と到達性のトラブルシューティングに対応する。
- **IAM**　SAA-C03 の AWS リソースへのセキュアなアクセス設計と、SOA-C03 のセキュリティとコンプライアンスのうち、ロールとアクセス制御に対応する。
- **S3**　SAA-C03 のデータ保護とストレージの選択、SOA-C03 のデータ保護と復元のうち、公開範囲、暗号化、誤削除への保護に対応する。
- **EC2・Elastic Load Balancing**　SAA-C03 のレジリエントな設計と、SOA-C03 の信頼性と事業の継続性のうち、複数 AZ、正常なターゲットへの配信に対応する。
- **CloudWatch**　SOA-C03 のモニタリング、ログ記録、分析、修復、パフォーマンスの最適化のうち、対象のメトリクスの選択と調査に対応する。

公開時は資格、公式ガイドの日本語版、該当する分野・技能、対応理由、確認日を単元に記録する。単元からその技能を扱う資格別教材へ移動できるようにする。 [SAA-C03 日本語試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) [SOA-C03 日本語試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html)

## 単元の公開判定

- 日本語原稿を AWS 公式日本語資料と照合し、学習者が対象、制約、選択と確認方法を説明できるようにする。本文・図・設問で扱う用語を用語集に収録し、必要な基礎単元へのリンクを検査する。
- 図は学習者が境界や経路を判断する箇所に置く。Draw.io と掲載用 SVG を保持し、日本語と共通英語のラベル、方向、条件を揃える。全10言語で図・出典・設問の意味を確認し、320px・文字拡大と明暗両テーマで操作を検査する。
- 解説前に変更条件下の行動と理由を確認する。誤答、必須項目を満たした完了、後日の定着確認を区別して表示・保存する。再開と実際の保存範囲を確かめる。
- 教材図と確認問題が模擬試験に出ないことを検査する。対象単元のレビュー、ビルド、公開URL、判定の回帰検査を Issue に記録する。 [教材と図解のレビュー手順](learning-content-review.md)
