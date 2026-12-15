## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: pt
- revision: 2
- correct: B
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: a1698b86b74ae9225ea00258c70782bcba61512be2561f1119b462cb508331c1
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Reproduzir falhas para detectar o mesmo defeito",
  "prompt": "Um desenvolvedor confirmou em produção um defeito que calcula incorretamente o valor da cobrança em um valor-limite de entrada. Após a correção, selecione um procedimento para detectar a recorrência do mesmo defeito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Excluir os logs e reescrever todo o código",
      "explanation": "Isso elimina as evidências e a verificabilidade."
    },
    {
      "id": "B",
      "text": "Fixar a entrada mínima e adicionar um teste de regressão após corrigir a causa",
      "explanation": "É possível detectar a recorrência na ordem de reproduzir, corrigir e então fixar com um teste de regressão."
    },
    {
      "id": "C",
      "text": "Informar que foi corrigido sem adicionar um teste",
      "explanation": "Não é possível detectar a recorrência nas mesmas condições."
    },
    {
      "id": "D",
      "text": "Transformar todos os limites externos em simulações",
      "explanation": "Isso oculta problemas reais de integração."
    }
  ],
  "source": {
    "label": "Orientação da AWS sobre integração contínua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "É possível detectar a recorrência na ordem de reproduzir, corrigir e então fixar com um teste de regressão.",
    "concept": "Ordem para evitar regressões"
  }
}
```
