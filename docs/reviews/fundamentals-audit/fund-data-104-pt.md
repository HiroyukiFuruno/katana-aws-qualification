## fund-data-104
- locale: pt
- revision: 3
- correct: B,C
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: e1ef340cb344ebef1fcbb2e4b604eb55e75d11df00534fcf439f516b675b87a4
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: roleを別主体へ変えてもS3 read、KMS decrypt、trust policyを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verificar se a função pode ler o objeto e descriptografar com a chave KMS.",
      "explanation": "Obter e descriptografar o objeto são operações separadas."
    },
    {
      "id": "B",
      "text": "Se a chave for encontrada pelo nome, concluir que a descriptografia está permitida sem verificar a permissão.",
      "explanation": "Identificar a chave não prova que a função tenha kms:Decrypt."
    },
    {
      "id": "C",
      "text": "Verificar apenas a política de confiança e considerar a leitura S3 permitida se a função puder ser assumida.",
      "explanation": "A política de confiança controla a assunção; permissões S3 e KMS devem ser verificadas separadamente."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "A API recebe AccessDenied ao ler, com sua função de execução, um objeto S3 criptografado com SSE-KMS. A API já assumiu a função. Quais duas afirmações estão erradas para investigar ou corrigir?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Políticas de chaves do AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Permissões de acesso do KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
