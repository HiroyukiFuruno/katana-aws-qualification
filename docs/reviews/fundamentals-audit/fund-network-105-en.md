## fund-network-105
- locale: en
- revision: 2
- correct: A,B
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: 47ee6dff2dd5bbf716f8105dcea51d8946c6398681556abfffba53ce251e04ed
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Whether orders.example is included in the certificate’s SAN (Subject Alternative Name).",
      "explanation": "Correct. Verify that the connection name matches the certificate name."
    },
    {
      "id": "B",
      "text": "The certificate’s validity period and trust chain",
      "explanation": "Correct. These are conditions for TLS validation."
    },
    {
      "id": "C",
      "text": "Only the body of the HTTP 404",
      "explanation": "Because TLS has not completed, the HTTP body is not useful for diagnosis."
    },
    {
      "id": "D",
      "text": "Only the application’s JSON response format",
      "explanation": "This is not part of the preliminary TLS certificate validation."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "An operations staff member reports that when connecting to orders.example on the order page, the browser displays an error saying that the certificate name does not match. No HTTP response has been received. Select two items to check when validating the TLS certificate.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Certificate Validation",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
