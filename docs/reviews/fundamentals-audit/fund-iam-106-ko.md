## fund-iam-106
- locale: ko
- revision: 4
- correct: A
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 4ca2cb7215e35dd6f67f49a2ce6d738e4d44018c348a40709f9fbe811cb3b217
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: Principalを人からrole/application/AWS serviceへ変えても、principalはアクセス主体を表す。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "주체는 사람에게만 존재하며 EC2에서 실행되는 애플리케이션에는 존재하지 않습니다.",
      "explanation": "애플리케이션도 역할의 자격 증명을 사용해 요청을 보내는 주체입니다."
    },
    {
      "id": "B",
      "text": "권한을 부여하기 전에 작업 주체를 식별합니다.",
      "explanation": "주체를 모호하게 두지 않고 권한 부여를 설계합니다."
    },
    {
      "id": "C",
      "text": "사람과 애플리케이션이 동일한 장기 키를 공유하지 않도록 합니다.",
      "explanation": "주체를 분리하고 추적해야 합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "사람의 콘솔 작업과 EC2 애플리케이션의 작업 주체에 대한 설명 중 잘못된 것을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM 주체",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "주체와 역할 수임 조건",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
