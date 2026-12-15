## fund-cloud-001
- locale: ko
- revision: 4
- correct: B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 0fccd8553c37a4515e4e18f034dbff445f35880e3051b06de1fdc0be3c3bcf9e
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: managed serviceを変えても、AWS側の基盤責任と利用者側の設定/データ責任の境界を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "사용자가 설정하는 데이터 공개 범위.",
      "explanation": "데이터 공개 범위는 사용자가 설정합니다."
    },
    {
      "id": "B",
      "text": "AWS 시설의 물리적 보안 관리.",
      "explanation": "AWS가 관리하는 물리적 기반의 책임입니다."
    },
    {
      "id": "C",
      "text": "사용자가 설치한 EC2 게스트 운영 체제 업데이트.",
      "explanation": "EC2 게스트 운영 체제는 사용자가 관리합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "자사의 업무 애플리케이션을 EC2에서 운영하는 팀이 장애 대응과 유지 관리 담당을 확인하고 있습니다. AWS와의 공동 책임에서 AWS가 담당하는 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: 공동 책임 모델",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "공동 책임",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
