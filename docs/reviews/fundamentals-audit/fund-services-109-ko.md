## fund-services-109
- locale: ko
- revision: 3
- correct: A,E
- asset SHA: 171f1a6af80f9e3011cbf05e6ad802e9bdadff48b4f4a886d02e5b87406b9972
- question SHA: 3e8f872d2758ca25a015c236c85127ed261f5105cb770f3120ae1f45c626a1d9
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: ko は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "원본 사진을 IAM 정책에 저장한다.",
      "explanation": "IAM 정책은 액세스 권한을 정의합니다."
    },
    {
      "id": "B",
      "text": "원본 사진을 S3에 저장한다.",
      "explanation": "사진을 객체로 저장할 수 있습니다."
    },
    {
      "id": "C",
      "text": "도착 이벤트로 트리거되는 Lambda 변환을 비교한다.",
      "explanation": "짧은 이벤트 기반 처리에 적합합니다."
    },
    {
      "id": "D",
      "text": "게시물 검색 요구 사항에 따라 데이터베이스를 선택한다.",
      "explanation": "검색 방식과 일관성 요구 사항을 비교합니다."
    },
    {
      "id": "E",
      "text": "S3만 사용하여 운영 체제 상주 서비스를 실행한다.",
      "explanation": "S3는 컴퓨팅 실행 환경이 아닙니다."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "사진 공유 앱 개발 팀은 게시된 사진을 저장하고, 사진을 받은 시점에 썸네일을 만들며, 사용자가 게시물을 검색할 수 있도록 합니다. AWS에서 처리를 분담하는 방식으로 잘못된 항목을 2개 고르세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 스토리지 서비스 개요",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "조합: 요구 사항을 역할별로 분해하기",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
