## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: a4994e6b14accebbbbb71159029b9e5478ca939ce9f764215e697d90d02ca3f9
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "A versão atualizada da API de pedidos apresenta um defeito. O formato dos dados e as dependências não foram alterados, e a versão anterior continua em execução. Escolha uma ação que restaure o processamento dos usuários mais rapidamente.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Executar o procedimento de rollback para a versão anterior e verificar o processamento real dos pedidos",
      "explanation": "Como a compatibilidade foi confirmada, é possível escolher a troca para a versão anterior."
    },
    {
      "id": "B",
      "text": "Continuar trocando para a versão atualizada até a conclusão da investigação",
      "explanation": "Isso é inadequado porque amplia o impacto do incidente."
    },
    {
      "id": "C",
      "text": "Regravar todos os pedidos por precaução",
      "explanation": "Não há indicação de que os dados precisem ser regravados."
    },
    {
      "id": "D",
      "text": "Parar somente as notificações de monitoramento",
      "explanation": "Parar as notificações não restaura o processamento dos usuários."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Rollback e nova implantação no AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Escolha entre voltar à versão anterior e aplicar a versão corrigida",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Como a compatibilidade foi confirmada, é possível escolher a troca para a versão anterior.",
    "concept": "Verifique a compatibilidade com os dados e as dependências antes de aplicar a versão anterior."
  }
}
```
