## fund-iam-112
- locale: fr
- revision: 4
- correct: C,D
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: e52c644a0fdaf9d1698170f31df2accc6245b70de3746a52baf5fb5af84eff90
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Répertorier les actions effectuées par le processus et les ressources cibles.",
      "explanation": "Cela fournit le fondement des autorisations requises."
    },
    {
      "id": "B",
      "text": "Séparer les rôles par principal d’exécution.",
      "explanation": "Cela sépare les principaux et permet leur suivi."
    },
    {
      "id": "C",
      "text": "Autoriser toutes les opérations afin d’éviter d’enquêter sur les pannes.",
      "explanation": "Des autorisations excessives élargissent la portée de l’impact."
    },
    {
      "id": "D",
      "text": "Placer une clé à long terme sans expiration dans la configuration partagée.",
      "explanation": "Cela crée des problèmes liés à l’impact d’une fuite et à la gestion de la révocation."
    },
    {
      "id": "E",
      "text": "Vérifier les accès réels, y compris Deny et les conditions.",
      "explanation": "Cela permet de confirmer les autorisations effectives."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "Un développeur qui ajoute le traitement des achats exécute séparément un processus qui enregistre les informations de commande et un processus d’audit qui consulte le contenu de la commande. Lors de la conception des autorisations pour les deux, sélectionnez deux politiques incorrectes.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bonnes pratiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Moindre privilège et informations d’identification à courte durée",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
