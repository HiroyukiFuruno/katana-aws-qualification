## fund-testing-002
- locale: de
- revision: 3
- correct: B
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: f3cb30f0acef41b42437aada8b916dec09cb9ea58b1d57a97ac9c1d38ab79dfc
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html|https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html=>https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- AWS reachability: original source is retained as provenance; resolver display sources were verified: ja uses the localized technical-foundation page, non-ja uses https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- display resolver: original source is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html, while non-ja resolver displays https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。 display resolver: original URL is retained; ja resolver displays the locale alias (data: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, testing: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html), while non-ja uses the Lambda testing guide resolver alias; supplemental English source is recorded separately. 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 決済APIや通貨を変えても単体成功だけで外部受理を判断せず、結合で要求/応答を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Die im E2E-Test verwendeten Produktpreise und Rabattbedingungen festlegen und den vom Bestellservice berechneten rabattierten Betrag mit einem Unit-Test prüfen.",
      "explanation": "Die interne Berechnung des Bestellservice kann getrennt von der Zahlungsabwicklung geprüft werden."
    },
    {
      "id": "B",
      "text": "Sobald der Unit-Test der Rabattberechnung erfolgreich ist, davon ausgehen, dass der Zahlungsservice die Anfrage des Bestellservice angenommen hat.",
      "explanation": "Das Ergebnis der Berechnung allein zeigt nicht, ob die Kommunikation über die API erfolgreich war."
    },
    {
      "id": "C",
      "text": "Die Testumgebung des Zahlungsservice verwenden und in einem Integrationstest den vom Bestellservice an die Zahlungs-API übergebenen Betrag und die Währung sowie die von der API zurückgegebene Antwort prüfen.",
      "explanation": "So lässt sich die Ursache auf die Grenze zwischen Bestell- und Zahlungsservice eingrenzen."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "Ein Entwickler einer E-Commerce-Website hat einen E2E-Test ausgeführt, der eine Bestellung mit einem Rabatt abschließt. Die Oberfläche zeigte einen Zahlungsfehler an, aber es konnte nicht bestätigt werden, ob der Rechnungsbetrag nach dem Rabatt ebenfalls korrekt war. Wählen Sie eine ungeeignete Maßnahme aus, um die Rabattberechnung und die Zahlungsanbindung voneinander zu trennen.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-Teststrategie",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "E2E-Fehler eingrenzen",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
