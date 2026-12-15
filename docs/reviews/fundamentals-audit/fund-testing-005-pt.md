## fund-testing-005
- locale: pt
- revision: 2
- correct: B
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: f6ee3a50445cdf70db253a960c772ba66df986f1926cd455b2264e429b3f1997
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
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Salve o valor com imposto após a execução como o valor esperado para a próxima execução.",
      "explanation": "Se o valor esperado for criado a partir do resultado real, não será possível detectar falhas no cálculo."
    },
    {
      "id": "B",
      "text": "Fixe, com base na especificação, a data e a hora de aplicação, a taxa de imposto, o valor sem imposto e o valor esperado com imposto.",
      "explanation": "Fixar antecipadamente as entradas que incluem o horário e o valor esperado permite executar novamente o teste sob as mesmas condições."
    },
    {
      "id": "C",
      "text": "Integre o caso do horário-limite aos valores normais e verifique apenas um caso.",
      "explanation": "O limite em que a taxa de imposto muda deve ser verificado como um caso separado."
    },
    {
      "id": "D",
      "text": "Não registre a entrada nem o resultado real quando ocorrer uma falha; atualize apenas o horário e execute novamente.",
      "explanation": "Isso elimina as evidências necessárias para reproduzir as condições e investigar a causa."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "Um desenvolvedor valida cálculos de pedidos que incluem a data e a hora em que a taxa de imposto muda. Selecione uma forma correta de tornar o teste reproduzível.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Orientação da AWS sobre integração contínua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Teste de alteração da taxa de imposto",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
