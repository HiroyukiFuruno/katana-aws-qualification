## fund-iam-107
- locale: de
- revision: 4
- correct: A,D
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 450320ba1ae9d0a497be7cac684c7834c30680b007005ab6f563ca1682455166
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
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Eine anwendbare explizite Verweigerung hat Vorrang vor Allow.",
      "explanation": "Eine Anforderung mit einer expliziten Verweigerung wird abgelehnt."
    },
    {
      "id": "B",
      "text": "Wenn Sie ein Allow gefunden haben, sind keine weiteren Richtlinien erforderlich.",
      "explanation": "Auch Deny, Berechtigungsgrenzen und Bedingungen werden ausgewertet."
    },
    {
      "id": "C",
      "text": "Richtlinien stehen in keinem Zusammenhang mit Ressourcen.",
      "explanation": "Die Ressource ist ein wichtiges Auswertungselement für das zulässige Ziel."
    },
    {
      "id": "D",
      "text": "Bestimmen Sie bei der Untersuchung den Aufrufer, die ausgeführte Operation und die Zielressource.",
      "explanation": "Durch das Festlegen der Anforderung können Sie die geltenden Richtlinien nachverfolgen."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-iam-107",
  "objectiveId": "policy-deny",
  "prompt": "Wählen Sie zwei richtige Aussagen zur Auswertung von IAM-Richtlinien aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logik der IAM-Richtlinienauswertung",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Neben Allow auch explizite Verweigerungen prüfen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
