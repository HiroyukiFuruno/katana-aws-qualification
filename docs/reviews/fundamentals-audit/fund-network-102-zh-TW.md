## fund-network-102
- locale: zh-TW
- revision: 2
- correct: B,C
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 38b80338346d255e13e2e4f97cc2caff6b15152aecd5f8a3f89e64bdefa49617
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "使用 UDP 時，應決定由何處負責處理順序、重新傳送和遺失。",
      "explanation": "由應用程式決定所需的順序管理，以及資料遺失時的行為。"
    },
    {
      "id": "B",
      "text": "UDP 一定會保證順序和重新傳送，因此不需要額外設計。",
      "explanation": "UDP 不提供這類保證。"
    },
    {
      "id": "C",
      "text": "變更連接埠號碼即可取得傳遞保證。",
      "explanation": "連接埠用於識別服務，不會改變傳遞保證。"
    },
    {
      "id": "D",
      "text": "持續等待超過播放期限的音訊會增加延遲，因此也應考慮允許音訊遺失的設計。",
      "explanation": "對於即時音訊，必須同時考量等待已過期的音訊，以及音訊遺失的影響。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "一名負責傳輸的人員正在考慮對即時音訊使用 UDP 的配置。延遲抵達的舊音訊價值較低，資料遺失時的行為由應用程式決定。請選出兩項關於使用 UDP 時判斷的錯誤敘述。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "UDP 的責任",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
