## fund-data-106
- locale: pt
- revision: 3
- correct: A,C
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: 12a2674f6e3bf9f843bd7bce13890bd678162d2daf081812785aaac58313bb67
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html=>https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret ARN/key ARNを変えてもGetSecretValueとkms:Decryptを対象resource限定する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Permitir kms:Decrypt na política IAM da função para o ARN da chave KMS de destino.",
      "explanation": "Além de ler o segredo, a função precisa descriptografar com a chave."
    },
    {
      "id": "B",
      "text": "Permitir kms:* para todas as chaves KMS da conta.",
      "explanation": "Isso excede a necessidade de descriptografar com uma única chave."
    },
    {
      "id": "C",
      "text": "Verificar se a política da chave habilita o uso da chave por políticas IAM da conta.",
      "explanation": "Assim a política IAM da função pode permitir a descriptografia."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "Uma aplicação deve obter credenciais de banco no AWS Secrets Manager. O segredo usa uma chave KMS gerenciada pelo cliente na mesma conta. O acesso é limitado ao ARN do segredo. Escolha duas medidas necessárias para a descriptografia por IAM.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "Acesso e permissões de chaves do AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "Privilégio mínimo",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
