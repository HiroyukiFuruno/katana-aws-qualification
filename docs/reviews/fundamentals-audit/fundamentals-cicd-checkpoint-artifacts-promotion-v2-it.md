## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: it
- revision: 2
- correct: C
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: 95a91fcabd04d131b49821ae22e3352c986376baf0c101c3bc172907619de3a1
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Consegnare direttamente in produzione gli artefatti verificati",
  "prompt": "Il responsabile del rilascio distribuisce in produzione l’artefatto di distribuzione di un’API per gli ordini che ha superato i test nell’ambiente di verifica. Seleziona un modo per usare in produzione l’artefatto verificato.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Ricostruire in produzione",
      "explanation": "Questo può creare differenze rispetto all’artefatto sottoposto ai test."
    },
    {
      "id": "B",
      "text": "Fare riferimento solo al tag “latest”",
      "explanation": "Non è possibile fissare l’artefatto effettivo."
    },
    {
      "id": "C",
      "text": "Distribuire nell’ambiente successivo l’artefatto con lo stesso digest o la stessa versione",
      "explanation": "In questo modo l’artefatto sottoposto ai test e quello distribuito possono essere identici."
    }
  ],
  "source": {
    "label": "Artefatti AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "Promuovere lo stesso artefatto tra gli ambienti.",
    "concept": "Promozione"
  }
}
```
