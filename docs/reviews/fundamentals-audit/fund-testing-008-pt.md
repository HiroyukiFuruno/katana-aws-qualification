## fund-testing-008
- locale: pt
- revision: 2
- correct: B,D
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: ef3a026b34dc9cf7b01e9313e2fe6c690469b115eb62017638fe5c4e4635adfc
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Reprovar o quality gate, interromper a implantação para o próximo ambiente e salvar o relatório do CodeBuild.",
      "explanation": "Quando as verificações obrigatórias falham ou os limites não são atingidos, a resposta correta é interromper as etapas seguintes e preservar as evidências."
    },
    {
      "id": "B",
      "text": "Reduzir o limite de cobertura somente desta vez para cumprir o cronograma do lançamento.",
      "explanation": "Isso está incorreto. Reduzir o padrão para se ajustar ao resultado elimina o propósito do quality gate."
    },
    {
      "id": "C",
      "text": "Examinar os relatórios de teste especificados em reports no arquivo buildspec do CodeBuild e confirmar o commit de destino e o ambiente de execução.",
      "explanation": "Associar os relatórios às condições de execução permite investigar as taxas de falha e as tendências das causas."
    },
    {
      "id": "D",
      "text": "Excluir o relatório reprovado e usar apenas uma nova execução como evidência de sucesso.",
      "explanation": "Isso está incorreto. Excluir o relatório de falha elimina a base para investigar a causa e validar a nova execução."
    },
    {
      "id": "E",
      "text": "Depois de corrigir a causa, executar novamente sob as mesmas condições obrigatórias.",
      "explanation": "Manter as condições definidas torna a decisão reproduzível."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "Um responsável pelo lançamento detectou no CodeBuild uma falha em um teste de integração obrigatório e cobertura insuficiente. Selecione duas ações incorretas antes da implantação em produção.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Relatórios de teste no AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Operação de relatórios do CodeBuild",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
