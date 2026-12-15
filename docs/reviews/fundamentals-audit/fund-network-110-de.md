## fund-network-110
- locale: de
- revision: 2
- correct: B,D
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 149da55e24f0309f7d3c4e2293d1197dadab1ba566e5b75ae14c03a2df6f411e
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Den abgefragten Namen, den verwendeten Resolver und den zurückgegebenen Fehler protokollieren.",
      "explanation": "Dadurch lässt sich der Fehler in der DNS-Phase konkretisieren."
    },
    {
      "id": "B",
      "text": "Zu dem Schluss kommen, dass eine erneute Ausstellung des TLS-Zertifikats den DNS-Fehler mit Sicherheit behebt.",
      "explanation": "Richtig. Ein TLS-Zertifikat behebt die Ursache der DNS-Auflösung nicht direkt."
    },
    {
      "id": "C",
      "text": "Nach der Korrektur der DNS-Konfiguration dieselbe Namensauflösung erneut überprüfen.",
      "explanation": "Damit wird das Ergebnis der Korrektur in derselben Phase überprüft."
    },
    {
      "id": "D",
      "text": "Zu dem Schluss kommen, dass die Namensauflösung ebenfalls erfolgreich sein wird, wenn zuerst HTTP 404 behoben wird.",
      "explanation": "Richtig. Der Ablauf stoppt bei DNS, bevor HTTP erreicht wird."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-110",
  "objectiveId": "diagnosis",
  "prompt": "Ein Mitarbeiter aus dem Betrieb bestätigte, dass der Name der Bestellwebsite nicht per DNS aufgelöst werden konnte und der Browser die Ziel-IP-Adresse nicht erhalten hatte. Wählen Sie die zwei Maßnahmen aus, die zu diesem Zeitpunkt falsch sind.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Sicherheitsgruppenregeln von Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Die Schichten nicht verwechseln",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
