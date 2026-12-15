## fund-data-106
- locale: ko
- revision: 3
- correct: A,C
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 09389eb724e0a64863968089d5ec23fa3a4b004f29118c5fb6de83cce4409fc3
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html=>https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret ARN/key ARNを変えてもGetSecretValueとkms:Decryptを対象resource限定する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "실행 역할의 IAM 정책에서 대상 KMS 키의 ARN에 대해 kms:Decrypt를 허용한다.",
      "explanation": "시크릿을 가져오는 허용과 별도로 실행 역할이 대상 키로 복호화할 수 있도록 합니다."
    },
    {
      "id": "B",
      "text": "실행 역할의 IAM 정책에서 계정에 있는 모든 KMS 키에 대해 kms:*를 허용한다.",
      "explanation": "필요한 것은 지정한 키를 사용한 복호화입니다. 모든 키와 작업에 대한 허용은 필요한 범위를 초과합니다."
    },
    {
      "id": "C",
      "text": "대상 키 정책에서 계정의 IAM 정책에 의한 사용 허용이 활성화되어 있는지 확인한다.",
      "explanation": "키 정책이 IAM에 의한 허용을 지원하면 실행 역할의 IAM 정책에서 대상 키에 대한 복호화를 허용할 수 있습니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "주문 애플리케이션 담당자는 실행 역할이 AWS Secrets Manager에서 데이터베이스 인증 정보를 가져올 수 있도록 합니다. 시크릿은 같은 계정의 고객 관리형 KMS 키로 암호화되어 있습니다. 시크릿 ARN으로 가져오기를 제한한 상태에서 IAM 정책으로 복호화 권한을 부여할 때 필요한 대응을 2개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS KMS 키 액세스 및 권한",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "최소 권한",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
