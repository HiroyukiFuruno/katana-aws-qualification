## fund-data-107
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: ffca18cde53a3d1219655fdb4f85aaa28d07d71f789dbe4e8b7861e67418a8f6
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
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Salvar a notificação de sucesso e encerrar.",
      "explanation": "A criação bem-sucedida, por si só, não demonstra a usabilidade."
    },
    {
      "id": "B",
      "text": "Restaurar incondicionalmente, sobrescrevendo o banco de dados de produção.",
      "explanation": "Este não é um procedimento de teste seguro."
    },
    {
      "id": "C",
      "text": "Restaurar em um destino isolado e verificar a integridade e a conectividade da aplicação.",
      "explanation": "É possível verificar isso por meio de uma restauração real e de uma verificação de usabilidade."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "O trabalho do AWS Backup foi concluído com sucesso. Selecione duas próximas etapas incorretas para verificar a capacidade de recuperação.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Teste de restauração do AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Teste de restauração",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
