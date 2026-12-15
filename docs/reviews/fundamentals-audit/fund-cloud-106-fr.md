## fund-cloud-106
- locale: fr
- revision: 3
- correct: C,D
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 468b95bf7e5f18beca194b1a6eecd7331d0fc75961c8565b60915994c70de6a1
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L’étendue gérée par le client varie selon les services utilisés.",
      "explanation": "Les couches gérées par AWS et celles gérées par le client diffèrent selon le service."
    },
    {
      "id": "B",
      "text": "Le client doit vérifier qui peut accéder aux données stockées dans S3.",
      "explanation": "Les autorisations relatives aux données relèvent de la responsabilité du client."
    },
    {
      "id": "C",
      "text": "Avec un service géré, le client n’a plus besoin de configurer quoi que ce soit en matière de sécurité.",
      "explanation": "La responsabilité des données et des autorisations d’accès reste celle du client."
    },
    {
      "id": "D",
      "text": "AWS est responsable à la fois de la mise à jour du système d’exploitation invité d’EC2 et du contrôle des entrées et sorties des installations AWS.",
      "explanation": "Le client est responsable du système d’exploitation invité d’EC2, tandis qu’AWS est responsable de la sécurité des installations physiques."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "Une équipe qui utilise des données stockées dans S3 et une application exécutée sur EC2 vérifie les responsabilités respectives d’AWS et du client. Concernant le modèle de responsabilité partagée, sélectionnez les deux affirmations incorrectes.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS : modèle de responsabilité partagée",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Les responsabilités qui subsistent avec les services gérés",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
