# data-protection final12 自己完結性レビュー

実施日: 2026-12-16
対象clone: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
branch: release/fundamentals-completion-20261216
asset: public/fundamentals/delivery/data-protection.json
asset SHA-256: `f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294`
contentHash: `59fdef77be4a631349adb27004215f82a4fc845908eb70dab2f71491975d62d5` / contentVersion: `b8dc93deead14b0586a29b7ca31dfa3633af185a37f30509dea73f23bf8036ff`

## 判定
### fund-data-101 — PASS
- revision: `2`; correct: `A`
- prompt: Web担当者は、顧客情報をブラウザから注文APIに送るとき、通信経路上の第三者が内容を読み取れないようにしたいと考えています。この要件に直接対応する設定を1つ選んでください。
- choices: A: HTTPS/TLSを使う; B: S3の保存時暗号化だけを有効にする; C: KMSキーの名前をログへ出す
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=ブラウザ→注文API、前提=経路上第三者からの秘匿、要件に直接対応するTLSが明確。A/B/Cの区別も成立。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-102 — PASS
- revision: `2`; correct: `A`
- prompt: Web担当者は、HTTPSで受け取った請求書をS3に保存します。組織は保存した請求書に指定のKMSキーを使うよう定めています。この要件を確認する際の判断として誤っているものを1つ選んでください。
- choices: A: HTTPSを使っていることを確認すれば、指定のKMSキーで保存したと判断できる。; B: 保存した請求書の暗号化方式がSSE-KMSで、キーが組織指定のものか確認する。; C: アプリケーションが書き込みに使用する実行ロールに、対象のKMSキーを利用するための権限があるか確認する。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=HTTPS受信後のS3請求書、前提=指定KMSキーで保存、誤りを1つ選ぶ条件が明確。HTTPSと保存暗号化を分離できる。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-103 — PASS
- revision: `3`; correct: `A,C`
- prompt: 注文システムのセキュリティ担当者は、ブラウザから注文APIへ送った住所が、注文APIからS3へ保存されるまでの保護を検証しています。組織の要件は、通信中の暗号化と、S3の保存時に指定のKMSキーを使うことです。確認すべきことを2つ選んでください。
- choices: A: ブラウザとAPIの間、およびAPIとS3の間の両方でTLSを使用していることを確かめる。; B: APIがS3へ書き込みに成功していれば、その通信ではTLSを使っていると判断する。; C: 保存したS3オブジェクトがSSE-KMSで暗号化され、指定のKMSキーが使われていることを確かめる。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=ブラウザ→API→S3、前提=通信中TLSとS3 SSE-KMS指定キー、2つ選択の対象が明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-104 — PASS
- revision: `3`; correct: `B,C`
- prompt: 注文APIの運用担当者は、APIの実行ロールでSSE-KMSによって暗号化されたS3オブジェクトを読み取ると、AccessDeniedが返ることを確認しました。APIは既に実行ロールを引き受けています。この読み取り失敗の調査や対応として誤っているものを2つ選んでください。
- choices: A: 実行ロールに対象オブジェクトの読み取りと対象KMSキーでの復号がそれぞれ許可されているかを調べる。; B: KMSキーを名前で検索できれば復号は許可されていると判断し、復号権限は調べない。; C: 実行ロールの信頼ポリシーだけを確認し、APIがロールを引き受けられるならS3の読み取りも許可済みと判断する。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=実行ロールでSSE-KMS S3を読むAPI、前提=ロール引受済み、誤り2つの判断に必要な権限境界が明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-105 — PASS
- revision: `4`; correct: `A`
- prompt: 注文処理の運用担当者は、実行ロールのIAMポリシーに、同じAWSアカウントのカスタマーマネージドKMSキーでのkms:Decryptを許可しました。対象キーのキーポリシーはIAMポリシーによる許可を有効にしておらず、実行ロールを直接許可する設定もグラントもありません。この状態について誤っている説明を1つ選んでください。
- choices: A: 実行ロールのIAMポリシーで許可したので、現在の設定で対象キーを使って復号できる。; B: 許可をIAMポリシーで管理する場合、対象キーのキーポリシーでアカウントのIAMポリシーを使った許可を有効にする。; C: キーポリシーがIAMによる許可を有効にし、実行ロールに対象キーでのkms:Decryptが許可され、明示的な拒否もなければ、グラントを発行せずに復号できる。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=同一アカウントのカスタマーマネージドキー、前提=IAM許可のみでkey policy側のIAM許可有効化なし、誤り1つが明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-106 — PASS
- revision: `3`; correct: `A,C`
- prompt: 注文アプリケーションの担当者は、実行ロールからAWS Secrets Managerのデータベース認証情報を取得できるようにします。シークレットは同じアカウントのカスタマーマネージドKMSキーで暗号化されています。取得をシークレットのARNに限定したうえで、復号権限をIAMポリシーで付ける際に必要な対応を2つ選んでください。
- choices: A: 実行ロールのIAMポリシーで、対象のKMSキーのARNに対してkms:Decryptを許可する。; B: 実行ロールのIAMポリシーで、アカウントにあるすべてのKMSキーに対してkms:*を許可する。; C: 対象キーのキーポリシーで、アカウントのIAMポリシーによる使用許可が有効になっていることを確認する。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=同一アカウントのSecrets Manager secret、前提=ARN限定＋IAMで復号、必要な2対応が明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-107 — PASS
- revision: `3`; correct: `A,B`
- prompt: AWS Backupのジョブは成功しました。復旧可能性を確認する次の手順として誤っているものを2つ選んでください。
- choices: A: 成功通知を保存して終了する; B: 本番DBへ無条件に上書き復元する; C: 分離した復元先へ戻し、整合性とアプリ接続を確認する
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=成功したBackup job後の復旧可能性、前提=復元先で検証する手順、誤り2つの対象が明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-108 — PASS
- revision: `2`; correct: `B`
- prompt: 注文サービスの運用チームは、障害に備えてデータベースのバックアップから注文データを復元できるかを検証します。復旧時間と失ってよいデータの量には目標があります。検証手順として誤っているものを1つ選んでください。
- choices: A: 復旧時間を測りRTOと比較する; B: 復元後の注文件数を確認しない; C: 復旧時点を確認しRPOと比較する; D: 分離した復元先を決めて試す
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=注文DBの復元検証、前提=RTO/RPO目標あり、復元後件数確認を含む手順の誤りが明確。数値目標自体は不要。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-109 — PASS
- revision: `3`; correct: `A,B`
- prompt: 注文サービスの運用チームは、注文データベースが使えなくなった場合の訓練を行います。バックアップを別のデータベースに復元して、障害発生から30分以内に注文サービスを再開できるか確認します。この判断に必要な確認を2つ選んでください。
- choices: A: 障害発生を想定した時点から、復元先に切り替えて注文を受け付けられるようになるまでの時間を測る。; B: 注文アプリケーションを復元先に接続し、テスト注文の登録と、復元時点にある注文の照会が成功することを確認する。; C: データベースの復元ジョブが成功すれば、注文サービスを再開できたと判断する。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=別DBへの復元訓練、前提=障害から30分以内のサービス再開、時間計測とアプリ接続確認の2点が明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-110 — PASS
- revision: `3`; correct: `B`
- prompt: 運用担当者が、外部APIのトークンを使う注文アプリケーションを点検しています。トークンを安全に管理するため、優先して修正する箇所を1つ選んでください。
- choices: A: トークンはSecrets Managerに保存され、注文アプリケーションが実行ロールで取得している。; B: トークンが平文の定数としてソースコードに記録され、リポジトリの変更履歴にも残っている。; C: APIのエラーをログに残すときに、トークンそのものを記録する欄を除いている。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=外部API tokenの注文アプリ、前提=安全管理の優先修正、平文ソース保存が明確な問題。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-111 — PASS
- revision: `3`; correct: `A`
- prompt: 注文アプリケーションの開発担当者は、実行ロールにAWS Secrets Managerの権限を付けます。アプリケーションがSecrets Managerで行うのは、シークレットsecret-aの値の取得だけです。IAMポリシーに付ける権限として最も適切なものを1つ選んでください。
- choices: A: secret-aのARNを対象として、secretsmanager:GetSecretValueを許可する。; B: アカウント内のすべてのシークレットに対してsecretsmanager:GetSecretValueを許可する。; C: secret-aのARNを対象として、secretsmanager:DescribeSecretだけを許可する。
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=secret-aの値取得のみ、前提=実行ロールに付与する最小権限、ARN対象とGetSecretValueの組み合わせが明確。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

### fund-data-112 — PASS
- revision: `2`; correct: `B,C`
- prompt: 注文アプリケーションの担当者が、AWS Secrets Manager でデータベースの認証情報をローテーションした後の動作を確認します。確認方法として誤っているものを2つ選んでください。
- choices: A: アプリが新しい値で接続できることを確認する; B: 旧値を障害ログへ出して比較する; C: 実行ロールを管理者へ変更する; D: ログ・エラー応答に値が出ていないことを確認する
- explanation field: `None`
- learning field: `None`
- 自己完結性: 対象=Secrets Manager DB credential rotation後、前提=確認方法の誤り2つ、旧値のログ出力と管理者化が明確な誤り。
- 問題点: explanation と learning が現行final assetで未設定。設問の対象・前提は判定可能だが、解答理由を教材内で提供する自己完結性は不足。

## 総括
12問すべて、promptと選択肢だけで対象・前提・選択要求は判定可能（自己完結性 PASS）。ただし12/12で `explanation: null`、`learning: null` のため、解答理由・誤答理由を設問asset内で読めない。これは設問条件の自己完結性とは別の教材品質上の残課題（P1候補）として報告する。
問題文・翻訳・asset・tracked fileは変更していない。
