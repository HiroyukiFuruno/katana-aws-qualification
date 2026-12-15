## fund-data-105
- locale: ko
- revision: 4
- correct: A
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 4b3cfe0ba8e5ed88e7bde41e60f43304b43654c6ece38dbf54e563127e726e76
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "실행 역할의 IAM 정책에서 허용했으므로 현재 설정으로 대상 키를 사용해 복호화할 수 있다.",
      "explanation": "대상 키 정책은 IAM을 사용한 허용을 활성화하지 않았고 직접 허용도 그랜트도 없습니다. IAM 정책의 허용만으로는 복호화할 수 없습니다."
    },
    {
      "id": "B",
      "text": "허용을 IAM 정책으로 관리하는 경우 대상 키 정책에서 계정의 IAM 정책을 사용한 허용을 활성화한다.",
      "explanation": "키 정책이 해당 계정의 IAM 정책에 의한 허용을 인정해야 역할의 IAM 정책으로 대상 키에 대한 허용을 사용할 수 있습니다."
    },
    {
      "id": "C",
      "text": "키 정책이 IAM에 의한 허용을 활성화하고 실행 역할에 대상 키의 kms:Decrypt가 허용되며 명시적 거부도 없다면 그랜트를 발행하지 않고 복호화할 수 있다.",
      "explanation": "동일 계정에서 대상 키에 대한 작업을 IAM으로 허용하는 방법이 성립하고 다른 정책에서 거부하지 않는다면 그랜트를 추가할 필요가 없습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "주문 처리 운영 담당자는 실행 역할의 IAM 정책에서 동일한 AWS 계정의 고객 관리형 KMS 키에 대한 kms:Decrypt를 허용했습니다. 대상 키 정책은 IAM 정책에 의한 허용을 활성화하지 않았고, 실행 역할을 직접 허용하는 설정도 그랜트도 없습니다. 이 상태에 대해 잘못된 설명을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS 키 정책",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS 권한 부여",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
