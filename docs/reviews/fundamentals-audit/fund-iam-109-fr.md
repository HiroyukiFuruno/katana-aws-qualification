## fund-iam-109
- locale: fr
- revision: 4
- correct: A,C
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: a2cbb3f1e68729cae06f6bdd64e830daa662e8ab43830bc50d0ab25c69663d4a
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
- condition-change: 条件変更: GetObjectをPutObjectへ変えても同一対象のexplicit denyがAllowより優先する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Cette opération GetObject est refusée.",
      "explanation": "Le refus explicite applicable est prioritaire sur l’Allow."
    },
    {
      "id": "B",
      "text": "Elle réussira toujours puisqu’un Allow est présent.",
      "explanation": "Il est impossible d’ignorer le Deny."
    },
    {
      "id": "C",
      "text": "Examiner les politiques et les conditions qui produisent le Deny.",
      "explanation": "Cela permet d’identifier la responsabilité et la portée du refus."
    },
    {
      "id": "D",
      "text": "Réauthentifier fera disparaître le Deny.",
      "explanation": "Réauthentifier ne modifie pas les politiques."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "Un Allow GetObject et un refus explicite s’appliquent à la même cible S3. Sélectionnez deux conclusions correctes.",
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
