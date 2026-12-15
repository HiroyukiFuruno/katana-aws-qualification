## fund-testing-003
- locale: es
- revision: 2
- correct: A,D
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 50e1c157a487f32fb23e1eb9f7c71a38cbb44439bac6aac25ae9e4d2f2a477bc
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Probar las reglas de cálculo de descuentos mediante una prueba unitaria con entradas fijas.",
      "explanation": "Las reglas locales se pueden comprobar rápidamente mediante pruebas unitarias."
    },
    {
      "id": "B",
      "text": "Validar las reglas de cálculo de descuentos únicamente comprobando si se puede realizar un pedido desde la pantalla.",
      "explanation": "Aunque un flujo de compra tenga éxito, no se puede concluir que todas las condiciones de descuento y los valores límite sean correctos."
    },
    {
      "id": "C",
      "text": "Eliminar la prueba E2E desde el inicio de sesión hasta la finalización de la compra y sustituirla únicamente por pruebas unitarias.",
      "explanation": "Las pruebas unitarias por sí solas no pueden comprobar el flujo del usuario."
    },
    {
      "id": "D",
      "text": "Realizar una prueba E2E desde el inicio de sesión hasta la finalización de la compra.",
      "explanation": "Esto permite comprobar un flujo importante cercano a la experiencia del usuario."
    },
    {
      "id": "E",
      "text": "Investigar todos los fallos únicamente volviendo a ejecutar la prueba E2E.",
      "explanation": "Una prueba E2E por sí sola, con un amplio intervalo de posibles causas, dificulta acotar las discrepancias en las reglas locales o los límites entre servicios."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "Antes del lanzamiento, el equipo de desarrollo del servicio de pedidos verifica las reglas de cálculo de descuentos y que los usuarios puedan iniciar sesión y completar una compra. Seleccione dos pruebas adecuadas para estas comprobaciones, respectivamente.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "Estrategia de pruebas de AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Diseño de pruebas del flujo de pedidos",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
