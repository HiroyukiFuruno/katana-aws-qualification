## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: ko
- revision: 2
- correct: D
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: fc5801e6518f51d0793f8eef37cb6718ef43b4d8a211029d77c92769118ad49b
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "운영 담당자는 AWS에서 실행되는 배치에 실행되는 3시간 동안만 S3에 쓸 수 있는 권한을 부여합니다. 이 요구 사항에 맞는 권한 부여 방법을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "배치 주체가 신뢰할 수 있는 역할을 맡고 임시 자격 증명을 사용하여 필요한 S3 작업만 수행합니다.",
      "explanation": "신뢰 조건, 권한 및 기간을 분리할 수 있습니다."
    },
    {
      "id": "A",
      "text": "모든 개발자에게 영구 관리자 키를 배포합니다.",
      "explanation": "과도하고 장기간 사용하는 공유 자격 증명입니다."
    },
    {
      "id": "B",
      "text": "S3를 익명 쓰기가 가능하도록 공개합니다.",
      "explanation": "주체와 대상을 제한할 수 없습니다."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS IAM 역할",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "주체 및 역할 수임 조건",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
