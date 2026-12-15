## fund-network-105
- locale: pt
- revision: 2
- correct: A,B
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 963e94b1cade1f8b74f3b7b87c82f9242bf4a51de90b90e9e747a4eb07742e38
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Se orders.example está incluído no SAN (Nome alternativo do assunto) do certificado.",
      "explanation": "Correto. Verifique se o nome da conexão corresponde ao nome do certificado."
    },
    {
      "id": "B",
      "text": "O período de validade do certificado e a cadeia de confiança",
      "explanation": "Correto. Essas são condições da validação TLS."
    },
    {
      "id": "C",
      "text": "Somente o corpo do HTTP 404",
      "explanation": "Como o TLS não foi concluído, o corpo HTTP não é útil para o diagnóstico."
    },
    {
      "id": "D",
      "text": "Somente o formato da resposta JSON da aplicação",
      "explanation": "Isso não faz parte da validação preliminar do certificado TLS."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "Um profissional de operações relatou que, ao se conectar a orders.example na página de pedidos, o navegador exibe um erro informando que o nome do certificado não corresponde. Nenhuma resposta HTTP foi recebida. Selecione dois itens a serem verificados ao validar o certificado TLS.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guia do usuário do AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Validação de certificados",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
