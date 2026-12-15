## fund-iam-111
- locale: ko
- revision: 4
- correct: A,E
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 76597f2b328c605afe1f0176dd0c28bf0a44de95f5f83d03960468cb49922ba5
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "항상 모든 버킷에서 삭제할 수 있도록 허용합니다.",
      "explanation": "필요한 대상과 작업으로 제한해야 합니다."
    },
    {
      "id": "B",
      "text": "입력과 출력에 사용하는 S3 버킷 및 접두사를 식별합니다.",
      "explanation": "대상 리소스를 제한합니다."
    },
    {
      "id": "C",
      "text": "작업 역할에 필요한 작업만 부여합니다.",
      "explanation": "최소 권한 원칙에 부합합니다."
    },
    {
      "id": "D",
      "text": "임시 자격 증명을 사용할 수 있는 역할을 고려합니다.",
      "explanation": "장기 키를 배포하지 않아도 됩니다."
    },
    {
      "id": "E",
      "text": "개발 담당자의 개인 액세스 키를 작업 설정에 복사합니다.",
      "explanation": "개인 키를 공유하면 추적과 취소가 어려워집니다."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "개발 담당자는 CSV 수집 작업에 S3 입력 버킷의 CSV 읽기와 출력 버킷에 결과 쓰기만 허용합니다. 권한을 부여하는 방법으로 잘못된 두 가지를 선택하십시오.",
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
