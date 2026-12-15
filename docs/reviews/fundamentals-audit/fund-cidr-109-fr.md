## fund-cidr-109
- locale: fr
- revision: 2
- correct: B,D
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: f7a5d2c4d286c69f3aac8feb7dabc53c6e96017bc76161e1d01946279ee5b0ac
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier la route IGW dans la table de routage concernée",
      "explanation": "Cela permet de vérifier les conditions de joignabilité."
    },
    {
      "id": "B",
      "text": "Ne pas vérifier la table de routage parce que le nom du sous-réseau est public",
      "explanation": "Correct. Le nom ne constitue pas un fondement."
    },
    {
      "id": "C",
      "text": "Vérifier l’autorisation sur le port 443 et l’écoute du service",
      "explanation": "Ce sont des conditions nécessaires en plus du routage."
    },
    {
      "id": "D",
      "text": "Examiner uniquement le CIDR et ne pas vérifier le port ni l’écoute",
      "explanation": "Correct. Le CIDR seul ne suffit pas à satisfaire les conditions de connexion."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "Un administrateur des opérations cherche pourquoi un utilisateur d’Internet ne peut pas se connecter via HTTPS à une application Web sur EC2 disposant d’une adresse IPv4 publique. Sélectionnez deux méthodes d’enquête incorrectes.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Enquête sur l’impossibilité d’accès public",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
