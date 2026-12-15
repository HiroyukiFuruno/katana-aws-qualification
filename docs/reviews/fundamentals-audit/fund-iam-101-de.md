## fund-iam-101
- locale: de
- revision: 4
- correct: A
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: e931073278cea84c00f29a75dbc0712fd4ebdea0f1295c63d08b27814de06425
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 認証主体がrole/applicationでも「誰か」の確認は必要。操作許可や暗号化だけでは認証の代替にならない。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Überprüfen, wer der Principal ist, der Zugriff anfordert.",
      "explanation": "Bei der Authentifizierung wird der Principal überprüft."
    },
    {
      "id": "B",
      "text": "Operationen für S3-Objekte autorisieren.",
      "explanation": "Die Autorisierung einer Operation ist eine Autorisierungsentscheidung."
    },
    {
      "id": "C",
      "text": "Daten im Ruhezustand verschlüsseln.",
      "explanation": "Verschlüsselung ist eine Möglichkeit, Daten zu schützen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-101",
  "objectiveId": "authn-authz",
  "prompt": "Wählen Sie eine richtige Erklärung der Authentifizierung für einen Principal aus, der eine S3-Operation anfordert.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-IAM-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  },
  "title": "Authentifizierung und Autorisierung sind unterschiedliche Fragen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
