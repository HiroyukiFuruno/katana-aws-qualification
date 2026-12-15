## fund-network-102
- locale: ja
- revision: 2
- correct: B,C
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 85fd7d9a7c4dc1b497e94140724bef0de3f1db45540b9026eb3605daa240e13f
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "UDPを使うなら、順序・再送・損失への対処をどこで担うか決める",
      "explanation": "アプリケーション側で必要な順序管理や欠落時の振る舞いを決めます。"
    },
    {
      "id": "B",
      "text": "UDPは必ず順序と再送を保証するため追加設計は不要である",
      "explanation": "UDPはそのような保証を提供しません。"
    },
    {
      "id": "C",
      "text": "ポート番号を変えれば配送保証を得られる",
      "explanation": "ポートはサービス識別であり配送保証を変えません。"
    },
    {
      "id": "D",
      "text": "再生期限を過ぎた音声を待ち続けると遅延が増えるため、欠落を許容する設計も検討する。",
      "explanation": "ライブ音声では、期限切れの音を待つことと、欠落の影響の両方を考慮します。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "配信担当者がライブ音声にUDPを使う構成を検討しています。遅れて届く古い音声の価値は低く、欠落時の振る舞いはアプリケーションで決めます。UDPを使う際の判断として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "UDPの責任",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
