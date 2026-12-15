## fund-testing-010
- locale: pt
- revision: 2
- correct: C
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: c4781bed0d22b02fd6e607ca2df14c93ccad4c436583fc3b25fe35ef53fcbc77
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
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Não salvar o log da falha e apenas executar todos os testes novamente para descobrir a causa.",
      "explanation": "Sem logs ou condições de reprodução, fica mais difícil identificar a causa."
    },
    {
      "id": "B",
      "text": "Garantir que, mesmo se o defeito da mesma entrada voltar a ocorrer, ele possa ser detectado apenas pela memória manual.",
      "explanation": "A detecção da recorrência não pode depender da memória humana."
    },
    {
      "id": "C",
      "text": "Adicionar aos testes obrigatórios da CI a entrada e o valor esperado que confirmaram a correção, detectando automaticamente a recorrência nas mesmas condições.",
      "explanation": "Ao adicionar a entrada que reproduziu a falha aos testes executados a cada alteração, é possível encontrar o defeito quando ele retornar."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "Um desenvolvedor corrigiu um defeito que gerava um valor de cobrança incorreto para determinada entrada. Selecione um objetivo de manter a menor entrada que falhou e o valor esperado como teste de regressão.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Relatórios de teste no AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Objetivo dos testes de regressão",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
