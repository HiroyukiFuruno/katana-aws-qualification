## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: it
- revision: 2
- correct: C,D
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 8a517b2f61afdf2c08ecaa38963614c0ae5657bf74005cadbb2337a5a8b2775c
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
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "Un responsabile operativo sta analizzando perché una chiamata API AWS effettuata da un’applicazione che utilizza un ruolo IAM è stata rifiutata. La policy associata al ruolo consente la chiamata. Scegli altre due cose da verificare.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "Verificare se alla richiesta si applica un rifiuto esplicito.",
      "explanation": "Un rifiuto esplicito applicabile ha la precedenza su Allow."
    },
    {
      "id": "D",
      "text": "Verificare l’operazione consentita in ultima analisi, incluse le policy basate sulle risorse, le condizioni applicabili e i limiti delle autorizzazioni.",
      "explanation": "I diversi punti di controllo vengono valutati insieme."
    },
    {
      "id": "A",
      "text": "Ignorare Deny perché è presente Allow.",
      "explanation": "Un rifiuto esplicito non può essere ignorato."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "Logica di valutazione delle policy IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Verificare il Deny esplicito oltre ad Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
