## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: 5c7702db2da0786558ba2eb3cb40ce0a0d9b76e00f18815b2b08787c2f34a818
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "IP Is the Destination; the Port Is the Service Entrance",
  "prompt": "An operator connects to one EC2 instance from the same workstation. SSH succeeds, but the connection to TCP port 443 times out before TLS begins. Which pair of checks should the operator perform first?",
  "choices": [
    {
      "id": "A",
      "text": "Check whether inbound TCP port 443 is allowed and whether the web server is listening on it.",
      "explanation": "SSH and HTTPS use different ports. A successful SSH connection does not establish that port 443 is allowed or that the web server listens there."
    },
    {
      "id": "B",
      "text": "Check the validity dates and issuer of the HTTPS certificate.",
      "explanation": "TCP did not connect, so the session has not reached the TLS step where the certificate is presented."
    },
    {
      "id": "C",
      "text": "Check the HTTPS response status and redirect target.",
      "explanation": "The attempt stopped at TCP, before any HTTP response could arrive."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
