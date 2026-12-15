## fund-network-110
- locale: it
- revision: 2
- correct: B,D
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: be9cdf3aad55b798036d9ef0522d3af08f273e42b5b49cee95d767b32077c700
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
- support: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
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
      "text": "Registra il nome richiesto, il resolver in uso e l'errore restituito.",
      "explanation": "Questo aiuta a specificare il problema nella fase DNS."
    },
    {
      "id": "B",
      "text": "Concludere che la riemissione del certificato TLS risolverà sicuramente il problema DNS.",
      "explanation": "Corretto. Un certificato TLS non corregge direttamente la causa della risoluzione DNS."
    },
    {
      "id": "C",
      "text": "Dopo aver corretto la configurazione DNS, verifica di nuovo la risoluzione dello stesso nome.",
      "explanation": "Questo verifica il risultato della correzione nella stessa fase."
    },
    {
      "id": "D",
      "text": "Concludere che correggere prima l'errore HTTP 404 farà riuscire anche la risoluzione del nome.",
      "explanation": "Corretto. Il processo si interrompe a DNS prima di raggiungere HTTP."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-110",
  "objectiveId": "diagnosis",
  "prompt": "Un responsabile operativo ha confermato che il nome del sito per gli ordini non poteva essere risolto tramite DNS e che il browser non aveva ottenuto l'indirizzo IP di destinazione. Seleziona le due azioni errate in questo momento.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regole dei gruppi di sicurezza di Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Non confondere i livelli",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
