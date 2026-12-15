## fund-network-109
- locale: de
- revision: 4
- correct: A,C
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 79f9f8e07da5d2376e9f52fc2b2e4fe03bd006531d327c8dbeda2545a1d87b34
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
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
      "text": "Mit derselben Quelle, demselben Namen, demselben Port und derselben Anfrage wie vor der Änderung erneut testen",
      "explanation": "Richtig. Dadurch bleiben die Vergleichsbedingungen gleich und die Hypothese wird überprüft."
    },
    {
      "id": "B",
      "text": "Die Beobachtung ohne Aufzeichnung beenden, weil der Vorgang einmal erfolgreich war",
      "explanation": "Damit lässt sich ein zufälliger Erfolg nicht von einer dauerhaften Korrektur unterscheiden."
    },
    {
      "id": "C",
      "text": "Prüfen, ob die Freigabe auf die erforderlichen Quellen und Ports beschränkt ist",
      "explanation": "Richtig. Dadurch wird bestätigt, dass die Korrektur keine neue übermäßige Freigabe verursacht hat."
    },
    {
      "id": "D",
      "text": "Aus Angst vor einem Fehlschlag dauerhaft alle Ports freigeben",
      "explanation": "Dadurch geht das Prinzip der geringsten Rechte verloren und die Ursache des Vorfalls bleibt unklar."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "Der Betrieb hat die Sicherheitsgruppe geändert, sodass die EC2-Instanz der Bestellwebsite von der internen Überwachungsquelle über Port 443 erreicht werden kann. Wählen Sie zwei Methoden aus, um die Wirkung der Änderung und den Umfang der Freigabe zu prüfen.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Sicherheitsgruppenregeln konfigurieren",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "Überprüfung der Korrektur",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
