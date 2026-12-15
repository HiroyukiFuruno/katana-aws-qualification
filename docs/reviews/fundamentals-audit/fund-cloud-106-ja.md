## fund-cloud-106
- locale: ja
- revision: 3
- correct: C,D
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: e8bcd78563fe252be68353d31b914e7a15ba09985e556620791923a560eb1190
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "利用するサービスによって、利用者が管理する範囲は変わる。",
      "explanation": "AWSが管理する層と利用者が管理する層は、サービスごとに異なります。"
    },
    {
      "id": "B",
      "text": "S3の保存データに誰がアクセスできるかは利用者が確認する。",
      "explanation": "データ権限は利用者側の責任です。"
    },
    {
      "id": "C",
      "text": "マネージドサービスなら、利用者による安全設定はすべて不要になる。",
      "explanation": "データやアクセス許可の責任は残ります。"
    },
    {
      "id": "D",
      "text": "EC2のゲストOS更新とAWS施設の入退室管理は、どちらもAWSが担当する。",
      "explanation": "EC2のゲストOSは利用者、物理施設の安全管理はAWSが担当します。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "S3に保存するデータとEC2上のアプリケーションを使うチームが、AWSと利用者の責任範囲を確認しています。責任共有モデルについて、誤っている説明を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "マネージドでも残る担当",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
