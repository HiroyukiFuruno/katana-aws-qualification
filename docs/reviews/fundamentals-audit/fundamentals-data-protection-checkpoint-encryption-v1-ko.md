## fundamentals.data-protection.checkpoint.encryption.v1
- locale: ko
- revision: 3
- correct: A
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 56445c1b6a549cfc5ee917cd5063c620f1e0f723db5e4635db903670740ae8b3
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: TLS区間やS3 bucketを変えても転送中と保存時暗号化、指定keyを別々に確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "전송 중 데이터와 저장 데이터를 구분하여 보호하기",
  "prompt": "주문 시스템의 개발 담당자는 사용자가 브라우저에서 주문 API로 전송한 청구서를 주문 API에서 Amazon S3로 저장합니다. 조직은 브라우저에서 API까지와 API에서 S3까지의 두 구간 모두에 HTTPS를 요구하며, S3에 저장하는 객체에는 지정된 KMS 키를 사용하는 SSE-KMS를 요구합니다. 두 요구 사항을 확인하는 방법을 하나 선택하십시오.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "encryption",
  "sectionId": "encryption",
  "application": "integrate",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "두 구간에서 실제로 HTTPS를 사용했는지 확인하고, S3 객체에 SSE-KMS와 지정된 KMS 키가 적용되었는지 확인한다.",
      "explanation": "전송 중 암호화는 두 구간에서, 저장 시 암호화는 S3 객체의 방식과 키로 확인합니다."
    },
    {
      "id": "B",
      "text": "브라우저에서 주문 API까지의 HTTPS와 S3 객체에 지정된 KMS 키가 적용되었는지 확인한다.",
      "explanation": "주문 API에서 S3까지의 통신이 HTTPS인지 확인하지 않았습니다. S3에 암호화하여 저장한다고 해서 그 이전의 통신까지 암호화되는 것은 아닙니다."
    },
    {
      "id": "C",
      "text": "두 구간의 HTTPS를 확인하고 S3의 기본 암호화로 객체가 보호되면 충분하다고 판단한다.",
      "explanation": "S3의 기본 암호화에 사용되는 SSE-S3 설정만으로는 지정된 KMS 키가 적용되었는지 알 수 없습니다."
    },
    {
      "id": "D",
      "text": "두 구간의 HTTPS와 S3 객체가 SSE-KMS로 암호화되었는지 확인하고, 사용된 키는 조사하지 않는다.",
      "explanation": "SSE-KMS를 사용하더라도 실제로 조직이 지정한 키가 사용되었는지 확인해야 합니다."
    }
  ],
  "source": {
    "label": "Amazon S3 기본 암호화",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "통신과 저장은 서로 다른 경계입니다.",
    "concept": "전송 중 데이터와 저장 데이터"
  }
}
```
