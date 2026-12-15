## fund-data-110
- locale: it
- revision: 3
- correct: B
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 1791c25d9412570c643512b332691b197283339724f9bb3542530078621bda14
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Il token è in Secrets Manager e l'applicazione lo recupera tramite un ruolo di esecuzione.",
      "explanation": "Separa il segreto dal codice e limita l'accesso con il ruolo."
    },
    {
      "id": "B",
      "text": "Il token è una costante in chiaro nel codice sorgente e nella cronologia del repository.",
      "explanation": "Va revocato presso l'emittente e sostituito; il nuovo token va in Secrets Manager e viene recuperato dal ruolo."
    },
    {
      "id": "C",
      "text": "Il campo con il token è escluso dai log degli errori API.",
      "explanation": "Riduce le perdite dai log mantenendo la diagnosi."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "Un operatore controlla un'applicazione di ordini che usa un token di un'API esterna. Quale punto correggere per primo per gestire il token in sicurezza?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guida per l’utente di AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "Archiviazione dei segreti",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
