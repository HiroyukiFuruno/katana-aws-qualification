## fund-network-102
- locale: en
- revision: 2
- correct: B,C
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: 223e337a8c8304ec500e1ece91e29220206eaa7a7af1b55e9892d3e9d0be39af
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "When using UDP, decide where handling of ordering, retransmission, and loss will be performed.",
      "explanation": "The application determines the required ordering and behavior when data is missing."
    },
    {
      "id": "B",
      "text": "UDP always guarantees ordering and retransmission, so no additional design is necessary.",
      "explanation": "UDP does not provide those guarantees."
    },
    {
      "id": "C",
      "text": "Changing the port number provides delivery guarantees.",
      "explanation": "A port identifies a service; it does not change delivery guarantees."
    },
    {
      "id": "D",
      "text": "Because continuing to wait for audio after its playback deadline increases latency, consider a design that allows missing audio.",
      "explanation": "For live audio, consider both waiting for expired audio and the impact of missing audio."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "A delivery operator is considering a configuration that uses UDP for live audio. Delayed, old audio has little value, and the behavior when data is missing is determined by the application. Select two incorrect statements about decisions when using UDP.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "UDP Responsibilities",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
