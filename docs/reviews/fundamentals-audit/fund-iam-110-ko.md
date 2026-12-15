## fund-iam-110
- locale: ko
- revision: 4
- correct: B,D
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 7033b554061f2ffc37de3e58885ab5b1b9438c00289ebf240ae469993c44f4cd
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
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "필요한 작업과 입력 및 출력 리소스를 구체적으로 지정합니다.",
      "explanation": "요구 사항을 권한으로 구체화합니다."
    },
    {
      "id": "B",
      "text": "동작을 확인하기 위해 모든 리소스에 대한 관리자 권한을 부여합니다.",
      "explanation": "필요한 범위를 초과하는 과도한 권한입니다."
    },
    {
      "id": "C",
      "text": "작업 주체에 필요한 역할만 할당합니다.",
      "explanation": "주체별로 권한을 분리합니다."
    },
    {
      "id": "D",
      "text": "하나의 장기 액세스 키를 모든 사람과 모든 애플리케이션이 공유하게 합니다.",
      "explanation": "주체를 추적하거나 키를 취소할 수 없습니다."
    },
    {
      "id": "E",
      "text": "실제 사용량을 확인하여 권한을 재검토합니다.",
      "explanation": "사용하지 않는 권한을 줄일 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "운영 담당자는 매일 실행되는 CSV 수집 작업이 입력 위치에서 파일을 읽고 처리 결과만 쓸 수 있도록 구성합니다. 최소 권한 설계로서 잘못된 항목을 두 개 선택하십시오.",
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
