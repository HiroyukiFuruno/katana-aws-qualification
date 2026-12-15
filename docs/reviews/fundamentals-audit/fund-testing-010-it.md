## fund-testing-010
- locale: it
- revision: 2
- correct: C
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 896c4fbe58928981f8ad580dfcf0ebe3ffc0300789b60584e89b10b91285ee20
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
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Non salvare il log dell’errore e limitarsi a eseguire nuovamente tutti i test per scoprire la causa.",
      "explanation": "Senza log o condizioni di riproduzione, è più difficile restringere la causa."
    },
    {
      "id": "B",
      "text": "Fare in modo che, anche se il difetto dello stesso input si ripresenta, possa essere rilevato solo tramite la memoria manuale.",
      "explanation": "Il rilevamento della ricorrenza non può essere affidato alla memoria umana."
    },
    {
      "id": "C",
      "text": "Aggiungere ai test obbligatori della CI l’input e il valore atteso che hanno confermato la correzione, rilevando automaticamente la ricorrenza alle stesse condizioni.",
      "explanation": "Aggiungendo l’input che ha riprodotto l’errore ai controlli eseguiti a ogni modifica, è possibile rilevare il difetto quando si ripresenta."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "Uno sviluppatore ha corretto un difetto che produceva un importo di fatturazione errato per un determinato input. Seleziona uno scopo del conservare l’input minimo che ha generato l’errore e il valore atteso come test di regressione.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Report dei test in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Scopo dei test di regressione",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
