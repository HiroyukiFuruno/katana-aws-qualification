## fund-iam-103
- locale: de
- revision: 4
- correct: A
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: ef4c13bf360b4e161acff2cec936fda92883d80ae680c37b032992f223738a35
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: MFA方式をCLI/sessionへ変えても、MFAは認証強化でありS3許可policyを置き換えない。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Die Überprüfung des Prinzipals wird verstärkt, aber die Berechtigung für S3-Operationen wird separat durch Richtlinien verwaltet.",
      "explanation": "MFA verstärkt die Authentifizierung und ersetzt keine Autorisierungsrichtlinien."
    },
    {
      "id": "B",
      "text": "Wenn MFA bestanden wurde, können alle Buckets gelesen und beschrieben werden.",
      "explanation": "Eine erfolgreiche Authentifizierung bedeutet nicht, dass Berechtigungen für alle Ressourcen bestehen."
    },
    {
      "id": "C",
      "text": "Da MFA konfiguriert wurde, sind ressourcenbasierte Richtlinien nicht mehr erforderlich.",
      "explanation": "Authentifizierung und Autorisierung werden getrennt verwaltet."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "Sie haben MFA für die Anmeldung an der Konsole verpflichtend gemacht. Wählen Sie eine richtige Aussage zu den Berechtigungen für S3-Operationen aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-IAM-MFA",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "Authentifizierung und Autorisierung sind getrennte Fragen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
