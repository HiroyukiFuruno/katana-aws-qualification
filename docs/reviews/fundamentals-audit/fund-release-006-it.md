## fund-release-006
- locale: it
- revision: 2
- correct: B,E
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: db299735809d81c758634b981c5002c46a545fbd29346a492c255bf34c751549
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
      "text": "Controllare separatamente i tassi di successo della registrazione delle consegne per la versione aggiornata e per quella precedente",
      "explanation": "Ciò consente di individuare i fallimenti nelle elaborazioni che influiscono sugli utenti."
    },
    {
      "id": "B",
      "text": "Concludere che non c’è alcuna anomalia perché la media complessiva è stabile",
      "explanation": "I fallimenti limitati a una parte non possono essere rilevati dalla media complessiva."
    },
    {
      "id": "C",
      "text": "Interrompere il passaggio alla versione aggiornata se i fallimenti soddisfano le condizioni di interruzione",
      "explanation": "Ciò consente di indagare sulla causa senza ampliare l’entità dell’impatto."
    },
    {
      "id": "D",
      "text": "Chiedere alla persona responsabile di verificare la procedura di ripristino e l’ora in cui è iniziata l’anomalia",
      "explanation": "Questo aiuta a prendere decisioni sul ripristino e a svolgere l’indagine successiva."
    },
    {
      "id": "E",
      "text": "Escludere le elaborazioni non riuscite e continuare il rilascio fino al ripristino del tasso di successo",
      "explanation": "Escludere i fallimenti dall’aggregazione nasconde il loro impatto sugli utenti."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "La versione aggiornata della Delivery API sta elaborando una parte del traffico di produzione. Il tempo di risposta medio complessivo dell’API è stabile, ma i fallimenti della registrazione delle consegne sono aumentati solo nella versione aggiornata. In questa situazione, seleziona due valutazioni errate.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configurazione degli allarmi e del rollback di AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Fallimenti nascosti dalla media complessiva",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
