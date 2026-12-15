## fund-iam-109
- locale: ko
- revision: 4
- correct: A,C
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: de5c0a45f1cb44758346eb3ae9a879568db721501bb9460cdc59ee1cf4186f3a
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: GetObjectをPutObjectへ変えても同一対象のexplicit denyがAllowより優先する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "해당 GetObject 작업은 거부됩니다.",
      "explanation": "적용되는 명시적 거부가 Allow보다 우선합니다."
    },
    {
      "id": "B",
      "text": "Allow가 있으므로 항상 성공합니다.",
      "explanation": "Deny를 무시할 수 없습니다."
    },
    {
      "id": "C",
      "text": "Deny를 발생시키는 정책과 조건을 조사합니다.",
      "explanation": "거부의 책임과 범위를 파악할 수 있습니다."
    },
    {
      "id": "D",
      "text": "인증을 다시 수행하면 Deny가 사라집니다.",
      "explanation": "인증을 다시 수행해도 정책은 변경되지 않습니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "동일한 S3 대상에 GetObject Allow와 명시적 거부가 적용됩니다. 올바른 판단 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 정책 평가 로직",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Allow뿐 아니라 명시적 거부도 확인하기",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
