## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: fr
- revision: 2
- correct: C
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 89142e1d77a432a5622ccb917fe92be62be12935d79b886c4443999b76f50e4b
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: sign-in成功後の別S3操作でも、caller/action/resourceと適用policyを確認し再認証やDNS変更へ逸らさない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "Après la connexion d’un opérateur à AWS, une seule opération S3 renvoie AccessDenied. Sélectionnez un élément à vérifier en premier.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Vérifier le principal appelant, l’opération, la ressource cible et les politiques qui leur sont applicables.",
      "explanation": "Un refus d’opération après une authentification réussie doit être isolé du point de vue de l’autorisation."
    },
    {
      "id": "A",
      "text": "Modifier le mot de passe à plusieurs reprises.",
      "explanation": "Cela ne permet pas d’examiner la cause du refus après une authentification réussie."
    },
    {
      "id": "B",
      "text": "Réduire uniquement le TTL DNS.",
      "explanation": "Le DNS ne modifie pas l’évaluation des autorisations IAM."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Logique d’évaluation des politiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "L’authentification et l’autorisation sont deux questions distinctes",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
