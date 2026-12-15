## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: a9608cca162dc09b04f1599514be52cfa417e2d8435a5a9aeb997998c568c70e
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "L'IP è la destinazione; la porta è l'ingresso del servizio",
  "prompt": "Un operatore si collega dallo stesso dispositivo a un’istanza EC2. SSH riesce, ma la connessione HTTPS alla porta TCP 443 va in timeout e non arriva al trattamento TLS. Quale combinazione di elementi va verificata per prima?",
  "choices": [
    {
      "id": "A",
      "text": "L’autorizzazione in ingresso per la porta TCP 443 e se il server web è in ascolto su quella porta.",
      "explanation": "SSH e HTTPS usano porte diverse. Il successo di SSH non conferma né l’autorizzazione per TCP 443 né l’ascolto del server web su quella porta."
    },
    {
      "id": "B",
      "text": "La scadenza e l’autorità emittente del certificato HTTPS.",
      "explanation": "La connessione TCP non è stata stabilita, quindi non si è arrivati al trattamento TLS in cui viene presentato il certificato."
    },
    {
      "id": "C",
      "text": "Il codice di risposta HTTP e la destinazione del reindirizzamento.",
      "explanation": "La connessione TCP si interrompe prima che possa arrivare una risposta HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Regole dei gruppi di sicurezza di Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
