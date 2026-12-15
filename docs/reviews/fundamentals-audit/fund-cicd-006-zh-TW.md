## fund-cicd-006
- locale: zh-TW
- revision: 4
- correct: A,D
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 82ba5cd49879faf6e250109b488abc9269266d1f642e21d35136a860617019c5
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "這種方式是持續部署，會自動部署通過既定品質閘門的變更。",
      "explanation": "不需人工核准即可自動部署到生產環境的方式，就是持續部署。"
    },
    {
      "id": "B",
      "text": "因為是持續交付，所以一定會在不需人工核准的情況下自動部署到生產環境。",
      "explanation": "交付表示版本處於可發行狀態，不一定代表會自動部署到生產環境。"
    },
    {
      "id": "C",
      "text": "既然選擇了自動部署，就不記錄品質閘門失敗並繼續進入後續階段。",
      "explanation": "即使採用自動部署，未通過品質閘門時也必須停止後續階段。"
    },
    {
      "id": "D",
      "text": "透過識別碼確認部署到生產環境的成品，與在驗證環境中測試的成品相同。",
      "explanation": "無論採用哪種部署方式，都能追蹤經過測試的實體與已部署的實體。"
    },
    {
      "id": "E",
      "text": "針對每個環境差異重新建立生產用成品，然後自動部署。",
      "explanation": "重新建立會造成成品與已測試實體之間的差異。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "支付團隊會在不需要人工核准的情況下，將經過測試的成品自動部署到生產環境。請依照本文選出兩項正確做法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "選擇部署方式",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
