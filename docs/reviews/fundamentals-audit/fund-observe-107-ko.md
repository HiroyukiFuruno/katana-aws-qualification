## fund-observe-107
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 97ebdac9a8a5575226931c5656fd921b9f036844960613cfe723c7138749abe3
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "분자는 500밀리초 이내에 성공한 대상 요청 수이다",
      "explanation": "성공으로 계산하는 조건을 충족한 요청 수를 분자로 사용합니다."
    },
    {
      "id": "B",
      "text": "분모는 집계 대상 작업에 도달한 요청의 총수이다",
      "explanation": "성공과 실패를 모두 포함하는 전체 대상이 분모입니다."
    },
    {
      "id": "C",
      "text": "분모는 필요하지 않으며 성공한 요청 수만으로 비율을 구할 수 있다",
      "explanation": "비율을 구하려면 비교 대상이 되는 총수가 필요합니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "주문 API 운영 팀은 500밀리초 이내에 성공한 요청의 비율을 SLI로 사용합니다. 계산식의 요소로 올바른 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: 서비스 수준 목표(SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "주문 API 성공률",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
