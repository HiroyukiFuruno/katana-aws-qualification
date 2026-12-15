## fund-iam-112
- locale: ko
- revision: 4
- correct: C,D
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 6f164728c169a042904f597dcfd5b16f89ec0d9e2bc569f80fc106a831414ab0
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "처리가 수행하는 작업과 대상 리소스를 파악합니다.",
      "explanation": "필요한 권한의 근거가 됩니다."
    },
    {
      "id": "B",
      "text": "실행 주체별로 역할을 분리합니다.",
      "explanation": "주체를 분리하고 추적할 수 있습니다."
    },
    {
      "id": "C",
      "text": "장애 조사를 피하기 위해 모든 작업을 허용합니다.",
      "explanation": "과도한 권한으로 영향 범위가 넓어집니다."
    },
    {
      "id": "D",
      "text": "만료되지 않는 장기 키를 공용 설정에 둡니다.",
      "explanation": "키 유출 시 영향과 취소 관리에 문제가 생깁니다."
    },
    {
      "id": "E",
      "text": "Deny와 조건을 포함하여 실제 액세스를 확인합니다.",
      "explanation": "유효 권한을 확인할 수 있습니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "구매 처리를 추가하는 개발 담당자는 주문 정보를 저장하는 처리와 주문 내용을 참조하는 감사 처리를 별도로 실행합니다. 두 처리에 대한 권한을 설계할 때 잘못된 정책을 두 개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM 모범 사례",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "최소 권한과 단기 자격 증명",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
