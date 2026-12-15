## fund-dns-104
- locale: de
- revision: 3
- correct: B
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 547f89649378fb271a8b180fd09a8cd5b5db10acb9d50dcee75de202284cf5da
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Die TTL auf 0 setzen und das Zertifikat ausstellen",
      "explanation": "Die TTL behebt keine Nichtübereinstimmung des Zertifikatsnamens."
    },
    {
      "id": "B",
      "text": "Den Namen und das Ablaufdatum des Zielzertifikats sowie die Einstellungen auf der CloudFront-Seite überprüfen",
      "explanation": "So lassen sich die Zuständigkeiten von DNS und TLS getrennt untersuchen."
    },
    {
      "id": "C",
      "text": "Den A-Record in einen MX-Record ändern",
      "explanation": "Ein Mail-Record löst kein Zertifikatsproblem."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "Ein Webadministrator hat bestätigt, dass der Website-Name zur vorgesehenen CloudFront-Distribution aufgelöst wird, aber der Browser zeigt einen HTTPS-Zertifikatsfehler an. Wählen Sie eine Einstellung aus, die als Nächstes überprüft werden soll.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Von Route 53 unterstützte DNS-Recordtypen",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "Records und TLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
