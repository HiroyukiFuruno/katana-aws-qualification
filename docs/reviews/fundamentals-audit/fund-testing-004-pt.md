## fund-testing-004
- locale: pt
- revision: 3
- correct: C,D
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: 7952e557cd34ccbe9ac9b39647a1f215c39e43e5817b363e63851a6a8753b60f
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Registrar em cada caso de teste o produto, o endereço de entrega, o horário do pedido e o frete esperado.",
      "explanation": "Registrar as entradas, o horário e o valor esperado permite verificar novamente o frete nas mesmas condições do pedido."
    },
    {
      "id": "B",
      "text": "Controlar o horário usado durante o teste e indicar explicitamente o fuso horário.",
      "explanation": "Alinhar o horário e o fuso horário permite reproduzir as condições antes e depois da mudança do frete."
    },
    {
      "id": "C",
      "text": "Definir como frete esperado o valor retornado pela API de pedidos nessa execução.",
      "explanation": "Assim, um erro de implementação também entra no valor esperado; ele deve ser definido a partir da especificação."
    },
    {
      "id": "D",
      "text": "Em caso de falha, registrar apenas o dia de execução e não guardar o horário do pedido nem o fuso horário.",
      "explanation": "As condições não podem ser reproduzidas."
    },
    {
      "id": "E",
      "text": "Executar o pedido imediatamente antes e imediatamente depois da mudança como casos de teste separados.",
      "explanation": "É mais fácil identificar em qual lado do limite ocorreu a falha."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "Um testador de um site de comércio eletrônico valida uma alteração na API de pedidos, na qual o frete muda à meia-noite, no horário do Japão. Mesmo após a alteração, ele quer conseguir reproduzir o frete ao pedir o mesmo produto às 23:59:59 e às 00:00:01 do dia seguinte. Escolha dois projetos de teste incorretos.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Orientação da AWS sobre integração contínua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Testes reproduzíveis",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
