## fund-services-110
- locale: ko
- revision: 3
- correct: C,D
- asset SHA: 171f1a6af80f9e3011cbf05e6ad802e9bdadff48b4f4a886d02e5b87406b9972
- question SHA: 3e3c32203eb8d6128b6e79e9b2c563034ac7ac0952588cf8c760ca89ee808c60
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
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: ko は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "누가 무엇을 언제 처리하는지 정리한다.",
      "explanation": "실행 방식을 판단하는 자료가 됩니다."
    },
    {
      "id": "B",
      "text": "데이터의 형태와 검색 방식을 확인한다.",
      "explanation": "저장소와 데이터베이스를 선택하는 데 필요합니다."
    },
    {
      "id": "C",
      "text": "먼저 알고 있는 서비스를 선택한 다음 요구 사항을 나중에 맞춘다.",
      "explanation": "먼저 요구 사항을 분해하고 비교합니다."
    },
    {
      "id": "D",
      "text": "항상 하나의 서비스만 모든 책임을 맡도록 한다.",
      "explanation": "책임별로 서비스를 조합하는 방식을 고려합니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "배송 서비스 개발 팀은 배송 담당자로부터 받은 이미지를 저장하고, 운송장 번호로 배송 이력을 검색하는 기능을 만듭니다. AWS 서비스를 선택하는 단계로 잘못된 항목을 2개 고르세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "조합: 요구 사항을 역할별로 분해하기",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
