## fund-cloud-002
- locale: ko
- revision: 4
- correct: B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 213e8f4f8ba641e3118bb7d0fb8cdbbfee72aaa4286b572cb010eb5ed12a9ea9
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "AZ는 하나의 리전 안에 있는 독립적인 위치이며 장애 영향을 분리하는 데 사용할 수 있다.",
      "explanation": "같은 리전 안에서도 AZ를 나누면 단일 AZ 장애의 영향을 분리할 수 있습니다."
    },
    {
      "id": "B",
      "text": "하나의 AZ는 여러 리전을 묶은 지리적 단위이다.",
      "explanation": "하나의 AZ는 하나의 리전에 포함됩니다."
    },
    {
      "id": "C",
      "text": "리전은 AWS 리소스를 배치하는 지리적 단위이다.",
      "explanation": "설계 담당자는 지리적 요구 사항에 맞춰 리전을 선택하고 그 안에서 AZ 배치를 검토합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "EC2 배치를 검토하는 설계 담당자가 AWS 리전과 가용 영역(AZ)의 관계를 확인하고 있습니다. 이 관계에 대해 잘못된 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: 리전 및 가용 영역",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Region과 AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
