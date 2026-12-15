## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: f4605e334871c80ad0ffcfd942fd37f42b8476d74f8db48cdbe2b83970b88539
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "La versione aggiornata dell’API degli ordini presenta un difetto. Il formato dei dati e le dipendenze non sono cambiati e la versione precedente è ancora in esecuzione. Scegli un’azione che ripristini più rapidamente l’elaborazione degli utenti.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Eseguire la procedura di rollback alla versione precedente e verificare l’elaborazione effettiva degli ordini",
      "explanation": "Poiché la compatibilità è stata verificata, è possibile scegliere il passaggio alla versione precedente."
    },
    {
      "id": "B",
      "text": "Continuare a passare alla versione aggiornata fino al termine dell’indagine",
      "explanation": "È inappropriato perché amplia l’impatto dell’incidente."
    },
    {
      "id": "C",
      "text": "Riscrivere tutti gli ordini per sicurezza",
      "explanation": "Non ci sono indicazioni che sia necessario riscrivere i dati."
    },
    {
      "id": "D",
      "text": "Arrestare solo le notifiche di monitoraggio",
      "explanation": "Arrestare le notifiche non ripristina l’elaborazione degli utenti."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Rollback e nuova distribuzione in AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Scegliere il ritorno alla versione precedente e l’applicazione della versione corretta",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Poiché la compatibilità è stata verificata, è possibile scegliere il passaggio alla versione precedente.",
    "concept": "Verificare la compatibilità con i dati e le dipendenze prima di applicare la versione precedente."
  }
}
```
