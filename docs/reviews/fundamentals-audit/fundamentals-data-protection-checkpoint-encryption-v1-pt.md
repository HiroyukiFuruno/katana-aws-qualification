## fundamentals.data-protection.checkpoint.encryption.v1
- locale: pt
- revision: 3
- correct: A
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: 44da55362cec96662cc56bf755f85fc5d915d55076f608a72fc735d288fa7c0c
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: TLS区間やS3 bucketを変えても転送中と保存時暗号化、指定keyを別々に確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Proteger separadamente os dados em trânsito e em repouso",
  "prompt": "Um desenvolvedor salva no Amazon S3, pela API de pedidos, uma fatura enviada pelo navegador. A organização exige HTTPS entre navegador e API e entre API e S3, além de SSE-KMS com uma chave KMS indicada para objetos no S3. Escolha um método para verificar os dois requisitos.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "encryption",
  "sectionId": "encryption",
  "application": "integrate",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Verificar HTTPS nos dois trechos e SSE-KMS com a chave KMS indicada no objeto do S3.",
      "explanation": "A criptografia dos trechos e o método e a chave do objeto são verificados separadamente."
    },
    {
      "id": "B",
      "text": "Verificar HTTPS entre navegador e API e a chave indicada no objeto do S3.",
      "explanation": "Não verifica HTTPS entre API e S3."
    },
    {
      "id": "C",
      "text": "Verificar HTTPS nos dois trechos e considerar suficiente a criptografia padrão do S3.",
      "explanation": "SSE-S3 não comprova o uso da chave KMS indicada."
    },
    {
      "id": "D",
      "text": "Verificar HTTPS e SSE-KMS, mas não investigar a chave usada.",
      "explanation": "Também é preciso confirmar a chave indicada."
    }
  ],
  "source": {
    "label": "Criptografia padrão do Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "Comunicação e armazenamento são limites distintos.",
    "concept": "Dados em trânsito e em repouso"
  }
}
```
