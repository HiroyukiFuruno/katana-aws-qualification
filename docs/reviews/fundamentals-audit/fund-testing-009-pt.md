## fund-testing-009
- locale: pt
- revision: 4
- correct: A,B
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: fbda9f62569af7ecf69daa08c32da63f428e72a8e17ee225099d6d39560527a4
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Executar os testes de integração obrigatórios no commit candidato que será levado à produção e usar o sucesso deles para decidir o release.",
      "explanation": "Usar o resultado do mesmo commit do candidato à entrega permite confirmar que esse candidato passou na verificação obrigatória."
    },
    {
      "id": "B",
      "text": "Exportar os dados brutos dos resultados dos testes para o Amazon S3, associar o SHA do commit ao ID do build do CodeBuild e mantê-los até a auditoria 90 dias depois.",
      "explanation": "Manter o resultado associado ao build permite rastrear, mesmo após 90 dias, o resultado da verificação da alteração entregue."
    },
    {
      "id": "C",
      "text": "Levar o candidato à produção mesmo que seus testes falhem, desde que o commit imediatamente anterior tenha sido bem-sucedido.",
      "explanation": "O resultado do commit anterior não permite verificar os requisitos do candidato."
    },
    {
      "id": "D",
      "text": "No dia da auditoria, consultar apenas o relatório de testes padrão do CodeBuild.",
      "explanation": "O relatório padrão expira 30 dias após sua criação."
    },
    {
      "id": "E",
      "text": "Salvar os resultados dos testes, mas não associá-los a nenhum commit ou build.",
      "explanation": "Não é possível rastrear a qual candidato o resultado da verificação pertence."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "Um responsável por releases valida no AWS CodeBuild um commit candidato para uso no ambiente de staging. Ele só deve avançar para produção quando os testes de integração obrigatórios forem bem-sucedidos, e um auditor deve conseguir confirmar, 90 dias depois, qual commit passou na verificação. Escolha duas medidas que atendam aos dois requisitos.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Relatórios de testes no AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Evidências para decisões de promoção",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
