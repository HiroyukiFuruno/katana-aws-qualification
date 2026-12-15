## fund-dns-110
- locale: ko
- revision: 2
- correct: A,C
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: a88bd43cbb73873c06256eb8948efb66a716ffd7dd00839185eaeea34a503df0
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
- condition-change: 条件変更: VPCを変えても Resolver rules/endpoint と public DNS delegationを別に評価する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "프라이빗 영역을 전체 인터넷에 공개한다",
      "explanation": "이는 프라이빗 영역의 목적에 어긋납니다."
    },
    {
      "id": "B",
      "text": "외부 사용자를 위한 퍼블릭 영역을 유지한다",
      "explanation": "외부 사용자의 이름 확인을 계속할 수 있습니다."
    },
    {
      "id": "C",
      "text": "모든 클라이언트에 고정 IP를 할당한다",
      "explanation": "이름 확인을 통한 관리 기능을 잃게 됩니다."
    },
    {
      "id": "D",
      "text": "프라이빗 호스팅 영역의 VPC 연결과 VPC 내부 및 외부에서 기대하는 응답을 확인한다",
      "explanation": "쿼리 범위를 나누어 설계할 수 있습니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "이름이 같은 퍼블릭 호스팅 영역과 프라이빗 호스팅 영역이 있으며, VPC 내부에서만 다른 대상을 반환하려고 합니다. 잘못된 설계를 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "공개 경계",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
