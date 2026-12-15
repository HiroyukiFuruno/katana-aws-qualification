## fund-network-002
- locale: de
- revision: 3
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 5d0c203f6e15b0d0bbaafdcbf30197d2cc9bb6ad7759f32ca82a1c153d6db47a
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
      "text": "Die Berechtigung für Port 443 und der auf diesem Port lauschende Dienst",
      "explanation": "Richtig. Die IP-Erreichbarkeit sowie die Berechtigung und das Lauschen auf einem bestimmten Port müssen getrennt überprüft werden."
    },
    {
      "id": "B",
      "text": "Nur der S3-Bucket-Name",
      "explanation": "Der Bucket-Name zeigt nicht an, dass der Zieldienst auf einem Port lauscht."
    },
    {
      "id": "C",
      "text": "Nur die KMS-Schlüsselrotation",
      "explanation": "Die KMS-Schlüsselverwaltung überprüft diesen TCP-Diensteinstiegspunkt nicht."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "Ein Betriebsadministrator untersucht, warum SSH, das von derselben EC2-Instance bereitgestellt wird, erreichbar ist, HTTPS auf Port 443 jedoch nicht. Wählen Sie nach der Bestätigung, dass die Adresse erreichbar ist, den nächsten zu untersuchenden Aspekt aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC-Sicherheitsgruppenregeln",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Den Einstiegspunkt des Dienstes überprüfen",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
