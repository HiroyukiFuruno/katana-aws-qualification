## fund-data-109
- locale: it
- revision: 3
- correct: A,B
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 59686e9737dc711d7a7b99c0a35b4bc6ae62e74ad82842839b1c17cc8b303315
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Misurare dal momento ipotizzato del guasto fino alla possibilità di accettare ordini dopo il passaggio alla destinazione ripristinata.",
      "explanation": "Il tempo include ripristino, cambio connessione e verifica del servizio."
    },
    {
      "id": "B",
      "text": "Collegare l'applicazione alla destinazione ripristinata e verificare un ordine di prova e la lettura degli ordini esistenti.",
      "explanation": "Verifica le operazioni necessarie agli utenti tramite l'applicazione."
    },
    {
      "id": "C",
      "text": "Concludere che il servizio è ripristinato se il job di ripristino termina correttamente.",
      "explanation": "Il job non conferma connessione dell'applicazione né gestione degli ordini."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "Un team simula il guasto del database degli ordini. Ripristina un backup in un altro database e verifica se il servizio può ripartire entro 30 minuti dal guasto. Scegliere due verifiche necessarie.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Test di ripristino di AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Backup e ripristino",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
