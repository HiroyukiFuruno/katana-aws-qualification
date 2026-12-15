## fund-data-101
- locale: it
- revision: 2
- correct: A
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: d80f09cd9ffa939d7e1a5575225bdf8214ff22b56d35a9e27fbb9d65b86973ae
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Usare HTTPS/TLS",
      "explanation": "HTTPS/TLS protegge i dati in transito."
    },
    {
      "id": "B",
      "text": "Abilitare solo la crittografia dei dati inattivi di S3",
      "explanation": "La crittografia della sola destinazione di archiviazione non protegge il percorso fino all’API."
    },
    {
      "id": "C",
      "text": "Registrare il nome della chiave KMS",
      "explanation": "Visualizzare le informazioni sulla chiave non crittografa le comunicazioni."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-101",
  "objectiveId": "encryption",
  "prompt": "Un amministratore Web vuole impedire a terze parti presenti nel percorso di comunicazione di leggere le informazioni dei clienti quando vengono inviate da un browser a un’API per gli ordini. Seleziona un’impostazione che soddisfi direttamente questo requisito.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "Protezione dei dati AWS",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Protezione dei dati in transito",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
