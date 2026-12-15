## fund-network-110
- locale: en
- revision: 2
- correct: B,D
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: b3ef8084704fcceaec5c7fadda0012be8e682a69852ace21a05873a60c000ca1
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Record the queried name, the resolver in use, and the error returned.",
      "explanation": "This helps clarify the failure at the DNS stage."
    },
    {
      "id": "B",
      "text": "Conclude that reissuing the TLS certificate will definitely fix the DNS failure.",
      "explanation": "Correct. A TLS certificate does not directly fix the cause of DNS resolution."
    },
    {
      "id": "C",
      "text": "After fixing the DNS configuration, verify the same name resolution again.",
      "explanation": "This verifies the result of the fix at the same stage."
    },
    {
      "id": "D",
      "text": "Conclude that fixing HTTP 404 first will also make name resolution succeed.",
      "explanation": "Correct. The process stops at DNS before reaching HTTP."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-110",
  "objectiveId": "diagnosis",
  "prompt": "An operations engineer confirmed that the name of the ordering site could not be resolved by DNS and that the browser had not obtained the destination IP address. Select the two actions that are incorrect at this point.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Do Not Confuse the Layers",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
