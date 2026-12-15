## fund-release-005
- locale: pt
- revision: 3
- correct: B,C
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 5193842a894b2cbaf7caa3816863fa57a803bcd44c2fcec17f7affca154139ff
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
      "text": "Não ampliar a implantação, verificar os logs e o caminho de medição e medir novamente a taxa de conclusão da nova versão.",
      "explanation": "Quando a medição voltar a funcionar, será possível determinar se a condição para a ampliação gradual foi atendida."
    },
    {
      "id": "B",
      "text": "Como a taxa de conclusão da nova versão não está registrada, supor que ela não está abaixo do limite.",
      "explanation": "Sem um valor medido, não é possível compará-la com o limite."
    },
    {
      "id": "C",
      "text": "Se a taxa de conclusão geral atingir o limite, considerar que a nova versão também o atingiu e mudar o restante do tráfego.",
      "explanation": "Como a nova versão processa apenas 5%, as falhas dessa versão podem ficar ocultas pelos sucessos da versão anterior."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "A pessoa responsável por atualizar a API de pedidos enviou 5% das solicitações de produção para a nova versão. Os logs confirmam que a nova versão processa solicitações, mas não é possível medir sua taxa de conclusão de pedidos. Para ampliar a implantação, a condição é que a taxa de conclusão de pedidos da nova versão seja pelo menos igual ao limite definido previamente. Quais duas decisões estão incorretas?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuração de alarmes e rollback do AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Quando os dados de monitoramento são insuficientes",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
