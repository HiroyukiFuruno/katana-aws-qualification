## fund-observe-109
- locale: ko
- revision: 3
- correct: A,D
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: b140a37838a39d540ec10e1e9397a1c8e567c73a0293acd7bc2be8a01af99475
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
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "주문 확정 작업에서 어떤 결과를 성공으로 계산할지, 성공률의 목표값과 평가 기간을 정합니다.",
      "explanation": "무엇을 분모와 분자로 계산하고 어느 기간의 결과를 목표와 비교할지 명확해집니다."
    },
    {
      "id": "B",
      "text": "달력상의 한 달 결과와 최근 28일간의 결과를 같은 기간의 결과로 취급합니다.",
      "explanation": "시작일과 종료일이 다르고 서로 다른 요청이 포함될 수 있습니다."
    },
    {
      "id": "C",
      "text": "담당자에게 알림만 설정하고 알림 후 확인 절차는 정하지 않습니다.",
      "explanation": "알림을 받아도 무엇을 먼저 확인할지 판단할 수 없습니다."
    },
    {
      "id": "D",
      "text": "데이터가 도착하지 않을 때 주문이 없었던 것인지 측정이 중단된 것인지 구분하는 절차를 정하고, 알림 후 사용할 수 있게 합니다.",
      "explanation": "데이터가 없다는 사실만으로는 성공률 목표를 달성했는지 판단할 수 없습니다. 주문이 없었는지 측정이 중단됐는지 구분하면 담당자가 다음 조치를 결정할 수 있습니다."
    },
    {
      "id": "E",
      "text": "대상 요청의 총 건수는 세지 않고 성공 건수만으로 목표 달성을 판단합니다.",
      "explanation": "성공 건수만으로는 성공률을 계산할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "주문 API 운영 담당자는 주문 확정 요청 중 성공한 비율이 목표를 충족하는지 Amazon CloudWatch Application Signals의 요청 기반 SLO로 평가합니다. 담당자는 측정 데이터가 중단된 경우에도 대응할 수 있기를 원합니다. SLO와 알림 운영을 설계하는 조치를 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch 서비스 수준 목표",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "주문 API의 SLO와 알림 설계하기",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
