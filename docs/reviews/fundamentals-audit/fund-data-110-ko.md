## fund-data-110
- locale: ko
- revision: 3
- correct: B
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: ddc35b3c8b73761285c01e1d494b5a24628c6d38176f7e9027fe4769e8c04ab3
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "토큰은 Secrets Manager에 저장되어 있고 주문 애플리케이션이 실행 역할로 가져온다.",
      "explanation": "애플리케이션 코드와 비밀 정보를 분리하고 실행 역할로 가져올 수 있는 범위를 제어할 수 있습니다."
    },
    {
      "id": "B",
      "text": "토큰이 평문 상수로 소스 코드에 기록되어 있고 리포지토리 변경 이력에도 남아 있다.",
      "explanation": "이력을 열람할 수 있는 사람이 토큰을 확보했을 가능성이 있습니다. 발급처에서 폐기하고 새 토큰으로 전환합니다. 새 토큰은 Secrets Manager에 저장하고 애플리케이션은 실행 역할로 가져오게 합니다."
    },
    {
      "id": "C",
      "text": "API 오류를 로그에 남길 때 토큰 자체를 기록하는 항목을 제외하고 있다.",
      "explanation": "장애 대응에 필요한 기록은 유지하면서 로그에서 토큰이 유출될 경로를 줄이고 있습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "운영 담당자가 외부 API 토큰을 사용하는 주문 애플리케이션을 점검하고 있습니다. 토큰을 안전하게 관리하기 위해 우선 수정해야 할 부분을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager 사용 설명서",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "비밀 정보 저장",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
