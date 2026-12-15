## fund-network-102
- locale: fr
- revision: 2
- correct: B,C
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 5e1b72d3e3bf529002e1df42fe142f74f8c7b641e13093ab63ff2294eb29553b
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 768本文でUDPの配送・重複保護非保証、順序付き信頼配送にはTCPを使うこと、ポートがプロセス識別であることを確認。ライブ音声への適用は推論として分離。
- support: RFC 768本文を確認: UDPは配送・重複保護を保証せず、順序付き信頼配送にはTCPを使う。ポートは送受信プロセス識別であり、ライブ音声への適用は推論として分離。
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
      "text": "Lors de l’utilisation d’UDP, il faut décider où seront prises en charge la mise en ordre, la retransmission et la perte.",
      "explanation": "L’application détermine la gestion de l’ordre requise et le comportement en cas de données manquantes."
    },
    {
      "id": "B",
      "text": "UDP garantit toujours l’ordre et la retransmission, donc aucune conception supplémentaire n’est nécessaire.",
      "explanation": "UDP ne fournit pas ces garanties."
    },
    {
      "id": "C",
      "text": "Modifier le numéro de port permet d’obtenir une garantie de livraison.",
      "explanation": "Un port identifie un service ; il ne modifie pas la garantie de livraison."
    },
    {
      "id": "D",
      "text": "Comme attendre un contenu audio au-delà de sa date limite de lecture augmente la latence, il faut aussi envisager une conception qui autorise les pertes audio.",
      "explanation": "Pour l’audio en direct, il faut tenir compte à la fois de l’attente d’un contenu audio arrivé à expiration et de l’impact des pertes audio."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "Un responsable de la diffusion étudie une configuration utilisant UDP pour de l’audio en direct. Les anciens contenus audio qui arrivent en retard ont peu de valeur, et le comportement en cas de perte est défini par l’application. Sélectionnez deux affirmations incorrectes concernant les décisions à prendre lors de l’utilisation d’UDP.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Responsabilités de UDP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
