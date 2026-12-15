## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: it
- revision: 2
- correct: C
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 83306ef7c97ae307883e0ad278438403491cc64ac314c6e6275b626cd06f3a70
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
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "Dopo che un operatore ha effettuato l’accesso ad AWS, solo una specifica operazione S3 restituisce AccessDenied. Seleziona un elemento da verificare per primo.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Verificare l’entità principale chiamante, l’operazione, la risorsa di destinazione e le policy applicabili a tali elementi.",
      "explanation": "Un’operazione negata dopo un’autenticazione riuscita richiede di isolare il problema di autorizzazione."
    },
    {
      "id": "A",
      "text": "Cambiare ripetutamente la password.",
      "explanation": "Questo non indaga la causa del rifiuto dopo un’autenticazione riuscita."
    },
    {
      "id": "B",
      "text": "Ridurre solo il TTL DNS.",
      "explanation": "Il DNS non modifica la valutazione delle autorizzazioni IAM."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Logica di valutazione delle policy IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Autenticazione e autorizzazione sono questioni distinte",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
