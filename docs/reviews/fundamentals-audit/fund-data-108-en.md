## fund-data-108
- locale: en
- revision: 2
- correct: B
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 40c9921dd41657464c16071e5320b7e60eb013268ca221b680f29d875c9885f1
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Measure the recovery time and compare it with the RTO",
      "explanation": "This allows the required time to be measured in practice."
    },
    {
      "id": "B",
      "text": "Do not check the number of orders after restoration",
      "explanation": "This makes it impossible to determine consistency."
    },
    {
      "id": "C",
      "text": "Check the recovery point and compare it with the RPO",
      "explanation": "This verifies how far the recovery progressed."
    },
    {
      "id": "D",
      "text": "Select and test an isolated restoration target",
      "explanation": "Prepare a restoration target that does not affect production first."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "The operations team for the order service verifies whether it can restore order data from a database backup in preparation for a failure. There are objectives for recovery time and the amount of data that may be lost. Select one procedure that is incorrect for the verification.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Recovery objectives",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
