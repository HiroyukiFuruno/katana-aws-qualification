## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: ko
- revision: 3
- correct: B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 8e6927b3fc98f17cb901c5aaee01639b72a6ab529517dd214ab7f71a224ffc17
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2/S3等サービスを変えても、AWS基盤と利用者設定・データの責任分担はサービスモデルに応じて確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "사내 애플리케이션 운영 담당자가 EC2에 직접 설치한 애플리케이션의 종속 라이브러리에서 취약점을 발견했습니다. AWS와의 책임 분담을 고려한 운영 담당자의 행동으로 적절한 것을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "자사에서 라이브러리 업데이트를 계획하고, 업데이트 후 애플리케이션의 동작을 확인한다.",
      "explanation": "EC2 사용자가 설치한 애플리케이션과 그 종속 라이브러리는 사용자가 업데이트합니다."
    },
    {
      "id": "A",
      "text": "AWS가 앱의 종속 라이브러리를 업데이트할 때까지 기다린다.",
      "explanation": "종속 라이브러리의 유지 관리 책임이 자동으로 AWS에 이전되는 것은 아닙니다."
    },
    {
      "id": "C",
      "text": "공동 책임이므로 업데이트 담당자를 정하지 않는다.",
      "explanation": "공동 책임은 담당자를 불명확하게 하라는 뜻이 아닙니다."
    },
    {
      "id": "D",
      "text": "물리 데이터 센터에 앱 패치를 요청한다.",
      "explanation": "물리 시설 보호와 EC2에서 실행되는 앱 업데이트는 서로 다른 계층의 책임입니다."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS: 공동 책임 모델",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "AWS에 맡기는 범위와 직접 보호해야 하는 범위",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
