## fund-cloud-106
- locale: ko
- revision: 3
- correct: C,D
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: cad826f8a50a1d6ee450207180588a1a0f76318cd10a47aa79a99d8d1286e9df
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
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "고객이 관리하는 범위는 사용하는 서비스에 따라 달라집니다.",
      "explanation": "AWS가 관리하는 계층과 고객이 관리하는 계층은 서비스마다 다릅니다."
    },
    {
      "id": "B",
      "text": "S3에 저장된 데이터에 누가 액세스할 수 있는지는 고객이 확인해야 합니다.",
      "explanation": "데이터 권한은 고객의 책임입니다."
    },
    {
      "id": "C",
      "text": "관리형 서비스를 사용하면 고객은 보안 설정을 전혀 할 필요가 없습니다.",
      "explanation": "데이터와 액세스 권한에 대한 책임은 고객에게 남아 있습니다."
    },
    {
      "id": "D",
      "text": "EC2 게스트 OS 업데이트와 AWS 시설의 출입 관리는 모두 AWS가 담당합니다.",
      "explanation": "EC2 게스트 OS는 고객이 담당하고, 물리적 시설의 보안 관리는 AWS가 담당합니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "S3에 저장된 데이터와 EC2에서 실행되는 애플리케이션을 사용하는 팀이 AWS와 고객의 각 책임 범위를 확인하고 있습니다. 공동 책임 모델에 대해 잘못된 설명을 두 개 고르세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: 공동 책임 모델",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "관리형 서비스에서도 남아 있는 책임",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
