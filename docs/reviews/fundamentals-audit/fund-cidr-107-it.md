## fund-cidr-107
- locale: it
- revision: 2
- correct: A
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 574f6630acc0cb0711b40433837f5acd0d46a14c7189a575c9a87a0022a510f5
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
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
      "text": "Assegnare un IP riservato come indirizzo EC2 quando gli indirizzi sono insufficienti",
      "explanation": "Corretto. In genere gli IP riservati non possono essere assegnati alle risorse."
    },
    {
      "id": "B",
      "text": "Stimare il CIDR necessario includendo il numero di IP riservati",
      "explanation": "Ciò consente di determinare correttamente il numero di indirizzi disponibili."
    },
    {
      "id": "C",
      "text": "Il numero di indirizzi riservati influisce sulla pianificazione della capacità CIDR",
      "explanation": "Riducono il numero di indirizzi disponibili."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "In un VPC attivo, un tecnico operativo sta analizzando una carenza di indirizzi IPv4. In merito agli indirizzi riservati da AWS in una sottorete, seleziona un’azione non corretta.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Blocchi CIDR delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Gestione degli indirizzi riservati",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
