## fund-network-102
- locale: ko
- revision: 2
- correct: B,C
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 3ffad642993ff97f8ec102ce292a8ef0840be2ee92f7eb42e19cbccfd588052d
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "UDP를 사용할 경우 순서 지정, 재전송 및 손실 처리를 어디에서 담당할지 결정합니다.",
      "explanation": "애플리케이션 측에서 필요한 순서 관리와 데이터 누락 시의 동작을 결정합니다."
    },
    {
      "id": "B",
      "text": "UDP는 항상 순서와 재전송을 보장하므로 추가 설계가 필요하지 않습니다.",
      "explanation": "UDP는 그러한 보장을 제공하지 않습니다."
    },
    {
      "id": "C",
      "text": "포트 번호를 변경하면 전송 보장을 얻을 수 있습니다.",
      "explanation": "포트는 서비스를 식별하며 전송 보장을 변경하지 않습니다."
    },
    {
      "id": "D",
      "text": "재생 기한이 지난 오디오를 계속 기다리면 지연이 증가하므로, 오디오 누락을 허용하는 설계도 검토합니다.",
      "explanation": "라이브 오디오에서는 기한이 지난 오디오를 기다리는 것과 오디오 누락의 영향을 모두 고려합니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "전송 담당자가 라이브 오디오에 UDP를 사용하는 구성을 검토하고 있습니다. 늦게 도착한 오래된 오디오의 가치는 낮으며, 누락될 때의 동작은 애플리케이션에서 결정합니다. UDP를 사용할 때의 판단으로 잘못된 것을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "UDP의 책임",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
