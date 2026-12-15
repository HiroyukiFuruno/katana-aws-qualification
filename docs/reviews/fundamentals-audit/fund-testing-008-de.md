## fund-testing-008
- locale: de
- revision: 2
- correct: B,D
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: ad9ea4d2528bad197ee3551f1da399d353fadb2fa86fac3e66710e70e4e7d019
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Das Quality Gate nicht bestehen lassen, die Bereitstellung in die nächste Umgebung stoppen und den CodeBuild-Bericht speichern.",
      "explanation": "Wenn eine erforderliche Prüfung fehlschlägt oder ein Schwellenwert nicht erreicht wird, müssen die nachfolgenden Stufen gestoppt und die Nachweise aufbewahrt werden."
    },
    {
      "id": "B",
      "text": "Den Abdeckungsschwellenwert nur dieses Mal senken, um den Release-Zeitplan einzuhalten.",
      "explanation": "Das ist falsch. Wenn der Standard an das Ergebnis angepasst wird, verliert das Quality Gate seine Bedeutung."
    },
    {
      "id": "C",
      "text": "Die unter reports in der CodeBuild-buildspec-Datei angegebenen Testberichte untersuchen und den Ziel-Commit sowie die Ausführungsumgebung überprüfen.",
      "explanation": "Durch die Zuordnung der Berichte zu den Ausführungsbedingungen lassen sich Fehlerraten und Ursache trends untersuchen."
    },
    {
      "id": "D",
      "text": "Den fehlgeschlagenen Bericht löschen und nur einen erfolgreichen erneuten Lauf als Erfolgsnachweis verwenden.",
      "explanation": "Das ist falsch. Durch das Löschen des Fehlerberichts gehen die Grundlage für die Ursachenanalyse und der Nachweis für den erneuten Lauf verloren."
    },
    {
      "id": "E",
      "text": "Nach der Behebung der Ursache unter denselben erforderlichen Bedingungen erneut ausführen.",
      "explanation": "Wenn die festgelegten Bedingungen beibehalten werden, ist die Entscheidung reproduzierbar."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "Eine für das Release verantwortliche Person hat in CodeBuild einen Fehler in einem erforderlichen Integrationstest und eine unzureichende Abdeckung festgestellt. Wählen Sie zwei falsche Maßnahmen vor der Bereitstellung in der Produktion aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Testberichte in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Betrieb von CodeBuild-Berichten",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
