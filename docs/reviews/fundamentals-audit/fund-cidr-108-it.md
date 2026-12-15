## fund-cidr-108
- locale: it
- revision: 2
- correct: A,B
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 93f2de85e93542ef6fe110fa6d9b64f08a1d87ed3a6286dba6841384d1641624
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
      "text": "La tabella di routing della sottorete contiene una route in uscita verso l’IGW",
      "explanation": "Corretto. L’IGW è la destinazione della route."
    },
    {
      "id": "B",
      "text": "EC2 dispone di un indirizzo IPv4 pubblico o di un Elastic IP",
      "explanation": "Corretto. È necessario per la raggiungibilità IPv4 tramite l’IGW."
    },
    {
      "id": "C",
      "text": "Il nome della sottorete è public",
      "explanation": "Il nome non determina la raggiungibilità."
    },
    {
      "id": "D",
      "text": "Il CIDR è 10.0.0.0/24",
      "explanation": "I soli numeri del CIDR non determinano l’accessibilità pubblica."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Un amministratore web accetta connessioni HTTPS dirette tramite IPv4 da utenti su Internet verso EC2. L’ascolto dell’applicazione e le autorizzazioni di comunicazione sono già configurati. Seleziona due condizioni necessarie di indirizzamento e routing.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tabelle di routing delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Condizioni per l’accesso pubblico",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
