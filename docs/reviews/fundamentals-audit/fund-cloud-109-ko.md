## fund-cloud-109
- locale: ko
- revision: 3
- correct: C,D
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 684bb3bcdb5b8916bf642a8ba95b74df20ccbaf6e7a65dcd00d68f818cf55c73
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
- condition-change: 条件変更: 障害範囲をAZからRegionへ変えても、AZ冗長化だけではRegion障害を解決しない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "AZ-a 중단 후 AZ-b에 남아 있는 처리 대상으로 통신을 전환할 수 있는지 확인한다.",
      "explanation": "처리 대상을 남겨 두는 것만으로는 충분하지 않으며, AZ-a 중단 후 AZ-b의 처리 대상에 도달할 수 있는 통신 경로가 필요하다."
    },
    {
      "id": "B",
      "text": "AZ-a가 중단된 후에도 남은 처리 대상에서 필요한 데이터 스토어에 도달할 수 있는지 확인한다.",
      "explanation": "종속된 데이터 스토어를 사용할 수 없으면 처리를 계속할 수 없다."
    },
    {
      "id": "C",
      "text": "처리를 두 AZ로 나누었으므로 AZ-b에 남은 리소스의 처리 용량은 확인하지 않는다.",
      "explanation": "AZ-b에 리소스가 남아 있더라도 필요한 처리량을 처리할 수 있는지 검증해야 한다."
    },
    {
      "id": "D",
      "text": "처리를 여러 AZ로 나누었으므로 다른 Region으로의 데이터 복제도 완료되었다.",
      "explanation": "리소스를 여러 AZ에 배치했다고 해서 다른 Region으로의 데이터 복제가 완료된 것은 아니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "운영 팀은 주문 처리를 AZ-a와 AZ-b로 분산한 후 AZ-a가 중단되어도 서비스를 계속할 수 있는지 확인합니다. 잘못된 판단을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: 리전 및 가용 영역",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "분산 후 확인",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
