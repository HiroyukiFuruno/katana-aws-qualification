## fund-network-109
- locale: ja
- revision: 4
- correct: A,C
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 94a585b7b5248cab84c6ffe4da95822ebfa4fc883ff9c6e5ff6a6772280737a6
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "変更前と同じ送信元、名前、ポート、要求で再試験する",
      "explanation": "正解です。比較条件をそろえて仮説を確認します。"
    },
    {
      "id": "B",
      "text": "一度成功したので観測を残さず終了する",
      "explanation": "偶然の成功と恒久的な修正を区別できません。"
    },
    {
      "id": "C",
      "text": "許可を必要な送信元とポートに限定できているか確認する",
      "explanation": "正解です。修正が新たな過剰公開を生んでいないか確認します。"
    },
    {
      "id": "D",
      "text": "失敗が怖いので全ポートを恒久的に許可する",
      "explanation": "最小権限を失い、障害原因も不明確になります。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "運用担当者は、社内の監視元から注文サイトのEC2に443番ポートで接続できるよう、セキュリティグループを変更しました。変更の効果と許可範囲を確認する方法を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configure security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "修正の検証",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
