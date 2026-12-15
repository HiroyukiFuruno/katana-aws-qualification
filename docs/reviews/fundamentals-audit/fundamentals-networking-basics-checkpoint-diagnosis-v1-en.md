## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: ac6254af774a7435da83c95e524954ed06124a0b957c087d74619c840abfa7b9
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Choose the next stage based on evidence, not changes",
  "prompt": "An operator opens orders.example in a browser. The browser reports that the server's TLS certificate does not match the host name, and no HTTP response is received. What should the operator compare?",
  "choices": [
    {
      "id": "A",
      "text": "Compare the requested host name orders.example with the Subject Alternative Name (SAN) on the certificate the server actually presented.",
      "explanation": "Check that the certificate presented to the browser covers the name the browser requested."
    },
    {
      "id": "B",
      "text": "Check only the certificate validity period and the browser's clock.",
      "explanation": "Validity dates do not tell you whether the certificate covers the requested name."
    },
    {
      "id": "C",
      "text": "Compare the HTTP 404 response body with the list of pages on the web server.",
      "explanation": "TLS stopped the connection before an HTTP response was received."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
