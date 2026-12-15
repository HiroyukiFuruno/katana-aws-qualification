## fund-iam-105
- locale: ko
- revision: 4
- correct: C
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 915c4b5f7fe3bf56484ee325dbb0aedd940b2ca2cb4ca34dd7cf53b80860e896
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "필요한 S3 작업만 포함하는 역할을 EC2에 연결합니다.",
      "explanation": "실행 주체에 필요한 최소 권한을 부여합니다."
    },
    {
      "id": "B",
      "text": "애플리케이션은 역할에서 임시 자격 증명을 가져와 사용합니다.",
      "explanation": "장기 키를 배포하지 않고 AWS 작업을 수행할 수 있습니다."
    },
    {
      "id": "C",
      "text": "장기 액세스 키를 소스 코드에 직접 작성합니다.",
      "explanation": "키가 유출될 수 있고 폐기 관리가 필요하므로 피해야 합니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "EC2에서 실행되는 애플리케이션이 S3 버킷의 특정 접두사에 결과를 씁니다. 권한을 부여하는 잘못된 방법을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "EC2용 IAM 역할",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "주체와 역할 수임 조건",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
