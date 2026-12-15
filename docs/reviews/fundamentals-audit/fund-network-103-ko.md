## fund-network-103
- locale: ko
- revision: 3
- correct: B
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: aa5e96cad5fc06414a234f75dad0b58c879fc5532b71786b8e3aaa18474e54f1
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "라이브 표시와 파일 배포에서 누락과 재전송 대기를 어느 정도까지 허용할 수 있는지 각각 결정합니다.",
      "explanation": "지연 시간과 데이터 무결성의 우선순위는 용도에 따라 다릅니다."
    },
    {
      "id": "B",
      "text": "TLS를 적용하면 누락과 순서가 자동으로 해결되므로 통신 방식을 별도로 검토할 필요가 없습니다.",
      "explanation": "암호화와 전달 특성은 서로 다릅니다. TLS 사용 여부만으로 용도에 맞는 전달 방식을 판단할 수 없습니다."
    },
    {
      "id": "C",
      "text": "파일을 배포할 때는 수신한 내용이 원본 데이터와 일치하는지 확인할 수 있는 방식을 선택합니다.",
      "explanation": "누락이 허용되지 않는 경우 수신 결과의 무결성을 검증합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "개발 담당자가 라이브 표시와 파일 배포에 공통 통신 방식을 사용할 수 있는지 조사하고 있습니다. 데이터가 누락되었을 때의 영향과 재전송을 기다릴 수 있는 시간은 용도에 따라 다릅니다. 통신 방식을 선택하는 방법으로 잘못된 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "방식 선택",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
