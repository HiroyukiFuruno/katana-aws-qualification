## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: de
- revision: 2
- correct: B
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: 949ab2596009f5d19d1becca7950a129b2e14bc951048948c80596a6960cd178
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
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Fehler reproduzieren, damit derselbe Defekt erkannt werden kann",
  "prompt": "Ein Entwickler hat in der Produktion einen Defekt bestätigt, der bei einem Grenzwert der Eingabe einen falschen Abrechnungsbetrag verursacht. Wählen Sie nach der Korrektur ein Verfahren aus, mit dem das erneute Auftreten desselben Defekts erkannt werden kann.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Die Protokolle löschen und den gesamten Code neu schreiben",
      "explanation": "Dadurch gehen Nachweise und Überprüfbarkeit verloren."
    },
    {
      "id": "B",
      "text": "Die Mindesteingabe festlegen und nach der Ursachenbehebung einen Regressionstest hinzufügen",
      "explanation": "Durch die Reihenfolge Reproduktion, Korrektur und anschließende Absicherung mit einem Regressionstest kann ein erneutes Auftreten erkannt werden."
    },
    {
      "id": "C",
      "text": "Melden, dass der Fehler behoben ist, ohne einen Test hinzuzufügen",
      "explanation": "Ein erneutes Auftreten unter denselben Bedingungen kann nicht erkannt werden."
    },
    {
      "id": "D",
      "text": "Alle externen Grenzen simulieren",
      "explanation": "Dadurch werden tatsächliche Integrationsprobleme verborgen."
    }
  ],
  "source": {
    "label": "AWS-Leitfaden zur kontinuierlichen Integration",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "Durch die Reihenfolge Reproduktion, Korrektur und anschließende Absicherung mit einem Regressionstest kann ein erneutes Auftreten erkannt werden.",
    "concept": "Reihenfolge zur Vermeidung von Regressionen"
  }
}
```
