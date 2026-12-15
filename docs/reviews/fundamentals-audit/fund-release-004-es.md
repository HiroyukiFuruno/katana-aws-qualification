## fund-release-004
- locale: es
- revision: 3
- correct: A,C
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 80b62b8ab2ecf65e3120d488575b31a87b5ca3b2827cfc5d1248cdfc1ddd1545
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
      "text": "El período de observación y los umbrales de tasa de errores o tiempo de respuesta para detener la ampliación del lanzamiento",
      "explanation": "Esto permite acordar de antemano cómo se evaluarán las métricas."
    },
    {
      "id": "B",
      "text": "Una política de lanzar completamente la versión actualizada a la hora programada aunque se produzcan anomalías",
      "explanation": "Es necesario seguir las condiciones de seguridad establecidas, no priorizar la hora del lanzamiento."
    },
    {
      "id": "C",
      "text": "Las operaciones y métricas que se compararán entre la versión actualizada y la anterior",
      "explanation": "Esto permite observar las diferencias en la misma operación y hace menos probable pasar por alto los fallos de la versión actualizada que al observar solo los promedios generales."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "La persona responsable de la Search API va a lanzar una versión actualizada para parte de las solicitudes de producción. Para detectar pronto las anomalías causadas por la versión actualizada, seleccione dos elementos que deben decidirse antes del lanzamiento.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configuración de alarmas y rollback de AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Condiciones de interrupción que se deben decidir antes del lanzamiento",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
