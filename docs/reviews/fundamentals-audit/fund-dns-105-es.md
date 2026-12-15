## fund-dns-105
- locale: es
- revision: 2
- correct: A
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: e27da071e56c9a21c06587e7cb0f8021ba106b2ecbf1ba87d3d548d6b5771fac
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLや変更対象を変えても propagation/cache と設定誤りを区別する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Es posible que el resolver esté almacenando en caché la respuesta antigua según el TTL antiguo",
      "explanation": "Las cachés existentes permanecen hasta que caduca el TTL antiguo."
    },
    {
      "id": "B",
      "text": "Un cambio de DNS siempre se refleja inmediatamente para todos los usuarios",
      "explanation": "Esto ignora la caché del resolver."
    },
    {
      "id": "C",
      "text": "Cambiar el TTL elimina inmediatamente las cachés existentes",
      "explanation": "El TTL posterior al cambio no elimina las cachés existentes."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "Un administrador de DNS cambió la dirección IP de destino de api.example.com. El DNS autoritativo devuelve el nuevo valor, pero algunos usuarios todavía se conectan a la dirección IP antigua. Seleccione un motivo posible.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "La configuración de DNS de Route 53 no está vigente",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL y propagación",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
