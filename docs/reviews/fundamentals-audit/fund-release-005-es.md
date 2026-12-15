## fund-release-005
- locale: es
- revision: 3
- correct: B,C
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 38d21864f2ec10234b3d5583830a92261c1dc8ba6be64b31bfed40f214577538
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "No ampliar el despliegue, revisar los registros y la ruta de medición, y volver a medir la tasa de finalización de la nueva versión.",
      "explanation": "Cuando la medición vuelva a funcionar, se podrá determinar si se cumple la condición para ampliar gradualmente el despliegue."
    },
    {
      "id": "B",
      "text": "Como no está registrada la tasa de finalización de la nueva versión, suponer que no está por debajo del límite.",
      "explanation": "Sin un valor medido no se puede comparar con el límite."
    },
    {
      "id": "C",
      "text": "Si la tasa de finalización total alcanza el límite, considerar que la nueva versión también lo alcanza y cambiar el resto del tráfico.",
      "explanation": "Como la nueva versión procesa solo el 5 %, los fallos de esa versión pueden quedar ocultos por los éxitos de la versión anterior."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "La persona responsable de actualizar la API de pedidos envió el 5 % de las solicitudes de producción a la nueva versión. Los registros confirman que la nueva versión procesa solicitudes, pero no se puede medir su tasa de finalización de pedidos. Para ampliar el despliegue, la condición es que la tasa de finalización de pedidos de la nueva versión sea como mínimo el límite establecido previamente. ¿Qué dos decisiones son incorrectas?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuración de alarmas y rollback de AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Cuando faltan datos de supervisión",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
