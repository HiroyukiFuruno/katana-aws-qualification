## fund-iam-102
- locale: de
- revision: 4
- correct: B
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 8de6c7c3ff81386395a0356b3057b68b7792b2a948e5802fd8698ac1b6c46ace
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
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Nur den Bildschirm zur Passworteingabe untersuchen.",
      "explanation": "Da die Anmeldung erfolgreich war, muss die Autorisierungsauswertung geprüft werden."
    },
    {
      "id": "B",
      "text": "Die angeforderte Aktion, die Zielressource und die geltenden Richtlinien prüfen.",
      "explanation": "Die für die Autorisierung erforderliche Operation und das Ziel konkretisieren."
    },
    {
      "id": "C",
      "text": "S3 in EBS ändern.",
      "explanation": "Eine Änderung des Dienstes ermittelt nicht die Ursache der Ablehnung."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "Ein Betriebsmitarbeiter konnte sich bei AWS anmelden, aber GetObject für den Ziel-S3-Bucket gibt AccessDenied zurück. Wählen Sie eine Phase aus, die zuerst geprüft werden soll.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logik der IAM-Richtlinienauswertung",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Authentifizierung und Autorisierung sind getrennte Fragen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
