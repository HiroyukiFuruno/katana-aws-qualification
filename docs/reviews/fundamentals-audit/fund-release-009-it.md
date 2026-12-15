## fund-release-009
- locale: it
- revision: 2
- correct: A,D
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: e5756da0b291a965faa595454522e14decdd5ab8e2b025f5821a50bce9fd1a32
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
      "text": "Verificare che la creazione e la consultazione di ordini reali abbiano esito positivo",
      "explanation": "Questo conferma che le operazioni necessarie per l’attività sono state ripristinate."
    },
    {
      "id": "B",
      "text": "Considerare completato il ripristino solo perché l’operazione di commutazione è terminata",
      "explanation": "È necessario verificare separatamente che l’elaborazione sia stata effettivamente ripristinata."
    },
    {
      "id": "C",
      "text": "Eliminare tutti gli ordini creati durante il malfunzionamento",
      "explanation": "Eliminare gli ordini senza determinare se non sono stati elaborati o sono duplicati può causare la perdita di ordini validi."
    },
    {
      "id": "D",
      "text": "Distinguere gli ordini salvati durante il malfunzionamento dagli ordini che devono essere rielaborati",
      "explanation": "Questo conferma l’ambito dell’impatto del rollback della distribuzione sui dati."
    },
    {
      "id": "E",
      "text": "Non verificare le metriche di monitoraggio perché è stata ripristinata la versione precedente",
      "explanation": "Anche la versione precedente potrebbe non funzionare senza problemi nell’ambiente attuale."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "L’API degli ordini, che presentava un’anomalia nel calcolo degli addebiti, è stata sottoposta a rollback alla versione precedente. Seleziona due procedure che il team operativo deve usare per confermare che l’impatto sugli utenti sia stato risolto.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback e ridistribuzione con AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Verificare il servizio dopo un rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
