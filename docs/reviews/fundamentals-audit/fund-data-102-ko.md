## fund-data-102
- locale: ko
- revision: 2
- correct: A
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: b0ed5d365a73c3a3f009f43a916ba57e288cc435c26af9e375f1ec7c16498e28
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: keyを別CMKへ変えてもSSE-KMS指定keyと実行roleのkms:Decryptを別確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "HTTPS를 사용하고 있는지 확인하면 지정된 KMS 키로 청구서를 저장했다고 판단할 수 있다.",
      "explanation": "HTTPS는 통신을 보호합니다. S3에 저장된 객체의 암호화 방식과 키는 별도로 확인해야 합니다."
    },
    {
      "id": "B",
      "text": "저장된 청구서의 암호화 방식이 SSE-KMS이고 키가 조직에서 지정한 것인지 확인한다.",
      "explanation": "저장된 객체가 데이터 보호 요구 사항을 충족하는지 확인할 수 있습니다."
    },
    {
      "id": "C",
      "text": "애플리케이션이 쓰기에 사용하는 실행 역할에 대상 KMS 키를 사용할 권한이 있는지 확인한다.",
      "explanation": "S3 쓰기를 허용하는 권한뿐 아니라 SSE-KMS에 필요한 키 사용 권한도 확인해야 합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "웹 관리자는 HTTPS로 받은 청구서를 S3에 저장합니다. 조직은 저장된 청구서에 지정된 KMS 키를 사용하도록 요구합니다. 이 요구 사항을 확인할 때 잘못된 판단을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "저장 시 보호",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
