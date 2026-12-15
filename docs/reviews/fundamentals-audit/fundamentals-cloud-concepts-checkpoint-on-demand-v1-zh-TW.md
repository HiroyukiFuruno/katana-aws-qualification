## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 4fc810a47cd3b99fff800ac7f1a2c1f7ceef357acc3c8a5c992c954afca91e5c
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "財務係統運維人員每天都按月末峰值運行相同數量的按需 EC2 實例用于匯總。平時訂單匯總處理量較少，但月末需要足夠的實例應對峰值。请選擇一种在繼續匯總的同時降低按運行時間計費的方法。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "測量平時和月末的處理量，平時只運行所需數量，並在月末匯總前增加數量。",
      "explanation": "按不同時期的處理量调整，可以确保月末所需數量，同時減少平時多餘的運行。"
    },
    {
      "id": "B",
      "text": "平時也持續運行月末所需的數量。",
      "explanation": "平時也運行与峰值相同的數量，會持續產生多餘實例的使用費。"
    },
    {
      "id": "C",
      "text": "不測量處理量，把所有 EC2 都更換為更大的實例類型。",
      "explanation": "仅更換為更大的實例類型，無法評估平時和月末所需的數量及費用。"
    },
    {
      "id": "D",
      "text": "平時也運行与峰值相同的數量，認為 CPU 使用率降低后實例使用費也會降低。",
      "explanation": "按需 EC2 的實例使用費不會仅因 CPU 使用率低而降低。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS：雲端運算的六大優勢",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "需要時進行配置，並重新評估所需容量",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
