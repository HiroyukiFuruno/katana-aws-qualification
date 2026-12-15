## fund-cloud-108
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 5a7fee1438e660d84a6319eba61ddd9258d197aa8ff27bf87b20c3d2a87141d2
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: AZ数を変えても高可用性設計は複数AZ配置と依存サービスの分散を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "一台服务器故障时，另一台有时可以作为应对。",
      "explanation": "发生单台服务器故障时，同一 AZ 中的另一台服务器可能仍然存在。"
    },
    {
      "id": "B",
      "text": "整个 AZ 发生故障时，两台都可能受到影响。",
      "explanation": "两台共享同一 AZ 的共同故障范围。"
    },
    {
      "id": "C",
      "text": "只要有两台，AZ 故障的影响就一定会消失。",
      "explanation": "即使增加数量，AZ 的共同故障范围仍然存在。"
    },
    {
      "id": "D",
      "text": "只增加 AZ，就会自动将数据复制到另一个 Region。",
      "explanation": "AZ 分布与 Region 间复制是不同的设置。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "订单网站运维人员将两台承担相同角色的 EC2 放在同一个可用区（AZ）中。请选择两项正确说明，用于比较仅一台 EC2 故障与整个 AZ 停止的情况。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：区域和可用区",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "共同故障范围",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
