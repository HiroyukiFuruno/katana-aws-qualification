## fund-data-104
- locale: ja
- revision: 3
- correct: B,C
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 3f919d42600b947a2b747aad1b7a43a141c6a0d3a0f8296519f013ff2f4dadc5
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html=>https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: roleを別主体へ変えてもS3 read、KMS decrypt、trust policyを分離して確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "実行ロールに対象オブジェクトの読み取りと対象KMSキーでの復号がそれぞれ許可されているかを調べる。",
      "explanation": "オブジェクト取得と復号は別の操作です。それぞれの許可や拒否を確認して、どこで失敗しているか絞り込みます。"
    },
    {
      "id": "B",
      "text": "KMSキーを名前で検索できれば復号は許可されていると判断し、復号権限は調べない。",
      "explanation": "キーを識別できることから、ロールにkms:Decryptが許可されているとは判断できません。"
    },
    {
      "id": "C",
      "text": "実行ロールの信頼ポリシーだけを確認し、APIがロールを引き受けられるならS3の読み取りも許可済みと判断する。",
      "explanation": "信頼ポリシーはロールを引き受けられる主体を決めます。ロールを引き受けられても、S3の読み取りやKMSの復号に必要な許可は別に確認します。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "注文APIの運用担当者は、APIの実行ロールでSSE-KMSによって暗号化されたS3オブジェクトを読み取ると、AccessDeniedが返ることを確認しました。APIは既に実行ロールを引き受けています。この読み取り失敗の調査や対応として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS key policies",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS利用許可",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
