## fund-testing-009
- locale: de
- revision: 4
- correct: A,B
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: bb20c781fafc062d20a38d531e9b8b501fd14eaf5aa581c673b8951392770c11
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Die erforderlichen Integrationstests für den Kandidaten-Commit ausführen, der in die Produktion weitergeleitet werden soll, und ihren Erfolg für die Release-Entscheidung verwenden.",
      "explanation": "Wenn das Ergebnis desselben Commits wie der Auslieferungskandidat verwendet wird, lässt sich feststellen, ob dieser Kandidat die erforderliche Prüfung bestanden hat."
    },
    {
      "id": "B",
      "text": "Die Rohdaten der Testergebnisse nach Amazon S3 ausgeben, die Commit-SHA mit der CodeBuild-Build-ID verknüpfen und sie bis zum Audit 90 Tage später aufbewahren.",
      "explanation": "Durch die verknüpfte Aufbewahrung von Ergebnis und Build lassen sich die Prüfergebnisse der ausgelieferten Änderung auch nach 90 Tagen zurückverfolgen."
    },
    {
      "id": "C",
      "text": "Den Kandidaten in die Produktion weiterleiten, wenn seine Tests fehlschlagen, aber der unmittelbar vorherige Commit erfolgreich war.",
      "explanation": "Mit dem Ergebnis des vorherigen Commits lässt sich die Anforderung des Kandidaten nicht prüfen."
    },
    {
      "id": "D",
      "text": "Am Tag des Audits nur den standardmäßigen CodeBuild-Testbericht prüfen.",
      "explanation": "Der Standardbericht läuft 30 Tage nach seiner Erstellung ab."
    },
    {
      "id": "E",
      "text": "Die Testergebnisse zwar speichern, sie aber keinem Commit und keinem Build zuordnen.",
      "explanation": "Dann lässt sich nicht nachvollziehen, zu welchem Kandidaten das Prüfergebnis gehört."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "Ein Release-Verantwortlicher prüft in AWS CodeBuild einen als Kandidaten vorgesehenen Commit für die Staging-Umgebung. Nur wenn die erforderlichen Integrationstests erfolgreich sind, darf er in die Produktion weitergeleitet werden. Außerdem soll auch bei einem Audit 90 Tage später nachvollziehbar sein, welcher Commit die Prüfung bestanden hat. Wählen Sie zwei Maßnahmen aus, die beide Anforderungen erfüllen.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Testberichte in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Nachweise für Beförderungsentscheidungen",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
