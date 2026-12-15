## fund-iam-107
- locale: fr
- revision: 4
- correct: A,D
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 5826bca0887d772f92a41e782893f700554593341b7349b6b10dd352d0eea20c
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
- condition-change: 条件変更: boundary/SCP/conditionを追加してもexplicit denyはAllowを上書きし、caller/action/resourceを追跡する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Un refus explicite applicable est prioritaire sur Allow.",
      "explanation": "Une demande faisant l’objet d’un refus explicite est refusée."
    },
    {
      "id": "B",
      "text": "Après avoir trouvé un Allow, aucune autre politique n’est nécessaire.",
      "explanation": "Deny, les limites d’autorisations et les conditions sont également évalués."
    },
    {
      "id": "C",
      "text": "Les politiques n’ont aucun rapport avec les ressources.",
      "explanation": "La ressource est un élément important de l’évaluation de la cible autorisée."
    },
    {
      "id": "D",
      "text": "Lors de l’analyse, identifier l’appelant, l’opération effectuée et la ressource cible.",
      "explanation": "La fixation de la demande permet de suivre les politiques applicables."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-iam-107",
  "objectiveId": "policy-deny",
  "prompt": "Sélectionnez deux affirmations correctes concernant l’évaluation des politiques IAM.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logique d’évaluation des politiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Examiner les refus explicites en plus de Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
