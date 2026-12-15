## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 9d68724c8b8112613b4b2903eeec8d2f065ee1850a63e18d19826438b0086faf
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Choisir l’étape suivante en fonction des éléments probants, et non des modifications",
  "prompt": "En ouvrant orders.example, le navigateur indique que le nom du certificat TLS présenté par le serveur ne correspond pas à la destination. Aucune réponse HTTP n’a été obtenue. Quelles informations faut-il comparer ?",
  "choices": [
    {
      "id": "A",
      "text": "orders.example demandé par le navigateur et les noms alternatifs du sujet (SAN) du certificat présenté.",
      "explanation": "Vérifiez que le certificat effectivement présenté couvre le nom d’hôte de destination."
    },
    {
      "id": "B",
      "text": "Uniquement la période de validité du certificat et l’heure du navigateur.",
      "explanation": "Vérifier la période de validité ne permet pas de savoir si le certificat contient le nom d’hôte de destination."
    },
    {
      "id": "C",
      "text": "Le corps de la réponse HTTP 404 et la liste des pages du serveur web.",
      "explanation": "La connexion s’est arrêtée pendant TLS ; aucun corps de réponse HTTP n’a donc été reçu."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
