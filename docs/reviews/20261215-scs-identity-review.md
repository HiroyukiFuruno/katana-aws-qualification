# SCS-C03 コンテナ認証問題の再確認

旧台帳を機械照合と意味実読に分離した後、各問題の日本語と9翻訳の全文を読み、別の担当も独立して同じ範囲とAWS資料を確認した。2026-12-15実施。

- ja SHA-256: aca056dedc16c90cf0a2ebc3f17b3e0424b7229b5bffb6337fd1d243e7e8abd3
- en SHA-256: 9a042019f6afa14cdfca422c81bd0f4f1101c32755fa48a6077771e294abb7b5
- de SHA-256: 8b1f78df630ce420dc28c5c7a69afae0486a3b5b13596b7bd06f1a2adae56b36
- es SHA-256: 597a1505f1e1513f50a554ecd6eda605db77e1ef142687aeb771759bd8b7887d
- fr SHA-256: a8eb192961d0980c9c0afa8080c96be6c635add03c6694d2cfd1f7016270eebc
- it SHA-256: fae3fa3466f554ef6bdaa0d1674cff42f57eeb10a7591a2fff7cc03476a1fb30
- ko SHA-256: 34f110cb88b5e1b96db94db76c378bb55a0aab913642b3935e692bca06007c06
- pt SHA-256: e5953eae71f9d8ceac6a541778ff2d20e49f38c4f13701321192e7820ee93fc5
- zh-CN SHA-256: 3c7c89475cc8ab5c5d83e40f8998421f1ab1a6a25a13dd0b6d8ec87e1d7eca54
- zh-TW SHA-256: 2c9ef3f932f774c7a67a904679a4d5ec67a77489daf2db5e8975f4a792ae65ab

## scs-c03-d4-011

- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/ja_jp/eks/latest/userguide/pod-identities.html — Pod IdentityはサービスアカウントとIAMロールを関連付け、OIDCプロバイダーを使わずにPodへ認証情報を提供する。
- AWS根拠: https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/access-policy-language-overview.html — オブジェクトARNのプレフィックスを用いてS3リソースの範囲を限定できる。
- 比較: 2つのPodの一方だけにS3の限定領域を許可し、OIDCを作らずノード権限を増やさない条件を10言語で確認。AのAgent・サービスアカウント・IAMロール、BのRBACとの混同、Cのノード権限拡大、DのARN指定のみでは認証情報を取得できない点を照合した。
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

## scs-c03-d4-012

- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/task_execution_IAM_role.html — タスク実行ロールはECRイメージ取得やCloudWatch Logsへの出力に使う。
- AWS根拠: https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/task-iam-roles.html — コンテナ内のアプリケーションのAWS API権限はタスクロールに付与する。
- 比較: ECRとログは成功しSDKからのDynamoDBアクセスだけ失敗する条件、正答Dのロール分離、A/B/Cの権限や用途の混同を10言語で照合した。正答とlearningの理由・概念も一致。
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

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-d4-011。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
