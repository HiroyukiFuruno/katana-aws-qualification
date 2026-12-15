## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: de
- revision: 2
- correct: C
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: a50c2664164e3dc6ccba0513c096bbe3b7b2c63440fc9cca15c1b68a329047c4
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
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "Nachdem sich ein Betriebsmitarbeiter bei AWS angemeldet hat, gibt nur eine bestimmte S3-Operation AccessDenied zurück. Wählen Sie einen Punkt aus, der zuerst überprüft werden soll.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Den aufrufenden Principal, die Operation, die Zielressource und die darauf anzuwendenden Richtlinien überprüfen.",
      "explanation": "Eine Operationsverweigerung nach erfolgreicher Authentifizierung muss hinsichtlich der Autorisierung eingegrenzt werden."
    },
    {
      "id": "A",
      "text": "Das Passwort wiederholt ändern.",
      "explanation": "Damit wird die Ursache der Verweigerung nach erfolgreicher Authentifizierung nicht untersucht."
    },
    {
      "id": "B",
      "text": "Nur die DNS-TTL verkürzen.",
      "explanation": "DNS ändert die IAM-Berechtigungsauswertung nicht."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Logik zur Auswertung von IAM-Richtlinien",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Authentifizierung und Autorisierung sind getrennte Fragen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
