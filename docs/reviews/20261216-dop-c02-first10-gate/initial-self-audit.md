# DOP-C02 mock-2026-11 first 10 — independent self-audit

- reviewer: `/root/content_audit` (self-audit; not an independent second reviewer)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/scs-saa-aif-audit-20261216`
- HEAD at read: `87b263118182679cad381ab614b7a884d1d4c1a1`
- canonical: `public/courses/dop-c02/mock-2026-11.json`
- translations: `public/translations/{en,de,es,fr,it,ko,pt,zh-CN,zh-TW}/courses/dop-c02/mock-2026-11.json`
- scope: the complete 10-question bank; each question was read in Japanese plus all 9 translations, including prompt, every choice text and explanation, `learning.reason`, and `learning.concept`.

## Asset evidence

All ten files contain the same ten IDs in the same order. Every target has non-empty prompt, four choices with text and explanations, learning reason/concept, correct answer, and revision. The following are SHA-256 hashes of the files read:

| locale | SHA-256 |
|---|---|
| ja | `46e79bc8d2828763211399ede75ad930798686889534e9b14be9f1b4ca508795` |
| en | `60317867106d1fe87ec7d1138db935a9640d4caa9ea57ce46158d2559ec3ef4e` |
| de | `2a19b46d16a40ccd917064c379e7de3d0bf057dc103e10724d4f4949c87aa3a4` |
| es | `8978c7f8f7fcab80f7a35da1e6a07ba8d035d32c0fa2bbcd143204cb26c3dd26` |
| fr | `3bae0c6886a093d21a35f81078b2e9c1fea58fafa45fe882bbff60a0d8bce94e` |
| it | `6b2304ad07c320ee30fce4fc062943dc8bcb814a8070638ffccd1f640224333c` |
| ko | `186038e6ce354a528a99400c1aad9305169b359abbf34f56a00f5bb843ca32a3` |
| pt | `63629f74dbd7bd616295c4c081b68dcd95e847aa9c91a100501ab85e08d228c0` |
| zh-CN | `12fc0e2a6ec3ae475f6e90023c8842f0ef94c2ecd52022dc2707b2547f35df30` |
| zh-TW | `1e4a90503dc8ba191ca1544e1fda87becd39b96d49f19432f82fa30ae9500b82` |

## Per-question review

The locale result below means that all ten locale rows were individually read and their decision boundary matched the Japanese canonical question: the correct option, the operational condition, and the key reason were retained. `PASS` is a semantic review result, not a claim that the question's exam-guide URL is the only possible source; the direct AWS URLs listed were checked as the primary technical support. Scenario-specific consequences are marked as inference/premise rather than AWS direct fact.

### `dop-c02-practice-01` rev2 — D — PASS

- Locale boundary: all locales preserve 10% initial weighted traffic, promotion to 100%, alarm-triggered no-human rollback; D alone combines CodeDeploy canary, weighted alias, and alarm rollback. The distractors consistently omit partial validation, automatic promotion, or rollback.
- Direct AWS facts: CodeDeploy can shift Lambda traffic in stages and CloudWatch alarm state can automatically roll a deployment back: [Lambda traffic shifting and automatic rollback](https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances-deployments.html).
- Premise/inference: “user error rate” is an example of a health signal; selecting it for this application is the scenario's design inference.
- Condition change: if the alarm is notification-only, automatic rollback is lost; if the canary percentage is 100%, the partial-validation requirement is lost.

### `dop-c02-practice-02` rev2 — D — PASS

- Locale boundary: all locales preserve new accounts joining Security OU, existing-account coverage, and no manual role creation; D alone supplies Organizations-integrated service-managed StackSets.
- Direct AWS facts: service-managed StackSets can target OUs, automatically deploy to accounts added to a target OU, and create the required roles under service-managed permissions: [Associate a StackSet with an organization](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-associate-stackset-with-org.html), [StackSets concepts](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html).
- Premise/inference: choosing the Security OU, Regions, concurrency, and failure tolerance is deployment planning, not a claim that the docs select these values.
- Condition change: if future OU members are excluded, the automatic-new-account requirement fails; if self-managed permissions are used, the no-manual-role premise no longer holds.

### `dop-c02-practice-03` rev2 — B — PASS

- Locale boundary: all locales preserve weekly rebuild, configuration-test gate, multi-Region distribution, and avoidance of hand-patching existing instances; B alone covers image build/test/distribution.
- Direct AWS facts: EC2 Image Builder image pipelines perform build/test and can distribute images to Regions: [Image pipelines](https://docs.aws.amazon.com/imagebuilder/latest/userguide/ami-image-pipelines.html), [How Image Builder works](https://docs.aws.amazon.com/imagebuilder/latest/userguide/how-image-builder-works.html).
- Premise/inference: the weekly cadence and “approved” test criteria are scenario parameters.
- Condition change: if distribution occurs before tests pass, the controlled-release requirement is lost; patching running instances does not update the AMI used for future instances.

### `dop-c02-practice-04` rev2 — B — PASS

- Locale boundary: all locales preserve periodic evaluation of existing S3 buckets, encryption compliance, and automatic approved remediation; B alone combines Config evaluation with Systems Manager Automation remediation.
- Direct AWS facts: AWS Config evaluates rules and remediation can invoke Systems Manager Automation documents: [Remediating noncompliant resources with AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/remediation.html).
- Premise/inference: the required encryption setting and approved runbook are application governance choices; idempotent rerun is a safe design requirement, not a quoted AWS guarantee for an unspecified runbook.
- Condition change: an EventBridge create-only rule misses existing/post-creation drift; CloudTrail history alone records operations but does not remediate.

### `dop-c02-practice-05` rev2 — A — PASS

- Locale boundary: all locales preserve two existing alarms with separate evaluation windows and require one notification only when both are ALARM; A alone uses a CloudWatch composite alarm with AND.
- Direct AWS facts: composite alarms evaluate referenced alarm states, support AND rules, and can send SNS notifications: [Create a composite alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html), [Composite alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-combining.html).
- Premise/inference: “one notification to on-call” is the scenario's SNS routing choice; checking overlap of different evaluation windows is operational reasoning.
- Condition change: wiring both child alarms directly to SNS changes AND to OR-like notification behavior; averaging metrics does not preserve the existing alarm semantics.

### `dop-c02-practice-06` rev2 — D — PASS

- Locale boundary: all locales preserve ECS rolling update, task startup failure/no steady state, no custom monitoring, and rollback to the last successful deployment; D alone enables the deployment circuit breaker rollback.
- Direct AWS facts: the circuit breaker detects failure to reach steady state and rollback returns to the last `COMPLETED` deployment: [ECS deployment circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html), [Deployment failure detection](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-failure-detection.html).
- Premise/inference: the described immediate task exit is an instance of the documented failure-to-steady-state condition.
- Condition change: without rollback, failure detection does not return to the previous deployment; a longer grace period only addresses temporary initialization delay.

### `dop-c02-practice-07` rev1 — A — PASS

- Locale boundary: all locales preserve tested binary promotion and mutable shared-tag movement; A alone pins the same image digest in the production task definition.
- Direct AWS facts: ECS resolves image tags to digests for service version consistency and supports `repository@digest` task-definition references: [ECS container image resolution](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html), [ContainerImage API](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ContainerImage.html), [Task definition image parameters](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html).
- Premise/inference: treating the digest as the pipeline artifact and binding approval to it is the scenario's supply-chain design choice.
- Condition change: using `latest` or rebuilding the same commit can select different content; a tag timestamp alone does not prove the tested digest.

### `dop-c02-practice-08` rev1 — C — PASS

- Locale boundary: all locales preserve monthly DR testing, no production traffic impact, isolated restoration, and application validation; C alone performs restore plus runbook validation without touching production.
- Direct AWS facts: AWS Backup Restore testing runs periodic restore jobs, supports validation, and deletes test resources after validation; AWS recommends a designated test account: [Restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html). AWS guidance also recommends testing restores in a non-production environment: [Backup and recovery approaches](https://docs.aws.amazon.com/prescriptive-guidance/latest/backup-recovery/backup-recovery.html).
- Premise/inference: “business-data consistency” and the exact runbook checks are application validation steps; RTO comparison is the scenario's measurement plan.
- Condition change: checking backup-job success only does not validate restore time or application operation; restoring over production violates the isolation requirement.

### `dop-c02-practice-09` rev1 — C — PASS

- Locale boundary: all locales preserve multiple executions, approval waiting, and the need to promote the already-tested artifact; C binds execution ID and digest through promotion.
- Direct AWS facts: ECS uses image digests for identical container images across tasks and supports digest references: [ECS container image resolution](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html), [Task definition image parameters](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html).
- Premise/inference: binding an execution ID and digest into an approval record is the question's control design; the cited AWS docs support digest identity, not a prescribed approval-record schema.
- Condition change: mutable `latest`, time-only approval, or a production rebuild cannot uniquely guarantee the tested artifact.

### `dop-c02-practice-10` rev1 — D — PASS

- Locale boundary: all locales preserve immediate event-driven notification, no polling, FAILED-only filtering, and central destination; D alone uses EventBridge pipeline execution state changes to SNS.
- Direct AWS facts: CodePipeline emits `CodePipeline Pipeline Execution State Change` events, including `FAILED`, and EventBridge patterns can filter pipeline and state: [Monitoring CodePipeline events](https://docs.aws.amazon.com/codepipeline/latest/userguide/detect-state-changes-cloudwatch-events.html), [CodePipeline events](https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-codepipeline.html).
- Premise/inference: the central on-call SNS destination and selected pipeline list are routing choices.
- Condition change: `StartPipelineExecution` only reports initiation, periodic history polling is not immediate/event-driven, and success-only mail omits failures.

## Result

All 10 questions are `PASS` for the present self-audit. No translation meaning loss, wrong correct option, or missing prompt/choice explanation/learning field was found. This is not an independent second review and does not replace the formal ledger gate; a separate reviewer should re-check the source applicability and the SHA-bound evidence before formal promotion.
