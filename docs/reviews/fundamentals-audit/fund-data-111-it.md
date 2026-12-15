## fund-data-111
- locale: it
- revision: 3
- correct: A
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 3fe9ec2681a34a79b9ec672842af03b7903ddcabc0073b6b0975114ae02623df
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret名を変えてもGetSecretValueを対象ARNへ限定し全secret許可を避ける。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Consentire secretsmanager:GetSecretValue per l'ARN di secret-a.",
      "explanation": "Secret e azione sono limitati al necessario."
    },
    {
      "id": "B",
      "text": "Consentire secretsmanager:GetSecretValue per tutti i secret dell'account.",
      "explanation": "L'azione è corretta ma l'ambito è troppo ampio."
    },
    {
      "id": "C",
      "text": "Consentire solo secretsmanager:DescribeSecret per l'ARN di secret-a.",
      "explanation": "DescribeSecret restituisce metadati; per il valore serve GetSecretValue."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "Un'applicazione recupera solo il valore del secret secret-a in Secrets Manager. Quale autorizzazione IAM è più adatta al suo ruolo di esecuzione?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Recupero dei segreti di AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "Autorizzazioni per il recupero dei segreti",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
