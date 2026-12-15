## fund-data-105
- locale: pt
- revision: 4
- correct: A
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: 79827bbcf5a52d476a8067ee799175cbe43339d24912108844582c84600effe0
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
- condition-change: 条件変更: IAM allowを追加してもkey policyが委任しなければDecrypt不可というKMS評価境界は維持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Como a política IAM permite, a função pode descriptografar com a chave na configuração atual.",
      "explanation": "A política da chave não habilita IAM e não há permissão direta nem concessão; IAM sozinho não basta."
    },
    {
      "id": "B",
      "text": "Para administrar a permissão com IAM, a política da chave deve habilitar as políticas IAM da conta.",
      "explanation": "Só então a política IAM da função pode conceder o uso da chave."
    },
    {
      "id": "C",
      "text": "Se a política da chave habilitar IAM, a função tiver kms:Decrypt e não houver negação explícita, não será necessária uma concessão.",
      "explanation": "O caminho baseado em IAM pode funcionar sem concessão adicional."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "A política IAM da função de execução permite kms:Decrypt para uma chave KMS gerenciada pelo cliente na mesma conta. A política da chave não habilita permissões IAM, não permite diretamente a função e não existe concessão. Qual afirmação está errada?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Políticas de chaves do AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Autorização do KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
