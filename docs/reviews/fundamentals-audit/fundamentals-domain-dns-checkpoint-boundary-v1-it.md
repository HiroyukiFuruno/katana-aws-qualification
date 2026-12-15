## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: it
- revision: 2
- correct: D
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 89569701c8fbab3c2cd8d4086ca2ec759776fcfa9b170f027231407fd5637e07
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Distinguere la risoluzione dei nomi dai problemi successivi alla connessione",
  "prompt": "Un tecnico operativo ha confermato con dig che il sito per gli ordini viene risolto nell’indirizzo IP previsto. Il browser visualizza un errore del certificato sulla connessione HTTPS. Scegliere il passaggio successivo per la risoluzione dei problemi.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Eliminare il record DNS",
      "explanation": "Questo interrompe la risoluzione dei nomi."
    },
    {
      "id": "B",
      "text": "Ridurre il TTL",
      "explanation": "Questo non risolve l’errore del certificato esistente."
    },
    {
      "id": "C",
      "text": "Arrestare Route 53",
      "explanation": "Questo non consente di isolare un problema al di fuori del DNS."
    },
    {
      "id": "D",
      "text": "Controllare il nome, il periodo di validità e le impostazioni TLS del certificato presentato dalla destinazione",
      "explanation": "Questo verifica la responsabilità TLS dopo che la risoluzione DNS ha avuto esito positivo."
    }
  ],
  "source": {
    "label": "Controlli dello stato e routing di Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "Questo verifica la responsabilità TLS dopo che la risoluzione DNS ha avuto esito positivo.",
    "concept": "DNS e TLS"
  }
}
```
