## fund-data-101
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 5de0e92faf25195d7f679d379b78cada272aa8b1cffbb5a07501420ceeea3aeb
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS URL: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- display sources: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS reachability: original URL resolves via PR304 global/locale alias; supplemental URLs HTTP 200; redirect:error verified
- display resolver: original URL is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, while non-ja resolver displays https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html; supplemental IAM/S3 sources are recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。元source provenanceを保持し、ja表示先・非jaの英語encryption-best-practices表示先・IAM/S3補助URLの実表示先を区別して確認。直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: HTTPS区間をAPI→S3へ変えても各TLS区間を別確認し、保存時暗号化はSSE-KMS等を別に検証する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "使用 HTTPS/TLS",
      "explanation": "HTTPS/TLS 可保护传输中的数据。"
    },
    {
      "id": "B",
      "text": "仅启用 S3 静态数据加密",
      "explanation": "仅加密存储目标无法保护通往 API 的通信路径。"
    },
    {
      "id": "C",
      "text": "将 KMS 密钥的名称写入日志",
      "explanation": "显示密钥信息并不会加密通信。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-101",
  "objectiveId": "encryption",
  "prompt": "Web 管理员希望在将客户信息从浏览器发送到订单 API 时，防止通信路径上的第三方读取内容。请选择一项直接满足此要求的设置。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 数据保护",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "传输中的保护",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
