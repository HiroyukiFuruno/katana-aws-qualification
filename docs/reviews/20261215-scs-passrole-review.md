# SCS-C03 PassRole 問題の再確認

旧台帳の機械照合を実読扱いした誤記を受け、問題と翻訳を読み直し、AWS資料を直接確認した記録。ファイル全体のハッシュはこの記録の冒頭に併記する。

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

## scs-c03-d4-010

- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/id_roles_use_passrole.html — PassRoleの対象ロールはリソースで限定でき、PassedToServiceで渡し先サービスを限定できる。Lambdaに渡される例も記載されている。
- AWS根拠: https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/security_iam_troubleshoot.html — Lambdaにロールを渡すにはPassRoleの許可が必要。
- 判断: AはLambdaへの信頼を置換するため不適、BはAssumeRoleとPassRoleを混同、Cはサービスを限定しても渡せるロールが広すぎる。Dは指定ロールとLambdaに限定し、CI自身へのAssumeRoleを追加しない。
- 2026-12-15にAWS日本語資料を検索・本文確認。対象JSONから各言語のprompt、4選択肢と各解説、correct、learning.reason/conceptを抽出し、以下を比較した。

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

対象設問の全言語の内容は前回と一致。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
