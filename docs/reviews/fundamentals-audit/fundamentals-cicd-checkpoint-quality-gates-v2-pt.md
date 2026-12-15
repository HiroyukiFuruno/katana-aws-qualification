## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: pt
- revision: 2
- correct: A
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 9620e40bf830058cb7a4d72ae2e43569ce46af96a05e0b416a1753ace70d1a3d
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Definição das condições para avançar para a próxima etapa",
  "prompt": "O responsável pela versão confirmou que os testes obrigatórios no ambiente de validação não atenderam aos critérios de aprovação. Selecione uma ação a ser tomada em seguida.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Interrompa a implantação no próximo ambiente, mantenha a versão estável e investigue a causa.",
      "explanation": "Um quality gate é uma condição de parada que impede que artefatos que não atendem aos requisitos avancem para as etapas seguintes."
    },
    {
      "id": "B",
      "text": "Continue a implantação na produção porque chegou o horário programado.",
      "explanation": "Isso ignora as condições não atendidas."
    },
    {
      "id": "C",
      "text": "Reduza os critérios sem manter uma trilha de auditoria.",
      "explanation": "Essa não é uma operação reproduzível."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "Se o quality gate não for atendido, pare e investigue.",
    "concept": "Quality gates"
  }
}
```
