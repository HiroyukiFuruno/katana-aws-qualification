## fund-cloud-101
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: a2417fc927c9b40e4926a570c7adc843ce6ccf6bc914cb9b9053bb029b1da5a9
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が一定でもelasticityではなく固定容量比較になるが、従量/需要変動ならcloud elasticityの利点が成立。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "在需要時要求運算資源，並依使用量調整容量。",
      "explanation": "隨需資源在需要時使用，並根據實際使用情況進行調整。"
    },
    {
      "id": "B",
      "text": "一開始就固定幾年後預計的最大執行個體數量。",
      "explanation": "固定最大數量無法依使用量進行調整。"
    },
    {
      "id": "C",
      "text": "不測量使用量就改用最大大小。",
      "explanation": "不進行測量，就無法判斷所需效能和額外費用。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "財務團隊將一項僅在每月底計算量增加的內部彙總工作移轉到雲端。請選出一項符合以下策略的做法：僅在需要時使用運算資源，並根據實際使用情況調整容量。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：雲端運算的六項優勢",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "隨需使用",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
