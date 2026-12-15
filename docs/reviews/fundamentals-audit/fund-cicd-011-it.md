## fund-cicd-011
- locale: it
- revision: 4
- correct: A
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: bd67450307e5d5d2d15f2f234692607b10d80dd39f388adc044809e4274cbf6e
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Dare priorità all’orario previsto, distribuire in produzione e indagare in seguito sulla causa.",
      "explanation": "È errato. Quando il quality gate non è soddisfatto, è necessario interrompere la distribuzione nell’ambiente successivo per non estendere l’impatto."
    },
    {
      "id": "B",
      "text": "Interrompere la distribuzione nell’ambiente successivo, mantenere la versione funzionante e indagare sulla causa dell’errore.",
      "explanation": "Quando i criteri non sono soddisfatti, non procedere alle fasi successive; conservare la versione funzionante e le evidenze dei test."
    },
    {
      "id": "C",
      "text": "Mantenere invariate le condizioni definite e rieseguire gli stessi test dopo la correzione.",
      "explanation": "La risposta corretta consiste nel correggere la causa e verificare quindi il risultato nelle stesse condizioni del quality gate."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "Un test obbligatorio non è riuscito nell’ambiente di test e anche il tasso di errore ha superato la soglia del quality gate. Seleziona l’unica azione errata per il responsabile del rilascio.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Fasi di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Quando l’ambiente di test non soddisfa i criteri di superamento",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
