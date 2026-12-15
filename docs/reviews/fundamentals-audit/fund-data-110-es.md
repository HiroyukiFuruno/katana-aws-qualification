## fund-data-110
- locale: es
- revision: 3
- correct: B
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: e2aa53edf8e4fbede7084bed5f63a38b658df35bb16ef58d961970873d3cbaab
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "El token está en Secrets Manager y la aplicación lo obtiene mediante un rol de ejecución.",
      "explanation": "Separa el secreto del código y limita el acceso mediante el rol."
    },
    {
      "id": "B",
      "text": "El token está como constante en texto claro en el código fuente y en el historial del repositorio.",
      "explanation": "Debe revocarse en el emisor y sustituirse; el nuevo token se guarda en Secrets Manager y se obtiene con el rol."
    },
    {
      "id": "C",
      "text": "Al registrar errores de la API se omite el campo que contiene el token.",
      "explanation": "Reduce la filtración por registros manteniendo datos de diagnóstico."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "Un operador revisa una aplicación de pedidos que usa un token de una API externa. ¿Qué debe corregir primero para administrar el token de forma segura?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guía del usuario de AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "Almacenamiento de secretos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
