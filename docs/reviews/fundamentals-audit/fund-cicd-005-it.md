## fund-cicd-005
- locale: it
- revision: 4
- correct: B
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: d56820ce5b8c74869608dd986374e7bae217c7070bfb74c61d7439f6ff94deb7
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Rendere superflui i test automatizzati e procedere basandosi solo sull’impressione di chi approva.",
      "explanation": "L’approvazione manuale non sostituisce i test automatizzati."
    },
    {
      "id": "B",
      "text": "Verificare l’impatto della modifica, la finestra di modifica e il piano di monitoraggio prima di decidere se procedere.",
      "explanation": "L’approvazione manuale può essere utilizzata come punto decisionale responsabile prima della distribuzione."
    },
    {
      "id": "C",
      "text": "Ricompilare un artefatto specifico per la produzione dopo l’approvazione.",
      "explanation": "Questo non è lo scopo dell’approvazione, perché crea una differenza rispetto all’artefatto testato."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "Il responsabile del rilascio distribuisce in produzione un’applicazione Web testata dall’ambiente di verifica. Scegli un uso appropriato dell’approvazione manuale.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "Approvazioni di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "Approvazione prima della produzione",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
