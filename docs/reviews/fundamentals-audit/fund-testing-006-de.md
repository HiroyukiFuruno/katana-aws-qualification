## fund-testing-006
- locale: de
- revision: 2
- correct: A,E
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: aa695edabd648a47a8d55a5436ea21f68c5ff2edf8f6e284ca6120246c55e2d9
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Testdaten isolieren und bei einem Fehler die Eingabe, das tatsächliche Ergebnis, den Commit und die Validierungsumgebung speichern.",
      "explanation": "Dadurch wird eine Verunreinigung durch andere Ausführungen verhindert, und dieselben Fehlerbedingungen können untersucht werden."
    },
    {
      "id": "B",
      "text": "Die tatsächliche Authentifizierung und das Datenformat der Liefer-API ausschließlich durch Mocks aus Unit-Tests ersetzen.",
      "explanation": "Damit kann die tatsächliche Servicegrenze nicht überprüft werden, obwohl dies der Zweck eines Integrationstests ist."
    },
    {
      "id": "C",
      "text": "Bei jedem Fehler den erwarteten Wert an die tatsächliche Antwort der Liefer-API anpassen.",
      "explanation": "Wenn der erwartete Wert an das tatsächliche Ergebnis angepasst wird, können Vertragsverletzungen nicht erkannt werden."
    },
    {
      "id": "D",
      "text": "Gemeinsam genutzte Testdaten unverändert verwenden und die Bereinigung nach einem Fehler auslassen.",
      "explanation": "Andere Ausführungen können die Daten ändern und dadurch zufällige Erfolge oder Fehler verursachen."
    },
    {
      "id": "E",
      "text": "Vorbereitung, Ausführung und Bereinigung entwerfen und den erwarteten Wert an der tatsächlichen Grenze vergleichen.",
      "explanation": "So bleiben die Validierungsumgebung und die Nachweise wiederverwendbar, während die tatsächliche Grenze überprüft wird."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "Ein Testingenieur untersucht sporadische Fehler in einem Integrationstest, der einen Bestellservice mit einer Liefer-API verbindet. Wählen Sie zwei richtige Ansätze für eine reproduzierbare Untersuchung und Validierung aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-Leitfaden zur kontinuierlichen Integration",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Erneute Ausführung mit einer externen Grenze",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
