## fund-network-109
- locale: ko
- revision: 4
- correct: A,C
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 5819c976621852b0e08c7b99aaba3306311de4ffc66bffbbbba7acaff84adfd5
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "변경 전과 동일한 소스, 이름, 포트, 요청으로 다시 테스트한다",
      "explanation": "정답입니다. 비교 조건을 동일하게 유지하여 가설을 확인합니다."
    },
    {
      "id": "B",
      "text": "한 번 성공했으므로 관찰 결과를 남기지 않고 종료한다",
      "explanation": "우연한 성공과 영구적인 수정을 구분할 수 없습니다."
    },
    {
      "id": "C",
      "text": "허용 범위가 필요한 소스와 포트로 제한되어 있는지 확인한다",
      "explanation": "정답입니다. 수정으로 인해 새로운 과도한 공개가 발생하지 않았는지 확인합니다."
    },
    {
      "id": "D",
      "text": "실패가 두려우므로 모든 포트를 영구적으로 허용한다",
      "explanation": "최소 권한을 잃고 장애 원인도 불분명해집니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "운영 담당자는 내부 모니터링 소스에서 주문 사이트의 EC2에 443번 포트로 연결할 수 있도록 보안 그룹을 변경했습니다. 변경 효과와 허용 범위를 확인하는 방법 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "보안 그룹 규칙 구성",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "수정 사항 검증",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
