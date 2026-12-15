## fund-dns-002
- locale: de
- revision: 3
- correct: A,C
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: bb242eb13880b56ab3b73480a334336f3a336524996ff7d4a92364052fc5dc34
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Die private Hosted Zone so konfigurieren, dass sie aus dem gesamten Internet aufgelöst werden kann",
      "explanation": "Eine private Hosted Zone wird für die Namensauflösung innerhalb der mit ihr verknüpften VPCs verwendet."
    },
    {
      "id": "B",
      "text": "Die Verknüpfung zwischen der anfragenden VPC und der privaten Hosted Zone sowie den Datensatznamen überprüfen",
      "explanation": "Damit können Sie die Zone und den Namen überprüfen, auf die der Resolver zugreifen kann."
    },
    {
      "id": "C",
      "text": "IP-Adressen ohne DNS in alle Konfigurationen schreiben",
      "explanation": "Dadurch werden betriebliche Änderungen und die Fehlerbehebung erschwert."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "Ein Netzwerkadministrator prüft eine Konfiguration, mit der Namen, die in einer privaten Route-53-Hosted Zone registriert sind, von EC2-Instanzen innerhalb einer VPC aufgelöst werden können. Wählen Sie zwei falsche Konfigurationen aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Namensauflösung in einer VPC",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
