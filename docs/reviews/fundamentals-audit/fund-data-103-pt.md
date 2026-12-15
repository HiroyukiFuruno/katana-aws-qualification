## fund-data-103
- locale: pt
- revision: 3
- correct: A,C
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: eb0f3397f4e44e915150d1c14ae9f6703f9cca87d13712ebb8875f4bb267b290
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS URL: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- display sources: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS reachability: original URL resolves via PR304 global/locale alias; supplemental URLs HTTP 200; redirect:error verified
- display resolver: original URL is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, while non-ja resolver displays https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html; supplemental IAM/S3 sources are recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。元source provenanceを保持し、ja表示先・非jaの英語encryption-best-practices表示先・IAM/S3補助URLの実表示先を区別して確認。直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: browser/API/S3の経路を変えても各TLS区間とSSE-KMS/key指定を別々に確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verificar TLS entre navegador e API e entre API e S3.",
      "explanation": "Verifica os dois trechos da transmissão."
    },
    {
      "id": "B",
      "text": "Deduzir o uso de TLS apenas pelo sucesso da escrita da API no S3.",
      "explanation": "O sucesso não mostra o método de criptografia."
    },
    {
      "id": "C",
      "text": "Verificar que o objeto usa SSE-KMS e a chave KMS indicada.",
      "explanation": "O método e a chave aplicados ao objeto devem ser verificados."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "A equipe de segurança verifica a proteção de um endereço enviado do navegador à API e da API ao S3. São exigidas criptografia em trânsito e uma chave KMS indicada no S3. Escolha duas verificações.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "Proteção de dados da AWS",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Organização dos limites de proteção",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
