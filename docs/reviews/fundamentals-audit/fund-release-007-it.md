## fund-release-007
- locale: it
- revision: 2
- correct: A
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: f89759feb6aa1bf4cdeb942e1e60e2df352f578331643dbc5009109dc9a7d384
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
      "text": "Rid distribuire l’applicazione precedente al malfunzionamento",
      "explanation": "Questa operazione ripristina la configurazione di esecuzione precedente."
    },
    {
      "id": "B",
      "text": "Distribuire correzioni mantenendo la versione attuale",
      "explanation": "Questo è un metodo per rilasciare una versione corretta, non un’operazione per tornare alla versione precedente."
    },
    {
      "id": "C",
      "text": "Eliminare i log degli errori",
      "explanation": "La versione dell’applicazione rimane invariata e il malfunzionamento non viene risolto."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "La versione aggiornata dell’API dell’inventario ha causato un malfunzionamento. È stato confermato che i dati attuali possono essere letti usando la versione precedente. Seleziona un’operazione che costituisca un rollback.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback e ridistribuzione con AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Significato del rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
