## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: fb5589b8cbd0078eabf51ebde06ed316c7ceedf6c1c76db75a4abb6834ffed62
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "DNS가 도메인 이름에 해당하는 레코드를 반환할 때까지",
  "prompt": "네트워크 관리자가 VPC 내 EC2에서 internal.example.com을 이름 확인할 수 없는 원인을 조사하고 있습니다. 먼저 확인할 정보 한 가지를 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "쿼리를 보내는 VPC와 프라이빗 호스팅 영역의 연결 및 레코드 이름을 확인한다",
      "explanation": "Resolver의 조회 범위와 대상 이름을 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "인증서를 재발급한다",
      "explanation": "이는 DNS 확인 이전의 문제와 직접적인 관련이 없습니다."
    },
    {
      "id": "C",
      "text": "TTL을 0으로 설정한다",
      "explanation": "누락된 연결 또는 레코드를 수정하지 못합니다."
    },
    {
      "id": "D",
      "text": "퍼블릭 영역에 동일한 레코드를 무조건 추가한다",
      "explanation": "프라이빗 이름의 설계 경계를 변경합니다."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Resolver의 조회 범위와 대상 이름을 확인할 수 있습니다.",
    "concept": "프라이빗 DNS 확인"
  }
}
```
