## fund-dns-107
- locale: pt
- revision: 3
- correct: A
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 9f5fd46770c034e87f7e97774e74d7f380ea2241cae22b76dac3c32e08978ac6
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: domain/recordを変えても変更後の検証・rollback・cache影響を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "O servidor DNS autoritativo fica limitado a responder a 300 consultas.",
      "explanation": "TTL fornece o tempo de vida do cache em segundos. Ele não limita o número de consultas DNS."
    },
    {
      "id": "B",
      "text": "O resolvedor DNS recursivo normalmente pode armazenar a resposta em cache por até 300 segundos.",
      "explanation": "Depois que a resposta armazenada em cache expira, o resolvedor recupera o registro novamente quando precisa responder a uma nova consulta."
    },
    {
      "id": "C",
      "text": "O TTL é independente do tempo de resposta HTTP do servidor web.",
      "explanation": "TTL especifica por quanto tempo uma resposta DNS pode permanecer em cache. Ele não mede a rapidez com que um servidor web responde a solicitações HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "Um operador de site define o TTL do registro A do site como 300. Um resolvedor DNS recursivo usado pelos visitantes recupera esse registro. Qual afirmação sobre o TTL está incorreta?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Práticas recomendadas de DNS do Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "Significado do TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
