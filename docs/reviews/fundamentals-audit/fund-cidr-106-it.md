## fund-cidr-106
- locale: it
- revision: 2
- correct: A,C
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: a83317729a08dfd359d69d8084cde302010c07163ad3c077864f86fca3759e7b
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
      "text": "Aggiungere gli IP riservati da AWS al numero necessario e scegliere il CIDR",
      "explanation": "Corretto. La decisione deve basarsi sul numero di indirizzi disponibili."
    },
    {
      "id": "B",
      "text": "Poiché /27 ha 32 indirizzi, è possibile utilizzarne 50 se si ignorano gli indirizzi riservati",
      "explanation": "Anche considerando il numero totale, gli indirizzi non sono sufficienti."
    },
    {
      "id": "C",
      "text": "Verificare i 59 indirizzi disponibili in /26 e il margine rimanente",
      "explanation": "Corretto."
    },
    {
      "id": "D",
      "text": "Escludere gli IP riservati dalla progettazione perché sono necessari solo durante la comunicazione",
      "explanation": "Non possono essere assegnati, quindi devono essere inclusi nella pianificazione."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "Un tecnico della piattaforma prevede di utilizzare fino a 50 indirizzi IPv4 in una sottorete. La quantità di crescita futura non è stata determinata. Seleziona due azioni da intraprendere prima di decidere le dimensioni della nuova sottorete.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocchi CIDR delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Stima della capacità",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
