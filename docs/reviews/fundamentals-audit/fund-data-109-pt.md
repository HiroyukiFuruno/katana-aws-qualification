## fund-data-109
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: dbe7546c42af796cf052bcef1044875385c2e60b30392cf9dc83ae56c6a075b0
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Medir desde o momento suposto da falha até ser possível aceitar pedidos após a troca para o destino restaurado.",
      "explanation": "O tempo inclui restauração, troca de conexão e teste do serviço."
    },
    {
      "id": "B",
      "text": "Conectar a aplicação ao destino restaurado e verificar um pedido de teste e a consulta dos pedidos existentes.",
      "explanation": "Verifica as operações necessárias aos usuários pela aplicação."
    },
    {
      "id": "C",
      "text": "Concluir que o serviço foi recuperado se o trabalho de restauração terminar com sucesso.",
      "explanation": "O trabalho não confirma a conexão da aplicação nem o processamento de pedidos."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "Uma equipe simula a falha do banco de dados de pedidos. Restaura um backup em outro banco e verifica se o serviço pode voltar em até 30 minutos após a falha. Escolha duas verificações necessárias.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Teste de restauração do AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Backup e restauração",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
