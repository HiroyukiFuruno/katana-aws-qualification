## fund-cicd-009
- locale: zh-TW
- revision: 4
- correct: B,E
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 109ebc4c967f124e509a60da100ee9250c92c16da1a0750eb02b3623aed8a5db
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "將各環境的 URL 嵌入成品，並重新建置生產環境成品。",
      "explanation": "重新建置會造成成品與已測試成品之間的差異。"
    },
    {
      "id": "B",
      "text": "將目標 URL 作為外部設定提供，並將已在驗證環境中測試的摘要部署到下一個環境。",
      "explanation": "這樣不必重新建立成品即可處理環境差異，並能讓測試對象與部署對象保持一致。"
    },
    {
      "id": "C",
      "text": "由負責人每次手動修改生產環境的目標位址，且不留下紀錄。",
      "explanation": "這會失去可重現性與可稽核性。"
    },
    {
      "id": "D",
      "text": "只要使用「latest」標籤，就不必識別經過測試的成品。",
      "explanation": "僅使用「latest」標籤無法固定實際部署的成品。"
    },
    {
      "id": "E",
      "text": "關聯並儲存來源提交、成品摘要與測試結果。",
      "explanation": "這是正確的處理方式，因為它能追蹤變更、實際成品與測試。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "對於在驗證環境和生產環境中目標 URL 不同的 Web 服務，在不變更同一個成品的情況下將其部署到下一個環境。請選出兩項正確的處理方式。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 成品",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "環境差異與晉級",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
