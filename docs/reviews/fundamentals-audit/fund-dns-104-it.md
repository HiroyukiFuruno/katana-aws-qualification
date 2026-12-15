## fund-dns-104
- locale: it
- revision: 3
- correct: B
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 9011d1c829acb12fdee88d2c13dd86a1c623799be55cbbfaa91b89c57253cf7b
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Impostare il TTL su 0 ed emettere il certificato",
      "explanation": "Il TTL non corregge una mancata corrispondenza del nome del certificato."
    },
    {
      "id": "B",
      "text": "Controllare il nome e la data di scadenza del certificato della destinazione, oltre alle impostazioni sul lato CloudFront",
      "explanation": "Questo consente di esaminare separatamente le responsabilità di DNS e TLS."
    },
    {
      "id": "C",
      "text": "Modificare il record A in un record MX",
      "explanation": "Un record di posta non risolve un problema relativo al certificato."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "Un amministratore web ha confermato che il nome del sito viene risolto nella distribuzione CloudFront prevista, ma il browser mostra un errore relativo al certificato HTTPS. Seleziona un'impostazione da controllare successivamente.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tipi di record DNS supportati da Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "Record e TLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
