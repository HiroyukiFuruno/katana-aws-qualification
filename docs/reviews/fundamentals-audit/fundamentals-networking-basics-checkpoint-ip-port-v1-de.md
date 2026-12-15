## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 8269d227e979dd2d4fb6e4e68d6fca1ab89396e253da43429374b4b08f7a5e73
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Die IP ist das Ziel, der Port der Diensteinstieg",
  "prompt": "Ein Administrator verbindet sich von demselben Gerät mit einer EC2-Instance. SSH funktioniert, aber die Verbindung zu TCP-Port 443 für HTTPS läuft in einen Timeout und erreicht die TLS-Verarbeitung nicht. Welche Kombination von Punkten sollten Sie zuerst prüfen?",
  "choices": [
    {
      "id": "A",
      "text": "Die eingehende Freigabe für TCP-Port 443 und ob der Webserver an diesem Port lauscht.",
      "explanation": "SSH und HTTPS verwenden unterschiedliche Ports. Ein erfolgreicher SSH-Zugriff bestätigt weder die Freigabe für TCP-Port 443 noch, dass der Webserver dort lauscht."
    },
    {
      "id": "B",
      "text": "Die Gültigkeitsdauer und die ausstellende Stelle des HTTPS-Zertifikats.",
      "explanation": "Die TCP-Verbindung ist noch nicht hergestellt, daher wurde die TLS-Verarbeitung, in der das Zertifikat präsentiert wird, nicht erreicht."
    },
    {
      "id": "C",
      "text": "Den HTTP-Antwortcode und das Ziel einer Weiterleitung.",
      "explanation": "Die TCP-Verbindung schlägt fehl, bevor eine HTTP-Antwort empfangen werden kann."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Sicherheitsgruppenregeln von Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
