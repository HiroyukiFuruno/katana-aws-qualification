## fund-cloud-001
- locale: fr
- revision: 4
- correct: B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 142a16e9db476b9401c19c270b5be12bb8c0ddd725a4335e64dcd4e367b589d7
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L'exposition publique des données configurée par l'utilisateur.",
      "explanation": "L'utilisateur configure l'exposition publique des données."
    },
    {
      "id": "B",
      "text": "La gestion de la sécurité physique des installations AWS.",
      "explanation": "Il s'agit d'une responsabilité liée à l'infrastructure physique gérée par AWS."
    },
    {
      "id": "C",
      "text": "La mise à jour du système d'exploitation invité EC2 installé par l'utilisateur.",
      "explanation": "L'utilisateur gère le système d'exploitation invité EC2."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "Une équipe qui exploite son application métier sur EC2 vérifie les responsabilités de réponse aux incidents et de maintenance. Dans le modèle de responsabilité partagée avec AWS, choisissez une responsabilité prise en charge par AWS.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilité partagée",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
