## fund-dns-110
- locale: zh-TW
- revision: 2
- correct: A,C
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: a26b10953e1667093271e981b26a055e0a99717d110283e82de173cab3395487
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "將私有區域公開給整個網際網路",
      "explanation": "這違反了私有區域的用途。"
    },
    {
      "id": "B",
      "text": "維持供外部使用者使用的公有區域",
      "explanation": "可以繼續為外部使用者提供名稱解析。"
    },
    {
      "id": "C",
      "text": "為所有用戶端固定 IP",
      "explanation": "這會失去透過名稱解析進行管理的能力。"
    },
    {
      "id": "D",
      "text": "確認私有託管區域的 VPC 關聯，以及 VPC 內外預期的回應",
      "explanation": "如此即可在設計中區分查詢範圍。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "有名稱相同的公有託管區域和私有託管區域，而且希望只在 VPC 內傳回不同的目的地。請選取兩項錯誤的設計。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "公開邊界",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
