## fund-data-103
- locale: ko
- revision: 3
- correct: A,C
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 4e895b04a562fe11e7731fc4bdb74d16b7feeee7cf79bdb3fa20e42f9ba5fbc0
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS URL: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- display sources: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS reachability: original URL resolves via PR304 global/locale alias; supplemental URLs HTTP 200; redirect:error verified
- display resolver: original URL is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, while non-ja resolver displays https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html; supplemental IAM/S3 sources are recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。元source provenanceを保持し、ja表示先・非jaの英語encryption-best-practices表示先・IAM/S3補助URLの実表示先を区別して確認。直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: browser/API/S3の経路を変えても各TLS区間とSSE-KMS/key指定を別々に確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "브라우저와 API 사이 및 API와 S3 사이의 두 구간 모두에서 TLS를 사용하고 있는지 확인한다.",
      "explanation": "사용자에서 API까지와 API에서 S3까지의 두 구간을 확인하면 전송 중 보호를 검증할 수 있습니다."
    },
    {
      "id": "B",
      "text": "API가 S3에 성공적으로 쓸 수 있으면 해당 통신에서 TLS를 사용한다고 판단한다.",
      "explanation": "쓰기 성공 여부만으로는 실제 사용한 통신의 암호화 방식을 알 수 없습니다."
    },
    {
      "id": "C",
      "text": "저장한 S3 객체가 SSE-KMS로 암호화되고 지정된 KMS 키가 사용되었는지 확인한다.",
      "explanation": "저장 시 요구 사항은 S3 객체에 적용된 암호화 방식과 키를 모두 확인합니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "주문 시스템의 보안 담당자는 브라우저에서 주문 API로 보낸 주소가 주문 API에서 S3로 저장될 때까지 보호되는지 검증하고 있습니다. 조직의 요구 사항은 전송 중 암호화와 S3 저장 시 지정된 KMS 키를 사용하는 것입니다. 확인해야 할 사항을 2개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 데이터 보호",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "보호 경계 정리",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
