## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: es
- revision: 2
- correct: D,A
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 5eb9bb07b490f2f03b7b57752217f0042b84377a8695f0e46db508ba97d4c953
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "Un desarrollador está restringiendo los permisos de una función de Lambda que lee imágenes de un prefijo de entrada en S3 y escribe los resultados procesados en un prefijo de salida. Elija dos políticas adecuadas.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "Permitir únicamente los prefijos y las acciones necesarios",
      "explanation": "Restringir los recursos de destino y las operaciones al alcance necesario."
    },
    {
      "id": "A",
      "text": "Usar credenciales temporales del rol de ejecución",
      "explanation": "Esto evita distribuir claves a largo plazo."
    },
    {
      "id": "B",
      "text": "Conceder permisos administrativos para todos los servicios de AWS",
      "explanation": "Son permisos excesivos que superan los requisitos."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Prácticas recomendadas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Privilegio mínimo y credenciales de corta duración",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
