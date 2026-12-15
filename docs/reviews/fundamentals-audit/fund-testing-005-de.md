## fund-testing-005
- locale: de
- revision: 2
- correct: B
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: ecd187326db018abcbcfc512a9602a970c4dc1e7627450f9e7090e3c179b05b2
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Den Betrag einschließlich Steuern nach der Ausführung als erwarteten Wert für den nächsten Lauf speichern.",
      "explanation": "Wenn der erwartete Wert aus dem tatsächlichen Ergebnis erstellt wird, können Berechnungsfehler nicht erkannt werden."
    },
    {
      "id": "B",
      "text": "Anwendungsdatum und -zeit, Steuersatz, Nettobetrag und erwarteten Bruttobetrag anhand der Spezifikation festlegen.",
      "explanation": "Wenn die zeitabhängigen Eingaben und der erwartete Wert im Voraus festgelegt werden, kann der Test unter denselben Bedingungen erneut ausgeführt werden."
    },
    {
      "id": "C",
      "text": "Den Fall mit dem Grenzdatum und der Grenzzeit in die Normalwerte integrieren und nur einen Fall prüfen.",
      "explanation": "Die Grenze, an der sich der Steuersatz ändert, muss als separater Fall geprüft werden."
    },
    {
      "id": "D",
      "text": "Bei einem Fehler weder Eingabe noch tatsächliches Ergebnis protokollieren, sondern nur die Zeit aktualisieren und erneut ausführen.",
      "explanation": "Dadurch gehen die Nachweise für die Reproduktion der Bedingungen und die Ursachenanalyse verloren."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "Ein Entwickler überprüft Bestellberechnungen, die das Datum und die Uhrzeit des Wechsels des Steuersatzes enthalten. Wählen Sie eine richtige Maßnahme aus, um den Test reproduzierbar zu machen.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-Leitfaden zur kontinuierlichen Integration",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Test einer Änderung des Steuersatzes",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
