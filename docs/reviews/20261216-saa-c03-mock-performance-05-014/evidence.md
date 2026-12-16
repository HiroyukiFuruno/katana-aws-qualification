# SAA-C03 mock-performance-05〜14 isolated evidence (2026-12-16)

- reviewer: `/root/recovery_audit` (initial) and `/root/content_audit` (independent)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/clf-dva-audit-20261216` / `70302253559efd1d770e7e17b9901f72a20c35ea`
- revision: all 10 questions are revision 2. Japanese and 9 translations were read for prompt, all choices/explanations, learning and answer.
- ja SHA-256: d8c3db31cd4100ae420a04263ce82dc814816ca6494c1fa60fd263e751b74139
- en SHA-256: 84b955411540ed0e35f49e929120e2887143b7eb99289261b1abf98af9cbc720
- de SHA-256: 3fbf19c31cee187e00b52ec34474d2fadbc6e5cc1ff546085fe155646b6e0241
- es SHA-256: 9990c959b6e8bdbb0baa4ab698628aa2e73baee941adb6e4638059a519000714
- fr SHA-256: 449c2357f64f705eae10699a8b7eabe143e29d02e1e6aea93ea257cbbb06b0a7
- it SHA-256: 3a044c7f153ff3f88ff0b77345778afaa1f03b7b532d21304043dc0cd1961dea
- ko SHA-256: 98b8930df9fac25f5009cb2f0eea08abc568081dd52318294f2e8a0537b132bf
- pt SHA-256: 4542af0f5d784648d3d0de42e8c04b7c0a41e11763dbbb6bf8cb608f0731cdcb
- zh-CN SHA-256: 977668e13caaeb96dbcae34f1527ac73697deefb3ab514059e13629cfa1c9344
- zh-TW SHA-256: 1f5e880acee28603f054767e1c40b621952a9cc39209f4358859fcb657af9844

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
