## fund-dns-105
- locale: ja
- revision: 2
- correct: A
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 0bf50210b1d7d762042456e5b26665de09349efabab46e602df211ff460581a3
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "resolverが旧TTLに従って古い応答をキャッシュしている可能性がある",
      "explanation": "既存キャッシュは旧TTLが切れるまで残ります。"
    },
    {
      "id": "B",
      "text": "DNS変更は必ず全利用者へ即時反映される",
      "explanation": "resolverのキャッシュを無視しています。"
    },
    {
      "id": "C",
      "text": "TTLを変更すれば既存キャッシュが即時削除される",
      "explanation": "変更後のTTLは既存キャッシュを消しません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "DNS担当者が api.example.com の接続先IPアドレスを変更しました。権威DNSは新しい値を返しますが、一部の利用者はまだ古いIPアドレスへ接続します。考えられる理由を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS settings not in effect",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTLと切替",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
