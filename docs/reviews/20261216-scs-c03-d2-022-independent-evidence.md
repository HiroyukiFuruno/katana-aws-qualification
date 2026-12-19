# SCS-C03 d2-022 独立意味監査証跡

- reviewer: `/root/recovery_audit`
- target branch: `release/scs-independent-evidence-20261216`
- target HEAD: `1cad838388ea449ec4529eb3222ebb93ce42ca12`
- revision: 1 / 正答: C
- 現行10 localeのprompt、全4 choices text/explanation、correct、learningを実読。全localeで、Pod削除後のPod-bound token無効化とnamespace全体・EC2 instance profileとの区別が一致。
- Kubernetes直接根拠: https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/ — TokenRequestのprojected tokenはPod削除時または期限到達時に失効し、削除でbound service account tokenをexpireさせる。
- AWS EKS文脈: https://docs.aws.amazon.com/eks/latest/userguide/pod-configuration.html — EKS Podのservice account、web identity token file、kubeletによるtoken取得・更新を説明する。失効の直接根拠はKubernetes資料であり、AWS資料へ過剰帰属しない。
- d2-022固有のsource-policy補助条件（固定URL・非空説明・EKS context）は別途ローカルテスト済みで、本文の意味判定とは分離した。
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

|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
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

## scs-c03-d2-022
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/eks/latest/userguide/pod-configuration.html — EKS service-account projected token利用文脈。Pod削除時失効はKubernetes補助一次資料が直接支持する。
- Kubernetes補助一次根拠: https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/ — Pod-bound TokenRequest tokenはPod削除時にexpireする。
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

### 2026-12-19 の再照合

対象設問の全言語の内容は前回と一致。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
