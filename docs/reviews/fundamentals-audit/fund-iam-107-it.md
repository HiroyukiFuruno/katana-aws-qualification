## fund-iam-107
- locale: it
- revision: 4
- correct: A,D
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 8bf44efe81d2a89698916cca0989fc3ab1a321977d1fc36c7978308aef180229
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
- condition-change: 条件変更: boundary/SCP/conditionを追加してもexplicit denyはAllowを上書きし、caller/action/resourceを追跡する。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Un rifiuto esplicito applicabile ha la precedenza su Allow.",
      "explanation": "Una richiesta con un rifiuto esplicito viene rifiutata."
    },
    {
      "id": "B",
      "text": "Dopo aver trovato un Allow, non sono necessarie altre policy.",
      "explanation": "Vengono valutati anche Deny, i limiti delle autorizzazioni e le condizioni."
    },
    {
      "id": "C",
      "text": "Le policy non hanno alcuna relazione con le risorse.",
      "explanation": "La risorsa è un elemento importante nella valutazione della destinazione autorizzata."
    },
    {
      "id": "D",
      "text": "Durante l’indagine, identifica il chiamante, l’operazione eseguita e la risorsa di destinazione.",
      "explanation": "Fissare la richiesta consente di seguire le policy applicabili."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-iam-107",
  "objectiveId": "policy-deny",
  "prompt": "Seleziona due affermazioni corrette sulla valutazione delle policy IAM.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Logica di valutazione delle policy IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Esamina i rifiuti espliciti oltre ad Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
