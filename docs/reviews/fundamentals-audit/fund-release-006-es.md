## fund-release-006
- locale: es
- revision: 2
- correct: B,E
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 8ae759c53be5a7d2d9fe1a1b4ac801bfd7efe7a370e855c74cfb8fd57661b4a8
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
      "text": "Comprobar por separado las tasas de éxito del registro de entregas de las versiones actualizada y anterior",
      "explanation": "Esto permite detectar fallos de procesamiento que afectan a los usuarios."
    },
    {
      "id": "B",
      "text": "Concluir que no hay ninguna anomalía porque el promedio general es estable",
      "explanation": "Los fallos limitados a una parte no se pueden detectar mediante el promedio general."
    },
    {
      "id": "C",
      "text": "Detener el cambio a la versión actualizada si los fallos cumplen las condiciones de interrupción",
      "explanation": "Esto permite investigar la causa sin ampliar el alcance del impacto."
    },
    {
      "id": "D",
      "text": "Hacer que la persona responsable compruebe el procedimiento de recuperación y la hora en que comenzó la anomalía",
      "explanation": "Esto ayuda a tomar decisiones de recuperación y a realizar la investigación posterior."
    },
    {
      "id": "E",
      "text": "Excluir los procesamientos fallidos y continuar el lanzamiento hasta que se recupere la tasa de éxito",
      "explanation": "Excluir los fallos de la agregación oculta su impacto en los usuarios."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "La versión actualizada de la Delivery API procesa parte del tráfico de producción. El tiempo de respuesta promedio general de la API es estable, pero los fallos del registro de entregas han aumentado únicamente en la versión actualizada. En esta situación, seleccione dos decisiones incorrectas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuración de alarmas y rollback de AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Fallos ocultos por el promedio general",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
