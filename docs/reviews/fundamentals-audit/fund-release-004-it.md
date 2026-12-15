## fund-release-004
- locale: it
- revision: 3
- correct: A,C
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 18d99fe0241a9e7767bbe0ad4cb9e4fdb285c22277a15304965fa068ca8d871c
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Il periodo di osservazione e le soglie del tasso di errore o del tempo di risposta per interrompere l’espansione del rilascio",
      "explanation": "In questo modo è possibile concordare in anticipo come valutare le metriche."
    },
    {
      "id": "B",
      "text": "Una policy che imponga di rilasciare completamente la versione aggiornata all’ora prevista anche se si verificano anomalie",
      "explanation": "È necessario seguire le condizioni di sicurezza definite, invece di dare priorità all’orario di rilascio."
    },
    {
      "id": "C",
      "text": "Le operazioni e le metriche da confrontare tra la versione aggiornata e quella precedente",
      "explanation": "Ciò consente di osservare le differenze per la stessa operazione e rende meno probabile non rilevare i fallimenti della versione aggiornata rispetto all’analisi delle sole medie complessive."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "La persona responsabile della Search API sta rilasciando una versione aggiornata per una parte delle richieste di produzione. Per rilevare tempestivamente le anomalie causate dalla versione aggiornata, seleziona due elementi che devono essere decisi prima del rilascio.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configurazione degli allarmi e del rollback di AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Condizioni di interruzione da decidere prima del rilascio",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
