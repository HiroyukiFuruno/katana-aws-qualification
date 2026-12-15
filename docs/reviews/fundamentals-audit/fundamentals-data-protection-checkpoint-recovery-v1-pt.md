## fundamentals.data-protection.checkpoint.recovery.v1
- locale: pt
- revision: 2
- correct: B
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: bd96ee3518748d4139b4f2827d9f071dbf8433c1edbc93280ce58675888d0a95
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verificar separadamente o sucesso do backup e a capacidade de restauração",
  "prompt": "Um administrador de banco de dados confirmou que a criação do backup foi bem-sucedida. Ainda não foi verificado se o processamento de pedidos pode ser retomado dentro do objetivo de tempo de recuperação (RTO). Escolha uma verificação para realizar em seguida.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Usar a notificação de sucesso como trilha de auditoria e encerrar.",
      "explanation": "Isso não demonstra a capacidade de restauração."
    },
    {
      "id": "B",
      "text": "Restaurar para um destino isolado e registrar o tempo decorrido, a integridade e a conectividade da aplicação.",
      "explanation": "Isso permite comparar o objetivo com o resultado medido."
    },
    {
      "id": "C",
      "text": "Excluir os dados de produção e tentar uma restauração.",
      "explanation": "Esse não é um teste seguro."
    },
    {
      "id": "D",
      "text": "Alterar o RTO para corresponder ao resultado medido.",
      "explanation": "A medição deve ser feita primeiro."
    }
  ],
  "source": {
    "label": "Testes de restauração do AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "Isso permite comparar o objetivo com o resultado medido.",
    "concept": "Verificação da restauração"
  }
}
```
