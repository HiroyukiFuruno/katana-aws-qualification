## fund-network-002
- locale: ko
- revision: 3
- correct: A
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: f030f772f8eee5ce7ba7414157eaf2734ef89242b968a5e950210e13e9c68f91
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "443번 포트에 대한 허용과 해당 포트에서의 서비스 수신 대기",
      "explanation": "정답입니다. IP 도달 가능성과 특정 포트에 대한 허용 및 수신 대기는 별도로 확인해야 합니다."
    },
    {
      "id": "B",
      "text": "S3 버킷 이름만",
      "explanation": "버킷 이름은 대상 서비스가 포트에서 수신 대기 중임을 나타내지 않습니다."
    },
    {
      "id": "C",
      "text": "KMS 키 교체만",
      "explanation": "KMS 키 관리는 이 TCP 서비스 진입점을 확인하는 내용이 아닙니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "운영 관리자가 동일한 EC2에서 제공하는 SSH에는 연결할 수 있지만 443번 포트의 HTTPS에는 연결할 수 없는 원인을 조사하고 있습니다. 주소에 도달할 수 있음을 확인한 후 다음으로 조사할 항목을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "서비스 진입점 확인",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
