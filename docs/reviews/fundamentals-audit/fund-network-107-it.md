## fund-network-107
- locale: it
- revision: 2
- correct: A,B
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 4faad742831c06750c84686888b75c4e62a470cb5f5988f46ba083436385cd0a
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Il nome interrogato e l’IP restituito dal DNS",
      "explanation": "Corretto. In questo modo si fissa la destinazione delle comunicazioni successive."
    },
    {
      "id": "B",
      "text": "Fino a quale punto è arrivata la comunicazione tra la connessione TCP, la verifica TLS e la risposta HTTP",
      "explanation": "Corretto. In questo modo si restringe la prima fase in cui si è verificato l’errore."
    },
    {
      "id": "C",
      "text": "Il risultato dell’apertura di tutte le porte perché la causa era sconosciuta",
      "explanation": "L’apertura di tutte le porte riduce la sicurezza e rende ambigue le evidenze della diagnosi."
    },
    {
      "id": "D",
      "text": "Registrare solo se l’operazione è riuscita, senza registrare il nome o la porta",
      "explanation": "Senza condizioni di riproduzione, non è possibile confrontare i risultati dopo una modifica."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "Un utente non riesce ad aprire il sito degli ordini orders.example. Il personale operativo non sa ancora in quale fase della comunicazione si sia verificato il problema. Seleziona due informazioni da usare per la diagnosi iniziale.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Diagnosi per fasi",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
