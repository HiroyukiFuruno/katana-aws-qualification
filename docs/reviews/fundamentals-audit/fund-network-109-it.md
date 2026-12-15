## fund-network-109
- locale: it
- revision: 4
- correct: A,C
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: dc5aec0c087bdd07319b854f2f663968dac30538fd8cca8b2a43c885d814a5a9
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Ripetere il test usando la stessa origine, lo stesso nome, la stessa porta e la stessa richiesta di prima della modifica",
      "explanation": "Corretto. In questo modo si mantengono uniformi le condizioni di confronto e si convalida l’ipotesi."
    },
    {
      "id": "B",
      "text": "Terminare senza conservare l’osservazione perché l’operazione è riuscita una volta",
      "explanation": "Questo non permette di distinguere un successo casuale da una correzione permanente."
    },
    {
      "id": "C",
      "text": "Verificare che l’accesso sia limitato alle origini e alle porte necessarie",
      "explanation": "Corretto. In questo modo si conferma che la correzione non ha creato una nuova esposizione eccessiva."
    },
    {
      "id": "D",
      "text": "Consentire permanentemente tutte le porte per paura di un errore",
      "explanation": "In questo modo si perde il principio del privilegio minimo e la causa dell’incidente rimane poco chiara."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "Il personale operativo ha modificato il gruppo di sicurezza in modo che sia possibile connettersi all’istanza EC2 del sito degli ordini sulla porta 443 dall’origine di monitoraggio interna. Seleziona due metodi per verificare l’effetto della modifica e l’ambito delle autorizzazioni.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configurare le regole dei gruppi di sicurezza",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "Verifica della correzione",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
