## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: a4f88c9f9b009d7317bfd021a9b99f891b0b57fd2bf2b60cb9ccd78b1e23f612
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "IP는 대상이고 포트는 서비스 진입점입니다",
  "prompt": "운영 담당자가 같은 단말에서 하나의 EC2 인스턴스에 연결하고 있습니다. SSH는 성공하지만 HTTPS는 TCP 443번 연결 시 타임아웃되며 TLS 처리로 진행되지 않습니다. 먼저 확인할 항목의 조합을 하나 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "TCP 443번의 인바운드 허용과 웹 서버가 해당 포트에서 수신 대기 중인지 여부",
      "explanation": "SSH와 HTTPS는 서로 다른 포트를 사용합니다. SSH 성공만으로는 TCP 443번의 허용이나 웹 서버의 수신 대기를 확인할 수 없습니다."
    },
    {
      "id": "B",
      "text": "HTTPS 인증서의 유효 기간과 발급 기관",
      "explanation": "TCP 연결이 성립하지 않아 인증서가 제시되는 TLS 처리로 진행되지 않았습니다."
    },
    {
      "id": "C",
      "text": "HTTPS 응답 코드와 리디렉션 대상",
      "explanation": "HTTP 응답이 도착하기 전에 TCP 연결 단계에서 멈췄습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
