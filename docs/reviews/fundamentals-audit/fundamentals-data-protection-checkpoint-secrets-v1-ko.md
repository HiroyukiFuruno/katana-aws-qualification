## fundamentals.data-protection.checkpoint.secrets.v1
- locale: ko
- revision: 2
- correct: D
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: b8e2b2ce1cfcc670dcc3393d6a96a739adc1cdeae601bc0c7d2e1acae835a9d3
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "비밀 정보의 저장, 검색 및 표시 분리",
  "prompt": "운영 관리자가 주문 애플리케이션에서 사용하는 외부 API 토큰을 소스 코드와 오류 로그에서 발견했습니다. 비밀 정보 관리를 개선할 조치를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "모니터링을 위해 로그를 모든 사람에게 공개한다",
      "explanation": "유출 범위가 넓어집니다."
    },
    {
      "id": "B",
      "text": "다른 소스 파일로 이동한다",
      "explanation": "평문 문제가 남아 있습니다."
    },
    {
      "id": "C",
      "text": "실행 역할을 관리자 역할로 설정한다",
      "explanation": "저장 및 표시 문제를 해결하지 못합니다."
    },
    {
      "id": "D",
      "text": "Secrets Manager로 이동하고, 검색 주체를 제한하며, 로그에서 값을 제거한다",
      "explanation": "저장, 검색 및 표시를 분리할 수 있습니다."
    }
  ],
  "source": {
    "label": "AWS Secrets Manager 사용 설명서",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "저장, 검색 및 표시를 분리할 수 있습니다.",
    "concept": "비밀 정보"
  }
}
```
