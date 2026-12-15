## fund-network-108
- locale: it
- revision: 2
- correct: B,D
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: b8a67d064b01b905933e4b5e321e46a019735775a35f5b0c605358715eb4e3fa
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "Verificare che la porta di destinazione sia in ascolto e che la porta sia consentita",
      "explanation": "Un rifiuto indica di verificare lo stato di ascolto del servizio o le condizioni di raggiungibilità."
    },
    {
      "id": "B",
      "text": "Decidere che ridistribuire l’applicazione HTTP risolverà sicuramente il problema",
      "explanation": "Corretto. Le evidenze della sola fase TCP non consentono di stabilire che la causa sia l’applicazione HTTP."
    },
    {
      "id": "C",
      "text": "Registrare l’IP, la porta e l’origine della connessione",
      "explanation": "È necessario per osservare nuovamente le stesse condizioni."
    },
    {
      "id": "D",
      "text": "Esporre tutte le porte a tutte le origini senza verificare l’ambito necessario",
      "explanation": "Corretto. Abbandonare il principio del privilegio minimo non consente di identificare la causa."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "Il personale operativo ha confermato che il nome dell’API degli ordini viene risolto nell’IP previsto, ma la connessione TCP alla porta 443 viene rifiutata. Non è presente alcuna risposta HTTP. Seleziona due approcci di indagine errati per il passaggio successivo.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Indagine su un rifiuto TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
