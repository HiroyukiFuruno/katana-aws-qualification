# SAA-C03 mock performance-05..14 independent self-audit

- reviewer: `/root/recovery_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- selection basis: the formal SAA audit records 190 semantic reads through `mock-performance-04`; these are the next ten current questions not already in the formal/candidate set.
- scope: current `mock-questions.json`, revision 2, Japanese plus 9 locales; prompt, all choices, explanations, learning, correct answer, and AWS primary-source alignment.
- tracked source files were not modified. This is a scratch self-audit, not a formal ledger update.

## Current locale asset SHA-256

| locale | SHA-256 |
|---|---|
| ja | d8c3db31cd4100ae420a04263ce82dc814816ca6494c1fa60fd263e751b74139 |
| en | 84b955411540ed0e35f49e929120e2887143b7eb99289261b1abf98af9cbc720 |
| de | 3fbf19c31cee187e00b52ec34474d2fadbc6e5cc1ff546085fe155646b6e0241 |
| es | 9990c959b6e8bdbb0baa4ab698628aa2e73baee941adb6e4638059a519000714 |
| fr | 449c2357f64f705eae10699a8b7eabe143e29d02e1e6aea93ea257cbbb06b0a7 |
| it | 3a044c7f153ff3f88ff0b77345778afaa1f03b7b532d21304043dc0cd1961dea |
| ko | 98b8930df9fac25f5009cb2f0eea08abc568081dd52318294f2e8a0537b132bf |
| pt | 4542af0f5d784648d3d0de42e8c04b7c0a41e11763dbbb6bf8cb608f0731cdcb |
| zh-CN | 977668e13caaeb96dbcae34f1527ac73697deefb3ab514059e13629cfa1c9344 |
| zh-TW | 1f5e880acee28603f054767e1c40b621952a9cc39209f4358859fcb657af9844 |

## ID-level semantic result

All ten IDs are revision 2. For each ID, all ten locale records were read, including prompt, every choice, explanation, and learning. Choice IDs and correct-answer sets match Japanese; the translated meaning boundaries below were checked manually. No reversal or omitted decisive condition was found.

| ID | correct | meaning boundary checked across 10 locales |
|---|---|---|
| mock-performance-05 | B,E | multipart upload enables failed-part retry; Transfer Acceleration uses edge-optimized transfer for long-distance upload |
| mock-performance-06 | A | Aurora reader endpoint plus reader auto scaling separates read load from the writer |
| mock-performance-07 | D | cache-aside with TTL <=30s, RDS as source of truth, and fallback on miss/expiry |
| mock-performance-08 | A | Kinesis Enhanced Fan-Out provides dedicated consumer read throughput |
| mock-performance-09 | A | scheduled Provisioned Concurrency is attached to the Lambda alias before the known peak |
| mock-performance-10 | D | scheduled EC2 Auto Scaling changes desired capacity before a known event |
| mock-performance-11 | C,D | Athena Parquet columnar storage plus date partitioning reduce scanned data |
| mock-performance-12 | B | Global Accelerator supplies static anycast IPs and routes to regional NLB endpoints |
| mock-performance-13 | C | FSx for Windows File Server Multi-AZ supplies managed Windows file storage with failover |
| mock-performance-14 | D | FSx for Lustre is the high-performance file system and can associate an S3 data repository |

The 10-locale reading was semantic, not only non-empty/ID matching: the decisive product names, retry/TTL/endpoint/alias/partition/failover/S3-repository conditions were checked in each locale. No locale was promoted to a formal reviewed ledger by this scratch report.

## AWS primary-source alignment

| topic | primary AWS source | direct fact checked | application/inference kept separate |
|---|---|---|---|
| S3 multipart | https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html | parts upload independently and failed parts can be retransmitted | multipart is selected because only failed portions need retry |
| S3 Transfer Acceleration | https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html | edge locations provide an optimized long-distance path | suitability for this scenario follows from the stated geography |
| Aurora scaling | https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-features-scalability.html | reader endpoint routes connections and Aurora can add read replicas | reader scaling is chosen because the workload is read-heavy |
| ElastiCache strategies | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html | lazy loading/cache-aside and TTL strategies are documented | RDS remains source of truth and fallback is scenario design |
| Kinesis EFO | https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html | enhanced consumers receive dedicated read throughput per shard | EFO is selected for the stated consumer contention |
| Lambda Provisioned Concurrency | https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html | provisioned concurrency keeps execution environments initialized | scheduled alias configuration is the scenario application |
| EC2 scheduled scaling | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html | scheduled actions change desired capacity at specified times | advance timing is derived from the known event |
| Athena columnar | https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html | Parquet is columnar and supports predicate pushdown | lower scan volume is the scenario application |
| Athena partitions | https://docs.aws.amazon.com/athena/latest/ug/partitions.html | partitioning organizes data by partition keys and can reduce scanned data | date-key choice follows the query pattern |
| Global Accelerator | https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html | static IPs, edge routing, and regional endpoint support | NLB selection follows the stated endpoint requirement |
| FSx Windows Multi-AZ | https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html | Multi-AZ deployment and failover are supported | Multi-AZ is selected for the stated availability requirement |
| FSx Lustre | https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html | high-performance parallel file system and S3 data repositories | Lustre is selected for the stated high-throughput/S3 workflow |

## Findings and limits

- No P0/P1 semantic defect was found in these ten questions or their ten-locale decisive meaning boundaries.
- This report does not claim formal audit-gate completion; no formal ledger was changed and no full repository check was rerun.
- AWS URL checks distinguish direct documentation support from scenario inference. No AWS production environment was operated or performance-measured.
- `mock-performance-15` onward and later cost/resilience/security questions remain outside this batch and are not treated as reviewed here.
