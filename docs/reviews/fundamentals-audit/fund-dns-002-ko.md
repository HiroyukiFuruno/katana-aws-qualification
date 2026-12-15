## fund-dns-002
- locale: ko
- revision: 3
- correct: A,C
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: 73a799ed7ad0950282d072d75f9b81e8266eedf7eb74166463db056da07140db
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "전체 인터넷에서 프라이빗 호스팅 영역을 확인할 수 있도록 설정한다",
      "explanation": "프라이빗 호스팅 영역은 연결된 VPC 내에서 이름 확인에 사용됩니다."
    },
    {
      "id": "B",
      "text": "쿼리 소스 VPC와 프라이빗 호스팅 영역의 연결 및 레코드 이름을 확인한다",
      "explanation": "Resolver가 참조할 수 있는 영역과 이름을 확인할 수 있습니다."
    },
    {
      "id": "C",
      "text": "DNS를 사용하지 않고 모든 구성에 IP 주소를 작성한다",
      "explanation": "이렇게 하면 운영 변경과 문제 해결이 어려워집니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "네트워크 관리자가 VPC 내 EC2에서 Route 53 프라이빗 호스팅 영역에 등록된 이름을 확인할 수 있는 구성을 검토하고 있습니다. 다음 중 잘못된 구성 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "VPC 이름 확인",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
