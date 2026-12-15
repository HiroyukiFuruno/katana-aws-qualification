## fund-cloud-105
- locale: ko
- revision: 3
- correct: C
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: f6d572801e1e0c24ee13632623c9c58e4748204596bb8728b4d0f06b6e8cd145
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
- condition-change: 条件変更: EC2から別計算サービスへ変えても、OS等の管理範囲はサービスに応じて再確認し、全責任移転とはしない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "사용자 측에서 업데이트 계획과 동작 확인을 수행한다.",
      "explanation": "게스트 운영 체제는 사용자가 관리하는 대상입니다."
    },
    {
      "id": "B",
      "text": "물리 시설의 보안 대책과 게스트 운영 체제 업데이트는 담당 계층이 다르다.",
      "explanation": "물리 기반은 AWS가, 게스트 운영 체제는 사용자가 담당합니다."
    },
    {
      "id": "C",
      "text": "EC2가 AWS에서 실행되므로 게스트 운영 체제 업데이트도 AWS에 맡겨도 된다.",
      "explanation": "EC2를 사용하는 조직이 게스트 운영 체제의 보안 업데이트를 계획하고 적용합니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "업무 애플리케이션 운영 담당자는 자체 관리하는 EC2 게스트 운영 체제에 보안 업데이트가 필요하다고 판단했습니다. 업데이트를 진행할 때 AWS와의 책임 분담에 비추어 잘못된 판단을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: 공동 책임 모델",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "EC2 운영 체제 업데이트",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
