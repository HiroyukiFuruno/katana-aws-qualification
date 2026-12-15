## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: b499a2f867e35ed79f7e0560c1b33a213dc7c68eacf04e7d4ce5ed643c93e3f5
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Eingaben, Annahmen und erwartete Werte festlegen, damit der Test reproduzierbar ist",
  "prompt": "Ein Entwickler führt einen Regressionstest für eine Berechnung durch, bei der sich der Steuersatz abhängig vom Gültigkeitsdatum ändert. Wählen Sie zwei Kombinationen aus, die die Reproduzierbarkeit erhöhen.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Gültigkeitsdatum, Steuersatz, Betrag und erwarteten Wert festlegen",
      "explanation": "Die Berechnung kann unter denselben Bedingungen erneut ausgeführt werden."
    },
    {
      "id": "B",
      "text": "Die Zuordnungstabelle für Steuersatz und erwarteten Wert für jedes Datum und jede Uhrzeit festlegen",
      "explanation": "Zeitabhängige Verzweigungen können reproduziert werden."
    },
    {
      "id": "C",
      "text": "Den erwarteten Wert aus dem Ausführungsergebnis erzeugen",
      "explanation": "Fehler können nicht erkannt werden."
    },
    {
      "id": "D",
      "text": "Eingaben und erwartete Werte bei einem Fehler nicht speichern",
      "explanation": "Die für die Reproduktion erforderlichen Informationen gehen verloren."
    }
  ],
  "source": {
    "label": "AWS-Leitfaden zur kontinuierlichen Integration",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "Die Berechnung kann unter denselben Bedingungen erneut ausgeführt werden. Zeitabhängige Verzweigungen können reproduziert werden.",
    "concept": "Reproduzierbare Eingaben"
  }
}
```
