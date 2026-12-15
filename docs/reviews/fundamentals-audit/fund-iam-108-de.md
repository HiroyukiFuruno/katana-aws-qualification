## fund-iam-108
- locale: de
- revision: 4
- correct: B,E
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 6badfdadda05de4b68fa8bffbdb67c26a2f26ca5b735ec36b45e422b002faca0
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
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Administratorberechtigungen erteilen, ohne das Ziel zu prüfen.",
      "explanation": "Dadurch wird die Ursache verschleiert und es werden übermäßige Berechtigungen geschaffen."
    },
    {
      "id": "B",
      "text": "Prüfen, ob die angeforderte Aktion und die Ressource mit dem Allow übereinstimmen.",
      "explanation": "Dadurch lässt sich eine Zielabweichung eingrenzen."
    },
    {
      "id": "C",
      "text": "S3 löschen und neu erstellen.",
      "explanation": "Die Ursache der Ablehnungsbewertung wird dadurch nicht untersucht."
    },
    {
      "id": "D",
      "text": "Deny ignorieren, wenn die Authentifizierung erfolgreich war.",
      "explanation": "Eine explizite Ablehnung gilt auch bei erfolgreicher Authentifizierung."
    },
    {
      "id": "E",
      "text": "Die expliziten Ablehnungen und Bedingungen in ressourcenbasierten Richtlinien prüfen.",
      "explanation": "Dadurch werden zusätzlich zum Allow die anwendbaren Bedingungen geprüft."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "Der S3-Lesezugriff wurde trotz eines Allow verweigert. Wählen Sie zwei richtige Untersuchungen aus.",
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
