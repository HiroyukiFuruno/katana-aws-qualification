## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: de
- revision: 3
- correct: A,C
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: 7d50e3c4b96bc29258c07e9b61dd135d22fc46c3f2b4f1463751e82f97bd68c9
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Testergebnisse als Bedingungen für den nächsten Schritt verwenden",
  "prompt": "Ein Release-Verantwortlicher entscheidet mithilfe von Quality Gates, die obligatorische Typprüfungen und Integrationstests enthalten, über die Bereitstellung in der Produktion. Wählen Sie zwei Stopbedingungen aus.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Ein obligatorischer Integrationstest schlägt fehl",
      "explanation": "Das Fehlschlagen einer obligatorischen Prüfung ist eine Stopbedingung."
    },
    {
      "id": "B",
      "text": "Die Formulierung einer optionalen Beschreibung weicht geringfügig ab",
      "explanation": "Dies ist keine ausdrücklich festgelegte obligatorische Bedingung."
    },
    {
      "id": "C",
      "text": "Eine obligatorische Typprüfung schlägt fehl und der Bericht wird gespeichert",
      "explanation": "Nach der Bestätigung des Fehlers und der Nachweise anhalten."
    },
    {
      "id": "D",
      "text": "Die Artefaktidentifizierung überspringen, weil alle Tests erfolgreich waren",
      "explanation": "Der Testerfolg und die Identität des Artefakts sind getrennte Bedingungen."
    }
  ],
  "source": {
    "label": "Testberichte in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "Das Fehlschlagen einer obligatorischen Prüfung ist eine Stopbedingung. Nach der Bestätigung des Fehlers und der Nachweise anhalten.",
    "concept": "Obligatorische Quality Gates"
  }
}
```
