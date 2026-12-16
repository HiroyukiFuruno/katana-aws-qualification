# DOP-C02 first 10 independent audit

- reviewer: `/root/plans_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/scs-saa-aif-audit-20261216`
- HEAD: `87b263118182679cad381ab614b7a884d1d4c1a1`
- scope: `dop-c02` first ten existing questions, current Japanese asset plus nine translations
- disposition: independent semantic reread; no formal ledger promotion and no tracked-file edit

## Asset binding

The current ten-locale asset SHA-256 values were independently recomputed from these exact files and matched the initial report exactly: Japanese `public/courses/dop-c02/mock-2026-11.json`, and each translation `public/translations/{locale}/courses/dop-c02/mock-2026-11.json`.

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

Each locale contains the same ten IDs in array order, with a prompt, four non-empty choice texts and explanations, non-empty learning concept/reason, revision, and correct answer. The answer sequence is identical in all ten locales: `D, D, B, B, A, D, A, C, C, D`.

## ID-level independent reread

For every row below, I read the Japanese prompt, all four choices and explanations, learning fields, and the corresponding nine translations. The locale wording preserves the decision boundary; no answer or revision drift was found. “Inference” is the scenario application, not a claim that the AWS page states the whole scenario.

| ID | answer | AWS primary material and direct fact | scenario inference / result |
|---|---:|---|---|
| `practice-01` | D | [Lambda deployment configurations](https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances-deployments.html): CodeDeploy canary traffic shift, wait period, and alarm-triggered rollback. | 10% canary followed by alarm-gated promotion is the safest stated rollout; PASS. |
| `practice-02` | D | [CloudFormation StackSets service-managed permissions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-associate-stackset-with-org.html): service-managed StackSets use Organizations integration and target OUs. | Central StackSet to the Security OU avoids per-account role handling; PASS. |
| `practice-03` | B | [EC2 Image Builder pipelines](https://docs.aws.amazon.com/imagebuilder/latest/userguide/ib-how-image-builder-works.html): build, test, and distribute image pipeline stages. | Image Builder is the managed repeatable AMI build/test/distribution path; PASS. |
| `practice-04` | B | [AWS Config remediation](https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html): Config detects noncompliance and can invoke SSM Automation remediation. | Periodic evaluation plus an SSM Automation runbook satisfies the stated drift-remediation requirement; PASS. |
| `practice-05` | A | [CloudWatch composite alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html): composite alarms combine alarm states with Boolean logic. | AND semantics require both component conditions before escalation; PASS. |
| `practice-06` | D | [ECS deployment failure detection](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html): the circuit breaker detects failure and can roll back to the last completed deployment. | Selecting circuit-breaker rollback matches the requested automatic recovery; PASS. |
| `practice-07` | A | [ECS deployment options](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html): ECS deployments use task-definition revisions and deployment controls. | Promoting an immutable image digest preserves artifact identity through approval; PASS. The digest-control conclusion is scenario reasoning. |
| `practice-08` | C | [AWS Backup restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html): restore testing validates recoverability through configured restore jobs. | An isolated restore followed by runbook validation is the appropriate DR readiness test; PASS. |
| `practice-09` | C | [CodePipeline approvals](https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html): approval actions pause a pipeline until an approver responds. | Binding the execution ID and image digest to the approval/promotion record prevents approving a different artifact; PASS. The binding requirement is scenario reasoning. |
| `practice-10` | D | [CodePipeline EventBridge events](https://docs.aws.amazon.com/codepipeline/latest/userguide/detect-state-changes-cloudwatch-events.html): pipeline state changes, including failed executions, can be delivered through EventBridge. | Routing FAILED pipeline events to SNS satisfies the stated notification path; PASS. |

## Independent conclusion

All ten IDs passed independent semantic reread across all ten current locale assets. I found no P0, P1, or P2 issue in this batch. AWS direct facts and scenario inferences are explicitly separated above. This report is scratch evidence only; it does not alter the formal ledger or promote these questions.
