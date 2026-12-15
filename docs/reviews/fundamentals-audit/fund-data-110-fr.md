## fund-data-110
- locale: fr
- revision: 3
- correct: B
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 17a06c01bfdcd56e0cd86ff4b907acecbfd302d7c73a255f7722caf85aa258c2
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Le jeton est stocké dans Secrets Manager et l'application le récupère via un rôle d'exécution.",
      "explanation": "Le secret est séparé du code et l'accès est limité par le rôle."
    },
    {
      "id": "B",
      "text": "Le jeton est une constante en clair dans le code source et figure aussi dans l'historique du dépôt.",
      "explanation": "Il faut le révoquer auprès de l'émetteur et le remplacer ; le nouveau jeton est stocké dans Secrets Manager et récupéré par le rôle."
    },
    {
      "id": "C",
      "text": "Le champ contenant le jeton est exclu des journaux d'erreur de l'API.",
      "explanation": "Cela réduit les fuites par les journaux tout en conservant le diagnostic."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "Un opérateur inspecte une application de commandes utilisant un jeton d'API externe. Quel point faut-il corriger en priorité pour gérer ce jeton en sécurité ?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guide de l’utilisateur AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "Stockage des secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
