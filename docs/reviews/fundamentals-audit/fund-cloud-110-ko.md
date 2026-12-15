## fund-cloud-110
- locale: ko
- revision: 3
- correct: A
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: da290801109ed9813dc228b10ff0963eef32dc38f3d135b9dda08bb8ddc14706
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
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "주문 사이트가 중단되면 어떤 사용자와 업무가 어느 정도 영향을 받으며, 중단을 최대 몇 분 또는 몇 시간까지 허용할 수 있는가?",
      "explanation": "업무 영향과 허용 가능한 중단 시간이 연속성 요구 사항이 됩니다."
    },
    {
      "id": "B",
      "text": "목적과 관계없이 컴퓨팅 리소스의 수를 최대로 늘릴 것인가?",
      "explanation": "리소스 수만으로는 필요한 처리 능력이나 장애 범위를 판단할 수 없습니다."
    },
    {
      "id": "C",
      "text": "클라우드를 사용하므로 중단으로 인한 업무 영향과 허용 가능한 중단 시간을 확인하지 않을 것인가?",
      "explanation": "클라우드에서도 업무 영향과 허용 가능한 중단 시간을 확인해야 합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "운영 팀은 주문 사이트가 중단되는 상황에 대비하여 시스템 구성을 재검토하고 있습니다. 후보를 비교하기 전에 비즈니스 측에 확인해야 할 질문을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: 안정성 원칙",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "가용성 판단",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
