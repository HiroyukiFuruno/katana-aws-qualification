## fund-cloud-102
- locale: zh-TW
- revision: 3
- correct: B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: c09d459ce82a8280f99ae2c00991489835b7d06c093a8f20f8bd55d5b689743e
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "确認保留的磁盘和存儲數據的費用。",
      "explanation": "停止計算資源后，存儲資源仍可能繼續產生費用。"
    },
    {
      "id": "B",
      "text": "既然停止了實例，保留的 EBS 卷也不會產生費用。",
      "explanation": "按需 EC2 實例使用費在停止后不再產生，但保留的 EBS 卷仍會繼續產生費用。"
    },
    {
      "id": "C",
      "text": "區分重新启動所需的數據和不需要的資源。",
      "explanation": "确認保留目的，整理費用和重新启動要求。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "運維人員停止了用于夜間批處理的按需 EC2 實例。為了日后重新启動，保留了存儲结果數據的 EBS 卷。请選擇一項關于停止后的費用和為重新启動准備的資源管理的錯誤判断。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：雲端運算的六項優勢",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "停止後仍會產生的費用",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
