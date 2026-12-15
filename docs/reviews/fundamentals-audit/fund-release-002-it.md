## fund-release-002
- locale: it
- revision: 2
- correct: C
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 9b2451aaf36f602cdf6d3f35678232aa082d79f94de83b53355e610c5e25e885
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "È possibile convalidare il nuovo ambiente prima di trasferire gli utenti",
      "explanation": "È possibile preparare il nuovo ambiente mantenendo in esecuzione quello attuale."
    },
    {
      "id": "B",
      "text": "Verificare la capacità dei due ambienti eseguiti contemporaneamente",
      "explanation": "È necessaria una capacità sufficiente per eseguire temporaneamente entrambi gli ambienti."
    },
    {
      "id": "C",
      "text": "Trasferendo nuovamente gli utenti, anche le modifiche ai dati condivisi vengono ripristinate automaticamente",
      "explanation": "L’operazione di trasferimento del traffico all’ambiente precedente non modifica i dati."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "L’operatore di un’API di prenotazione esegue affiancati l’ambiente attuale e quello aggiornato e, dopo la convalida, trasferisce il traffico degli utenti all’ambiente aggiornato. Seleziona una descrizione errata del modello blue/green.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Controller e strategie di distribuzione di Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Passaggio tra due ambienti",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
