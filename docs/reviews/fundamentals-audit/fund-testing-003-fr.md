## fund-testing-003
- locale: fr
- revision: 2
- correct: A,D
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: f221ae6ade0e58f7b4193d31e3f21a096ccd851ce46c4395749f711da7fa9d10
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Tester unitairement les règles de calcul des remises avec des entrées fixes.",
      "explanation": "Les règles locales peuvent être vérifiées rapidement avec des tests unitaires."
    },
    {
      "id": "B",
      "text": "Vérifier les règles de calcul des remises uniquement en contrôlant s’il est possible de passer une commande depuis l’interface.",
      "explanation": "Même si un parcours d’achat réussit, cela ne permet pas de conclure que toutes les conditions de remise et les valeurs limites sont correctes."
    },
    {
      "id": "C",
      "text": "Supprimer le test E2E du processus de connexion à la finalisation de l’achat et le remplacer uniquement par des tests unitaires.",
      "explanation": "Les tests unitaires seuls ne permettent pas de vérifier le parcours de l’utilisateur."
    },
    {
      "id": "D",
      "text": "Effectuer un test E2E de la connexion à la finalisation de l’achat.",
      "explanation": "Cela permet de vérifier un parcours important proche de l’expérience utilisateur."
    },
    {
      "id": "E",
      "text": "Enquêter sur tous les échecs uniquement en réexécutant le test E2E.",
      "explanation": "Un test E2E couvrant une vaste étendue de causes ne permet pas, à lui seul, d’isoler facilement les incohérences des règles locales ou des frontières entre services."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "Avant la mise en production, l’équipe de développement du service de commande vérifie les règles de calcul des remises et le fait que les utilisateurs peuvent se connecter et finaliser un achat. Sélectionnez deux tests adaptés à ces vérifications respectives.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "Stratégie de test AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Conception des tests du parcours de commande",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
