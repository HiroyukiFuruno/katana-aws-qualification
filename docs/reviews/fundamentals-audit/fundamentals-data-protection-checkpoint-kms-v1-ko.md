## fundamentals.data-protection.checkpoint.kms.v1
- locale: ko
- revision: 3
- correct: C
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: da5a7dc7e45fb2c4cb374ec63dc54ee40a95a9fbc94f14af5ab4ca42fafdc55d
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: principalやobjectを変えてもs3:GetObject、kms:Decrypt、key policy/IAM/grantを分離する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "KMS 키와 사용 권한을 구분하여 확인하기",
  "prompt": "운영 담당자는 청구서 애플리케이션의 실행 역할이 동일한 AWS 계정에 있는 SSE-KMS로 암호화된 Amazon S3 객체를 읽지 못하는 원인을 조사하고 있습니다. S3 읽기와 AWS KMS 복호화 중 어느 쪽의 권한이 부족한지 구분하려면 무엇을 확인해야 합니까? 하나 선택하십시오.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "kms",
  "sectionId": "kms",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "애플리케이션이 사용하는 KMS 키의 ARN을 확인하고, 키를 식별할 수 있으면 복호화도 허용되었다고 판단한다.",
      "explanation": "ARN은 키의 식별자입니다. ARN을 알고 있어도 실행 역할에 복호화가 허용되는 것은 아닙니다."
    },
    {
      "id": "B",
      "text": "S3 버킷에서 실행 역할에 읽기를 허용하면 AWS KMS 복호화 권한도 부여되었다고 판단한다.",
      "explanation": "S3의 읽기 허용과 KMS 키의 복호화 허용은 별개입니다. 버킷에서 읽기를 허용해도 KMS 권한은 부여되지 않습니다."
    },
    {
      "id": "C",
      "text": "실행 역할이 대상 객체에 대해 s3:GetObject를 실행할 수 있는지와 대상 키에 대해 kms:Decrypt를 실행할 수 있는지를 별도로 확인한다.",
      "explanation": "S3의 허용과 거부를 확인하고, KMS에서는 키 정책에 의한 직접 허용, IAM에 위임한 허용, 그랜트 등 구성에서 사용하는 경로를 확인합니다."
    },
    {
      "id": "D",
      "text": "AWS KMS에서 복호화가 허용되어 있으면 S3 측 객체 읽기 권한은 확인하지 않는다.",
      "explanation": "복호화가 허용되어 있어도 대상 객체를 S3에서 가져올 권한이 없으면 읽을 수 없습니다."
    }
  ],
  "source": {
    "label": "AWS KMS 키 정책",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "데이터와 키의 권한 부여 경계를 확인할 수 있습니다.",
    "concept": "KMS 권한"
  }
}
```
