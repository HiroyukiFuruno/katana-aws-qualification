## fund-network-103
- locale: it
- revision: 3
- correct: B
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 1c66d37bcc0cac6942ca71142ed7590114887600e6f7177b25d68dd785981cdc
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: RFC 768本文でUDPが配送・重複保護・順序を保証しないこと、RFC 9293本文でTCPの信頼性・順序付きbyte streamを確認。AWS security group資料は通信許可の直接事実を支持し、ライブ音声/ファイル配布への適用は推論として分離した。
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
      "text": "Per la visualizzazione dal vivo e la distribuzione di file, determina separatamente quanta perdita e quanta attesa della ritrasmissione possono essere tollerate.",
      "explanation": "Le priorità relative a latenza e integrità dei dati variano in base all’uso."
    },
    {
      "id": "B",
      "text": "L’applicazione di TLS risolve automaticamente la perdita e l’ordine, quindi non è necessario valutare separatamente il metodo di comunicazione.",
      "explanation": "La crittografia e le caratteristiche di consegna sono aspetti distinti. La presenza o l’assenza di TLS da sola non consente di determinare se la consegna sia adatta all’uso."
    },
    {
      "id": "C",
      "text": "Per distribuire file, scegli un metodo che consenta di verificare che il contenuto ricevuto corrisponda ai dati originali.",
      "explanation": "Quando la perdita non è accettabile, verifica l’integrità del risultato ricevuto."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "Uno sviluppatore sta verificando se sia possibile adottare un metodo di comunicazione comune per la visualizzazione dal vivo e la distribuzione di file. L’impatto della perdita di dati e il tempo disponibile per attendere una ritrasmissione variano in base all’uso. Seleziona un’affermazione errata sulla scelta di un metodo di comunicazione.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Scelta del metodo",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
