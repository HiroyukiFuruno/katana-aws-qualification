## fund-network-105
- locale: fr
- revision: 2
- correct: A,B
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 373159f9ea9a92355d15253a7bea7a0eaebbed117e9bebf88517674b0144a06f
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- support: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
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
      "text": "Si orders.example figure dans le SAN (nom alternatif du sujet) du certificat.",
      "explanation": "Correct. Vérifiez la correspondance entre le nom de connexion et le nom du certificat."
    },
    {
      "id": "B",
      "text": "La période de validité du certificat et la chaîne de confiance",
      "explanation": "Correct. Ce sont des conditions de validation TLS."
    },
    {
      "id": "C",
      "text": "Uniquement le corps de la réponse HTTP 404",
      "explanation": "Comme TLS n’est pas terminé, le corps HTTP ne fournit pas d’élément de diagnostic utile."
    },
    {
      "id": "D",
      "text": "Uniquement le format de réponse JSON de l’application",
      "explanation": "Cela ne fait pas partie de la validation préalable du certificat TLS."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "Un membre de l’équipe d’exploitation signale que, lors de la connexion à orders.example sur la page de commande, le navigateur affiche une erreur indiquant que le nom du certificat ne correspond pas. Aucune réponse HTTP n’a été reçue. Sélectionnez deux éléments à vérifier lors de la validation du certificat TLS.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guide de l’utilisateur d’AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Validation du certificat",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
