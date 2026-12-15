## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: it
- revision: 4
- correct: D
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: e1f407527c1cd07fdc3b3096aad1d27f4ecc692f2ca24ca0c20c13df26469021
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "Prima del deployment canary, il responsabile operativo dell'API degli ordini ha deciso di interrompere il deployment e tornare alla versione precedente se il tasso di completamento degli ordini della nuova versione fosse sceso sotto la soglia. Dopo aver osservato il numero di casi necessario per la decisione, la nuova versione che elabora il 5% della produzione ha un tasso inferiore alla soglia. Qual è la prima azione da compiere?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Estendere a tutto il traffico le richieste inviate alla nuova versione.",
      "explanation": "Con la condizione di interruzione soddisfatta, aumenterebbe il numero di utenti esposti allo stesso problema."
    },
    {
      "id": "B",
      "text": "Interrompere il monitoraggio del tasso di completamento e continuare il deployment.",
      "explanation": "Disattivare il monitoraggio non risolve il peggioramento del tasso di completamento."
    },
    {
      "id": "C",
      "text": "Arrestare la versione precedente e passare interamente alla nuova versione.",
      "explanation": "Si perderebbe il percorso che consente di tornare alla versione precedente."
    },
    {
      "id": "D",
      "text": "Interrompere l'ampliamento del deployment e reindirizzare le richieste alla versione precedente secondo la procedura concordata in anticipo.",
      "explanation": "La condizione stabilita in anticipo è soddisfatta, quindi si può impedire l'estensione dell'impatto."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Configurazione degli allarmi e del rollback in AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "Definire le condizioni per ampliare l’ambito della distribuzione e interromperla",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Poiché le condizioni di interruzione sono state soddisfatte, il ripristino può iniziare senza ampliare l’impatto.",
    "concept": "Prima della distribuzione, definire gli elementi da monitorare, il periodo di osservazione e le condizioni di interruzione."
  }
}
```
