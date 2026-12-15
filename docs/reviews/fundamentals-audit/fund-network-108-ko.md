## fund-network-108
- locale: ko
- revision: 2
- correct: B,D
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 4e412ec647e27907dfc5ec04826780566b5d8d216eeb0df2ac3421601aef4e5a
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "대상 포트가 수신 대기 중인지, 그리고 포트가 허용되어 있는지 확인한다",
      "explanation": "거부는 서비스의 수신 대기 상태 또는 도달 조건을 확인해야 한다는 단서입니다."
    },
    {
      "id": "B",
      "text": "HTTP 애플리케이션을 다시 배포하면 반드시 해결된다고 단정한다",
      "explanation": "정답입니다. TCP 단계의 증거만으로는 HTTP 애플리케이션이 원인이라고 판단할 수 없습니다."
    },
    {
      "id": "C",
      "text": "연결한 IP, 포트, 소스를 기록한다",
      "explanation": "동일한 조건으로 다시 관찰하려면 필요합니다."
    },
    {
      "id": "D",
      "text": "필요한 범위를 확인하지 않고 모든 소스에 모든 포트를 공개한다",
      "explanation": "정답입니다. 최소 권한을 포기해도 원인을 확인할 수 없습니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "운영 담당자는 주문 API 이름이 예상한 IP로 확인되지만 443번 포트에 대한 TCP 연결이 거부되는 것을 확인했습니다. HTTP 응답은 없습니다. 다음 조사 방침 중 잘못된 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "TCP 거부 조사",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
