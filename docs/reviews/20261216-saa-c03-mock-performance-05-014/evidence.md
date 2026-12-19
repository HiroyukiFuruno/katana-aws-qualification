# SAA-C03 mock-performance-05〜14 isolated evidence (2026-12-16)

- reviewer: `/root/recovery_audit` (initial) and `/root/content_audit` (independent)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/clf-dva-audit-20261216` / `70302253559efd1d770e7e17b9901f72a20c35ea`
- revision: all 10 questions are revision 2. Japanese and 9 translations were read for prompt, all choices/explanations, learning and answer.
- ja SHA-256: ac796ab878be11301d7bee9d78cf72c737fbee9ee3c3cc2ce73a5353f2ff1ef5
- en SHA-256: a366ce8ccd11df196b31e972397bf257e562768f917da07f44c63a5a62cdb9ac
- de SHA-256: 02e8b57970d79d165a9456ca24a4648f1cc2ff9b091ad149cad1501687e3edac
- es SHA-256: 90f58ff71f8f71e446ad3fde6424027fc0d1ce30d4181ff1afb71b663520b2f5
- fr SHA-256: 2d805af785360856624fb2e0208e08cc9ed4d9945010141496d2ef7004f9d89e
- it SHA-256: fd75b84ec2a6aa4a8e53ad9e52b044ee82057ac32c45dc4de6f3756938bdccf4
- ko SHA-256: 7dbd44f2f55bbfadfd9db9f0f05fb7d9fba206d5ff3e1962dd5b00353d41d7c8
- pt SHA-256: 6133f19e4773e39706c0d147c2e2162b847572905edda86de46a7bab1c170099
- zh-CN SHA-256: a78ac1615365d347361feac943b2a2fe0964328b363f5393345cf022292ac6ca
- zh-TW SHA-256: d52018fbc28da7a22ccb7cf76ce1af238f3b70dd2d3fbb74ea075818139aff77

## 2026-12-19 改訂後の再確認

05〜14の各問で、下記の判断条件と正答を改訂後の日本語に照らして確認した。9言語について、この10問の設問文・選択肢・理由・解説・正答が前回の検査対象と同一であることを照合し、変更された見出しを確認した。上のファイル識別値は改訂後の配信内容に対応する。

- 05・06　転送距離と再送単位は別の要件で、BとEが必要。集計の読み取り負荷はリーダーに分け、Aで台数も調整する。
- 07・08　キャッシュ障害時にもDBを読めるDと、検知処理の帯域を独立させるA。保持期間を延ばしても読み取り帯域は分かれない。
- 09・10　初期化済み環境を時間指定で確保するAと、準備に8分かかるため販売前に増設するDを区別する。
- 11・12　列と日付の両方で読み取りを減らすCとD、固定IPでリージョンを切り替えるB。DNSのTTL短縮だけでは固定IPを提供できない。
- 13・14　Windows ACLとAZ障害時の復旧を両立するC、並列I/OとS3連携を両立するD。バックアップだけでは自動切り替えを満たさない。

## mock-performance-05
- revision: 2 / 正答: B,E
- AWS根拠: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html — multipart parts; https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html — edge transfer.
- 直接事実: failed multipart parts can be retransmitted and Transfer Acceleration uses edge locations. 推論: stated long-distance scenario makes these choices suitable.
|locale|prompt|choices|explanation|answer|learning|判定|
|ja|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B,E|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B,E|確認済み|PASS|

## mock-performance-06
- revision: 2 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Integrating.AutoScaling.html — Aurora Replica Auto Scaling and reader endpoint; https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html — reader endpoint distribution.
- 直接事実: Aurora Auto Scaling adds/removes reader replicas and reader endpoint routes read connections. 推論: separate aggregate read pool and read-heavy workload make A appropriate. Parent independently confirmed direct URLs HTTP 200.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## mock-performance-07
- revision: 2 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html — lazy loading/cache-aside and TTL.
- 直接事実: cache-aside and TTL are documented. 推論: RDS source of truth and fallback on miss/expiry follow the scenario.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## mock-performance-08
- revision: 2 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html — Enhanced Fan-Out dedicated read throughput.
- 直接事実: registered EFO consumers receive dedicated shard read throughput. 推論: EFO is selected for stated consumer contention.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## mock-performance-09
- revision: 2 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html — initialized environments and alias/version configuration.
- 直接事実: Provisioned Concurrency keeps environments initialized. 推論: schedule it on the existing alias before the known peak and release outside the window.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## mock-performance-10
- revision: 2 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html — scheduled actions change desired capacity.
- 直接事実: scheduled scaling changes capacity at specified times. 推論: known event start time justifies pre-scheduling.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## mock-performance-11
- revision: 2 / 正答: C,D
- AWS根拠: https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html — Parquet columnar storage; https://docs.aws.amazon.com/athena/latest/ug/partitions.html — partition pruning.
- 直接事実: Parquet and partitions reduce scanned data. 推論: date predicate matches the stated query pattern.
|locale|prompt|choices|explanation|answer|learning|判定|
|ja|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C,D|確認済み|PASS|

## mock-performance-12
- revision: 2 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html — static anycast IPs and regional endpoints.
- 直接事実: Global Accelerator supplies static anycast addresses and routes to regional endpoints. 推論: TCP/NLB choice follows the scenario.
|locale|prompt|choices|explanation|answer|learning|判定|
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## mock-performance-13
- revision: 2 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html — FSx for Windows Multi-AZ and failover.
- 直接事実: managed Windows file storage, AD/SMB/ACL and Multi-AZ failover are documented. 推論: C matches the stated Windows failover requirement.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## mock-performance-14
- revision: 2 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html — high-performance parallel file system and S3 data repository.
- 直接事実: FSx for Lustre supports parallel I/O and S3 data repositories. 推論: D matches the stated HPC/shared POSIX workflow.
|locale|prompt|choices|explanation|answer|learning|判定|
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
