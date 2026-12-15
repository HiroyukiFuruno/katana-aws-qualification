## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: es
- revision: 2
- correct: D
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: ecc8cf2e1b489a186930026a439f32a8e83f979eb42cfbf8150964227b73de5a
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "Un responsable de operaciones concede a un proceso por lotes ejecutado en AWS permiso para escribir en S3 únicamente durante las 3 horas que está en ejecución. Seleccione una forma de conceder permisos que cumpla este requisito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "La entidad principal del proceso por lotes asume un rol de confianza y realiza únicamente las operaciones de S3 necesarias mediante credenciales temporales.",
      "explanation": "Las condiciones de confianza, los permisos y la duración pueden separarse."
    },
    {
      "id": "A",
      "text": "Entregar claves de administrador permanentes a todos los desarrolladores.",
      "explanation": "Son credenciales compartidas excesivas y de larga duración."
    },
    {
      "id": "B",
      "text": "Hacer que S3 permita escrituras anónimas públicamente.",
      "explanation": "No se pueden limitar la entidad principal ni el destino."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Roles de AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Condiciones de la entidad principal y de la asunción del rol",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
