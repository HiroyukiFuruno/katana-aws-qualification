## fundamentals.data-protection.checkpoint.secrets.v1
- locale: fr
- revision: 2
- correct: D
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 41363fb588fa8d0c591df0d65cf9603b8b82f28f6048a5a75498f638e9da7563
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Séparer le stockage, la récupération et l’affichage des secrets",
  "prompt": "Un responsable des opérations a trouvé dans le code source et les journaux d’erreurs un jeton d’API externe utilisé par une application de commandes. Choisissez une mesure pour améliorer la gestion des secrets.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Rendre les journaux publics pour tous afin de les surveiller",
      "explanation": "Cela élargit la portée de la fuite."
    },
    {
      "id": "B",
      "text": "Le déplacer vers un autre fichier source",
      "explanation": "Le problème du texte en clair subsiste."
    },
    {
      "id": "C",
      "text": "Faire du rôle d’exécution un rôle d’administrateur",
      "explanation": "Cela ne résout pas les problèmes de stockage et d’affichage."
    },
    {
      "id": "D",
      "text": "Le déplacer vers Secrets Manager, limiter les principaux autorisés à le récupérer et supprimer sa valeur des journaux",
      "explanation": "Cela sépare le stockage, la récupération et l’affichage."
    }
  ],
  "source": {
    "label": "Guide de l’utilisateur AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "Cela sépare le stockage, la récupération et l’affichage.",
    "concept": "Secrets"
  }
}
```
