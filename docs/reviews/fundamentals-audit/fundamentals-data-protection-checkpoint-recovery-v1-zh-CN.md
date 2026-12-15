## fundamentals.data-protection.checkpoint.recovery.v1
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 6b26ab85722613795decfb11ce588bd4668206d337d692b4c8aa22be4e46f4a7
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分别验证备份成功和可恢复性",
  "prompt": "数据库管理员确认备份已成功创建，但尚未确认能否在目标恢复时间（RTO）内恢复订单处理。请选择下一步要执行的一项验证。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "将成功通知作为审计证据，然后结束。",
      "explanation": "这不能证明可恢复性。"
    },
    {
      "id": "B",
      "text": "恢复到隔离的目标位置，并记录所需时间、完整性和应用程序连接情况。",
      "explanation": "这样可以将目标与实测结果进行比较。"
    },
    {
      "id": "C",
      "text": "删除生产数据并尝试恢复。",
      "explanation": "这不是安全的测试方法。"
    },
    {
      "id": "D",
      "text": "将 RTO 修改为与实测结果一致。",
      "explanation": "必须先进行实测。"
    }
  ],
  "source": {
    "label": "AWS Backup 恢复测试",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "这样可以将目标与实测结果进行比较。",
    "concept": "恢复验证"
  }
}
```
