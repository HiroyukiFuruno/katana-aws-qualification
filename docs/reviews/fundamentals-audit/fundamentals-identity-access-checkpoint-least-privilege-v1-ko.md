## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: ko
- revision: 2
- correct: D,A
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 54344914c8e30decc0850ec1d884e9700074b86bed530aea9c2ab7329d66f064
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "개발자가 S3의 입력 접두사에서 이미지를 읽고 출력 접두사에 처리 결과를 쓰는 Lambda 함수의 권한을 제한하고 있습니다. 적절한 정책 두 가지를 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "필요한 접두사와 작업만 허용한다",
      "explanation": "대상 리소스와 작업을 필요한 범위로 제한합니다."
    },
    {
      "id": "A",
      "text": "실행 역할의 임시 자격 증명을 사용한다",
      "explanation": "장기 키를 배포하지 않아도 됩니다."
    },
    {
      "id": "B",
      "text": "모든 AWS 서비스에 대한 관리자 권한을 부여한다",
      "explanation": "요구 사항을 초과하는 과도한 권한입니다."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "IAM 모범 사례",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "최소 권한과 단기 자격 증명",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
