## fund-testing-012
- locale: pt
- revision: 4
- correct: B,C
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: 996304d9424c06181c52b47c5f028b03774a80e1ece61fe2b3710992634b0cfe
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Separe os ambientes de teste e, mesmo compartilhando um banco de dados externo, use registros diferentes para cada teste.",
      "explanation": "Mesmo com ambientes de teste separados, os testes podem modificar as mesmas linhas quando usam o mesmo banco de dados externo. Separar os dados usados por cada teste evita interferências."
    },
    {
      "id": "B",
      "text": "Compartilhe o mesmo registro de endereço de entrega entre todos os testes e confie na ordem de execução.",
      "explanation": "Isso prejudica a reprodutibilidade. Quando testes diferentes modificam os mesmos dados, podem ocorrer aprovações ou falhas acidentais."
    },
    {
      "id": "C",
      "text": "Omita a limpeza após uma falha e deixe dados intermediários para a próxima execução.",
      "explanation": "Isso prejudica a reprodutibilidade. Os dados restantes alteram as condições da próxima execução."
    },
    {
      "id": "D",
      "text": "Inclua preparação, execução, limpeza e relatório de resultados no procedimento de teste.",
      "explanation": "Este é o design correto para executar novamente as mesmas condições e preservar as evidências dos resultados."
    },
    {
      "id": "E",
      "text": "Salve as entradas, o ambiente de teste e os logs das falhas e use-os para investigar a causa.",
      "explanation": "Esta é a resposta correta para preservar as condições de reprodução e usá-las na investigação seguinte e nos testes de regressão."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "Um responsável pela qualidade executa em paralelo testes de integração e testes E2E que gravam no mesmo banco de dados, projetando-os para que cada teste possa ser reproduzido individualmente quando falhar. Para esse requisito, selecione duas ações incorretas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Execução de testes paralelos no AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "Gerenciamento de efeitos colaterais de IT/E2E",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
