## fund-cicd-007
- locale: fr
- revision: 4
- correct: C
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 3854445e7324c6964d8b22d162fa501cf023de48e7b87239c59331a7226ae36b
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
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
- condition-change: 条件変更: artifact形式を変えてもstage間で同一成果物を追跡可能にする。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Un artefact est une unité déployable, telle qu’un package ou une image de conteneur généré par un build.",
      "explanation": "Il s’agit de la définition correcte d’un artefact présentée dans le texte."
    },
    {
      "id": "B",
      "text": "Identifier un artefact par son digest ou sa version permet de suivre l’artefact déployé.",
      "explanation": "Une version ou un digest est un identifiant correct pour spécifier un artefact."
    },
    {
      "id": "C",
      "text": "Même si les artefacts sont reconstruits pour chaque environnement, l’artefact testé et l’artefact déployé sont toujours identiques si le commit source est le même.",
      "explanation": "C’est incorrect. Une reconstruction peut faire différer l’artefact testé de l’artefact déployé en production."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "Le responsable des versions déploie en production une image de conteneur vérifiée dans l’environnement de validation. Sélectionnez une affirmation incorrecte concernant les artefacts.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefacts AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Comment suivre les artefacts",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
