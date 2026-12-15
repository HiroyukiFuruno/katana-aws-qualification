## fund-cicd-007
- locale: es
- revision: 4
- correct: C
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 787a660b775b7936ae3e7504b9f3264134abe14393adf5df86183427fbdfb6db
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Un artefacto es una unidad implementable, como un paquete o una imagen de contenedor generada mediante una compilación.",
      "explanation": "Esta es la definición correcta de artefacto descrita en el texto."
    },
    {
      "id": "B",
      "text": "Identificar un artefacto mediante su digest o versión permite rastrear el artefacto implementado.",
      "explanation": "Una versión o un digest es un identificador correcto para especificar un artefacto."
    },
    {
      "id": "C",
      "text": "Aunque se vuelvan a crear los artefactos para cada entorno, el artefacto probado y el implementado siempre serán idénticos si el commit de origen es el mismo.",
      "explanation": "Esto es incorrecto. Volver a crear los artefactos puede hacer que el artefacto probado y el implementado en producción sean diferentes."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "El responsable de la versión implementa en producción una imagen de contenedor verificada en el entorno de validación. Seleccione una afirmación incorrecta sobre los artefactos.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefactos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Cómo rastrear artefactos",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
