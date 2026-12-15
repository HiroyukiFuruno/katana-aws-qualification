# SCS-C03 PassRole 問題の再確認

旧台帳の機械照合を実読扱いした誤記を受け、問題と翻訳を読み直し、AWS資料を直接確認した記録。ファイル全体のハッシュはこの記録の冒頭に併記する。

- ja SHA-256: 14b5f8b3beb8939aff5f79febeb4026b0b5d2bee71fee97446d45390ea995617
- en SHA-256: a7efe376793d8b8c70fd9025fb6b1a93005664bfb846015257470a3a21067bbb
- de SHA-256: 53deca78509c8e40444eb5da93ddee1737bf1c9313e66afe74b22815ee22b975
- es SHA-256: 89cf3371a8c5761b17ae84d7c5ae84874adabb05721d9714d2ad984f3cbb377a
- fr SHA-256: 017b045ae1e18fdc78da9f5cd300d772aa3e67fc6061fa8c9a89f26b7770ce19
- it SHA-256: 59907a273b3a349d821e4198533ec0242da6521c6d837e1e0fd1cb48fd1638a7
- ko SHA-256: 25db437066fb5c7778e39902014d625dbf14b50697ba9abec9621938e0fb5b67
- pt SHA-256: c9396a574d7b3fb2e6d126797b3d9640307e73c8aad93b4056812e23f0005416
- zh-CN SHA-256: babcada8a0cf617aa2602f09d5d16eba925cd3a62915585dce226a1858685eb8
- zh-TW SHA-256: c0b5c2be9c1ad33955e81a7535159dc3b64cc0e3a092e9010ca6b4d5ac8f5cd5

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
