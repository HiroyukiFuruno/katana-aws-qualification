## fund-data-109
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 63c6399c5111f66dded3af4fb91023e50534c5710dea4104b1ac3f3efb059bc0
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Mesurer du moment supposé de la panne jusqu'à la possibilité d'accepter des commandes après le basculement vers la cible restaurée.",
      "explanation": "Le temps inclut restauration, basculement et vérification du service."
    },
    {
      "id": "B",
      "text": "Connecter l'application à la cible restaurée et vérifier une commande de test et la lecture des commandes existantes.",
      "explanation": "Les opérations nécessaires aux utilisateurs sont vérifiées via l'application."
    },
    {
      "id": "C",
      "text": "Conclure que le service est rétabli si le job de restauration réussit.",
      "explanation": "Le job ne confirme ni la connexion de l'application ni le traitement des commandes."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "Une équipe simule la panne de la base de commandes. Elle restaure une sauvegarde dans une autre base et vérifie si le service peut reprendre en 30 minutes après la panne. Choisissez deux vérifications nécessaires.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tests de restauration AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Sauvegarde et restauration",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
