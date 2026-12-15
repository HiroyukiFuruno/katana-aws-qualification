## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: fr
- revision: 2
- correct: C,D
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 48a40f60d4a98d6555c77ae9ba562e4507c4ea8d7b3d9b2851e21cec6fe154fe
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
- condition-change: 条件変更: resource policy/condition/boundaryを追加してもeffective evaluationでexplicit denyを確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "Un opérateur cherche à déterminer pourquoi un appel d’API AWS effectué par une application utilisant un rôle IAM a été refusé. La politique attachée au rôle autorise cet appel. Choisissez deux autres éléments à vérifier.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "Vérifier si un refus explicite s’applique à la demande.",
      "explanation": "Un refus explicite applicable est prioritaire sur Allow."
    },
    {
      "id": "D",
      "text": "Vérifier l’opération finalement autorisée, notamment les politiques basées sur les ressources, les conditions applicables et les limites d’autorisations.",
      "explanation": "Les différents points de contrôle sont évalués ensemble."
    },
    {
      "id": "A",
      "text": "Ignorer Deny parce que Allow est présent.",
      "explanation": "Un refus explicite ne peut pas être ignoré."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "Logique d’évaluation des politiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Vérifier le Deny explicite en plus de Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
