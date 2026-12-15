## fund-cidr-106
- locale: de
- revision: 2
- correct: A,C
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 02675f1afb9de734aff44118d6048b9427a99d2aa4453b65d67e97e786c5c44c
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Die von AWS reservierten IP-Adressen zur benötigten Anzahl addieren und den CIDR-Block auswählen",
      "explanation": "Richtig. Maßgeblich ist die Anzahl der nutzbaren Adressen."
    },
    {
      "id": "B",
      "text": "/27 hat 32 Adressen, daher können 50 verwendet werden, wenn die reservierten Adressen ignoriert werden",
      "explanation": "Selbst die Gesamtzahl der Adressen reicht nicht aus."
    },
    {
      "id": "C",
      "text": "Die 59 nutzbaren Adressen in /26 und den verbleibenden Spielraum prüfen",
      "explanation": "Richtig."
    },
    {
      "id": "D",
      "text": "Reservierte IP-Adressen aus dem Design ausschließen, da sie nur während der Kommunikation benötigt werden",
      "explanation": "Sie können nicht zugewiesen werden und müssen daher in die Planung einbezogen werden."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "Ein Plattformtechniker plant, in einem Subnetz bis zu 50 IPv4-Adressen zu verwenden. Das Ausmaß des künftigen Wachstums steht noch nicht fest. Wählen Sie zwei Maßnahmen aus, die vor der Festlegung der Größe des neuen Subnetzes ergriffen werden sollten.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnetz-CIDR-Blöcke",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Kapazitätsschätzung",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
