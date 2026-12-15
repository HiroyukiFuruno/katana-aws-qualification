## fund-release-006
- locale: pt
- revision: 2
- correct: B,E
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 3414347f536e1f71b23664335c2577829feddfb5377dd2ef5faaf0045b68b826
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
      "text": "Verificar separadamente as taxas de sucesso do registro de entregas das versões atualizada e anterior",
      "explanation": "Isso permite encontrar falhas de processamento que afetam os usuários."
    },
    {
      "id": "B",
      "text": "Concluir que não há anomalia porque a média geral está estável",
      "explanation": "Falhas limitadas a uma parte não podem ser detectadas pela média geral."
    },
    {
      "id": "C",
      "text": "Interromper a mudança para a versão atualizada se as falhas atenderem às condições de interrupção",
      "explanation": "Isso permite investigar a causa sem ampliar o alcance do impacto."
    },
    {
      "id": "D",
      "text": "Solicitar que a pessoa responsável verifique o procedimento de recuperação e o horário em que a anomalia começou",
      "explanation": "Isso ajuda nas decisões de recuperação e na investigação posterior."
    },
    {
      "id": "E",
      "text": "Excluir os processamentos com falha e continuar a liberação até que a taxa de sucesso se recupere",
      "explanation": "Excluir as falhas da agregação oculta seu impacto nos usuários."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "A versão atualizada da Delivery API está processando parte do tráfego de produção. O tempo de resposta médio geral da API está estável, mas as falhas de registro de entregas aumentaram apenas na versão atualizada. Nessa situação, selecione dois julgamentos incorretos.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuração de alarmes e rollback do AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Falhas ocultas pela média geral",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
