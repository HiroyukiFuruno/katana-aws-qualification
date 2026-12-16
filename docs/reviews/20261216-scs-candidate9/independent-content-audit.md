# SCS-C03 d1-025〜028 / d2-018〜021 / d2-023 独立実読

- reviewer: `/root/content_audit`（候補作成者とは別の独立再読）
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/clf-dva-audit-20261216`
- HEAD: `70302253559efd1d770e7e17b9901f72a20c35ea`
- 対象: 現行SCS-C03 mockの9問、各10 locale。`d2-022`は正式ledger統合済みのため除外。
- 現行10 asset SHAはcandidate ledgerと一致（ja `14b5f8b3beb8939aff5f79febeb4026b0b5d2bee71fee97446d45390ea995617`、en `a7efe376793d8b8c70fd9025fb6b1a93005664bfb846015257470a3a21067bbb`、de `53deca78509c8c40444eb5da93ddee1737bf1c9313e66afe74b22815ee22b975`、es `89cf3371a8c5761b17ae84d7c5ae84874adabb05721d9714d2ad984f3cbb377a`、fr `017b045ae1e18fdc78da9f5cd300d772aa3e67fc6061fa8c9a89f26b7770ce19`、it `59907a273b3a349d821e4198533ec0242da6521c6d837e1e0fd1cb48fd1638a7`、ko `25db437066fb5c7778e39902014d625dbf14b50697ba9abec9621938e0fb5b67`、pt `c9396a574d7b3fb2e6d126797b3d9640307e73c8aad93b4056812e23f0005416`、zh-CN `babcada8a0cf617aa2602f09d5d16eba925cd3a62915585dce226a1858685eb8`、zh-TW `c0b5c2be9c1ad33955e81a7535159dc3b64cc0e3a092e9010ca6b4d5ac8f5cd5`）。

## ID別判定

全9問×10 localeで、prompt、全 choices の text/explanation、correct、learning.reason/conceptを現行assetから再読した。正答・主要誤答・条件変更の意味逆転はなかった。

|ID|正答|AWS直接資料|直接事実/推論|判定|
|---|---|---|---|---|
|d1-025|D|https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html|`srcaddr`と`pkt-srcaddr`でNAT/ENIのアドレスと元パケット送信元を区別する事実。複数subnet分類は適用推論|PASS|
|d1-026|D|https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-access-logs.html|NLB access logのTLS fieldsはTLS listener要求に関係する事実。TCP listenerでbackend終端の実TLS versionをbackend側で記録する部分は設問適用推論|PARTIAL（backend記録の補助根拠要）|
|d1-027|C|https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html|S3 server access loggingのtarget bucketは同一account/Regionが必要。最初に同一条件の監査bucketへ配信し後で集約は適用推論|PASS|
|d1-028|C|https://docs.aws.amazon.com/securityhub/latest/userguide/automation-rules.html|Automation ruleのcriteria/actionsでfinding severity等を更新できる。critical assetだけを上げるのはfinding属性への適用|PASS|
|d2-018|A|https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html|StandbyでLBから外し、desired capacityをdecrementしなければreplacementを起動する事実。上限確保済み条件への適用|PASS|
|d2-019|A|https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html|SCPはmember accountのIAM users/roles全体を制限し、許可を付与しない。調査roleの閲覧経路を維持するにはSCP条件/別account等を検証する必要があり、「調査roleは無条件に通る」とは言えない|PARTIAL（role除外条件を明記要）|
|d2-020|C|https://aws.amazon.com/security/vulnerability-reporting/|第三者AWS利用のなりすましをTrust & Safety abuse窓口へ通報する選択は妥当。ただし現行sourceはAWS製品脆弱性報告ページで、選択肢のTrust & Safety abuse窓口を直接支持しない|PARTIAL（abuse報告公式資料へ差替/補助要）|
|d2-021|D|https://docs.aws.amazon.com/lambda/latest/api/API_UpdateEventSourceMapping.html|UUID単位でevent source mappingを無効化でき、他triggerを維持できる。実行中の取り消し不要・保持期間十分の適用|PASS|
|d2-023|B|https://docs.aws.amazon.com/config/latest/APIReference/API_PutRemediationConfigurations.html|APIはremediation configurationを設定するが、修復直前の再読込・現状態が非準拠時のみ変更するrace-safe手順を直接定義しない|PARTIAL（current-state再評価の補助根拠要）|

## locale境界

全9問で en/de/es/fr/it/ko/pt/zh-CN/zh-TW は、正本と同じ境界を保持した。特に d1-025の `srcaddr`/`pkt-srcaddr`、d2-018のstandby/replacement、d2-021のmapping UUID単位無効化、d2-023の評価時点と実行時点の差、d2-020の脆弱性報告と不正利用報告の区別に翻訳逆転はない。

## 残課題

P1相当のsource不足候補は d1-026、d2-019、d2-020、d2-023。問題文・翻訳の修正は今回提案しない。backend TLS記録、調査roleのSCP除外条件、AWS Trust & Safety abuse窓口、Config remediation直前再評価を直接支持するAWS一次資料を補助sourceUrlsへ追加してからreviewed昇格する。tracked・正式ledgerは変更していない。
