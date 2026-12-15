## fund-data-104
- locale: ko
- revision: 3
- correct: B,C
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 63248e997923924db51bcfc0e2914285038090ebd431161bae25efd2171e0160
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "실행 역할에 대상 객체 읽기와 대상 KMS 키를 사용한 복호화가 각각 허용되어 있는지 조사한다.",
      "explanation": "객체 가져오기와 복호화는 별도의 작업입니다. 각각의 허용이나 거부를 확인하여 어디에서 실패했는지 범위를 좁힙니다."
    },
    {
      "id": "B",
      "text": "KMS 키를 이름으로 검색할 수 있으면 복호화가 허용되었다고 판단하고 복호화 권한은 조사하지 않는다.",
      "explanation": "키를 식별할 수 있다는 사실만으로 역할에 kms:Decrypt가 허용되었다고 판단할 수 없습니다."
    },
    {
      "id": "C",
      "text": "실행 역할의 신뢰 정책만 확인하고 API가 역할을 수임할 수 있으면 S3 읽기도 허용되었다고 판단한다.",
      "explanation": "신뢰 정책은 역할을 수임할 수 있는 주체를 정합니다. 역할을 수임할 수 있어도 S3 읽기와 KMS 복호화에 필요한 허용은 별도로 확인해야 합니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "주문 API 운영 담당자는 API의 실행 역할로 SSE-KMS로 암호화된 S3 객체를 읽을 때 AccessDenied가 반환되는 것을 확인했습니다. API는 이미 실행 역할을 수임하고 있습니다. 이 읽기 실패의 조사나 대응으로 잘못된 것을 2개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS 키 정책",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS 사용 권한",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
