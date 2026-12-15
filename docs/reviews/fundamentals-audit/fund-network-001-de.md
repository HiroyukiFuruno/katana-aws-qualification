## fund-network-001
- locale: de
- revision: 3
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 8e64c861dc9d1146b69010eb97e7bbd4582fca3a122eff08e84e9512913053b0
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
      "text": "Der Einstiegspunkt des Zieldienstes auf derselben IP-Adresse",
      "explanation": "Richtig. Port und Protokoll unterscheiden den Einstiegspunkt des Dienstes."
    },
    {
      "id": "B",
      "text": "Das Ziel im Netzwerk, das das Paket erreicht",
      "explanation": "Die IP-Adresse dient zur Identifizierung des Ziels."
    },
    {
      "id": "C",
      "text": "Die Gültigkeitsdauer des TLS-Zertifikats",
      "explanation": "Der Ablauf des Zertifikats wird durch TLS überprüft."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "Ein Betriebsmitarbeiter überprüft SSH und HTTPS auf derselben IP-Adresse einer einzelnen EC2-Instance. Da sich beide allein anhand der IP-Adresse nicht unterscheiden lassen, wählen Sie ein Element aus, das anhand der Portnummer unterschieden werden kann.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Sicherheitsgruppenregeln für Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "IP-Adressen und Ports",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
