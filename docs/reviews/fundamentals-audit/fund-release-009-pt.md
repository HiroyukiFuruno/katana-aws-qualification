## fund-release-009
- locale: pt
- revision: 2
- correct: A,D
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 2b232d70d8b88756223571c1fb78edde48c5c4c1e44c45a2b624a6e021355b8e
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Verificar se a criação e a consulta de pedidos reais são bem-sucedidas",
      "explanation": "Isso confirma que as operações necessárias para o negócio foram restauradas."
    },
    {
      "id": "B",
      "text": "Considerar que a recuperação foi concluída apenas porque a operação de troca terminou",
      "explanation": "É necessário verificar separadamente se o processamento foi realmente restaurado."
    },
    {
      "id": "C",
      "text": "Excluir todos os pedidos feitos durante a falha",
      "explanation": "Excluir pedidos sem determinar se estão pendentes ou duplicados pode resultar na perda de pedidos válidos."
    },
    {
      "id": "D",
      "text": "Distinguir os pedidos salvos durante a falha dos pedidos que devem ser reprocessados",
      "explanation": "Isso confirma o escopo do impacto do rollback da implantação sobre os dados."
    },
    {
      "id": "E",
      "text": "Não verificar as métricas de monitoramento porque a versão anterior foi restaurada",
      "explanation": "Mesmo a versão anterior pode não funcionar sem problemas no ambiente atual."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "A Orders API, que apresentou uma anomalia no cálculo das cobranças, sofreu rollback para a versão anterior. Selecione dois procedimentos que a equipe de operações deve usar para confirmar que o impacto sobre os usuários foi resolvido.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback e reimplantação do AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Verificar o serviço após um rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
