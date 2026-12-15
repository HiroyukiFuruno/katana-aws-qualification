## fund-testing-011
- locale: de
- revision: 3
- correct: D
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: cca62d4aa997f73f09a6c8b6b1e04baa72e0faf13f20b2f6489d37c92ed2003f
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
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Eingabe der Anfrage, tatsächliche HTTP-Antwort, Protokolle beim Fehler und den betroffenen Commit dokumentieren.",
      "explanation": "So bleiben die für Eingrenzung und Reproduktion der Ursache erforderlichen Bedingungen erhalten."
    },
    {
      "id": "B",
      "text": "Den kleinsten Test mit denselben Eingaben zur Reproduktion isolieren und in den Protokollen die erste von der Erwartung abweichende Verarbeitung untersuchen.",
      "explanation": "So lassen sich nachgelagerte Folgefehler von der ersten Auffälligkeit unterscheiden."
    },
    {
      "id": "C",
      "text": "Den unmittelbar vorherigen erfolgreichen Commit und den aktuellen Commit unter denselben Bedingungen ausführen, die Auswirkung der Änderung untersuchen und nach der Korrektur einen Regressionstest unter denselben Bedingungen hinzufügen.",
      "explanation": "Gleiche Ausführungsbedingungen erleichtern die Untersuchung der Änderung; der Regressionstest prüft, ob derselbe Fehler erneut auftritt."
    },
    {
      "id": "D",
      "text": "Den fehlgeschlagenen Test deaktivieren, bevor die Ursache untersucht ist, damit CI erfolgreich durchläuft.",
      "explanation": "Dadurch wird der Fehler nicht mehr erkannt und die Auswirkung der Änderung kann nicht bestätigt werden."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "Ein Entwickler der Bestell-API hat die Verarbeitung des Bestellabschlusses geändert. Im CI-Integrationstest wurde für eine Bestellanfrage, die im Erfolgsfall HTTP 201 zurückgibt, HTTP 500 zurückgegeben. Im unmittelbar vorherigen Commit war derselbe Test erfolgreich. Wählen Sie eine ungeeignete Maßnahme zur Ursachenanalyse und Vermeidung einer Wiederholung aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-Leitfaden zur kontinuierlichen Integration",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Umgang mit Fehlernachweisen",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
