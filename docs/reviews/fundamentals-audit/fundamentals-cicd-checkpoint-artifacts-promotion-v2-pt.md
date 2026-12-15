## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: pt
- revision: 2
- correct: C
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 697af37fcb3f08bfb821fcfa27f1e3aa4ff078d777fbe2a35b00a0569a948da7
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Entregar artefatos validados diretamente à produção",
  "prompt": "O responsável pela versão implanta em produção o artefato de distribuição de uma API de pedidos que passou nos testes no ambiente de validação. Selecione uma maneira de usar o artefato validado em produção.",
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
      "text": "Reconstruir em produção",
      "explanation": "Isso pode criar diferenças em relação ao artefato que foi testado."
    },
    {
      "id": "B",
      "text": "Consultar apenas a tag “latest”",
      "explanation": "Não é possível fixar o artefato real."
    },
    {
      "id": "C",
      "text": "Distribuir para o próximo ambiente o artefato com o mesmo digest ou versão",
      "explanation": "Isso garante que o artefato testado e o artefato distribuído sejam o mesmo."
    }
  ],
  "source": {
    "label": "Artefatos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "Promover o mesmo artefato entre os ambientes.",
    "concept": "Promoção"
  }
}
```
