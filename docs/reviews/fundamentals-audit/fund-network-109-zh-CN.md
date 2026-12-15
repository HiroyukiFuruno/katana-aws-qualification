## fund-network-109
- locale: zh-CN
- revision: 4
- correct: A,C
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: de24636afab537a04d45cce595ea0ab2941555f5ed7d1d21dd6372c12e3de354
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "使用与更改前相同的来源、名称、端口和请求重新测试",
      "explanation": "正确。这样可以保持比较条件一致，并验证假设。"
    },
    {
      "id": "B",
      "text": "因为成功过一次，所以不保留观测结果就结束",
      "explanation": "这样无法区分偶然成功和永久性修复。"
    },
    {
      "id": "C",
      "text": "确认访问是否已限制为所需的来源和端口",
      "explanation": "正确。这样可以确认修复没有造成新的过度公开。"
    },
    {
      "id": "D",
      "text": "因为担心失败而永久允许所有端口",
      "explanation": "这会失去最小权限，并使故障原因变得不明确。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "运维人员更改了安全组，使订单网站的 EC2 能够从内部监控源通过 443 端口连接。请选择两种确认更改效果和允许范围的方法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "配置安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "验证修复",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
