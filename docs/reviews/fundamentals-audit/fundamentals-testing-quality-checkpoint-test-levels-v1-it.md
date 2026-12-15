## fundamentals.testing-quality.checkpoint.test-levels.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 012eca3bcedf0e5e5d0948dff1bd87a78d5650e5485ef751631431b5c4ffe1ef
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-levels.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Scegliere l’ambito verificato dai test",
  "prompt": "Uno sviluppatore osserva un errore che si verifica solo quando l’API degli ordini è connessa a un client HTTP, a un database e a un servizio di autenticazione. Selezionare un tipo di test che verifichi questa integrazione.",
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
      "text": "Test di integrazione",
      "explanation": "Verifica le connessioni tra più componenti o confini esterni."
    },
    {
      "id": "B",
      "text": "Test unitario",
      "explanation": "È rivolto alle regole locali di una singola funzione."
    },
    {
      "id": "C",
      "text": "Solo analisi statica (lint)",
      "explanation": "Non verifica le connessioni durante l’esecuzione."
    },
    {
      "id": "D",
      "text": "Solo confronto di immagini dello schermo",
      "explanation": "Non può verificare i confini HTTP, del database e dell’autenticazione."
    }
  ],
  "source": {
    "label": "Strategia di test AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "learning": {
    "reason": "Verifica le connessioni tra più componenti o confini esterni.",
    "concept": "Confini della granularità dei test"
  }
}
```
