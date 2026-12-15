## fund-release-004
- locale: pt
- revision: 3
- correct: A,C
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: adee73d39ebbf0a3eff8d57fb77c463233463e2e220b7fe5d205eefa44364be6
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
      "text": "O período de observação e os limites de taxa de erro ou tempo de resposta para interromper a expansão da liberação",
      "explanation": "Isso permite alinhar antecipadamente como as métricas serão avaliadas."
    },
    {
      "id": "B",
      "text": "Uma política de liberar totalmente a versão atualizada no horário programado, mesmo que ocorram anomalias",
      "explanation": "É necessário seguir as condições de segurança definidas, e não priorizar o horário da liberação."
    },
    {
      "id": "C",
      "text": "As operações e métricas a comparar entre a versão atualizada e a versão anterior",
      "explanation": "Isso permite observar as diferenças na mesma operação e reduz a probabilidade de não detectar falhas da versão atualizada ao analisar apenas as médias gerais."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "A pessoa responsável pela Search API está liberando uma versão atualizada para parte das solicitações de produção. Para detectar precocemente anomalias causadas pela versão atualizada, selecione duas coisas que devem ser definidas antes da liberação.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configuração de alarmes e rollback do AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Condições de interrupção a definir antes da liberação",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
