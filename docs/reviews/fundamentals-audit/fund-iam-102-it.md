## fund-iam-102
- locale: it
- revision: 4
- correct: B
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 07d678b962cef4f46e6435ea27a1f82d66bf88c21837d3b61e6c3625cf368262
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
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Esaminare solo la schermata di inserimento della password.",
      "explanation": "Poiché l'accesso è riuscito, è necessario controllare la valutazione dell'autorizzazione."
    },
    {
      "id": "B",
      "text": "Controllare l'azione richiesta, la risorsa di destinazione e le policy applicabili.",
      "explanation": "Specificare l'operazione e la destinazione necessarie per l'autorizzazione."
    },
    {
      "id": "C",
      "text": "Modificare S3 in EBS.",
      "explanation": "La modifica del servizio non consente di individuare la causa del rifiuto."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "Un operatore è riuscito ad accedere ad AWS, ma GetObject per il bucket S3 di destinazione restituisce AccessDenied. Seleziona una fase da controllare per prima.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logica di valutazione delle policy IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Autenticazione e autorizzazione sono questioni distinte",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
