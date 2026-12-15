## fundamentals.data-protection.checkpoint.recovery.v1
- locale: en
- revision: 2
- correct: B
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 02e1f3067f5334c90fcfa9c68e915c452d6db86eb2b1c814e3abbea5085a89ad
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verify backup success and restorability separately",
  "prompt": "A database administrator confirmed that the backup was created successfully. It has not been verified whether order processing can resume within the recovery time objective (RTO). Choose one verification to perform next.",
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
      "text": "Treat the success notification as an audit trail and finish.",
      "explanation": "This does not demonstrate restorability."
    },
    {
      "id": "B",
      "text": "Restore to an isolated destination and record the elapsed time, integrity, and application connectivity.",
      "explanation": "This allows comparison of the objective with the measured result."
    },
    {
      "id": "C",
      "text": "Delete the production data and try a restore.",
      "explanation": "This is not a safe test."
    },
    {
      "id": "D",
      "text": "Change the RTO to match the measured result.",
      "explanation": "The measurement must come first."
    }
  ],
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "This allows comparison of the objective with the measured result.",
    "concept": "Restore verification"
  }
}
```
