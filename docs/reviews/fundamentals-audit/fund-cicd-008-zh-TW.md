## fund-cicd-008
- locale: zh-TW
- revision: 4
- correct: A,D
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 9754abf17060e599b2dc5b3e5a0893f88d52c6d02a7527b36891d2af8882a75d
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
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "只將發布負責人的記憶作為成品與測試之間對應關係的證據。",
      "explanation": "這是錯誤的，因為它不是可重現的證據。"
    },
    {
      "id": "B",
      "text": "儲存來源提交、成品版本或摘要，以及測試結果。",
      "explanation": "這是將變更、已部署成品實體和測試結果建立關聯的正確作法。"
    },
    {
      "id": "C",
      "text": "在部署到生產環境時也使用驗證環境中測試過的摘要。",
      "explanation": "這是讓測試對象與部署對象保持相同的正確作法。"
    },
    {
      "id": "D",
      "text": "將為生產環境重新建置的成品記錄為與已測試成品相同。",
      "explanation": "這是錯誤的。重新建置的成品可能與已測試的成品不同。"
    },
    {
      "id": "E",
      "text": "將環境特有的連線目標作為外部設定提供，不修改成品本身。",
      "explanation": "這是在維持相同成品的同時處理環境差異的正確作法。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "稽核人員要確認部署到生產環境的成品與測試之間的對應關係。請選擇兩項錯誤作法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 成品",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "追蹤生產成品",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
