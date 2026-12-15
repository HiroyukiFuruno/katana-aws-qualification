## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: d8867c843f0b4134bb44e868571bdb4d764ce6b7cfd3a0307724b35091bfe229
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Scegli la fase successiva in base alle evidenze, non alle modifiche",
  "prompt": "Aprendo orders.example, il browser segnala che il nome del certificato TLS presentato dal server non corrisponde alla destinazione. Non è stata ottenuta alcuna risposta HTTP. Quali informazioni bisogna confrontare?",
  "choices": [
    {
      "id": "A",
      "text": "orders.example richiesto dal browser e i Subject Alternative Names (SAN) del certificato presentato.",
      "explanation": "Verificare che il certificato effettivamente presentato copra il nome host della destinazione."
    },
    {
      "id": "B",
      "text": "Solo il periodo di validità del certificato e l’orologio del browser.",
      "explanation": "Controllare il periodo di validità non mostra se il certificato contiene il nome host della destinazione."
    },
    {
      "id": "C",
      "text": "Il corpo della risposta HTTP 404 e l’elenco delle pagine del server web.",
      "explanation": "La connessione si è fermata durante TLS, quindi non è arrivato alcun corpo di risposta HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
