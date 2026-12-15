## fund-testing-003
- locale: de
- revision: 2
- correct: A,D
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: b8b7794b7580116319b254861c52401da451f238129c0ea3b0846634afd5c13c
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
- condition-change: 条件変更: 利用経路を変えても局所規則は単体、利用者経路はE2Eに分け、E2E再実行だけへ依存しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Die Regeln für die Rabattberechnung mit festen Eingaben in einem Unit-Test testen.",
      "explanation": "Lokale Regeln können mit Unit-Tests schnell überprüft werden."
    },
    {
      "id": "B",
      "text": "Die Regeln für die Rabattberechnung ausschließlich dadurch überprüfen, dass kontrolliert wird, ob über die Benutzeroberfläche eine Bestellung aufgegeben werden kann.",
      "explanation": "Selbst wenn ein Kaufpfad erfolgreich ist, lässt sich daraus nicht schließen, dass alle Rabattbedingungen und Grenzwerte korrekt sind."
    },
    {
      "id": "C",
      "text": "Den E2E-Test von der Anmeldung bis zum Abschluss des Kaufs löschen und ausschließlich durch Unit-Tests ersetzen.",
      "explanation": "Allein mit Unit-Tests lässt sich der Benutzerpfad nicht überprüfen."
    },
    {
      "id": "D",
      "text": "Einen E2E-Test von der Anmeldung bis zum Abschluss des Kaufs durchführen.",
      "explanation": "Damit lässt sich ein wichtiger, benutzernaher Pfad überprüfen."
    },
    {
      "id": "E",
      "text": "Alle Fehler ausschließlich durch eine erneute Ausführung des E2E-Tests untersuchen.",
      "explanation": "Ein E2E-Test allein, der einen großen Ursachenbereich abdeckt, erschwert die Eingrenzung von Abweichungen in lokalen Regeln oder an Servicegrenzen."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "Vor der Veröffentlichung überprüft das Entwicklungsteam des Bestellservice die Regeln für die Rabattberechnung sowie, ob sich Benutzer anmelden und einen Kauf abschließen können. Wählen Sie zwei für diese jeweiligen Prüfungen geeignete Tests aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-Teststrategie",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Testdesign für den Bestellpfad",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
