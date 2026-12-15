## fund-data-107
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: ed69c6aa569d86b8105d096cbbc647f63fd4010e95451b8aa31e151eff6879b7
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "保存成功通知，然后结束操作。",
      "explanation": "仅创建成功并不能表明可以使用。"
    },
    {
      "id": "B",
      "text": "无条件地覆盖恢复到生产数据库。",
      "explanation": "这不是安全的测试步骤。"
    },
    {
      "id": "C",
      "text": "恢复到隔离的目标位置，并验证完整性和应用程序连接。",
      "explanation": "可以通过实际恢复和可用性检查进行验证。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "AWS Backup 作业已成功。请选择两个不正确的后续步骤，以验证是否可以恢复。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup 恢复测试",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "恢复测试",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
