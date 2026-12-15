## fund-data-102
- locale: pt
- revision: 2
- correct: A
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: 544a769c3af38f37614de0ca2ecc7ab53475dd2adb65a63129c67a67ec49a751
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: keyを別CMKへ変えてもSSE-KMS指定keyと実行roleのkms:Decryptを別確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Se você confirmar que HTTPS está sendo usado, poderá concluir que a fatura foi armazenada com a chave do KMS especificada.",
      "explanation": "HTTPS protege as comunicações. É necessário verificar separadamente o método de criptografia e a chave do objeto armazenado no S3."
    },
    {
      "id": "B",
      "text": "Verificar se o método de criptografia da fatura armazenada é SSE-KMS e se a chave é a especificada pela organização.",
      "explanation": "Isso permite verificar se o objeto armazenado atende aos requisitos de proteção de dados."
    },
    {
      "id": "C",
      "text": "Verificar se a função de execução usada pelo aplicativo para gravar tem permissão para usar a chave do KMS de destino.",
      "explanation": "Além das permissões que permitem gravações no S3, verifique as permissões de uso da chave exigidas pelo SSE-KMS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Um administrador da Web armazena no S3 as faturas recebidas por HTTPS. A organização exige que as faturas armazenadas usem uma chave do KMS especificada. Selecione o único julgamento incorreto ao verificar esse requisito.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "Proteção em repouso",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
