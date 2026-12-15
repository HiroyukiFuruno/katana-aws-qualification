## fund-cicd-002
- locale: fr
- revision: 4
- correct: C
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 6f851793067f7b64b6548a8eef1e6ef5c5fec2bfa1d7e0bef373ce674fa45eb8
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Exécuter les mêmes builds et les mêmes tests pour chaque petit commit.",
      "explanation": "Plus la distance entre une modification et les résultats des vérifications est courte, plus il est facile d’en identifier la cause."
    },
    {
      "id": "B",
      "text": "En cas d’échec, vérifier les journaux, les entrées et les modifications, puis réexécuter les mêmes vérifications après la correction.",
      "explanation": "C’est la bonne approche : ne pas transmettre l’échec aux étapes suivantes et le vérifier dans les mêmes conditions."
    },
    {
      "id": "C",
      "text": "Ne pas conserver les journaux d’échec, regrouper plusieurs semaines de modifications, puis les examiner manuellement.",
      "explanation": "C’est incorrect. Les différences deviennent plus importantes et la base de la correction est perdue, ce qui empêche de cerner la cause."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "L’équipe de développement qui a modifié l’API de commandes souhaite cerner la cause d’un échec lors de l’intégration. Choisissez une approche incorrecte.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Concepts d’AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Identifier la cause des échecs d’intégration",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
