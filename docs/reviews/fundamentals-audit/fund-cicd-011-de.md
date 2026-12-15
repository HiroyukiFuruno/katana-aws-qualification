## fund-cicd-011
- locale: de
- revision: 4
- correct: A
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 3bfc423bb2aefeccd91ccf77de6e925394ab09b99f4ebf5110c872085290f53d
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Den geplanten Zeitpunkt priorisieren, in die Produktion bereitstellen und die Ursache anschließend untersuchen.",
      "explanation": "Das ist falsch. Wenn das Quality Gate nicht erfüllt ist, muss die Bereitstellung in die nächste Umgebung gestoppt werden, damit sich die Auswirkungen nicht ausweiten."
    },
    {
      "id": "B",
      "text": "Die Bereitstellung in die nächste Umgebung stoppen, die funktionierende Version beibehalten und die Ursache des Fehlers untersuchen.",
      "explanation": "Bei Nichterfüllung der Kriterien darf nicht in spätere Phasen weitergegangen werden; die funktionierende Version und die Testnachweise sind zu bewahren."
    },
    {
      "id": "C",
      "text": "Die festgelegten Bedingungen unverändert beibehalten und nach der Korrektur dieselben Tests erneut ausführen.",
      "explanation": "Die richtige Maßnahme besteht darin, die Ursache zu beheben und anschließend unter denselben Quality-Gate-Bedingungen zu prüfen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "Ein erforderlicher Test ist in der Testumgebung fehlgeschlagen, und die Fehlerquote hat außerdem den Schwellenwert des Quality Gates überschritten. Wählen Sie die eine falsche Maßnahme für den Release-Verantwortlichen aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline-Phasen",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Wenn die Testumgebung die Bestehenskriterien nicht erfüllt",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
