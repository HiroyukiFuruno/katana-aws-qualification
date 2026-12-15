## fund-cicd-009
- locale: fr
- revision: 4
- correct: B,E
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 56ea814fd68bf020b367e8ae41db337c460aff995fbf3e06b2db644dc3305aea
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
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Intégrer l’URL de chaque environnement et reconstruire l’artefact destiné à la production.",
      "explanation": "La reconstruction crée une différence par rapport à l’artefact testé."
    },
    {
      "id": "B",
      "text": "Fournir l’URL de destination sous forme de configuration externe et déployer vers l’environnement suivant le digest testé dans l’environnement de test.",
      "explanation": "Cette approche gère les différences d’environnement sans reconstruire l’artefact et conserve le même objet pour le test et le déploiement."
    },
    {
      "id": "C",
      "text": "Faire modifier manuellement la destination de production par un responsable à chaque fois, sans conserver de trace.",
      "explanation": "Cela fait perdre la reproductibilité et l’auditabilité."
    },
    {
      "id": "D",
      "text": "L’utilisation du tag « latest » signifie qu’il n’est pas nécessaire d’identifier l’artefact testé.",
      "explanation": "Le tag « latest » seul ne permet pas de figer l’artefact effectivement déployé."
    },
    {
      "id": "E",
      "text": "Associer et enregistrer le commit source, le digest de l’artefact et les résultats des tests.",
      "explanation": "C’est la bonne action, car elle permet de suivre la modification, l’artefact et les tests."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "Vous déployez vers l’environnement suivant un service Web dont l’URL de destination diffère entre les environnements de test et de production, tout en conservant le même artefact. Sélectionnez deux actions correctes.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "Artefacts AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Différences d’environnement et promotion",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
