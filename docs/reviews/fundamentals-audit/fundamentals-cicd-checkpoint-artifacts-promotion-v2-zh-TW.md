## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: b9c9cbcba09078787cb84b71c355635101db11c603d558dd70f34c5fca59d18a
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "將驗證過的成品原樣交付至生產環境",
  "prompt": "發行負責人將訂單 API 在驗證環境中通過測試的散布成品部署至生產環境。請選擇一種在生產環境中使用驗證過成品的方法。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "在生產環境中重新建置",
      "explanation": "這可能會與受測試的成品產生差異。"
    },
    {
      "id": "B",
      "text": "僅參照「latest」標籤",
      "explanation": "無法固定實際使用的成品。"
    },
    {
      "id": "C",
      "text": "將具有相同摘要或版本的成品散布至下一個環境",
      "explanation": "如此可讓受測試的成品與散布的成品保持一致。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline 成品",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "在不同環境之間提升相同的成品。",
    "concept": "提升"
  }
}
```
