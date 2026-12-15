## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: ko
- revision: 3
- correct: C
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 90ec730570b51c9e7b8660d9ba2fcc3e76192aa9beabf790488f48382a34f45a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Region障害対策なら複数Regionも検討し、AZ冗長化だけで全障害範囲を覆えるとはしない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "주문 사이트 운영 담당자는 같은 가용 영역(AZ)의 EC2가 모두 중지되어도 다른 위치에 처리용 EC2가 남도록 배치를 재검토합니다. 이 AZ의 장애 범위에서 EC2를 분리할 수 있는 구성을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "같은 리전 내 다른 AZ에 동일한 처리를 수행할 수 있는 EC2를 배치한다.",
      "explanation": "다른 AZ에 처리 대상을 두면 한 AZ가 중지되어도 처리용 EC2가 모두 손실되는 상황에 대비할 수 있습니다. 주문 사이트를 계속 운영하려면 통신 경로, 종속 대상, 남은 처리 능력도 확인해야 합니다."
    },
    {
      "id": "A",
      "text": "같은 AZ에 인스턴스를 더 추가한다.",
      "explanation": "대수를 늘려도 같은 AZ가 공유하는 장애 범위는 그대로 남습니다."
    },
    {
      "id": "B",
      "text": "같은 인스턴스의 CPU를 더 크게 한다.",
      "explanation": "용량 변경은 AZ 장애로부터 분리하는 방법이 아닙니다."
    },
    {
      "id": "D",
      "text": "EC2 배치는 그대로 두고 관리 화면에 표시되는 이름을 변경한다.",
      "explanation": "관리용 이름을 바꿔도 EC2가 배치된 AZ는 바뀌지 않습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: 리전 및 가용 영역",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Region과 AZ로 장애 범위 분리하기",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
