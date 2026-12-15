## fund-network-106
- locale: en
- revision: 2
- correct: B
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: 95f447e7cc389f55930d95a147a0d6e51554ab571f2500038fe41683247386c6
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Check the HTTP routing of the application or reverse proxy",
      "explanation": "404 is an item to investigate when locating resources at the HTTP layer."
    },
    {
      "id": "B",
      "text": "Conclude that disabling TLS will guarantee that the HTTP resource is found",
      "explanation": "Correct. Disabling TLS will not fix the HTTP path or routing."
    },
    {
      "id": "C",
      "text": "Record the requested path and HTTP method",
      "explanation": "This fixes the reproduction conditions on the HTTP side."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-106",
  "objectiveId": "http-tls",
  "prompt": "An operations staff member is investigating an order API. The TLS handshake completed successfully, and GET /orders returns HTTP 404. Select one judgment that is incorrect when investigating the cause.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "HTTP Responsibility",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
