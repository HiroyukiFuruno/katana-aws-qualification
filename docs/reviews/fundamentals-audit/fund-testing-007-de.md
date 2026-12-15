## fund-testing-007
- locale: de
- revision: 2
- correct: B
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: 5107d83ce90aa96d82313e42201cd062010ab1965eda97ba1835580bfec27c8b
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Stellen Sie Änderungen, die die erforderlichen Tests und Bestehenskriterien nicht erfüllen, nicht in die nächste Umgebung bereit.",
      "explanation": "Das ist die korrekte Aufgabe eines Quality Gates."
    },
    {
      "id": "B",
      "text": "Das Quality Gate allein deshalb passieren lassen, weil die Tests ausgeführt wurden, unabhängig von den Ergebnissen.",
      "explanation": "Das ist falsch. Die Entscheidung basiert auf den Ergebnissen und Schwellenwerten der erforderlichen Tests, nicht darauf, ob sie ausgeführt wurden."
    },
    {
      "id": "C",
      "text": "Ein Quality Gate sollte die Stopbedingung bei einem Fehlschlag und den Speicherort der Prüfspur enthalten.",
      "explanation": "Das ist das richtige Design, um das Stoppen und die Untersuchung reproduzieren zu können."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "Der Release-Verantwortliche entscheidet anhand der Ergebnisse aus der Validierungsumgebung, ob in die Produktion bereitgestellt wird. Wählen Sie eine falsche Aussage zu Quality Gates aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Quality Gates definieren",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
