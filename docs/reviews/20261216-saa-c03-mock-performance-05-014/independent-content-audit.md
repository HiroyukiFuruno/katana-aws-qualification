# SAA-C03 mock-performance-05..14 独立再レビュー

- reviewer: `/root/content_audit`（既存self-audit作成者 `/root/recovery_audit` とは別）
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/clf-dva-audit-20261216` / `70302253559efd1d770e7e17b9901f72a20c35ea`
- source: `public/courses/saa-c03/mock-questions.json`, revision 2, IDs `mock-performance-05`〜`14`
- 判定: self-auditの独立再レビュー。formal ledgerへの昇格はしていない。

## 現行asset SHA

| locale | SHA-256 |
|---|---|
| ja | `d8c3db31cd4100ae420a04263ce82dc814816ca6494c1fa60fd263e751b74139` |
| en | `84b955411540ed0e35f49e929120e2887143b7eb99289261b1abf98af9cbc720` |
| de | `3fbf19c31cee187e00b52ec34474d2fadbc6e5cc1ff546085fe155646b6e0241` |
| es | `9990c959b6e8bdbb0baa4ab698628aa2e73baee941adb6e4638059a519000714` |
| fr | `449c2357f64f705eae10699a8b7eabe143e29d02e1e6aea93ea257cbbb06b0a7` |
| it | `3a044c7f153ff3f88ff0b77345778afaa1f03b7b532d21304043dc0cd1961dea` |
| ko | `98b8930df9fac25f5009cb2f0eea08abc568081dd52318294f2e8a0537b132bf` |
| pt | `4542af0f5d784648d3d0de42e8c04b7c0a41e11763dbbb6bf8cb608f0731cdcb` |
| zh-CN | `977668e13caaeb96dbcae34f1527ac73697deefb3ab514059e13629cfa1c9344` |
| zh-TW | `1f5e880acee28603f054767e1c40b621952a9cc39209f4358859fcb657af9844` |

## ID別実読判定

10 IDについて、正本と `en/de/es/fr/it/ko/pt/zh-CN/zh-TW` の各 prompt、A〜E全choice text/explanation、learning.reason/concept、正答を照合した。全IDでchoice ID・正答・決定条件の意味は一致した。

| ID | 正答 | 10言語で確認した決定条件 | AWS根拠と推論境界 |
|---|---|---|---|
| mock-performance-05 | B,E | multipartは失敗partのみ再送、Transfer Accelerationはedge経由の長距離転送。 | S3 multipart/Transfer Accelerationが直接支持。推論なし。`https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html`, `https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html` |
| mock-performance-06 | A | Aurora Auto Scalingでread replicaを増減し、reader endpointへ集計poolを送る。 | Auto Scaling/reader endpointの直接資料は再確認要。既存URLだけではP1ではないが、URL到達未回収のためpartial。 |
| mock-performance-07 | D | RDSをsource of truth、cache-aside、TTL≤30秒、miss/障害時RDS fallback。 | ElastiCache lazy loading/TTLとcache障害継続が直接支持。RDSを正本とするのはシナリオ適用。`https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html` |
| mock-performance-08 | A | Enhanced Fan-Out登録consumerがshardごとの専用read throughputを得る。 | AWS本文が共有/専用throughputを直接支持。`https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html` |
| mock-performance-09 | A | 既存aliasにProvisioned Concurrencyをピーク前からscheduleし、時間外は解除。 | Provisioned concurrencyが初期化済み環境・追加課金・alias/version指定を直接支持。scheduleはシナリオ適用。`https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html` |
| mock-performance-10 | D | 既知の開始時刻・必要台数をscheduled scalingで事前設定。 | EC2 scheduled scaling資料が直接支持。known eventへの適用も自然。 |
| mock-performance-11 | C,D | Parquetで列を絞り、日付partition predicateで対象日だけ読む。 | Athena columnar/partitionsが直接支持。 |
| mock-performance-12 | B | Global Acceleratorの固定Anycast IPでNLBへTCP routingし、DNS cacheに依存しない。 | Global Accelerator資料が直接支持。既存接続の無瞬断移行を主張していない点も正確。 |
| mock-performance-13 | C | FSx for Windows File Server Multi-AZをAD参加、SMB/Windows ACLとAZ failover。 | FSx Windows Multi-AZ資料が直接支持。 |
| mock-performance-14 | D | FSx for Lustreの共有POSIX/HPC並列I/OとS3 data repository連携。 | FSx Lustre資料が直接支持。 |

## locale別境界

全9翻訳について、05の「failed parts/edge」、06の「reader endpoint/replicas」、07の「source of truth/cache-aside/TTL/fallback」、08の「dedicated shard throughput」、09の「alias/provisioned/time window」、10の「scheduled capacity」、11の「Parquet/partition」、12の「Anycast/TCP/NLB」、13の「SMB/AD/ACL/Multi-AZ」、14の「POSIX/Lustre/S3 repository」が保持され、正答変更や主要条件脱落はなかった。翻訳意味はPASS相当だが、formal reviewedではない。

## 指摘

1. 既存self-auditの10 SHAは、全localeで再計算一致した。
2. `mock-performance-06`はAurora Auto Scaling/reader endpointの直接URL到達をこのレビューで回収できていないため、意味判定はPASSだが根拠判定はpartial。formal gateでURL実検証が必要。
3. そのほかP0/P1相当の教材・翻訳不備は確認できなかった。AWS本番環境での性能測定は実施していない。
