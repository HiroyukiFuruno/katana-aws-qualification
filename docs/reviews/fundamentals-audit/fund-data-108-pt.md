## fund-data-108
- locale: pt
- revision: 2
- correct: B
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: 4e8e25ecff6a168819fbc8f1b9af5a97409fca4b258f01e5b3285ca83dcf550b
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
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Medir o tempo de recuperação e compará-lo com o RTO",
      "explanation": "Isso permite medir o tempo necessário na prática."
    },
    {
      "id": "B",
      "text": "Não verificar o número de pedidos após a restauração",
      "explanation": "Isso impossibilita determinar a consistência."
    },
    {
      "id": "C",
      "text": "Verificar o ponto de recuperação e compará-lo com o RPO",
      "explanation": "Isso confirma até onde a recuperação chegou."
    },
    {
      "id": "D",
      "text": "Definir um destino de restauração isolado e testá-lo",
      "explanation": "Primeiro, preparar um destino de restauração que não afete a produção."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "A equipe de operações do serviço de pedidos verifica se consegue restaurar os dados de pedidos a partir de um backup do banco de dados em preparação para uma falha. Há objetivos para o tempo de recuperação e para a quantidade de dados que pode ser perdida. Selecione um procedimento incorreto para a verificação.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Teste de restauração do AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Objetivos de recuperação",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
