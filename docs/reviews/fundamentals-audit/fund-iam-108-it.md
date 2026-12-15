## fund-iam-108
- locale: it
- revision: 4
- correct: B,E
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 01eba918c92b21bdf9dc5fc7581ca972ee1d64f4066879fd937bf67b20f73552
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
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Concedere autorizzazioni di amministratore senza verificare la destinazione.",
      "explanation": "Questo nasconde la causa e crea autorizzazioni eccessive."
    },
    {
      "id": "B",
      "text": "Verificare se l’azione richiesta e la risorsa corrispondono all’Allow.",
      "explanation": "Questo consente di isolare una mancata corrispondenza della destinazione."
    },
    {
      "id": "C",
      "text": "Eliminare e ricreare S3.",
      "explanation": "Questo non analizza la causa della valutazione del rifiuto."
    },
    {
      "id": "D",
      "text": "Ignorare il Deny se l’autenticazione è riuscita.",
      "explanation": "Un rifiuto esplicito si applica anche quando l’autenticazione riesce."
    },
    {
      "id": "E",
      "text": "Verificare i rifiuti espliciti e le condizioni nelle policy basate sulle risorse.",
      "explanation": "Questo verifica le condizioni applicabili oltre all’Allow."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "La lettura S3 è stata negata nonostante sia presente un Allow. Seleziona due verifiche corrette.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logica di valutazione delle policy IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Considerare i rifiuti espliciti oltre all’Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
