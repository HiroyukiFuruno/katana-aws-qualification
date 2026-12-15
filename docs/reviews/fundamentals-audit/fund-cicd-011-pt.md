## fund-cicd-011
- locale: pt
- revision: 4
- correct: A
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 39a3aa270672c347855f172b10c47498177821c4f5243e01ef62aea8a4c73744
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Priorizar o horário programado, fazer a implantação em produção e investigar a causa posteriormente.",
      "explanation": "Isso está incorreto. Quando o gate de qualidade não é atendido, interrompa a implantação no ambiente seguinte sem ampliar o impacto."
    },
    {
      "id": "B",
      "text": "Interromper a implantação no ambiente seguinte, manter a versão conhecida como íntegra e investigar a causa da falha.",
      "explanation": "Quando os critérios não são atendidos, não avance para as etapas posteriores; preserve a versão conhecida como íntegra e as evidências dos testes."
    },
    {
      "id": "C",
      "text": "Manter as condições definidas inalteradas e executar novamente os mesmos testes após a correção.",
      "explanation": "A resposta correta é corrigir a causa e depois verificá-la nas mesmas condições do gate de qualidade."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "Um teste obrigatório falhou no ambiente de teste, e a taxa de erro também excedeu o limite do gate de qualidade. Selecione a única ação incorreta para o responsável pela versão.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Etapas do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Quando o ambiente de teste não atende aos critérios de aprovação",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
