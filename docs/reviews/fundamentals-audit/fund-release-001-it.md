## fund-release-001
- locale: it
- revision: 2
- correct: A
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 7a4dac7da057b950b0c6d5f80ceea31eb2f5859779e1ce0c30776b1f5b7234c7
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
      "text": "Come distribuzione canary, elaborare le richieste rimanenti utilizzando la versione attualmente in esecuzione",
      "explanation": "È possibile verificare i risultati della versione aggiornata mantenendo limitato l’ambito iniziale del rilascio."
    },
    {
      "id": "B",
      "text": "Arrestare tutte le istanze della versione attualmente in esecuzione prima di rilasciare la versione aggiornata",
      "explanation": "Se si arresta la versione attualmente in esecuzione, non è possibile elaborare le richieste rimanenti."
    },
    {
      "id": "C",
      "text": "Con un aggiornamento in sequenza, sostituire sempre tutte le attività contemporaneamente",
      "explanation": "Con un aggiornamento in sequenza, le attività vengono sostituite in ordine."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "La persona responsabile dell’aggiornamento di un’API di pagamento invia prima una parte delle richieste di produzione alla versione aggiornata e ne verifica i risultati. Seleziona una descrizione corretta di questo metodo.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Controller e strategie di distribuzione di Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Metodo per il rilascio a partire da una piccola quantità di traffico",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
