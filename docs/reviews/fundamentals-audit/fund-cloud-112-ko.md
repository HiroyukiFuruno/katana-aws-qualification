## fund-cloud-112
- locale: ko
- revision: 4
- correct: B,C
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: ec9bbe54997243e462a0a5a29db1b6ce722a8b2a4f57b5ce44365833cfc98a5f
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "주문 집중에 대한 용량 대책과 AZ-a 중지에 대한 가용성 대책을 나누어 생각한다.",
      "explanation": "용량과 장애 범위는 서로 다른 목적입니다."
    },
    {
      "id": "B",
      "text": "컴퓨팅 능력을 늘리면 컴퓨팅 리소스를 모두 AZ-a에 두어도 AZ-a 중지 중에 주문 접수를 계속할 수 있다.",
      "explanation": "같은 AZ의 컴퓨팅 리소스를 늘려도 해당 AZ가 중지된 동안 사용할 컴퓨팅 리소스는 남지 않습니다."
    },
    {
      "id": "C",
      "text": "여러 AZ에 배치하면 늘어나는 운영 부담이나 비용은 검토하지 않아도 된다.",
      "explanation": "여러 AZ에 배치할 때 증가하는 리소스, 운영 부담, 비용도 비교해야 합니다."
    },
    {
      "id": "D",
      "text": "용량 부족 위험과 AZ-a가 중지되어도 주문을 받을 수 있는 조건을 구성별로 확인한다.",
      "explanation": "부하 집중과 AZ 중지를 따로 평가하면 각 구성에서 어느 정도까지 주문 접수를 계속할 수 있는지 비교할 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "운영 팀은 세일 기간의 주문 집중에 대응하고 AZ-a가 중지되어도 주문 접수를 계속할 수 있는 구성을 검토합니다. 이 요구 사항에 대한 판단으로 잘못된 설명을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: 안정성 원칙",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "부하와 장애 구분",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
