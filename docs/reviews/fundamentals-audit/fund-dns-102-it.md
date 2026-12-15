## fund-dns-102
- locale: it
- revision: 2
- correct: A
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 934ab0c0201495897249831b727f0622545c7314a5f8be3f2ac6720947fac385
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Creare all’apice della zona ospitata un record CNAME che punti al nome di dominio CloudFront.",
      "explanation": "Non è possibile creare un record CNAME standard all’apice della zona ospitata. Per puntare a CloudFront, utilizza un alias."
    },
    {
      "id": "B",
      "text": "Per IPv4, creare un record A alias che punti alla distribuzione CloudFront.",
      "explanation": "Un record A alias di Route 53 può puntare dall’apice della zona ospitata a CloudFront."
    },
    {
      "id": "C",
      "text": "Per IPv6, creare un record AAAA alias che punti alla distribuzione CloudFront.",
      "explanation": "Quando viene fornito anche IPv6, configura un record AAAA alias separatamente dal record A."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "Un amministratore DNS indirizza l’apice della zona ospitata, example.com, verso una distribuzione CloudFront abilitata per IPv6. Il nome di dominio alternativo e il certificato sono già configurati nella distribuzione. Seleziona una configurazione di Route 53 errata.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Scelta dei record alias e non alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "Alias e CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
