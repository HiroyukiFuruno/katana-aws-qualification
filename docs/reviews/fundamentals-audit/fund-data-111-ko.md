## fund-data-111
- locale: ko
- revision: 3
- correct: A
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 167905b6655394cdd2688402d35455b980dfbc066d67cc015fc74f724e0eac70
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "대상으로 secret-a의 ARN을 지정하고 secretsmanager:GetSecretValue를 허용한다.",
      "explanation": "필요한 시크릿과 값을 가져오는 작업으로 허용 범위를 제한할 수 있습니다."
    },
    {
      "id": "B",
      "text": "계정 내 모든 시크릿에 대해 secretsmanager:GetSecretValue를 허용한다.",
      "explanation": "가져오기 작업은 맞지만 secret-a 이외의 시크릿에도 액세스할 수 있으므로 범위가 너무 넓습니다."
    },
    {
      "id": "C",
      "text": "대상으로 secret-a의 ARN을 지정하고 secretsmanager:DescribeSecret만 허용한다.",
      "explanation": "DescribeSecret으로 얻을 수 있는 것은 시크릿 메타데이터입니다. 값을 가져오려면 GetSecretValue 허용이 필요합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "주문 애플리케이션 개발 담당자는 실행 역할에 AWS Secrets Manager 권한을 부여합니다. 애플리케이션이 Secrets Manager에서 수행하는 작업은 시크릿 secret-a의 값 가져오기뿐입니다. IAM 정책에 부여할 권한으로 가장 적절한 것을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager 비밀 정보 가져오기",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "비밀 정보 가져오기 권한",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
