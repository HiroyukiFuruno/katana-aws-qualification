## fund-network-108
- locale: de
- revision: 2
- correct: B,D
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 3f470c3980bcbf68a93663252b0a5813411bd3ea294a15b5aa9d4376ee391bb6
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Prüfen, ob der Zielport auf Verbindungen wartet und ob der Port freigegeben ist",
      "explanation": "Eine Ablehnung ist ein Hinweis darauf, den Empfang des Dienstes oder die Erreichbarkeitsbedingungen zu prüfen."
    },
    {
      "id": "B",
      "text": "Festlegen, dass eine erneute Bereitstellung der HTTP-Anwendung das Problem sicher lösen wird",
      "explanation": "Richtig. Die Belege aus der TCP-Phase allein reichen nicht aus, um die HTTP-Anwendung als Ursache festzulegen."
    },
    {
      "id": "C",
      "text": "Die verbundene IP-Adresse, den Port und die Quelle protokollieren",
      "explanation": "Das ist erforderlich, um dieselben Bedingungen erneut zu beobachten."
    },
    {
      "id": "D",
      "text": "Alle Ports für alle Quellen freigeben, ohne den erforderlichen Umfang zu prüfen",
      "explanation": "Richtig. Der Verzicht auf das Prinzip der geringsten Rechte identifiziert die Ursache nicht."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "Der Betrieb hat bestätigt, dass der Name der Bestell-API in die erwartete IP-Adresse aufgelöst wird, die TCP-Verbindung zu Port 443 jedoch abgelehnt wird. Es gibt keine HTTP-Antwort. Wählen Sie zwei falsche Ansätze für die nächste Untersuchung aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC-Sicherheitsgruppenregeln",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Untersuchung einer TCP-Ablehnung",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
