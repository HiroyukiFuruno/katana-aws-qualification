## fund-testing-012
- locale: de
- revision: 4
- correct: B,C
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: ac8af9b3676c86dadd6d6111c9f049cd8bbd8ab704d337f8ff74296727c1590d
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Die Testumgebungen trennen und auch bei einer gemeinsam genutzten externen Datenbank für jeden Test unterschiedliche Datensätze verwenden.",
      "explanation": "Auch bei getrennten Testumgebungen können Tests dieselben Zeilen ändern, wenn sie dieselbe externe Datenbank verwenden. Die Trennung der von den einzelnen Tests verwendeten Daten verhindert Interferenzen."
    },
    {
      "id": "B",
      "text": "In allen Tests denselben Datensatz für die Lieferadresse gemeinsam nutzen und sich auf die Ausführungsreihenfolge verlassen.",
      "explanation": "Dies beeinträchtigt die Reproduzierbarkeit. Wenn verschiedene Tests dieselben Daten ändern, kann es zu zufälligen Erfolgen oder Fehlern kommen."
    },
    {
      "id": "C",
      "text": "Die Bereinigung nach einem Fehler überspringen und Zwischen­daten für die nächste Ausführung zurücklassen.",
      "explanation": "Dies beeinträchtigt die Reproduzierbarkeit. Die verbleibenden Daten verändern die Bedingungen der nächsten Ausführung."
    },
    {
      "id": "D",
      "text": "Vorbereitung, Ausführung, Bereinigung und Ergebnisbericht in das Testverfahren aufnehmen.",
      "explanation": "Dies ist das richtige Design, um dieselben Bedingungen erneut auszuführen und Nachweise der Ergebnisse zu bewahren."
    },
    {
      "id": "E",
      "text": "Eingaben, Testumgebung und Protokolle bei Fehlern speichern und zur Ursachenuntersuchung verwenden.",
      "explanation": "Dies ist die richtige Vorgehensweise, um die Reproduktionsbedingungen zu bewahren und bei der nächsten Untersuchung sowie in Regressionstests zu verwenden."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "Ein Qualitätsverantwortlicher führt parallel Integrationstests und E2E-Tests aus, die in dieselbe Datenbank schreiben, und gestaltet sie so, dass einzelne Tests bei einem Fehler reproduziert werden können. Wählen Sie für diese Anforderung zwei falsche Vorgehensweisen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Ausführung paralleler Tests in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "Verwaltung von Nebenwirkungen bei IT-/E2E-Tests",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
