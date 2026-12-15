## fund-network-002
- locale: it
- revision: 3
- correct: A
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 6ad16146a45f5f8444e3d602e86232779998805704905fa5393e3c3bd4673bfa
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
      "text": "L’autorizzazione per la porta 443 e il servizio in ascolto su quella porta",
      "explanation": "Corretto. La raggiungibilità dell’IP, nonché l’autorizzazione e l’ascolto su una porta specifica, devono essere verificati separatamente."
    },
    {
      "id": "B",
      "text": "Solo il nome del bucket S3",
      "explanation": "Il nome del bucket non indica che il servizio di destinazione è in ascolto su una porta."
    },
    {
      "id": "C",
      "text": "Solo la rotazione della chiave KMS",
      "explanation": "La gestione delle chiavi KMS non verifica questo punto di ingresso del servizio TCP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "Un amministratore operativo sta analizzando perché SSH, fornito dalla stessa istanza EC2, è raggiungibile, mentre HTTPS sulla porta 443 non lo è. Dopo aver confermato che l’indirizzo è raggiungibile, scegli il prossimo elemento da esaminare.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Verificare il punto di ingresso del servizio",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
