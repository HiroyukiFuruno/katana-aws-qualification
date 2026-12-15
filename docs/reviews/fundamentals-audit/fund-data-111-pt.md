## fund-data-111
- locale: pt
- revision: 3
- correct: A
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: ab2329b288289cb26eb98fdbd3f92b45f599c427127f8141715d97313b021cb7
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Permitir secretsmanager:GetSecretValue para o ARN de secret-a.",
      "explanation": "Limita segredo e ação ao necessário."
    },
    {
      "id": "B",
      "text": "Permitir secretsmanager:GetSecretValue para todos os segredos da conta.",
      "explanation": "A ação é correta, mas o escopo é amplo demais."
    },
    {
      "id": "C",
      "text": "Permitir somente secretsmanager:DescribeSecret para o ARN de secret-a.",
      "explanation": "DescribeSecret fornece metadados; para o valor é necessário GetSecretValue."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "Uma aplicação obtém apenas o valor do segredo secret-a no Secrets Manager. Qual permissão IAM é mais adequada para sua função de execução?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Recuperação de segredos do AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "Permissões para recuperar segredos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
