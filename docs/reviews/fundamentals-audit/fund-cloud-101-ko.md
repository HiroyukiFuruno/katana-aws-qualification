## fund-cloud-101
- locale: ko
- revision: 2
- correct: A
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 71822df26659dc6b3fa45bdbd89decda6b64d2b06c3d1d985d9674324a575604
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が一定でもelasticityではなく固定容量比較になるが、従量/需要変動ならcloud elasticityの利点が成立。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "필요할 때 컴퓨팅 리소스를 요청하고 사용량에 따라 용량을 조정한다.",
      "explanation": "온디맨드 리소스는 필요할 때 사용하고 실제 사용량을 바탕으로 조정합니다."
    },
    {
      "id": "B",
      "text": "몇 년 후의 최대 인스턴스 수를 처음부터 고정한다.",
      "explanation": "최대치를 고정하면 사용량에 따른 조정이 불가능합니다."
    },
    {
      "id": "C",
      "text": "사용량을 측정하지 않고 가장 큰 크기로 변경한다.",
      "explanation": "측정하지 않으면 필요한 성능과 불필요한 비용을 판단할 수 없습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "회계 팀은 월말에만 컴퓨팅 수요가 증가하는 내부 집계 작업을 클라우드로 이전합니다. 필요할 때만 컴퓨팅 리소스를 사용하고 사용 실적을 바탕으로 용량을 조정하는 정책에 맞는 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: 클라우드 컴퓨팅의 6가지 이점",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "온디맨드 사용",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
