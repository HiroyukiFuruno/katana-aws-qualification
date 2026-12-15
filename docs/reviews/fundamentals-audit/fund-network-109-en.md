## fund-network-109
- locale: en
- revision: 4
- correct: A,C
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: 2d1b8f4eb75c0aa9458caf7f3f5b429296cbee2f11fec4404fe3003029f2bb20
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Retest using the same source, name, port, and request as before the change",
      "explanation": "Correct. This keeps the comparison conditions consistent and validates the hypothesis."
    },
    {
      "id": "B",
      "text": "End the observation without recording anything because it succeeded once",
      "explanation": "This does not distinguish an accidental success from a permanent fix."
    },
    {
      "id": "C",
      "text": "Verify that access is limited to the required sources and ports",
      "explanation": "Correct. This confirms that the fix did not create new excessive exposure."
    },
    {
      "id": "D",
      "text": "Permanently allow all ports because failure is concerning",
      "explanation": "This loses least privilege and makes the cause of the incident unclear."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "The operations engineer changed the security group so that the order site’s EC2 instance can be reached on port 443 from the internal monitoring source. Select two ways to verify the effect of the change and the permitted scope.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configure security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "Validating the Fix",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
