## fund-testing-003
- locale: pt
- revision: 2
- correct: A,D
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: faaea7a723d69d3abaeb44a8dec434e2626d4992290b04e38e3a721f7d31f5dc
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Testar as regras de cálculo do desconto com teste unitário usando entradas fixas.",
      "explanation": "As regras locais podem ser verificadas rapidamente com testes unitários."
    },
    {
      "id": "B",
      "text": "Validar as regras de cálculo do desconto apenas verificando se é possível fazer um pedido pela tela.",
      "explanation": "Mesmo que um fluxo de compra seja bem-sucedido, não é possível concluir que todas as condições de desconto e os valores de limite estejam corretos."
    },
    {
      "id": "C",
      "text": "Excluir o teste E2E do login até a conclusão da compra e substituí-lo apenas por testes unitários.",
      "explanation": "Somente testes unitários não conseguem verificar o fluxo do usuário."
    },
    {
      "id": "D",
      "text": "Executar um teste E2E do login até a conclusão da compra.",
      "explanation": "Isso verifica um fluxo importante próximo da experiência do usuário."
    },
    {
      "id": "E",
      "text": "Investigar todas as falhas apenas executando novamente o teste E2E.",
      "explanation": "Somente um teste E2E, que abrange muitas possíveis causas, dificulta restringir incompatibilidades nas regras locais ou nos limites entre serviços."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "Antes do lançamento, a equipe de desenvolvimento do serviço de pedidos verifica as regras de cálculo do desconto e se os usuários conseguem fazer login e concluir uma compra. Selecione dois testes adequados para essas verificações, respectivamente.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "Estratégia de testes da AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Projeto de testes do fluxo de pedidos",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
