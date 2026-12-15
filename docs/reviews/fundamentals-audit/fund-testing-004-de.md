## fund-testing-004
- locale: de
- revision: 3
- correct: C,D
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: dd42613dc6a734ad442b6b2040ab4ab49c2a563e8921b172cd93b0f406728ff6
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Produkt, Lieferadresse, Bestellzeitpunkt und erwartete Versandkosten jeweils im Testfall dokumentieren.",
      "explanation": "Wenn Eingaben, Zeitpunkt und erwarteter Wert dokumentiert sind, lassen sich die Versandkosten unter denselben Bestellbedingungen erneut prüfen."
    },
    {
      "id": "B",
      "text": "Die im Test verwendete Uhrzeit steuern und die Zeitzone ausdrücklich angeben.",
      "explanation": "Durch die Abstimmung von Uhrzeit und Zeitzone lassen sich die Bedingungen vor und nach dem Wechsel der Versandkosten reproduzieren."
    },
    {
      "id": "C",
      "text": "Als erwarteten Wert für die Versandkosten den von der Bestell-API in diesem Durchlauf zurückgegebenen Wert festlegen.",
      "explanation": "Dann wird auch ein Implementierungsfehler zum erwarteten Wert; dieser muss aus der Spezifikation festgelegt werden."
    },
    {
      "id": "D",
      "text": "Bei einem Fehler nur den Ausführungstag protokollieren und Bestellzeitpunkt sowie Zeitzone nicht speichern.",
      "explanation": "Die Bedingungen lassen sich dann nicht reproduzieren."
    },
    {
      "id": "E",
      "text": "Die Bestellung unmittelbar vor und unmittelbar nach dem Wechsel als separate Testfälle ausführen.",
      "explanation": "So lässt sich leichter feststellen, an welcher Seite der Grenze der Fehler auftritt."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "Ein Tester einer E-Commerce-Website prüft eine Änderung an einer Bestell-API, bei der sich die Versandkosten um Mitternacht japanischer Zeit ändern. Auch nach der Änderung möchte er reproduzieren können, welche Versandkosten bei einer Bestellung desselben Produkts um 23:59:59 und am folgenden Tag um 00:00:01 berechnet werden. Wählen Sie zwei fehlerhafte Testentwürfe aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-Leitfaden für kontinuierliche Integration",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Reproduzierbare Tests",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
