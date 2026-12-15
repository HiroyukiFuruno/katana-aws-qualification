## fund-cicd-010
- locale: it
- revision: 4
- correct: B
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: 1f7697c011b4c8267e13cc162b1c7eb2c25c24704cf18720cf81004279b49a96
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
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "È un punto di arresto che consente di passare alla fase successiva solo perché il test è stato eseguito, indipendentemente dal risultato.",
      "explanation": "Un quality gate valuta se il risultato soddisfa le condizioni definite, non semplicemente se il test è stato eseguito."
    },
    {
      "id": "B",
      "text": "È un punto di arresto che impedisce di distribuire nell’ambiente successivo gli artefatti che non soddisfano i test e i criteri di superamento definiti.",
      "explanation": "Questo è il ruolo corretto di un quality gate."
    },
    {
      "id": "C",
      "text": "È un meccanismo che, quando i requisiti non sono soddisfatti, riduce la soglia sul momento per rispettare l’orario previsto.",
      "explanation": "Ridurre le condizioni senza giustificazione quando i requisiti non sono soddisfatti fa perdere il significato al quality gate."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "Il responsabile del rilascio decide se distribuire in produzione in base ai risultati dell’ambiente di test. Seleziona una descrizione corretta di un quality gate.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Fasi di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Condizioni di arresto del quality gate",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
