## fund-network-105
- locale: de
- revision: 2
- correct: A,B
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 5fd16153b196a3b5b917a242ab188af88edd6c2a6e7c6c3d4794441d224746fa
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- support: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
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
      "text": "Ob orders.example im SAN (Subject Alternative Name) des Zertifikats enthalten ist.",
      "explanation": "Richtig. Prüfen Sie, ob der Verbindungsname mit dem Zertifikatsnamen übereinstimmt."
    },
    {
      "id": "B",
      "text": "Die Gültigkeitsdauer des Zertifikats und die Vertrauenskette",
      "explanation": "Richtig. Dies sind Bedingungen für die TLS-Validierung."
    },
    {
      "id": "C",
      "text": "Nur der Textkörper des HTTP-Status 404",
      "explanation": "Da TLS noch nicht abgeschlossen ist, ist der HTTP-Textkörper kein Diagnosematerial."
    },
    {
      "id": "D",
      "text": "Nur das JSON-Antwortformat der Anwendung",
      "explanation": "Dies gehört nicht zur vorgelagerten Validierung des TLS-Zertifikats."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "Ein Mitglied des Betriebsteams berichtet, dass der Browser beim Verbinden mit orders.example auf der Bestellseite einen Fehler anzeigt, wonach der Zertifikatsname nicht übereinstimmt. Es wurde keine HTTP-Antwort empfangen. Wählen Sie zwei Punkte aus, die bei der Validierung des TLS-Zertifikats geprüft werden müssen.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Zertifikatsprüfung",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
