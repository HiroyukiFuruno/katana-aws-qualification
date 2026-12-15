## fund-release-005
- locale: it
- revision: 3
- correct: B,C
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: b56025f8d1d70b885bb942570a83828226d5324e6cb1330f612577d67eac178c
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
      "text": "Non ampliare il deployment, verificare i log e il percorso di misurazione, quindi misurare nuovamente il tasso di completamento della nuova versione.",
      "explanation": "Quando la misurazione sarà ripristinata, si potrà stabilire se la condizione per l'ampliamento graduale è soddisfatta."
    },
    {
      "id": "B",
      "text": "Poiché il tasso di completamento della nuova versione non è registrato, supporre che non sia inferiore alla soglia.",
      "explanation": "Senza un valore misurato non è possibile confrontarlo con la soglia."
    },
    {
      "id": "C",
      "text": "Se il tasso di completamento complessivo è almeno pari alla soglia, considerare adeguato anche quello della nuova versione e spostare il traffico restante.",
      "explanation": "La nuova versione elabora solo il 5%: gli errori possono essere nascosti dai successi della versione precedente."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "Il responsabile dell'aggiornamento dell'API degli ordini ha inviato il 5% delle richieste di produzione alla nuova versione. I log confermano che la nuova versione elabora le richieste, ma non è possibile misurare il suo tasso di completamento degli ordini. Per ampliare il deployment, la condizione è che il tasso di completamento degli ordini della nuova versione sia almeno pari alla soglia stabilita in precedenza. Quali due decisioni sono errate?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configurazione degli allarmi e del rollback di AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Quando i dati di monitoraggio sono insufficienti",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
