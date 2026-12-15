## fund-cloud-105
- locale: fr
- revision: 3
- correct: C
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 785eb867fdb7c068daaa4f04bf47a1d73c6a595f261f6c01c7ae5e41b205431d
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L'utilisateur planifie la mise à jour et vérifie le fonctionnement de l'application.",
      "explanation": "Le système d'exploitation invité est géré par l'utilisateur."
    },
    {
      "id": "B",
      "text": "La sécurité des installations physiques et la mise à jour du système invité relèvent de niveaux de responsabilité différents.",
      "explanation": "AWS gère l'infrastructure physique, tandis que l'utilisateur gère le système invité."
    },
    {
      "id": "C",
      "text": "EC2 fonctionnant sur AWS, il est acceptable de laisser à AWS les mises à jour du système invité.",
      "explanation": "L'organisation qui utilise EC2 doit planifier et appliquer les mises à jour de sécurité du système invité."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "Un responsable d'application décide qu'une mise à jour de sécurité est nécessaire pour le système d'exploitation invité d'une instance EC2 gérée par l'organisation. Choisissez le jugement incorrect concernant cette mise à jour dans le modèle de responsabilité partagée avec AWS.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS : modèle de responsabilité partagée",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Mise à jour du système d’exploitation d’EC2",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
