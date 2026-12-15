## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: it
- revision: 2
- correct: C
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: d8c7622713333a29e7a16af55872296741f8c506bc00a3c9fc4bc44ef99d8093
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "Il team operativo dell’API degli ordini vuole verificare la versione aggiornata usando solo il 5% delle richieste di produzione prima di eseguire il passaggio per tutti. Scegli un approccio che soddisfi direttamente questo requisito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Sostituzione in blocco delle attività",
      "explanation": "Sostituire tutto in una volta non consente di limitare l’impatto al 5% iniziale."
    },
    {
      "id": "B",
      "text": "Passaggio simultaneo per tutte le richieste",
      "explanation": "Non c’è tempo per convalidare il traffico effettivo su una parte delle richieste."
    },
    {
      "id": "C",
      "text": "Distribuzione canary",
      "explanation": "All’inizio, solo una parte delle richieste viene inviata alla versione aggiornata."
    },
    {
      "id": "D",
      "text": "Backup del database",
      "explanation": "Un backup prepara al ripristino; non instrada il traffico."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Controller e strategie di distribuzione di Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Scegliere l’ambito del traffico e la strategia di passaggio",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "All’inizio, solo una parte delle richieste viene inviata alla versione aggiornata.",
    "concept": "Distinguere la sostituzione delle attività dal passaggio della destinazione a cui viene inviato il traffico degli utenti."
  }
}
```
