## fundamentals.networking-basics.checkpoint.transport.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 0092ad5c5a45dfa557b89bc0bb892ba508f540c26cc6ecddac8a8dcefa857d12
- source URLs: https://www.rfc-editor.org/rfc/rfc768|https://www.rfc-editor.org/info/rfc768/
- AWS URL: https://www.rfc-editor.org/rfc/rfc768
- display URL: https://www.rfc-editor.org/rfc/rfc768.html
- display sources: https://www.rfc-editor.org/rfc/rfc768=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TCPとUDPは配送の責任をどう置くかで選ぶ",
  "prompt": "ライブ音声を配信する開発者は、遅れて届く古い音声よりも再生の継続を優先します。パケットが欠けた場合の再生方法はアプリケーションで決められます。通信方式の選び方として適切なものを1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "UDPを候補にし、受信順の調整と欠落時の再生をアプリケーションで設計する。",
      "explanation": "UDPは配送や順序を保証しないため、使用期限に合わせた欠落処理や並べ替えをアプリケーションで決めます。"
    },
    {
      "id": "B",
      "text": "TCPを選び、遅れているデータの再送が再生時間に影響しないと見込む。",
      "explanation": "TCPでは欠落した区間の再送を待つことがあるため、再生遅延の要件と照合が必要です。"
    },
    {
      "id": "C",
      "text": "UDPを選び、受信順に再生すれば送信順が保たれると見込む。",
      "explanation": "UDPでデータグラムが送信順に届くことは保証されません。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "RFC 768 — User Datagram Protocol",
    "url": "https://www.rfc-editor.org/rfc/rfc768"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "transport",
  "objectiveId": "transport",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
