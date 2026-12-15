## fund-cloud-103
- locale: zh-TW
- revision: 3
- correct: A,B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 73d5dc49b6ab6866c0afd028df408a7898b6e04d7a3b1fb9de357fe85ad3523e
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "測量平時的使用量，並從能夠在月末前增加到所需容量的配置開始。",
      "explanation": "通過實際測量确定平時所需容量，並准備在月末前增加實例數量。"
    },
    {
      "id": "B",
      "text": "匯總结束后減少增加的計算資源。",
      "explanation": "可以減少低負載時不必要的運行。"
    },
    {
      "id": "C",
      "text": "始终以最大數量運行所有資源。",
      "explanation": "始终保持最大數量不會將負載变化反映到費用中。"
    },
    {
      "id": "D",
      "text": "不确認自動调整的條件和上限。",
      "explanation": "自動化同樣需要确認條件和上限。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "訂單係統運維团队正在重新審視匯總用計算資源，因為訂單匯總處理量只在月末增加。请選擇两种既能确保月末處理能力、又不在平時運行多餘計算資源的方法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：雲端運算的六項優勢",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "僅在月底增加的負載",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
