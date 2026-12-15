## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: c85c471acb8efebdc4e3257f5750c58c4926604d289831dbd6bfd87ef96adbde
- question SHA: b8df849eb3005d2653c79a24097efbf08d88b3b818df43c8f598beda00a6feff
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
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Definir entradas, premissas e valores esperados para possibilitar a reprodução",
  "prompt": "Um desenvolvedor testa por regressão um cálculo em que a taxa de imposto muda com base na data de vigência. Selecione duas combinações que aumentem a reprodutibilidade.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Fixar a data de vigência, a taxa de imposto, o valor e o resultado esperado",
      "explanation": "É possível executar novamente nas mesmas condições."
    },
    {
      "id": "B",
      "text": "Fixar a tabela de correspondência entre a taxa de imposto e o resultado esperado para cada data e horário",
      "explanation": "É possível reproduzir ramificações dependentes do horário."
    },
    {
      "id": "C",
      "text": "Gerar o resultado esperado a partir do resultado da execução",
      "explanation": "Não é possível detectar erros."
    },
    {
      "id": "D",
      "text": "Não salvar as entradas e os resultados esperados quando ocorrer uma falha",
      "explanation": "As informações necessárias para a reprodução são perdidas."
    }
  ],
  "source": {
    "label": "Orientação da AWS sobre integração contínua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "É possível executar novamente nas mesmas condições. É possível reproduzir ramificações dependentes do horário.",
    "concept": "Entradas reproduzíveis"
  }
}
```
