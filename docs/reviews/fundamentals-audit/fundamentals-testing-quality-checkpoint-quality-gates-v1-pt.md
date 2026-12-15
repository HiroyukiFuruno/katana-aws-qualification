## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: pt
- revision: 3
- correct: A,C
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: 2b7269d165acca50cd0c7323211c46b4d2fa261a422df974ec0128c1fc37b8f0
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Usar os resultados dos testes como condições para avançar para a próxima etapa",
  "prompt": "Um responsável por lançamentos decide se deve fazer a implantação em produção usando gates de qualidade que incluem verificações de tipo e testes de integração obrigatórios. Selecione duas condições de parada.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Um teste de integração obrigatório falha",
      "explanation": "A falha de uma verificação obrigatória é uma condição de parada."
    },
    {
      "id": "B",
      "text": "A redação de uma descrição opcional é ligeiramente diferente",
      "explanation": "Essa não é uma condição obrigatória explicitamente definida."
    },
    {
      "id": "C",
      "text": "Uma verificação de tipo obrigatória falha e o relatório é salvo",
      "explanation": "Pare após confirmar a falha e as evidências."
    },
    {
      "id": "D",
      "text": "Omitir a identificação do artefato porque todos os testes foram aprovados",
      "explanation": "O sucesso dos testes e a identidade do artefato são condições distintas."
    }
  ],
  "source": {
    "label": "Relatórios de testes no AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "A falha de uma verificação obrigatória é uma condição de parada. Pare após confirmar a falha e as evidências.",
    "concept": "Gates de qualidade obrigatórios"
  }
}
```
