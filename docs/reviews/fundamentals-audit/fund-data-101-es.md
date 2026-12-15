## fund-data-101
- locale: es
- revision: 2
- correct: A
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: cfe5353eb4c7d9d3a3916c895715aae8f235e44a6eb2af8b47ed1c72d8764934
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Usar HTTPS/TLS",
      "explanation": "HTTPS/TLS protege los datos en tránsito."
    },
    {
      "id": "B",
      "text": "Activar solo el cifrado en reposo de S3",
      "explanation": "Cifrar únicamente el destino de almacenamiento no protege la ruta hasta la API."
    },
    {
      "id": "C",
      "text": "Registrar el nombre de la clave de KMS",
      "explanation": "Mostrar información de la clave no cifra las comunicaciones."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-101",
  "objectiveId": "encryption",
  "prompt": "Un administrador web quiere impedir que terceros presentes en la ruta de comunicación lean la información de los clientes cuando se envía desde un navegador a una API de pedidos. Seleccione una configuración que responda directamente a este requisito.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "Protección de datos de AWS",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Protección en tránsito",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
