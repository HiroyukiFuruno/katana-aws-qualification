## fund-testing-002
- locale: es
- revision: 3
- correct: B
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: e0176f5940d2609ea7b4e84ce06b28b02516891707746d754142d2931b4a13ac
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
- condition-change: 条件変更: 決済APIや通貨を変えても単体成功だけで外部受理を判断せず、結合で要求/応答を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Fijar el precio del producto y las condiciones del descuento usados en la prueba E2E, y comprobar mediante una prueba unitaria el importe descontado calculado por el servicio de pedidos.",
      "explanation": "Permite comprobar el cálculo interno del servicio de pedidos por separado del procesamiento del pago."
    },
    {
      "id": "B",
      "text": "Cuando la prueba unitaria del cálculo del descuento tenga éxito, asumir que el servicio de pagos aceptó la solicitud del servicio de pedidos.",
      "explanation": "El resultado del cálculo por sí solo no indica si la comunicación a través de la API tuvo éxito."
    },
    {
      "id": "C",
      "text": "Usar el entorno de validación del servicio de pagos y comprobar en una prueba de integración el importe y la moneda enviados por el servicio de pedidos a la API de pagos, junto con la respuesta devuelta por la API.",
      "explanation": "Permite investigar la causa centrándose en el límite entre los servicios de pedidos y pagos."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "Un desarrollador de un sitio de comercio electrónico ejecutó una prueba E2E que finaliza un pedido usando un descuento. La pantalla mostró un error de pago, pero no se pudo confirmar si el importe facturado después del descuento también era correcto. Elija una medida inadecuada para separar el cálculo del descuento de la integración de pagos.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Estrategia de pruebas de AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Aislamiento de fallos de E2E",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
