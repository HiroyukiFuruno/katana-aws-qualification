## fund-data-108
- locale: ja
- revision: 2
- correct: B
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: be96a7d910f14d7ac292aa43dc943ae8df67afb23ff29d016a1fe68a59c72a6d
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "復旧時間を測りRTOと比較する",
      "explanation": "必要時間を実測できます。"
    },
    {
      "id": "B",
      "text": "復元後の注文件数を確認しない",
      "explanation": "整合性を判断できません。"
    },
    {
      "id": "C",
      "text": "復旧時点を確認しRPOと比較する",
      "explanation": "どこまで戻れたかを確認できます。"
    },
    {
      "id": "D",
      "text": "分離した復元先を決めて試す",
      "explanation": "本番へ影響しない復元先を先に用意します。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "注文サービスの運用チームは、障害に備えてデータベースのバックアップから注文データを復元できるかを検証します。復旧時間と失ってよいデータの量には目標があります。検証手順として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "復旧目標",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
