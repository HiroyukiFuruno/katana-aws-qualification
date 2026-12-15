## fundamentals.data-protection.checkpoint.kms.v1
- locale: pt
- revision: 3
- correct: C
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: c48329b173eeb9aa41da2f64a1444dd98752b7fe88cabe08b701ebb5ff7d8fd9
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html=>https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: principalやobjectを変えてもs3:GetObject、kms:Decrypt、key policy/IAM/grantを分離する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verificar separadamente a chave do KMS e as permissões de acesso",
  "prompt": "Um operador investiga por que a função de execução de uma aplicação de faturas não consegue ler um objeto do Amazon S3 criptografado com SSE-KMS na mesma conta AWS. O que deve verificar para distinguir falta de leitura no S3 de falta de descriptografia no KMS?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "kms",
  "sectionId": "kms",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Verificar o ARN da chave KMS e concluir que conhecê-lo permite descriptografar.",
      "explanation": "O ARN identifica a chave, mas não concede permissão de descriptografia."
    },
    {
      "id": "B",
      "text": "Se a função puder ler o bucket S3, concluir que também pode descriptografar com o KMS.",
      "explanation": "As permissões de leitura do S3 e de descriptografia do KMS são distintas."
    },
    {
      "id": "C",
      "text": "Verificar separadamente se a função pode executar s3:GetObject no objeto e kms:Decrypt com a chave indicada.",
      "explanation": "Verifique o caminho de autorização do KMS usado, como política da chave, delegação IAM ou concessão."
    },
    {
      "id": "D",
      "text": "Se o KMS permitir descriptografia, não verificar a leitura do objeto.",
      "explanation": "Sem acesso ao S3, o objeto não pode ser obtido."
    }
  ],
  "source": {
    "label": "Políticas de chaves do AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "Isso permite verificar os limites de autorização dos dados e da chave.",
    "concept": "Permissões do KMS"
  }
}
```
