## fund-network-107
- locale: pt
- revision: 2
- correct: A,B
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: c918220e43623fdc73564d2647d2df1010f141fb65b316bb311ba83c8aba29b1
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- support: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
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
      "text": "O nome consultado e o IP retornado pelo DNS",
      "explanation": "Correto. Isso fixa o destino das comunicações subsequentes."
    },
    {
      "id": "B",
      "text": "Até onde a comunicação chegou entre a conexão TCP, a validação TLS e a resposta HTTP",
      "explanation": "Correto. Isso restringe a primeira etapa em que ocorreu a falha."
    },
    {
      "id": "C",
      "text": "O resultado de abrir todas as portas porque a causa era desconhecida",
      "explanation": "Abrir todas as portas reduz a segurança e torna as evidências do diagnóstico ambíguas."
    },
    {
      "id": "D",
      "text": "Registrar apenas se houve sucesso, sem registrar o nome ou a porta",
      "explanation": "Sem condições de reprodução, não é possível comparar os resultados após uma alteração."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "Um usuário não consegue abrir o site de pedidos orders.example. A equipe de operações ainda não sabe em qual etapa da comunicação ocorreu o problema. Selecione duas informações para usar no diagnóstico inicial.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Regras de grupos de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Diagnóstico por etapas",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
