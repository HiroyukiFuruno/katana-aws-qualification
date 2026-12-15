## fund-testing-001
- locale: de
- revision: 2
- correct: A
- asset SHA: 2dfe049f0deb0c853210bbc8a5bafc2bc11e72963e87fc60defba2505b5edbb9
- question SHA: 9f6cbb9bb3cb3e30be53e69cb0d6cb3fb4adc5f9eb597fce7980f057e23f1238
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
- condition-change: 条件変更: API/DB/認証境界を変えても単体=局所、結合=境界、E2E=利用経路の役割分担を維持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Unit-Tests überprüfen lokale Regeln, Integrationstests überprüfen Servicegrenzen und E2E-Tests überprüfen Nutzungspfade.",
      "explanation": "Dies ist die richtige Erklärung für die im Text unterschiedenen Prüfbereiche."
    },
    {
      "id": "B",
      "text": "Integrationstests überprüfen ausschließlich die Bildschirminteraktionen der Benutzer.",
      "explanation": "Ein vollständiger Nutzungspfad vom Bildschirm gehört zum Umfang von E2E-Tests, während Integrationstests Grenzen wie APIs und Datenbanken überprüfen."
    },
    {
      "id": "C",
      "text": "Wenn die Unit-Tests erfolgreich sind, wurden auch die Authentifizierung und Datenformate zwischen den Services überprüft.",
      "explanation": "Mit Unit-Tests allein lassen sich die tatsächlichen Servicegrenzen nicht überprüfen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-testing-001",
  "objectiveId": "test-levels",
  "prompt": "Ein Entwickler verwendet Unit-, Integrations- und E2E-Tests, um die Qualität einer Bestell-API zu überprüfen. Wählen Sie eine richtige Erklärung aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-Teststrategie",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Testgranularität definieren",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
