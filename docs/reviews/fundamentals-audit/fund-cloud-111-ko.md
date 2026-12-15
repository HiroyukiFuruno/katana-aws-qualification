## fund-cloud-111
- locale: ko
- revision: 4
- correct: A,B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 53f4aa23e1ccf1e72a23ce4fad2407e77edb1ed126e8e4239655e64eb8d5744d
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
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "안 A에서는 AZ A의 세 대가 모두 처리할 수 없게 된다.",
      "explanation": "세 대 모두 중지된 AZ A에 배치되어 있기 때문입니다."
    },
    {
      "id": "B",
      "text": "안 B에서는 AZ B의 한 대가 남는다. 남은 한 대로 필요한 주문 처리량을 처리할 수 있는지 확인한다.",
      "explanation": "남은 대수만으로는 주문 접수에 필요한 처리 능력을 충족하는지 판단할 수 없습니다."
    },
    {
      "id": "C",
      "text": "안 A는 대수가 많으므로 적어도 한 대는 남는다.",
      "explanation": "같은 AZ가 중지되면 세 대 모두 영향을 받습니다."
    },
    {
      "id": "D",
      "text": "안 B는 한 대가 남으므로 필요한 처리량을 확인할 필요가 없다.",
      "explanation": "한 대가 남는 것만으로 처리 능력이 보장되지는 않습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "주문 접수 운영 담당자는 동일한 성능으로 같은 처리를 수행하는 EC2를, 안 A에서는 AZ A에 세 대, 안 B에서는 AZ A와 AZ B에 한 대씩 배치합니다. AZ A 전체가 중지되고 AZ B는 정상일 때, 중지 직후 남는 컴퓨팅 리소스와 주문 접수를 계속하기 위해 확인할 사항에 대한 올바른 설명을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: 리전 및 가용 영역",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "인스턴스 수와 배치 비교",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
