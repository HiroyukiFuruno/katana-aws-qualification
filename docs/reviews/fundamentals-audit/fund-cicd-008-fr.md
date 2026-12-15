## fund-cicd-008
- locale: fr
- revision: 4
- correct: A,D
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 4a63fa72ef6395b5eaef3d98a8a28d510795fdae59767f8f69c4eed9da8c2e17
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Utiliser uniquement le souvenir du responsable des versions comme preuve de la correspondance entre les artefacts et les tests.",
      "explanation": "C’est incorrect. Il ne s’agit pas d’une preuve reproductible."
    },
    {
      "id": "B",
      "text": "Enregistrer le commit source, la version ou le digest de l’artefact, ainsi que les résultats des tests.",
      "explanation": "Il s’agit de l’action correcte pour associer la modification, l’artefact déployé et les résultats des tests."
    },
    {
      "id": "C",
      "text": "Utiliser également pour le déploiement en production le digest testé dans l’environnement de validation.",
      "explanation": "Il s’agit de l’action correcte pour conserver le même artefact testé et déployé."
    },
    {
      "id": "D",
      "text": "Enregistrer un artefact reconstruit pour la production comme s’il était identique à l’artefact testé.",
      "explanation": "C’est incorrect. L’artefact reconstruit peut différer de l’artefact testé."
    },
    {
      "id": "E",
      "text": "Fournir les cibles de connexion propres à l’environnement dans une configuration externe et ne pas modifier l’artefact lui-même.",
      "explanation": "Il s’agit de l’action correcte pour gérer les différences d’environnement tout en conservant le même artefact."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "Un auditeur vérifie la correspondance entre les artefacts déployés en production et les tests. Sélectionnez deux actions incorrectes.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefacts AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Suivi des artefacts de production",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
