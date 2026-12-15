## fundamentals.core-services.checkpoint.storage.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 171f1a6af80f9e3011cbf05e6ad802e9bdadff48b4f4a886d02e5b87406b9972
- question SHA: 4a57cb4eabeaaf8497cd22f68ea793494e0cefc2c5f8f05b0bb938d96e1c10e4
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: OSディスクとして接続・低レベルブロックI/Oが必要ならEBSを比較する。キーで共有し永続オブジェクトとして読む条件ではAが成立する。
- locale reading judgement: ko は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "개발자는 여러 처리 과정이 파일 이름에 해당하는 키를 사용하여 동일한 이미지를 읽을 수 있도록 하려고 합니다. 운영 체제 디스크로 연결할 필요는 없습니다. 요구 사항에 맞는 저장 위치를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "S3 객체로 저장",
      "explanation": "공유할 이미지를 키를 사용하여 처리할 수 있습니다."
    },
    {
      "id": "B",
      "text": "각 EC2의 EBS에 복사",
      "explanation": "개별 복사본을 관리해야 합니다."
    },
    {
      "id": "C",
      "text": "Lambda의 임시 스토리지에만 저장",
      "explanation": "영구적인 공유 저장 위치가 아닙니다."
    },
    {
      "id": "D",
      "text": "항상 RDS에 분할하여 저장",
      "explanation": "이미지 저장에 관계형 데이터베이스가 필수는 아닙니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon S3 사용 설명서",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "스토리지: 객체인가 연결된 디스크인가",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
