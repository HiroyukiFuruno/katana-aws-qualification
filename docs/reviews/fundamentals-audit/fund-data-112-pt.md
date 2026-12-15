## fund-data-112
- locale: pt
- revision: 2
- correct: B,C
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: cbfe563a52d21c35211df604cbb8fd4d33a746d9f052d3606a94b35f646281ac
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verificar se o aplicativo consegue se conectar usando o novo valor",
      "explanation": "É possível validar o consumidor após a atualização."
    },
    {
      "id": "B",
      "text": "Exibir o valor antigo em um log de incidentes para comparação",
      "explanation": "O valor antigo também é um segredo e não deve ser exibido."
    },
    {
      "id": "C",
      "text": "Alterar a função de execução para uma função de administrador",
      "explanation": "Permissões excessivas são desnecessárias."
    },
    {
      "id": "D",
      "text": "Verificar se o valor não aparece nos logs nem nas respostas de erro",
      "explanation": "Isso evita vazamentos pelos caminhos de exibição."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "A pessoa responsável pelo aplicativo de pedidos verifica seu comportamento depois de alternar as credenciais do banco de dados no AWS Secrets Manager. Selecione dois métodos incorretos de verificação.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Agendamentos de rotação do AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "Rotação de segredos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
