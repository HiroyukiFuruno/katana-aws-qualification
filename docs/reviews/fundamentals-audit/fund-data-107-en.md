## fund-data-107
- locale: en
- revision: 3
- correct: A,B
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 6b573247113fdc48eeb64a46f54ea709d31ea8e42b0c2dfe7da88505c1efa124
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Save the success notification and stop.",
      "explanation": "Successful creation alone does not demonstrate usability."
    },
    {
      "id": "B",
      "text": "Unconditionally overwrite-restore to the production database.",
      "explanation": "This is not a safe testing procedure."
    },
    {
      "id": "C",
      "text": "Restore to an isolated destination and verify integrity and application connectivity.",
      "explanation": "You can verify this through an actual restore and usability check."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "The AWS Backup job succeeded. Select two incorrect next steps for verifying recoverability.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Restore Testing",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
