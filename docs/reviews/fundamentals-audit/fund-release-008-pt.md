## fund-release-008
- locale: pt
- revision: 3
- correct: C
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: b72a3c7455619c2d0cf4307da646fe94c292bb1a9ebb03105cd06dfeb86cdace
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
      "text": "Identificar as reservas salvas pela nova versão e verificar quais consultas dos usuários são afetadas.",
      "explanation": "Também é necessário tratar os dados já gravados, portanto deve-se investigar o alcance do impacto."
    },
    {
      "id": "B",
      "text": "Preparar uma versão corrigida que leia o novo formato e verificar se ela consegue consultar tanto as reservas existentes quanto as salvas pela nova versão.",
      "explanation": "Isso permite verificar uma recuperação que mantém os dados antigos e novos."
    },
    {
      "id": "C",
      "text": "Supor que redirecionar o tráfego para a versão anterior converterá automaticamente os dados de reservas já salvos para o formato anterior.",
      "explanation": "Mudar o destino das solicitações não altera os dados já salvos."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "A pessoa responsável pela operação da API de reservas confirmou que a nova versão salvou algumas reservas em um formato que a versão anterior não consegue ler. Qual decisão está incorreta para restaurar a consulta das reservas sem perder as reservas salvas? Escolha uma.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rollback e reimplantação do AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Os dados não mudam com um rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
