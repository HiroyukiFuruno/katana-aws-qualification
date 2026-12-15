## fund-network-001
- locale: ko
- revision: 3
- correct: A
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 8c9218319d0eaa4187e36692485fad9b7fda48b6efa00e90734748a408d69988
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
      "text": "동일한 IP 주소에서 연결 대상이 되는 서비스의 진입점",
      "explanation": "정답입니다. 포트와 프로토콜이 서비스 진입점을 구분합니다."
    },
    {
      "id": "B",
      "text": "패킷이 도달하는 네트워크상의 대상",
      "explanation": "IP 주소는 대상을 식별하는 데 사용됩니다."
    },
    {
      "id": "C",
      "text": "TLS 인증서의 유효 기간",
      "explanation": "인증서 만료 기간은 TLS 검증의 대상입니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "운영 담당자가 하나의 EC2 인스턴스에서 동일한 IP 주소의 SSH와 HTTPS를 확인하고 있습니다. IP 주소만으로는 이를 구분할 수 없으므로, 포트 번호로 구분할 수 있는 대상을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "IP 주소와 포트",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
