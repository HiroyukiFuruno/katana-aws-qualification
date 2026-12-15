## fund-cidr-110
- locale: fr
- revision: 2
- correct: B,C
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 2cdf8142e4b69dcb9a98ff21c7922b6c52d76369f29bc84f36f2a77233bcfbb5
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Placer uniquement les points d’entrée nécessaires sur des routes publiques et concevoir séparément les besoins sortants des autres couches",
      "explanation": "Il est approprié de limiter les points d’entrée publics et d’examiner séparément les communications sortantes des couches internes."
    },
    {
      "id": "B",
      "text": "Une règle de groupe de sécurité est inutile si une route IGW existe",
      "explanation": "Le routage et les autorisations de communication sont des conditions distinctes."
    },
    {
      "id": "C",
      "text": "Le seul nom private suffit à empêcher l’accès externe",
      "explanation": "Il faut vérifier les routes, les adresses et les autorisations."
    },
    {
      "id": "D",
      "text": "Préparer des routes publiques pour la couche Web et n’autoriser que les communications internes nécessaires à la couche de base de données.",
      "explanation": "Cela limite les connexions directes des utilisateurs à la couche Web et évite d’exposer la couche de base de données."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "Un architecte place trois couches — une couche Web publique, une couche d’application interne et une couche de base de données — dans un VPC. Seule la couche Web doit accepter des connexions directes depuis Internet. Sélectionnez deux jugements incorrects concernant cette exigence.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Tables de routage des sous-réseaux",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Périmètre d’exposition par couche",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
