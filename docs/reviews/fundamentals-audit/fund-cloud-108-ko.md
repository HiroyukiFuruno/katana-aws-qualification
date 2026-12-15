## fund-cloud-108
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: b28e6d1fa2da7d691512108e5ff5dd8733bcd359ed376b6bd1cd312826e97c75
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "한 서버의 장애에는 다른 서버가 대비가 될 수 있다.",
      "explanation": "단일 서버 장애에서는 같은 AZ 안의 다른 서버가 남을 수 있습니다."
    },
    {
      "id": "B",
      "text": "AZ 전체 장애에서는 두 대 모두 영향을 받을 수 있다.",
      "explanation": "두 서버가 같은 AZ의 공통 장애 범위를 공유하기 때문입니다."
    },
    {
      "id": "C",
      "text": "두 대가 있으면 AZ 장애의 영향은 반드시 없어지는 것이다.",
      "explanation": "대수를 늘려도 AZ가 공유하는 장애 범위는 남습니다."
    },
    {
      "id": "D",
      "text": "AZ를 늘리기만 하면 다른 리전에 데이터가 자동으로 복제된다.",
      "explanation": "AZ 분산과 리전 간 복제는 별도의 설정입니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "주문 사이트 운영 담당자는 같은 역할을 하는 EC2 두 대를 같은 가용 영역(AZ)에 배치하고 있습니다. EC2 한 대만 고장 난 경우와 해당 AZ 전체가 중지된 경우를 비교한 설명으로 올바른 것을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: 리전 및 가용 영역",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "공통 장애 범위",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
