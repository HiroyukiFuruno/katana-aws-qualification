## fund-data-111
- locale: fr
- revision: 3
- correct: A
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 023d200cb4e118af48df953b3a3b30ba43be15d6aa88dde12697ddfe2e8fec20
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret名を変えてもGetSecretValueを対象ARNへ限定し全secret許可を避ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Autoriser secretsmanager:GetSecretValue pour l'ARN de secret-a.",
      "explanation": "Le secret et l'action sont limités au besoin."
    },
    {
      "id": "B",
      "text": "Autoriser secretsmanager:GetSecretValue pour tous les secrets du compte.",
      "explanation": "L'action est correcte mais la portée est trop large."
    },
    {
      "id": "C",
      "text": "Autoriser seulement secretsmanager:DescribeSecret pour l'ARN de secret-a.",
      "explanation": "DescribeSecret fournit des métadonnées ; la valeur nécessite GetSecretValue."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "Une application ne récupère que la valeur du secret secret-a dans Secrets Manager. Quelle autorisation IAM convient le mieux à son rôle d'exécution ?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Récupération des secrets dans AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "Autorisations de récupération des secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
