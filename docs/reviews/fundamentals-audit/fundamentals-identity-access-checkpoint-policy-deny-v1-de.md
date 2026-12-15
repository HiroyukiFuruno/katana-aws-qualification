## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: de
- revision: 2
- correct: C,D
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 1d6176b5c547bbb2ed6de675d55ef32f453576c813acfff8675e5eb184d3f592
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
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "Ein Betriebsmitarbeiter untersucht, warum ein AWS-API-Aufruf einer Anwendung, die eine IAM-Rolle verwendet, abgelehnt wurde. Die der Rolle zugeordnete Richtlinie erlaubt den Aufruf. Wählen Sie zwei weitere zu prüfende Punkte aus.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "Prüfen, ob eine explizite Ablehnung auf die Anfrage zutrifft.",
      "explanation": "Eine zutreffende explizite Ablehnung hat Vorrang vor Allow."
    },
    {
      "id": "D",
      "text": "Die letztendlich erlaubte Operation prüfen, einschließlich ressourcenbasierter Richtlinien, zutreffender Bedingungen und Berechtigungsgrenzen.",
      "explanation": "Mehrere Kontrollpunkte werden gemeinsam ausgewertet."
    },
    {
      "id": "A",
      "text": "Deny ignorieren, weil Allow vorhanden ist.",
      "explanation": "Eine explizite Ablehnung kann nicht ignoriert werden."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "IAM-Richtlinienauswertungslogik",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Explizites Deny zusätzlich zu Allow prüfen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
