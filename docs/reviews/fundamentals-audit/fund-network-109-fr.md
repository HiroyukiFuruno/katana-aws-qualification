## fund-network-109
- locale: fr
- revision: 4
- correct: A,C
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 57da6bb5e2c9e2f368f02f47cb19daa7a6508534c68ce2ac834c85bab67eecb5
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Effectuer un nouveau test avec la même source, le même nom, le même port et la même requête qu’avant la modification",
      "explanation": "Correct. Cela uniformise les conditions de comparaison et valide l’hypothèse."
    },
    {
      "id": "B",
      "text": "Terminer sans conserver l’observation parce que l’opération a réussi une fois",
      "explanation": "Cela ne permet pas de distinguer une réussite fortuite d’une correction permanente."
    },
    {
      "id": "C",
      "text": "Vérifier que l’accès est limité aux sources et aux ports nécessaires",
      "explanation": "Correct. Cela confirme que la correction n’a pas créé une nouvelle exposition excessive."
    },
    {
      "id": "D",
      "text": "Autoriser définitivement tous les ports par crainte d’un échec",
      "explanation": "Cela fait perdre le principe du moindre privilège et rend la cause de l’incident peu claire."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "L’équipe d’exploitation a modifié le groupe de sécurité afin que l’instance EC2 du site de commande soit accessible sur le port 443 depuis la source de surveillance interne. Sélectionnez deux méthodes pour vérifier l’effet de la modification et l’étendue des autorisations.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configurer les règles des groupes de sécurité",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "Validation de la correction",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
