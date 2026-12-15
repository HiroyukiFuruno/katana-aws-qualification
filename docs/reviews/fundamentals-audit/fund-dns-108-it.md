## fund-dns-108
- locale: it
- revision: 2
- correct: B
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 3321dac7e6a86994f4d1bf250afab5bcb882da18b3846af131cb8797285bd9df
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Esaminare le impostazioni dell'origine CloudFront per verificare che il nome host di destinazione, il protocollo e la porta siano corretti.",
      "explanation": "Poiché la richiesta è arrivata a CloudFront dal visualizzatore, analizzare le condizioni di connessione da CloudFront all'origine."
    },
    {
      "id": "B",
      "text": "Ricreare il record DNS utilizzato dai visualizzatori e non analizzare la comunicazione da CloudFront all'origine.",
      "explanation": "Il nome utilizzato dai visualizzatori è già stato risolto correttamente. Per analizzare la causa dell'errore 502, controllare le risposte di CloudFront e dell'origine."
    },
    {
      "id": "C",
      "text": "Registrare l'ora in cui si è verificato l'evento e l'identificatore della richiesta, quindi confrontare la risposta di CloudFront con i log lato origine.",
      "explanation": "Seguire il record della richiesta interessata aiuta a determinare se ha raggiunto la destinazione e quale lato ha restituito la risposta."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Un responsabile web ha confermato che il nome host del sito degli ordini viene risolto in CloudFront come previsto. Il browser riceve HTTP 502 da CloudFront. Scegli un approccio di analisi errato in questa fase.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Concetti di Amazon Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS e HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
