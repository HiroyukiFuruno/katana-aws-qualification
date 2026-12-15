## fund-cicd-007
- locale: pt
- revision: 4
- correct: C
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 14bc0514e77276e60152bbff6c990e7eefef53b9003202471a4a4ef272c43851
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Um artefato é uma unidade implantável, como um pacote ou uma imagem de contêiner gerada por um build.",
      "explanation": "Esta é a definição correta de artefato descrita no texto."
    },
    {
      "id": "B",
      "text": "A identificação de um artefato por seu digest ou versão permite rastrear o artefato implantado.",
      "explanation": "Uma versão ou um digest é um identificador correto para especificar um artefato."
    },
    {
      "id": "C",
      "text": "Mesmo que os artefatos sejam recriados para cada ambiente, o artefato testado e o artefato implantado serão sempre idênticos se o commit de origem for o mesmo.",
      "explanation": "Isso está incorreto. A recriação pode fazer com que o artefato testado e o artefato implantado em produção sejam diferentes."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "O responsável pelo lançamento implanta em produção uma imagem de contêiner verificada no ambiente de validação. Selecione uma afirmação incorreta sobre artefatos.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefatos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Como rastrear artefatos",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
