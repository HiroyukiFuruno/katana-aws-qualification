## fund-testing-011
- locale: pt
- revision: 3
- correct: D
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: 81d5a19ee877dba2304fce502383af822ca28c77d1d24e48affdeb91bd9dbadd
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
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Registrar a entrada da solicitação, a resposta HTTP real, os logs da falha e o commit afetado.",
      "explanation": "Isso preserva as condições necessárias para isolar e reproduzir a causa."
    },
    {
      "id": "B",
      "text": "Reduzir o teste ao mínimo que reproduza a falha com a mesma entrada e investigar nos logs o primeiro processamento diferente do esperado.",
      "explanation": "Permite distinguir os erros posteriores em cadeia da primeira anomalia."
    },
    {
      "id": "C",
      "text": "Executar o commit anterior bem-sucedido e o commit atual nas mesmas condições, investigar o efeito da alteração e, após corrigi-la, adicionar um teste de regressão com as mesmas condições.",
      "explanation": "Condições iguais facilitam investigar o efeito da alteração, e o teste de regressão verifica se a mesma falha não voltou a ocorrer."
    },
    {
      "id": "D",
      "text": "Desativar o teste que falhou antes de investigar a causa para que o CI passe.",
      "explanation": "A falha deixaria de ser detectada e não seria possível confirmar o efeito da alteração."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "Um desenvolvedor da API de pedidos alterou o processamento da finalização do pedido. No teste de integração do CI, uma solicitação de pedido que normalmente retorna HTTP 201 retornou HTTP 500. O mesmo teste havia sido bem-sucedido no commit imediatamente anterior. Escolha uma medida inadequada para investigar a causa e evitar que ela se repita.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Orientação da AWS sobre integração contínua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Tratamento das evidências de falha",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
