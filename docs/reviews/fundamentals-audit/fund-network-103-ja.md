## fund-network-103
- locale: ja
- revision: 3
- correct: B
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 73047514cfdd25ddcdd570ae518dd6865e15ef8317b2750c50071f372018bc39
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "ライブ表示とファイル配布で、欠落や再送待ちをどこまで許容できるか個別に決める。",
      "explanation": "用途によって遅延とデータの完全性の優先順位が異なります。"
    },
    {
      "id": "B",
      "text": "TLSを適用すれば欠落や並び順も自動で解決するため、通信方式を別に検討しなくてよい。",
      "explanation": "暗号化と配送の性質は別です。TLSの有無だけで用途に合う配送を判断できません。"
    },
    {
      "id": "C",
      "text": "ファイルを配布する側では、受け取った内容が元のデータと一致することを確認できる方式を選ぶ。",
      "explanation": "欠落が許されない場合、受信結果の完全性を検証します。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "開発担当者が、ライブ表示とファイル配布で共通の通信方式を採用できるか調べています。データが欠落したときの影響や、再送を待てる時間は用途によって異なります。通信方式の選び方として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "方式選択",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
