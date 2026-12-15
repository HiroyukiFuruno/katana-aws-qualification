## fund-release-008
- locale: it
- revision: 3
- correct: C
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 330035f04779d84d02ea9284e33426d961ea8770cc4e04a432972ff192918622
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Individuare le prenotazioni salvate dalla nuova versione e verificare quali consultazioni degli utenti sono interessate.",
      "explanation": "È necessario gestire anche i dati già scritti, quindi occorre esaminare l'ambito dell'impatto."
    },
    {
      "id": "B",
      "text": "Preparare una versione corretta in grado di leggere il nuovo formato e verificare che possa consultare sia le prenotazioni esistenti sia quelle salvate dalla nuova versione.",
      "explanation": "Permette di verificare un ripristino che conserva i dati vecchi e nuovi."
    },
    {
      "id": "C",
      "text": "Supporre che reindirizzare il traffico alla versione precedente riporti automaticamente i dati di prenotazione già salvati al formato precedente.",
      "explanation": "Cambiare la destinazione delle richieste non modifica i dati già salvati."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "Il responsabile operativo dell'API delle prenotazioni ha verificato che la nuova versione ha salvato alcune prenotazioni in un formato che la versione precedente non può leggere. Quale decisione è errata per ripristinare la consultazione delle prenotazioni senza perderne nessuna? Sceglierne una.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rollback e ridistribuzione con AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "I dati non cambiano durante un rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
