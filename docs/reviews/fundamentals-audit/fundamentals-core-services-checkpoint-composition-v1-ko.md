## fundamentals.core-services.checkpoint.composition.v1
- locale: ko
- revision: 2
- correct: B,C
- asset SHA: 171f1a6af80f9e3011cbf05e6ad802e9bdadff48b4f4a886d02e5b87406b9972
- question SHA: 50a5e4bd2684fa78ba57c3d8fa326cdfeded92353db4049a212858721e2ea8da
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: ko は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "전자 상거래 개발 팀이 상품 이미지를 저장하고 변환하는 기능과 담당자가 주문을 검색하는 기능을 설계하고 있습니다. 이미지 저장과 주문 검색에 대해 각각 적절한 역할 분담 두 가지를 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "이미지 저장을 S3 객체에 할당한다",
      "explanation": "키를 사용하여 이미지를 저장하고 검색할 수 있습니다."
    },
    {
      "id": "C",
      "text": "주문 검색을 RDS 또는 DynamoDB 요구 사항으로 비교한다",
      "explanation": "검색 특성을 데이터베이스 선택의 입력으로 사용합니다."
    },
    {
      "id": "A",
      "text": "모든 요구 사항을 EBS의 수동 관리 파일에 통합한다",
      "explanation": "저장 형식과 쿼리의 차이를 무시합니다."
    },
    {
      "id": "D",
      "text": "데이터베이스 검색 기능만으로 이미지 변환을 수행한다",
      "explanation": "변환은 컴퓨팅 처리의 책임입니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "조합: 요구 사항을 역할로 분해하기",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
