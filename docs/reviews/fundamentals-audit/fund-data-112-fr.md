## fund-data-112
- locale: fr
- revision: 2
- correct: B,C
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: cbd71419e938852e94d50095cfa1e712131fd1e8f1ca1334391ca5e16128ea4d
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier que l’application peut se connecter avec la nouvelle valeur",
      "explanation": "Cela permet de vérifier le consommateur après la mise à jour."
    },
    {
      "id": "B",
      "text": "Afficher l’ancienne valeur dans un journal d’incident pour la comparer",
      "explanation": "L’ancienne valeur est également un secret et ne doit pas être affichée."
    },
    {
      "id": "C",
      "text": "Remplacer le rôle d’exécution par un rôle d’administrateur",
      "explanation": "Les autorisations excessives sont inutiles."
    },
    {
      "id": "D",
      "text": "Vérifier que la valeur n’apparaît pas dans les journaux ni dans les réponses d’erreur",
      "explanation": "Cela empêche les fuites par les voies d’affichage."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "Le responsable de l’application de commande vérifie son comportement après la rotation des informations d’identification de la base de données dans AWS Secrets Manager. Sélectionnez deux méthodes de vérification incorrectes.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Planifications de rotation d’AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "Rotation des secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
