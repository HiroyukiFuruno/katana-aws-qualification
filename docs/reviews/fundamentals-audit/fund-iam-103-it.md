## fund-iam-103
- locale: it
- revision: 4
- correct: A
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 95c763b799bdc357c47ec7aab79ccbe7e1991bd917243aa92af06112866a5b19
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
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "La verifica dell'entità principale viene rafforzata, ma l'autorizzazione per le operazioni S3 viene gestita separatamente tramite policy.",
      "explanation": "L'MFA rafforza l'autenticazione e non sostituisce le policy di autorizzazione."
    },
    {
      "id": "B",
      "text": "Superare l'MFA consente di leggere e scrivere in tutti i bucket.",
      "explanation": "Un'autenticazione riuscita non significa disporre dell'autorizzazione per tutte le risorse."
    },
    {
      "id": "C",
      "text": "Poiché l'MFA è configurato, le policy basate sulle risorse non sono più necessarie.",
      "explanation": "Autenticazione e autorizzazione vengono gestite separatamente."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "Hai reso obbligatorio l'MFA per l'accesso alla console. Seleziona un'affermazione corretta sulle autorizzazioni per le operazioni S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "MFA di AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "Autenticazione e autorizzazione sono questioni distinte",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
