## fund-iam-102
- locale: fr
- revision: 4
- correct: B
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 80bcb643c079ab83fd9f8e221052bea34d8555966938ce08b259e1bad4d6f3e1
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
- condition-change: 条件変更: GetObjectをPutObject、bucketをprefixへ変えても、caller/action/resourceと適用policyの評価を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Examiner uniquement l’écran de saisie du mot de passe.",
      "explanation": "La connexion ayant réussi, il faut vérifier l’évaluation de l’autorisation."
    },
    {
      "id": "B",
      "text": "Vérifier l’action demandée, la ressource cible et les politiques applicables.",
      "explanation": "Préciser l’opération et la cible nécessaires à l’autorisation."
    },
    {
      "id": "C",
      "text": "Remplacer S3 par EBS.",
      "explanation": "Changer de service ne permet pas d’identifier la cause du refus."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "Un opérateur a réussi à se connecter à AWS, mais GetObject pour le compartiment S3 cible renvoie AccessDenied. Sélectionnez une étape à vérifier en premier.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logique d’évaluation des politiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "L’authentification et l’autorisation sont deux questions distinctes",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
