## fund-dns-001
- locale: ko
- revision: 3
- correct: B,C
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: 9a64499135c8c80000fca09166c414f8b336a1745b7c4ff52a3cc41c28135346
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: public/private zoneやrecord typeを変えても authoritative DNS、resolver、health/routingの責務を分ける。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "이름에 해당하는 연결 대상 정보를 반환한다",
      "explanation": "DNS는 이름을 기반으로 레코드 응답을 반환합니다."
    },
    {
      "id": "B",
      "text": "HTTPS 인증서의 유효성을 보장한다",
      "explanation": "TLS 인증서 검증은 DNS와 별개입니다."
    },
    {
      "id": "C",
      "text": "애플리케이션 인증을 완료한다",
      "explanation": "인증은 애플리케이션의 책임입니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-001",
  "objectiveId": "resolution",
  "prompt": "사용자가 www.example.com에 연결할 때 DNS의 역할에 대한 잘못된 설명을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "이름 확인의 역할",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
