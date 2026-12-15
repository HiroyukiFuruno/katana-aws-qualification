## fund-cloud-002
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: f595ee3d67f2659801fe00112b91514a725c1910b1cb706ef666eaefdd3620ca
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
- condition-change: 条件変更: Regionを変えてもAZはRegion内の独立した場所であり、単一AZ障害対策とRegion選択を分ける。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "AZ 是一个 Region 内的独立位置，可用于分散故障影响。",
      "explanation": "即使在同一 Region 内，分开 AZ 也能分散单一 AZ 故障的影响。"
    },
    {
      "id": "B",
      "text": "一个 AZ 是汇集多个 Region 的地理单位。",
      "explanation": "一个 AZ 包含在一个 Region 内。"
    },
    {
      "id": "C",
      "text": "Region 是部署 AWS 资源的地理单位。",
      "explanation": "设计人员根据地理要求选择 Region，再考虑在其中部署到各 AZ。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "正在考虑 EC2 部署的设计人员正在确认 AWS Region 与可用区（AZ）的关系。请选择一项关于这种关系的错误说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：区域和可用区",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Region 和 AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
