## fund-testing-006
- locale: pt
- revision: 2
- correct: A,E
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: 43dbc15ca8b45589e29ffb35e059b7ebaf49dc8fa26252ef28f0d7fc52b6172e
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Isole os dados de teste e salve a entrada, o resultado real, o commit e o ambiente de validação quando ocorrer uma falha.",
      "explanation": "Isso evita a contaminação por outras execuções e permite investigar as mesmas condições de falha."
    },
    {
      "id": "B",
      "text": "Substitua a autenticação real e o formato de dados da API de entrega apenas por mocks de teste unitário.",
      "explanation": "Isso não permite verificar o limite real do serviço, que é o objetivo do teste de integração."
    },
    {
      "id": "C",
      "text": "A cada falha, ajuste o valor esperado para corresponder à resposta real da API de entrega.",
      "explanation": "Ajustar o valor esperado ao resultado real impede a detecção de violações do contrato."
    },
    {
      "id": "D",
      "text": "Use os dados de teste compartilhados como estão e omita a limpeza após uma falha.",
      "explanation": "Outras execuções podem alterar os dados, causando aprovações ou falhas acidentais."
    },
    {
      "id": "E",
      "text": "Projete a preparação, a execução e a limpeza, e compare o valor esperado no limite real.",
      "explanation": "Isso mantém o ambiente de validação e as evidências reutilizáveis enquanto o limite real é validado."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "Um engenheiro de testes investiga falhas intermitentes em um teste de integração que conecta um serviço de pedidos e uma API de entrega. Selecione duas abordagens corretas para investigação e validação reproduzíveis.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Orientação da AWS sobre integração contínua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Reexecução com um limite externo",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
