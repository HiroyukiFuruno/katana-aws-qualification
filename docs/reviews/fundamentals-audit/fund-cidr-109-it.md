## fund-cidr-109
- locale: it
- revision: 2
- correct: B,D
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: f7f79cb021eb95b42d791827912df4731021c51f51961657b70f18cf64f99cc8
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。 AWS補助資料本文でsubnet sizing/IGW/security groupの直接事実を確認し、CIDR設計・route適用のシナリオ推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Controllare la route IGW nella tabella di routing pertinente",
      "explanation": "Questo verifica le condizioni di raggiungibilità."
    },
    {
      "id": "B",
      "text": "Non controllare la tabella di routing perché il nome della sottorete è public",
      "explanation": "Corretto. Il nome non costituisce una prova."
    },
    {
      "id": "C",
      "text": "Controllare l’autorizzazione per la porta 443 e il listener del servizio",
      "explanation": "Queste sono condizioni necessarie oltre al routing."
    },
    {
      "id": "D",
      "text": "Guardare solo il CIDR e non controllare la porta né il listener",
      "explanation": "Corretto. Il solo CIDR non soddisfa le condizioni di connessione."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "Un amministratore operativo sta indagando sul motivo per cui un utente Internet non riesce a connettersi tramite HTTPS a un’applicazione Web su EC2 con un indirizzo IPv4 pubblico. Seleziona due approcci di indagine errati.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Indagine sull’impossibilità di accesso pubblico",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
