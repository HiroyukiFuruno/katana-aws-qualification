## fund-iam-101
- locale: it
- revision: 4
- correct: A
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 2b7141f667a5bdc33648ca0cc1315c5baf42fec7e37011abf282d6cfd6a941c7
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
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Verificare chi è l’entità principale che richiede l’accesso.",
      "explanation": "L’autenticazione verifica l’entità principale."
    },
    {
      "id": "B",
      "text": "Autorizzare le operazioni sugli oggetti S3.",
      "explanation": "Autorizzare un’operazione è una decisione di autorizzazione."
    },
    {
      "id": "C",
      "text": "Crittografare i dati inattivi.",
      "explanation": "La crittografia è un metodo per proteggere i dati."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-101",
  "objectiveId": "authn-authz",
  "prompt": "Scegli una spiegazione corretta dell’autenticazione per un’entità principale che richiede un’operazione S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guida per l’utente di AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  },
  "title": "Autenticazione e autorizzazione sono questioni distinte",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
