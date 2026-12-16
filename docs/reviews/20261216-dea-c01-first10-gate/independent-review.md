# DEA-C01 mock-2026-11 first 10 — independent review

- reviewer: `/root/content_audit` (independent of the source report authored by `/root/recovery_audit`)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/scs-saa-aif-audit-20261216`
- HEAD: `87b263118182679cad381ab614b7a884d1d4c1a1`
- source report reviewed separately: `output/dea-c01-first10-self-audit-20261216.md`
- scope: current Japanese asset and `en,de,es,fr,it,ko,pt,zh-CN,zh-TW`; all 10 prompts, every choice text/explanation, correct answer, `learning.reason`, and `learning.concept` were read per locale.

## Current asset binding

The ten locales contain the same IDs, revisions, and answer IDs: `01@2:C, 02@2:A, 03@2:C, 04@2:D, 05@2:B, 06@2:D, 07@1:B, 08@1:D, 09@1:B, 10@1:B`. Current file SHA-256 values:

| locale | SHA-256 |
|---|---|
| ja | `4d60abb782aa23b4c68497c0f367d08283239a2e81b452fe0c32a55c93f63ae4` |
| en | `fd2958fa34fffa8609b207f83b00cb8e7a9acdc7ccf5efded5975a3b9690c71a` |
| de | `34097223bd7b50a18b6c97d2aaf8407783b902868f757b5ab6277a7332812662` |
| es | `a12ba6f4e38afb60d1c1f2873d63159b9e8b480317a65f92942b49e82a4bbe99` |
| fr | `c46ff518be0202dffbdb40e2614eca5a9bf684cb9545d30d006e43aee15fc157` |
| it | `753ceb66447bcdbf47770c55be597ede61ac9518e259aecce147b0d4dff6e169` |
| ko | `c457fd512429490e61f0ccd199914da30b728119ae14d0fb53e5e33610ae21db` |
| pt | `2ef54bd4f906e58a38589cf3854713bd77ffc0bef9aaba417a3bdf8271334cf6` |
| zh-CN | `d3b55b452261ee902e82856a66810274eac3056bb2157f4024aaf5a2d4f2f410` |
| zh-TW | `7a1aea53317bd21d8aabd724e9fae5d40b9815fde1ef75afc1a88b17bff8f8a4` |

## ID-by-ID result

All ten are `PASS` for translation meaning and answer correctness. The result is independent semantic reading, not a formal ledger promotion. “Direct fact” below is separated from the question's scenario premise and application inference.

| ID/revision | answer | locale meaning boundary | direct primary support and judgment |
|---|---:|---|---|
| `dea-c01-practice-01@2` | C | All locales retain Glue job bookmarks, incremental supported-source processing, and the distinction between input tracking and output deduplication. | AWS Glue bookmarks persist input-processing state and use source state such as S3 modification time: [Glue job bookmarks](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html). **PASS**; the S3 cadence and “same job” are premises. |
| `dea-c01-practice-02@2` | A | All locales preserve date partitioning plus Parquet column projection; distractors correctly separate gzip, text partitioning, and versioning. | Athena documents partition pruning and columnar reads: [Partitioning](https://docs.aws.amazon.com/athena/latest/ug/partitions.html), [Columnar storage](https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html). **PASS**; retaining existing SQL is a scenario constraint. |
| `dea-c01-practice-03@2` | C | All locales preserve Athena engine 3, Iceberg, one unique input key, and MERGE update/insert semantics. | [Athena MERGE INTO](https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html) directly supports matching, update, and insert for Iceberg in engine 3. **PASS**; input-key uniqueness is explicit premise. |
| `dea-c01-practice-04@2` | D | All locales preserve persistent Redshift loading, parallel COPY, and the distinction from Spectrum external access. | [COPY](https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html) and [load best practices](https://docs.aws.amazon.com/redshift/latest/dg/c_loading-data-best-practices.html) support S3-to-table loading and parallel file layout. **PASS**; file-size distribution is operational application of the guidance. |
| `dea-c01-practice-05@2` | B | All locales preserve column-filtered Lake Formation SELECT and the no-direct-S3-path premise. | [Lake Formation permissions](https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html) and [column-level permissions](https://docs.aws.amazon.com/lake-formation/latest/dg/column-level-permissions.html) support column restriction. **PASS**; “no direct S3 access” is a stated scenario premise, not an automatic property asserted by AWS. |
| `dea-c01-practice-06@2` | D | All locales preserve Kinesis retention, consumer recovery/read time, and the limit of `TRIM_HORIZON`. | [Kinesis extended retention](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html) supports retention up to 365 days and selecting retention for recovery needs. **PASS**; “at least seven days” is the scenario's required recovery window. |
| `dea-c01-practice-07@1` | B | All locales preserve unordered duplicate events, monotonic source sequence, max-per-key staging, and conditional MERGE only for newer sequence. | [Athena MERGE INTO](https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html) supports the Iceberg update/insert operation; [Iceberg MERGE](https://iceberg.apache.org/docs/latest/spark-writes/#merge-into) supports conditional merge semantics. **PASS**. The sequence column and “newer only” rule are explicit question premises/application inference; neither source is represented as auto-managing that sequence. |
| `dea-c01-practice-08@1` | D | All locales preserve event time, five-minute window, normal two-minute lateness, extreme lateness handling, and state restoration after restart. | Flink's event time/watermarks are directly documented by [Managed Service for Apache Flink time tracking](https://docs.aws.amazon.com/managed-flink/latest/java/how-time.html) and [best practices for watermarks/late arrivals](https://docs.aws.amazon.com/managed-flink/latest/java/best-practices.html). State recovery is directly documented by AWS [Managed Service for Apache Flink checkpoints](https://docs.aws.amazon.com/managed-flink/latest/java/troubleshooting-checkpoints.html) and [fault tolerance](https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html). **PASS**; the five-minute/late-output design is application inference from the stated latency distribution, not a service default. |
| `dea-c01-practice-09@1` | B | All locales preserve join-key co-location, even distribution, and the rejection of ALL replication under the stated scale. | Redshift documents choosing a common DISTKEY to collocate joins and reduce redistribution: [Distribution style best practices](https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html). **PASS**; the scale threshold and workload are premises. |
| `dea-c01-practice-10@1` | B | All locales preserve pre-publication required-field validation, passing rows, quarantine, original row and batch identifier retention, and replayability. | [AWS Glue Data Quality](https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html) supports identifying bad records, filtering/quarantining, and fixing them before loading. **PASS**; retaining original data/batch ID and publishing valid rows are explicit operational requirements, not claimed automatic Glue behavior. |

## Focus review: 07/08/10 AWS grounding

- **07:** Apache Flink/Athena sources support the mechanics, while “maximum sequence per key, then update only when newer” is the stated sequence premise plus a deterministic application rule. No source was misrepresented as automatically ordering events.
- **08:** The AWS Managed Service for Apache Flink sources explicitly cover event time, watermarks, late arrivals, and checkpoint recovery. This closes the AWS-context gap in the prior source-only Flink citation. The exact lateness threshold and side output remain design choices, so they are recorded as inference, not direct AWS defaults.
- **10:** Glue Data Quality directly supports bad-record identification/quarantine/filtering. The required original payload and batch ID retention are scenario requirements; no claim was made that Glue adds those fields automatically.

## Conclusion

`01`–`10`: **10 PASS, 0 partial** for this independent semantic review. No locale meaning reversal, choice/explanation omission, revision drift, or answer-ID drift was found. This scratch report does not modify tracked content or promote the formal ledger.
