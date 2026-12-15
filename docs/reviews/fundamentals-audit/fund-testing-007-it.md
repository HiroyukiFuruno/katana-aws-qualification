## fund-testing-007
- locale: it
- revision: 2
- correct: B
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 83ffce61cfc15633cb5128879afe18632e33cd4b79cc9f16b03d15c7ed82ab84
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Non distribuire nell'ambiente successivo le modifiche che non soddisfano i test obbligatori e i criteri di superamento.",
      "explanation": "Questo è il ruolo corretto di un quality gate."
    },
    {
      "id": "B",
      "text": "Fai superare il quality gate solo perché i test sono stati eseguiti, indipendentemente dai risultati.",
      "explanation": "È errato. La decisione si basa sui risultati e sulle soglie dei test obbligatori, non sul fatto che siano stati eseguiti."
    },
    {
      "id": "C",
      "text": "Un quality gate deve includere la condizione di arresto in caso di errore e la posizione in cui viene conservata la traccia di audit.",
      "explanation": "Questo è il design corretto per riprodurre l'arresto e l'analisi."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "Il responsabile del rilascio decide se distribuire in produzione in base ai risultati dell'ambiente di convalida. Seleziona un'affermazione errata sui quality gate.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Definizione dei quality gate",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
