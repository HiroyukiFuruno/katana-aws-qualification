## fund-iam-108
- locale: fr
- revision: 4
- correct: B,E
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: ed4bb93c8b5ad3abd95823fa40035b9e9a13a1944a366414eaf3fbfbcd59f7ab
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Accorder des autorisations d’administrateur sans vérifier la cible.",
      "explanation": "Cela masque la cause et crée des autorisations excessives."
    },
    {
      "id": "B",
      "text": "Vérifier que l’action demandée et la ressource correspondent à l’Allow.",
      "explanation": "Cela permet d’isoler une discordance de cible."
    },
    {
      "id": "C",
      "text": "Supprimer et recréer S3.",
      "explanation": "Cela ne permet pas d’examiner la cause de l’évaluation du refus."
    },
    {
      "id": "D",
      "text": "Ignorer le Deny si l’authentification a réussi.",
      "explanation": "Un refus explicite s’applique même lorsque l’authentification réussit."
    },
    {
      "id": "E",
      "text": "Vérifier les refus explicites et les conditions des politiques basées sur les ressources.",
      "explanation": "Cela permet de vérifier les conditions applicables en plus de l’Allow."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "La lecture S3 a été refusée alors qu’un Allow est présent. Sélectionnez deux vérifications correctes.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logique d’évaluation des politiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Examiner les refus explicites en plus de l’Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
