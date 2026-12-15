## fundamentals.testing-quality.checkpoint.test-levels.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 7aa5f7ba3be35495e1777ad50cc43b1d182d81e7269e8b92bf321563a4411f48
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html|https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html|https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html=>https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html|https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html
- AWS reachability: original source is retained as provenance; resolver display sources were verified: ja uses the localized technical-foundation page, non-ja uses https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- display resolver: original source is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html, while non-ja resolver displays https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。 display resolver: original URL is retained; ja resolver displays the locale alias (data: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, testing: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html), while non-ja uses the Lambda testing guide resolver alias; supplemental English source is recorded separately. 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: HTTP/DB/認証の境界を変えても複数component接続は結合テストで検証する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-levels.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Choisir le périmètre vérifié par les tests",
  "prompt": "Un développeur observe un échec qui ne se produit que lorsque l’API de commande est connectée à un client HTTP, à une base de données et à un service d’authentification. Sélectionnez un type de test qui vérifie cette intégration.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "test-levels",
  "sectionId": "test-levels",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Test d’intégration",
      "explanation": "Il vérifie les connexions entre plusieurs composants ou frontières externes."
    },
    {
      "id": "B",
      "text": "Test unitaire",
      "explanation": "Il porte sur les règles locales d’une seule fonction."
    },
    {
      "id": "C",
      "text": "Analyse statique (lint) uniquement",
      "explanation": "Elle ne vérifie pas les connexions lors de l’exécution."
    },
    {
      "id": "D",
      "text": "Comparaison d’images d’écran uniquement",
      "explanation": "Elle ne peut pas vérifier les frontières HTTP, de la base de données et de l’authentification."
    }
  ],
  "source": {
    "label": "Stratégie de test AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "learning": {
    "reason": "Il vérifie les connexions entre plusieurs composants ou frontières externes.",
    "concept": "Frontières de granularité des tests"
  }
}
```
