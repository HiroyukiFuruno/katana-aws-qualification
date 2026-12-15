## fund-iam-104
- locale: ko
- revision: 4
- correct: B
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: bb3dcc4996f0087c8a10cdfd5fea65d61aa5c6cbb29096072d73a78db3ba5706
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 主体をEC2/Lambda/人へ変えても、role assume後のtemporary credentialsという境界は同じ。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "역할을 맡은 주체에 권한을 부여하는 IAM 자격입니다.",
      "explanation": "권한 정책을 역할에 연결합니다."
    },
    {
      "id": "B",
      "text": "항상 장기 암호와 장기 액세스 키를 보유합니다.",
      "explanation": "역할을 맡을 때는 일반적으로 STS 임시 자격 증명을 사용합니다."
    },
    {
      "id": "C",
      "text": "EC2와 같은 AWS 서비스가 역할을 맡을 수 있습니다.",
      "explanation": "서비스를 신뢰하는 역할을 구성할 수 있습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "IAM 역할에 대한 잘못된 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM 역할",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "주체와 역할 맡기 조건",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
