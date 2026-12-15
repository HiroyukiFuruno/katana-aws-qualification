## fund-iam-109
- locale: de
- revision: 4
- correct: A,C
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: c0fcd2c3fe9eb47fd74d3074e631f91d0d9c34f2903ede308c6ef2c1f64aa870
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
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Die GetObject-Aktion wird abgelehnt.",
      "explanation": "Die anwendbare explizite Ablehnung hat Vorrang vor Allow."
    },
    {
      "id": "B",
      "text": "Sie ist aufgrund des Allow immer erfolgreich.",
      "explanation": "Deny kann nicht ignoriert werden."
    },
    {
      "id": "C",
      "text": "Die Richtlinien und Bedingungen untersuchen, die das Deny verursachen.",
      "explanation": "Dadurch werden die Verantwortung und der Umfang der Ablehnung bestimmt."
    },
    {
      "id": "D",
      "text": "Durch eine erneute Authentifizierung verschwindet das Deny.",
      "explanation": "Eine erneute Authentifizierung ändert die Richtlinien nicht."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "Für dasselbe S3-Ziel gelten ein GetObject-Allow und eine explizite Ablehnung. Wählen Sie zwei richtige Schlussfolgerungen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM-Richtlinienauswertungslogik",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Explizite Ablehnungen zusätzlich zum Allow berücksichtigen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
