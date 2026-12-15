## fund-iam-109
- locale: it
- revision: 4
- correct: A,C
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: be5d372b039f3624d60f056abca199e564623be6b0cc998549fc40225c5f8463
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
- condition-change: 条件変更: GetObjectをPutObjectへ変えても同一対象のexplicit denyがAllowより優先する。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "L’operazione GetObject viene rifiutata.",
      "explanation": "Il rifiuto esplicito applicabile ha la precedenza sull’Allow."
    },
    {
      "id": "B",
      "text": "Avrà sempre esito positivo perché è presente un Allow.",
      "explanation": "Non è possibile ignorare il Deny."
    },
    {
      "id": "C",
      "text": "Esaminare le policy e le condizioni che producono il Deny.",
      "explanation": "Questo identifica la responsabilità e l’ambito del rifiuto."
    },
    {
      "id": "D",
      "text": "Ripetere l’autenticazione farà scomparire il Deny.",
      "explanation": "Ripetere l’autenticazione non modifica le policy."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "Allo stesso obiettivo S3 si applicano un Allow di GetObject e un rifiuto esplicito. Seleziona due conclusioni corrette.",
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
