## fundamentals.core-services.checkpoint.compute.v1
- locale: ko
- revision: 2
- correct: D
- asset SHA: 171f1a6af80f9e3011cbf05e6ad802e9bdadff48b4f4a886d02e5b87406b9972
- question SHA: d3c8e5bfe5e3f0f5b4f42fbb90d23c2f8b9e6a9410ac112049637b099f6c8a18
- source URLs: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display sources: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html=>https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 長時間処理またはOSの詳細管理が必要ならLambda前提は変わり、EC2等を比較する。短時間かつS3到着イベント・OS管理不要の条件ではDが成立する。
- locale reading judgement: ko は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "개발자는 파일이 S3에 도착할 때만 짧은 변환 처리를 실행하려고 합니다. 팀이 운영 체제를 관리하지 않고 실행할 수 있는 방법을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "S3 이벤트에 응답하여 Lambda 실행",
      "explanation": "서버 운영 체제를 관리하지 않고 이벤트 기반 처리를 수행할 수 있습니다."
    },
    {
      "id": "A",
      "text": "EC2에 수동으로 로그인하여 실행",
      "explanation": "수동 운영 체제 관리는 요구 사항에 맞지 않습니다."
    },
    {
      "id": "B",
      "text": "S3를 실행 환경으로 사용",
      "explanation": "S3는 스토리지 서비스입니다."
    },
    {
      "id": "C",
      "text": "DynamoDB에 명령 저장",
      "explanation": "DynamoDB는 명령 실행 환경이 아닙니다."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Amazon S3를 사용하는 AWS Lambda",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "컴퓨팅: 실행 환경을 누가 관리하는가",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
