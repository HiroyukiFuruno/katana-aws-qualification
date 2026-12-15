## fund-testing-007
- locale: pt
- revision: 2
- correct: B
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: d3e2e27348d9a683a0692a87546442ae7aea8c7eea721ac9691936262dd707b4
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Não implante no próximo ambiente as alterações que não atendam aos testes obrigatórios e aos critérios de aprovação.",
      "explanation": "Essa é a função correta de um quality gate."
    },
    {
      "id": "B",
      "text": "Faça o quality gate passar apenas pelo fato de os testes terem sido executados, independentemente dos resultados.",
      "explanation": "Isso está incorreto. A decisão é baseada nos resultados e nos limites dos testes obrigatórios, não no fato de eles terem sido executados."
    },
    {
      "id": "C",
      "text": "Um quality gate deve incluir a condição de parada em caso de falha e o local onde a trilha de auditoria é armazenada.",
      "explanation": "Esse é o design correto para reproduzir a parada e a investigação."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "O responsável pela versão decide se deve implantar na produção com base nos resultados do ambiente de validação. Selecione uma afirmação incorreta sobre quality gates.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Definição de quality gates",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
