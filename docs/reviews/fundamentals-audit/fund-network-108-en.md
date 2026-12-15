## fund-network-108
- locale: en
- revision: 2
- correct: B,D
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: 975252bc93c9947a9755e7b377878ff97e9ee0e69ee1f62e305caacd6d86a6ab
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Check whether the destination port is listening and whether the port is allowed",
      "explanation": "A refusal is a clue to check service listening status or reachability conditions."
    },
    {
      "id": "B",
      "text": "Decide that redeploying the HTTP application will definitely solve the problem",
      "explanation": "Correct. Evidence from the TCP stage alone does not establish that the HTTP application is the cause."
    },
    {
      "id": "C",
      "text": "Record the connected IP, port, and source",
      "explanation": "This is necessary to observe the same conditions again."
    },
    {
      "id": "D",
      "text": "Expose all ports to all sources without checking the required scope",
      "explanation": "Correct. Abandoning least privilege does not identify the cause."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "An operations engineer confirmed that the order API name resolves to the expected IP, but the TCP connection to port 443 is refused. There is no HTTP response. Select two incorrect next investigation approaches.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Investigating a TCP Rejection",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
