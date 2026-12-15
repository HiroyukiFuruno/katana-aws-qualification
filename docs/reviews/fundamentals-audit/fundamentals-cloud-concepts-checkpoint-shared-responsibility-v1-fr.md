## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: fr
- revision: 3
- correct: B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: f661d8bb2002b5a1e141506991936d1a8865412464b10021d900a1b2e3d406d3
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "Un responsable d'une application interne découvre une vulnérabilité dans une bibliothèque de dépendances d'une application installée par son équipe sur EC2. En tenant compte du partage des responsabilités avec AWS, choisissez une action appropriée pour ce responsable.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Planifier la mise à jour de la bibliothèque dans l'organisation et vérifier le fonctionnement de l'application après la mise à jour.",
      "explanation": "L'utilisateur d'EC2 est responsable des applications qu'il installe et de leurs bibliothèques de dépendances, y compris leurs mises à jour."
    },
    {
      "id": "A",
      "text": "Attendre qu'AWS mette à jour la bibliothèque de dépendances de l'application.",
      "explanation": "La responsabilité de maintenance d'une bibliothèque de dépendances ne revient pas automatiquement à AWS."
    },
    {
      "id": "C",
      "text": "Puisque la responsabilité est partagée, ne désigner personne pour la mise à jour.",
      "explanation": "Le partage des responsabilités ne signifie pas laisser la responsabilité indéfinie."
    },
    {
      "id": "D",
      "text": "Demander au centre de données physique de corriger l'application.",
      "explanation": "La protection des installations physiques et la mise à jour d'une application sur EC2 relèvent de niveaux différents."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS : Modèle de responsabilité partagée",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Ce qui relève d’AWS et ce que vous devez protéger",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
