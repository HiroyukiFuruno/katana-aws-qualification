## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 4f88ff300becba95e1c91e9c65303d507ee4b59b0305fbd4c5fd96b5b801a5d8
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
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
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "변경이 아니라 증거를 바탕으로 다음 단계를 선택하세요",
  "prompt": "운영 담당자가 브라우저에서 orders.example을 열자 서버가 제시한 TLS 인증서의 이름이 접속 대상과 일치하지 않는다는 메시지가 표시되었습니다. HTTP 응답은 받지 못했습니다. 어떤 정보를 대조해야 하나요?",
  "choices": [
    {
      "id": "A",
      "text": "브라우저가 요청한 orders.example과 제시된 인증서의 주체 대체 이름(SAN)",
      "explanation": "접속 대상 호스트 이름을 실제로 제시된 인증서가 포함하는지 확인합니다."
    },
    {
      "id": "B",
      "text": "인증서의 유효 기간과 브라우저 시간만",
      "explanation": "유효 기간을 확인해도 인증서에 접속 대상 이름이 포함되어 있는지는 알 수 없습니다."
    },
    {
      "id": "C",
      "text": "HTTP 404 응답 본문과 웹 서버의 페이지 목록",
      "explanation": "TLS에서 연결이 멈췄으므로 HTTP 응답 본문은 도착하지 않았습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
