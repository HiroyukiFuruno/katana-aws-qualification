## fund-cicd-006
- locale: it
- revision: 4
- correct: A,D
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: 112826127796b71314b904e4967c313733987fd7a1218e2cf9e1bed5e8aaba37
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Questo metodo è il continuous deployment e distribuisce automaticamente le modifiche che hanno superato i quality gate definiti.",
      "explanation": "Un metodo che distribuisce automaticamente fino alla produzione senza approvazione umana è il continuous deployment."
    },
    {
      "id": "B",
      "text": "Poiché si tratta di continuous delivery, la distribuzione fino alla produzione avviene sempre automaticamente senza approvazione umana.",
      "explanation": "La delivery indica che la versione è in uno stato pronto per il rilascio; non implica necessariamente la distribuzione automatica in produzione."
    },
    {
      "id": "C",
      "text": "Poiché è stata scelta la distribuzione automatica, procedi alla fase successiva senza registrare i fallimenti del quality gate.",
      "explanation": "Anche con la distribuzione automatica, è necessario interrompere la fase successiva quando il quality gate non viene soddisfatto."
    },
    {
      "id": "D",
      "text": "Verifica tramite l'identificatore che l'artefatto distribuito in produzione sia lo stesso testato nell'ambiente di convalida.",
      "explanation": "Indipendentemente dal metodo di distribuzione, è possibile tracciare l'artefatto testato e quello distribuito."
    },
    {
      "id": "E",
      "text": "Ricrea un artefatto per la produzione per ogni differenza tra gli ambienti, quindi distribuiscilo automaticamente.",
      "explanation": "La ricreazione genera una differenza rispetto all'artefatto testato."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "Il team dei pagamenti distribuisce automaticamente gli artefatti testati fino alla produzione, senza approvazione umana. Seleziona due azioni corrette in base al testo.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Scelta del metodo di distribuzione",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
