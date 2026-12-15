## fund-data-108
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: b503bb188419a3902e7f8ef68d7aed8569205247f75b7161ea75f673a9436bbf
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
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "测量恢复时间并与 RTO 进行比较",
      "explanation": "这样可以实际测量所需时间。"
    },
    {
      "id": "B",
      "text": "不检查恢复后的订单数量",
      "explanation": "无法判断一致性。"
    },
    {
      "id": "C",
      "text": "确认恢复时间点并与 RPO 进行比较",
      "explanation": "这样可以确认恢复到了什么程度。"
    },
    {
      "id": "D",
      "text": "确定一个隔离的恢复目标并进行测试",
      "explanation": "先准备一个不会影响生产环境的恢复目标。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "订单服务的运营团队为应对故障，验证是否能够从数据库备份恢复订单数据。恢复时间和可接受的数据丢失量都有目标。请选择一项错误的验证步骤。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup 恢复测试",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "恢复目标",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
