## fund-cicd-012
- locale: de
- revision: 5
- correct: B,D
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 34768aae4892f3583c4c8f6f2b5c247dce956442d0e44c8d05f5f098e75c0679
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Dieselben geprüften Artefakte an einen Teil der Produktionsumgebung verteilen und den Freigabeumfang nur erweitern, wenn vorab festgelegte Kriterien erfüllt sind.",
      "explanation": "Durch die Verwendung derselben Artefakte bleibt die Übereinstimmung mit der Prüfung erhalten. Ein begrenzter Freigabeumfang erschwert die Ausbreitung eines Vorfalls."
    },
    {
      "id": "B",
      "text": "Um wie geplant freizugeben, den oberen Grenzwert der zulässigen Fehlerrate erhöhen, nachdem die Kriterien überschritten wurden.",
      "explanation": "Wenn der obere Grenzwert der zulässigen Fehlerrate nach einer Überschreitung angehoben wird, werden die vorab festgelegten Abbruchkriterien nachträglich gelockert und die Auswirkungen auf Benutzer können sich ausweiten."
    },
    {
      "id": "C",
      "text": "Die Abnahmekriterien, die bei einem Fehler verantwortliche Person, den Speicherort der Protokolle und das Verfahren zur erneuten Ausführung vorab dokumentieren.",
      "explanation": "Die Entscheidungen zum Abbruch und zur erneuten Ausführung können auch bei einem Wechsel der verantwortlichen Person nach demselben Verfahren getroffen werden."
    },
    {
      "id": "D",
      "text": "Die Protokolle fehlgeschlagener Prüfungen und die Artefakte der bisher normal laufenden Version löschen und anschließend erneut verteilen.",
      "explanation": "Dadurch gehen die für die Ursachenanalyse erforderlichen Aufzeichnungen und die für ein Rollback nutzbaren Artefakte verloren."
    },
    {
      "id": "E",
      "text": "Wenn die Kriterien nicht erfüllt sind, die Erweiterung des Freigabeumfangs stoppen, die Ursache beheben und anschließend unter denselben Bedingungen erneut testen.",
      "explanation": "Die Ergebnisse können anhand derselben Kriterien überprüft werden, sodass entschieden werden kann, ob der Vorgang erneut fortgesetzt werden soll."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "Das Betriebsteam stellt neue Build-Artefakte für einen Teil der Produktionsumgebung bereit und erweitert den Freigabeumfang schrittweise, wobei es weiterhin dieselben geprüften Artefakte verwendet, um die Auswirkungen zu begrenzen. Wählen Sie zwei falsche Vorgehensweisen für diese Bereitstellungsmethode aus.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy-Bereitstellungskonfigurationen",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "Betrieb einer schrittweisen Promotion",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
