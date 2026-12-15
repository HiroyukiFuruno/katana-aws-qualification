## fund-network-103
- locale: fr
- revision: 3
- correct: B
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 1bfbb58575347057f6645610c500cc0182d206f30083f83c561221e7a6447c5b
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: RFC 768本文でUDPが配送・重複保護・順序を保証しないこと、RFC 9293本文でTCPの信頼性・順序付きbyte streamを確認。AWS security group資料は通信許可の直接事実を支持し、ライブ音声/ファイル配布への適用は推論として分離した。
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
      "text": "Pour l’affichage en direct et la distribution de fichiers, il faut déterminer séparément quelle quantité de pertes et quel délai de retransmission peuvent être tolérés.",
      "explanation": "Les priorités entre latence et intégrité des données varient selon l’usage."
    },
    {
      "id": "B",
      "text": "L’application de TLS résout automatiquement les pertes et l’ordre des données ; il n’est donc pas nécessaire d’examiner séparément le mode de communication.",
      "explanation": "Le chiffrement et les caractéristiques d’acheminement sont distincts. La présence ou l’absence de TLS ne suffit pas à déterminer si l’acheminement convient à l’usage."
    },
    {
      "id": "C",
      "text": "Pour distribuer des fichiers, choisissez un mode permettant de vérifier que le contenu reçu correspond aux données d’origine.",
      "explanation": "Lorsque les pertes sont inacceptables, vérifiez l’intégrité du résultat reçu."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "Un développeur cherche à déterminer s’il est possible d’adopter un mode de communication commun pour l’affichage en direct et la distribution de fichiers. L’impact des données manquantes et le temps pendant lequel on peut attendre une retransmission varient selon l’usage. Sélectionnez une affirmation incorrecte concernant le choix d’un mode de communication.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Choix du mode de communication",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
