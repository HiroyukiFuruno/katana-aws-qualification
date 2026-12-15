## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: pt
- revision: 4
- correct: D
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: b899412fbacc296df60829039abfa7d2375623c3796a5b87760a0dfb45fc93df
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "Antes da implantação canário, a pessoa responsável pela operação da API de pedidos decidiu interromper a implantação e voltar à versão anterior se a taxa de conclusão de pedidos da nova versão ficasse abaixo do limite. Após observar a quantidade de casos necessária para a decisão, a nova versão, que processa 5% da produção, apresentou taxa abaixo do limite. Qual é a primeira ação que deve ser tomada?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Ampliar para todo o tráfego as solicitações enviadas à nova versão.",
      "explanation": "Com a condição de interrupção atendida, isso aumentaria o número de usuários expostos ao mesmo problema."
    },
    {
      "id": "B",
      "text": "Interromper o monitoramento da taxa de conclusão e continuar a implantação.",
      "explanation": "Desativar o monitoramento não corrige a piora da taxa de conclusão."
    },
    {
      "id": "C",
      "text": "Parar a versão anterior e mudar todo o tráfego para a nova versão.",
      "explanation": "O caminho que permite voltar à versão anterior seria perdido."
    },
    {
      "id": "D",
      "text": "Interromper a ampliação da implantação e redirecionar as solicitações para a versão anterior conforme o procedimento previamente acordado.",
      "explanation": "A condição definida previamente foi atendida, portanto é possível impedir a ampliação do impacto."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Configuração de alarmes e rollback no AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "Defina as condições para ampliar o escopo da implantação e interrompê-la",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Como as condições de interrupção foram atendidas, a recuperação pode começar sem ampliar o impacto.",
    "concept": "Defina os itens de monitoramento, o período de observação e as condições de interrupção antes da implantação."
  }
}
```
