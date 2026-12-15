## fund-cicd-008
- locale: pt
- revision: 4
- correct: A,D
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 895817a8255fa7717b85458c55b1936e350f03d676bd27610776597ac7cbe620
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Usar apenas a memória do responsável pelo lançamento como evidência da correspondência entre os artefatos e os testes.",
      "explanation": "Isso está incorreto. Não é uma evidência reproduzível."
    },
    {
      "id": "B",
      "text": "Salvar o commit de origem, a versão ou o digest do artefato e os resultados dos testes.",
      "explanation": "Esta é a ação correta para associar a alteração, o artefato implantado e os resultados dos testes."
    },
    {
      "id": "C",
      "text": "Usar também na implantação em produção o digest testado no ambiente de validação.",
      "explanation": "Esta é a ação correta para manter o artefato testado e o artefato implantado iguais."
    },
    {
      "id": "D",
      "text": "Registrar um artefato recriado para produção como se fosse igual ao artefato testado.",
      "explanation": "Isso está incorreto. O artefato recriado pode ser diferente do artefato testado."
    },
    {
      "id": "E",
      "text": "Fornecer os destinos de conexão específicos do ambiente como configuração externa e não alterar o próprio artefato.",
      "explanation": "Esta é a ação correta para lidar com diferenças de ambiente mantendo o mesmo artefato."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "Um auditor verifica a correspondência entre os artefatos implantados em produção e os testes. Selecione duas ações incorretas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefatos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Rastreamento de artefatos de produção",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
