## fund-network-102
- locale: it
- revision: 2
- correct: B,C
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 04cc3fba51c50df638f85e62fd1123b11665c2cadb791f55dac1daed9987e51e
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 768本文でUDPの配送・重複保護非保証、順序付き信頼配送にはTCPを使うこと、ポートがプロセス識別であることを確認。ライブ音声への適用は推論として分離。
- support: RFC 768本文を確認: UDPは配送・重複保護を保証せず、順序付き信頼配送にはTCPを使う。ポートは送受信プロセス識別であり、ライブ音声への適用は推論として分離。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Quando si usa UDP, occorre decidere dove gestire l’ordine, la ritrasmissione e la perdita.",
      "explanation": "L’applicazione decide la gestione dell’ordine necessaria e il comportamento in caso di dati mancanti."
    },
    {
      "id": "B",
      "text": "UDP garantisce sempre l’ordine e la ritrasmissione, quindi non è necessaria alcuna progettazione aggiuntiva.",
      "explanation": "UDP non fornisce queste garanzie."
    },
    {
      "id": "C",
      "text": "Cambiare il numero di porta consente di ottenere una garanzia di consegna.",
      "explanation": "La porta identifica un servizio; non modifica la garanzia di consegna."
    },
    {
      "id": "D",
      "text": "Poiché continuare ad attendere l’audio oltre la scadenza di riproduzione aumenta la latenza, occorre valutare anche una progettazione che consenta la perdita dell’audio.",
      "explanation": "Per l’audio dal vivo, occorre considerare sia l’attesa di audio scaduto sia l’impatto della perdita dell’audio."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "Un responsabile della distribuzione sta valutando una configurazione che usa UDP per l’audio dal vivo. L’audio vecchio che arriva in ritardo ha poco valore e il comportamento in caso di perdita viene deciso dall’applicazione. Seleziona due affermazioni errate sulle decisioni da prendere quando si usa UDP.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Responsabilità di UDP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
