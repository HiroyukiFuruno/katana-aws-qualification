## fund-network-110
- locale: ko
- revision: 2
- correct: B,D
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: c58301a532b2be9c687ee252c0a0a616727fcd7491e3fa046fa018a1c2fd0d6c
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
- support: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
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
      "text": "조회한 이름, 사용 중인 리졸버 및 반환된 오류를 기록합니다.",
      "explanation": "DNS 단계의 실패를 구체적으로 파악할 수 있습니다."
    },
    {
      "id": "B",
      "text": "TLS 인증서를 다시 발급하면 DNS 실패가 반드시 해결된다고 판단합니다.",
      "explanation": "정답입니다. TLS 인증서는 DNS 확인의 원인을 직접 수정하지 않습니다."
    },
    {
      "id": "C",
      "text": "DNS 설정을 수정한 후 동일한 이름 확인을 다시 검증합니다.",
      "explanation": "같은 단계에서 수정 결과를 확인할 수 있습니다."
    },
    {
      "id": "D",
      "text": "HTTP 404를 먼저 수정하면 이름 확인도 성공한다고 판단합니다.",
      "explanation": "정답입니다. HTTP에 도달하기 전에 DNS에서 중단됩니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-110",
  "objectiveId": "diagnosis",
  "prompt": "운영 담당자는 주문 사이트의 이름이 DNS로 확인되지 않으며 브라우저가 대상 IP 주소를 가져오지 못했다는 것을 확인했습니다. 이 시점에서 잘못된 대응 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "계층을 혼동하지 않기",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
