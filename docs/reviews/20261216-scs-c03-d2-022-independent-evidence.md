# SCS-C03 d2-022 独立意味監査証跡

- reviewer: `/root/recovery_audit`
- target branch: `release/scs-independent-evidence-20261216`
- target HEAD: `1cad838388ea449ec4529eb3222ebb93ce42ca12`
- revision: 1 / 正答: C
- 現行10 localeのprompt、全4 choices text/explanation、correct、learningを実読。全localeで、Pod削除後のPod-bound token無効化とnamespace全体・EC2 instance profileとの区別が一致。
- Kubernetes直接根拠: https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/ — TokenRequestのprojected tokenはPod削除時または期限到達時に失効し、削除でbound service account tokenをexpireさせる。
- AWS EKS文脈: https://docs.aws.amazon.com/eks/latest/userguide/pod-configuration.html — EKS Podのservice account、web identity token file、kubeletによるtoken取得・更新を説明する。失効の直接根拠はKubernetes資料であり、AWS資料へ過剰帰属しない。
- d2-022固有のsource-policy補助条件（固定URL・非空説明・EKS context）は別途ローカルテスト済みで、本文の意味判定とは分離した。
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
