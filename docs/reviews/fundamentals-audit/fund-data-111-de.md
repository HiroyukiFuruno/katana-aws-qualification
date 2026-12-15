## fund-data-111
- locale: de
- revision: 3
- correct: A
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: c396db4a5d74303949d64987c3a2eaf25e8e46539e9a536789f733b5a9163cae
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "secretsmanager:GetSecretValue für die ARN von secret-a erlauben.",
      "explanation": "Secret und erforderliche Abrufaktion werden auf den notwendigen Umfang beschränkt."
    },
    {
      "id": "B",
      "text": "secretsmanager:GetSecretValue für alle Secrets des Kontos erlauben.",
      "explanation": "Die Aktion ist richtig, aber der Zugriff auf andere Secrets ist zu weit gefasst."
    },
    {
      "id": "C",
      "text": "Nur secretsmanager:DescribeSecret für die ARN von secret-a erlauben.",
      "explanation": "DescribeSecret liefert Metadaten; zum Abrufen des Werts ist GetSecretValue erforderlich."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "Ein Entwickler weist der Ausführungsrolle einer Bestellanwendung AWS-Secrets-Manager-Berechtigungen zu. Die Anwendung ruft aus Secrets Manager nur den Wert des Secrets secret-a ab. Welche IAM-Berechtigung ist am geeignetsten?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Abrufen von Secrets in AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "Berechtigungen zum Abrufen von Secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
