## fund-release-003
- locale: it
- revision: 2
- correct: A,D
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 4decada8b3fd5b3e5024408c70896d1bfd2f3d38945727ad688c43571e6cf28c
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
      "text": "Determinare la percentuale di richieste da inviare per prima alla versione aggiornata",
      "explanation": "Questa è una condizione per scegliere un metodo in grado di limitare l’impatto."
    },
    {
      "id": "B",
      "text": "Non verificare la compatibilità anche quando la versione precedente e quella aggiornata utilizzano gli stessi dati",
      "explanation": "La compatibilità dei dati condivisi è necessaria indipendentemente dal metodo."
    },
    {
      "id": "C",
      "text": "Anche senza monitoraggio, trasferire tutti gli utenti in una sola volta",
      "explanation": "Il rilevamento delle anomalie e la limitazione del loro impatto diventano più difficili."
    },
    {
      "id": "D",
      "text": "Confermare la capacità per eseguire gli ambienti in parallelo e la procedura di rollback",
      "explanation": "Ciò consente di valutare la fattibilità di un metodo che esegue il passaggio tra ambienti."
    },
    {
      "id": "E",
      "text": "Supporre che la scelta di un metodo consenta il ripristino automatico da qualsiasi errore",
      "explanation": "I problemi relativi ai dati o alle dipendenze esterne devono essere verificati separatamente."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "Il team operativo di un’API di prenotazione può utilizzare capacità aggiuntiva temporanea, ma desidera limitare l’impatto sugli utenti se una nuova funzionalità presenta anomalie. Seleziona due azioni da eseguire quando si sceglie un metodo.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Controller e strategie di distribuzione di Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Scegliere un metodo di rilascio in base ai requisiti",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
