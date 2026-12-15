## fund-network-102
- locale: zh-CN
- revision: 2
- correct: B,C
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 9b97bfa6207903f91e8a9c0795fed493446db47f7e744829202f02a66af378c4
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "使用 UDP 时，应决定由何处负责处理顺序、重传和丢失。",
      "explanation": "由应用程序决定所需的顺序管理以及数据缺失时的行为。"
    },
    {
      "id": "B",
      "text": "UDP 始终保证顺序和重传，因此不需要额外设计。",
      "explanation": "UDP 不提供此类保证。"
    },
    {
      "id": "C",
      "text": "更改端口号即可获得传输保证。",
      "explanation": "端口用于标识服务，不会改变传输保证。"
    },
    {
      "id": "D",
      "text": "持续等待超过播放期限的音频会增加延迟，因此也应考虑允许音频缺失的设计。",
      "explanation": "对于实时音频，需要同时考虑等待已过期的音频以及音频缺失的影响。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "一名负责传输的人员正在考虑对实时音频使用 UDP 的配置。延迟到达的旧音频价值较低，数据缺失时的行为由应用程序决定。请选择两项关于使用 UDP 时判断的错误说法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "UDP 的职责",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
