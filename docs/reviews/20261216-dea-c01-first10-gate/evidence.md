# DEA-C01 first10 hash-gated scratch evidence

- initial review: `/root/recovery_audit`, `docs/reviews/20261216-dea-c01-first10-gate/initial-review.md`
- independent review: `/root/content_audit`, `docs/reviews/20261216-dea-c01-first10-gate/independent-review.md`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/qualification-audit-inventory-20261216` / `ececb05254a9ac7cb8ce519cc5dd7b4690543412`
- all ten locales were individually read for prompt, all choices and explanations, learning, and answer; the two reviews were not treated as the same reviewer.

## Asset SHA-256

| locale | path | SHA-256 |
|---|---|---|
| ja | `public/courses/dea-c01/mock-2026-11.json` | `4d60abb782aa23b4c68497c0f367d08283239a2e81b452fe0c32a55c93f63ae4` |
| en | `public/translations/en/courses/dea-c01/mock-2026-11.json` | `fd2958fa34fffa8609b207f83b00cb8e7a9acdc7ccf5efded5975a3b9690c71a` |
| de | `public/translations/de/courses/dea-c01/mock-2026-11.json` | `34097223bd7b50a18b6c97d2aaf8407783b902868f757b5ab6277a7332812662` |
| es | `public/translations/es/courses/dea-c01/mock-2026-11.json` | `a12ba6f4e38afb60d1c1f2873d63159b9e8b480317a65f92942b49e82a4bbe99` |
| fr | `public/translations/fr/courses/dea-c01/mock-2026-11.json` | `c46ff518be0202dffbdb40e2614eca5a9bf684cb9545d30d006e43aee15fc157` |
| it | `public/translations/it/courses/dea-c01/mock-2026-11.json` | `753ceb66447bcdbf47770c55be597ede61ac9518e259aecce147b0d4dff6e169` |
| ko | `public/translations/ko/courses/dea-c01/mock-2026-11.json` | `c457fd512429490e61f0ccd199914da30b728119ae14d0fb53e5e33610ae21db` |
| pt | `public/translations/pt/courses/dea-c01/mock-2026-11.json` | `2ef54bd4f906e58a38589cf3854713bd77ffc0bef9aaba417a3bdf8271334cf6` |
| zh-CN | `public/translations/zh-CN/courses/dea-c01/mock-2026-11.json` | `d3b55b452261ee902e82856a66810274eac3056bb2157f4024aaf5a2d4f2f410` |
| zh-TW | `public/translations/zh-TW/courses/dea-c01/mock-2026-11.json` | `7a1aea53317bd21d8aabd724e9fae5d40b9815fde1ef75afc1a88b17bff8f8a4` |

- ja SHA-256: 4d60abb782aa23b4c68497c0f367d08283239a2e81b452fe0c32a55c93f63ae4
- en SHA-256: fd2958fa34fffa8609b207f83b00cb8e7a9acdc7ccf5efded5975a3b9690c71a
- de SHA-256: 34097223bd7b50a18b6c97d2aaf8407783b902868f757b5ab6277a7332812662
- es SHA-256: a12ba6f4e38afb60d1c1f2873d63159b9e8b480317a65f92942b49e82a4bbe99
- fr SHA-256: c46ff518be0202dffbdb40e2614eca5a9bf684cb9545d30d006e43aee15fc157
- it SHA-256: 753ceb66447bcdbf47770c55be597ede61ac9518e259aecce147b0d4dff6e169
- ko SHA-256: c457fd512429490e61f0ccd199914da30b728119ae14d0fb53e5e33610ae21db
- pt SHA-256: 2ef54bd4f906e58a38589cf3854713bd77ffc0bef9aaba417a3bdf8271334cf6
- zh-CN SHA-256: d3b55b452261ee902e82856a66810274eac3056bb2157f4024aaf5a2d4f2f410
- zh-TW SHA-256: 7a1aea53317bd21d8aabd724e9fae5d40b9815fde1ef75afc1a88b17bff8f8a4

## Question evidence

All entries are reviewed in both the initial and independent readings. The direct facts below are not claims that AWS automatically implements the scenario-specific policy; the latter is recorded as a premise or application inference.

| ID/revision | answer | direct primary fact | premise / inference boundary | result |
|---|---:|---|---|---|
| `dea-c01-practice-01@2` | C | Glue bookmarks persist input-processing state and support incremental processing for supported sources ([AWS](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)). | S3 modification-time behavior and separate output deduplication are stated conditions/design. | reviewed |
| `dea-c01-practice-02@2` | A | Athena partition pruning and columnar reads reduce scanned data ([partitions](https://docs.aws.amazon.com/athena/latest/ug/partitions.html), [columnar storage](https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html)). | Existing SQL and date-range workload are premises. | reviewed |
| `dea-c01-practice-03@2` | C | Athena engine 3 `MERGE INTO` supports matching update/insert for Iceberg ([AWS](https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html)). | Input-key uniqueness and one-statement requirement are explicit premises. | reviewed |
| `dea-c01-practice-04@2` | D | Redshift `COPY` loads S3 data into persistent tables and loading guidance covers parallel file layout ([COPY](https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html), [best practices](https://docs.aws.amazon.com/redshift/latest/dg/c_loading-data-best-practices.html)). | Workload scale and file-shape application are scenario conditions. | reviewed |
| `dea-c01-practice-05@2` | B | Lake Formation table/column permissions support column-restricted `SELECT` ([permissions](https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html), [column permissions](https://docs.aws.amazon.com/lake-formation/latest/dg/column-level-permissions.html)). | No-direct-S3-access is a premise, not an automatic side effect claimed for Lake Formation. | reviewed |
| `dea-c01-practice-06@2` | D | Kinesis retention is configurable up to 365 days and should cover consumer recovery/read time ([AWS](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html)). | The seven-day recovery window is a stated requirement. | reviewed |
| `dea-c01-practice-07@1` | B | Athena/Iceberg `MERGE` supports conditional update/insert ([Athena](https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html), [Iceberg](https://iceberg.apache.org/docs/latest/spark-writes/#merge-into)). | Monotonic sequence, max-per-key staging, and newer-only update are explicit data premises/application inference; no source is represented as auto-ordering them. | reviewed |
| `dea-c01-practice-08@1` | D | AWS Managed Service for Apache Flink documents event time ([time](https://docs.aws.amazon.com/managed-flink/latest/java/how-time.html)), watermarks/late arrivals ([best practices](https://docs.aws.amazon.com/managed-flink/latest/java/best-practices.html)), and checkpoint recovery ([checkpoints](https://docs.aws.amazon.com/managed-flink/latest/java/troubleshooting-checkpoints.html), [fault tolerance](https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html)). | Five-minute window, two-minute normal lateness, side output, and threshold are scenario/application choices, not AWS defaults. | reviewed |
| `dea-c01-practice-09@1` | B | Redshift distribution guidance supports collocating common join columns with a corresponding `DISTKEY` and reducing redistribution ([AWS](https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html)). | Scale and workload distribution are premises. | reviewed |
| `dea-c01-practice-10@1` | B | Glue Data Quality supports identifying bad records, filtering/quarantining, and fixing them before loading ([AWS](https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html)). | Original payload/batch ID retention and normal-row publication are explicit operational requirements, not claimed automatic Glue behavior. | reviewed |

## Gate conclusion

- reviewed: 10/10
- partial: 0
- pending: 0
- Both initial and independent records state all 10 locales preserve prompt boundary, all choice explanations, learning, and correct answer.
- This is a newly registered review document; no code,教材, DOP/ANS, or audit scripts were changed.

## dea-c01-practice-01
- revision: 2 / direct AWS source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
- AWS根拠: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html — Glue bookmarks persist input-processing state.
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

## dea-c01-practice-02
- revision: 2 / direct AWS source: https://docs.aws.amazon.com/athena/latest/ug/partitions.html
- AWS根拠: https://docs.aws.amazon.com/athena/latest/ug/partitions.html — Athena partition pruning reduces scanned partitions.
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

## dea-c01-practice-03
- revision: 2 / direct AWS source: https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html
- AWS根拠: https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html — Athena engine 3 supports MERGE for Iceberg update/insert.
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

## dea-c01-practice-04
- revision: 2 / direct AWS source: https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html
- AWS根拠: https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html — COPY loads S3 data into Redshift tables.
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

## dea-c01-practice-05
- revision: 2 / direct AWS source: https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html
- AWS根拠: https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html — Lake Formation permissions support column-restricted SELECT.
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

## dea-c01-practice-06
- revision: 2 / direct AWS source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html
- AWS根拠: https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html — Kinesis retention is configurable for recovery needs.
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

## dea-c01-practice-07
- revision: 1 / direct AWS sources: https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html and https://iceberg.apache.org/docs/latest/spark-writes/#merge-into
- AWS根拠: https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html — Athena engine 3 supports Iceberg MERGE.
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

## dea-c01-practice-08
- revision: 1 / direct AWS sources: https://docs.aws.amazon.com/managed-flink/latest/java/how-time.html and https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html
- AWS根拠: https://docs.aws.amazon.com/managed-flink/latest/java/how-time.html — Managed Service for Apache Flink documents event time.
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

## dea-c01-practice-09
- revision: 1 / direct AWS source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html
- AWS根拠: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html — Redshift distribution guidance supports join-key co-location.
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

## dea-c01-practice-10
- revision: 1 / direct AWS source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
- AWS根拠: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html — Glue Data Quality supports identifying and filtering bad records.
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
