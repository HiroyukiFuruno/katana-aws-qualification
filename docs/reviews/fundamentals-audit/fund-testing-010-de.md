## fund-testing-010
- locale: de
- revision: 2
- correct: C
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: a1541336693a172b30989bd36760edfbc4e01cae4e17138ef0e5de4c81ab4b6d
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Kein Fehlerprotokoll speichern und einfach alle Tests erneut ausführen, damit die Ursache ermittelt werden kann.",
      "explanation": "Ohne Protokolle oder Reproduktionsbedingungen lässt sich die Ursache schwerer eingrenzen."
    },
    {
      "id": "B",
      "text": "Sicherstellen, dass ein erneut auftretender Fehler bei derselben Eingabe allein anhand der Erinnerung erkannt werden kann.",
      "explanation": "Die Erkennung eines erneuten Auftretens darf nicht dem menschlichen Gedächtnis überlassen werden."
    },
    {
      "id": "C",
      "text": "Die Eingabe und den erwarteten Wert, mit denen die Korrektur bestätigt wurde, zu den erforderlichen CI-Tests hinzufügen und ein erneutes Auftreten unter denselben Bedingungen automatisch erkennen.",
      "explanation": "Wenn die Eingabe, die den Fehler reproduziert hat, zu den bei jeder Änderung ausgeführten Prüfungen hinzugefügt wird, kann der Fehler bei einer Rückkehr erkannt werden."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "Ein Entwickler hat einen Fehler behoben, der bei einer bestimmten Eingabe einen falschen Rechnungsbetrag erzeugte. Wählen Sie einen Zweck dafür aus, die kleinste fehlschlagende Eingabe und den erwarteten Wert als Regressionstest zu speichern.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Testberichte in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Zweck von Regressionstests",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
