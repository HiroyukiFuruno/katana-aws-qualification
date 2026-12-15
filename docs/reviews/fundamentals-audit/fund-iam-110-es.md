## fund-iam-110
- locale: es
- revision: 4
- correct: B,D
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 13d658ec633a22c44ab144cd842aa8a9366ddb28a4f44a18cb2623eaced8cd4d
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Especificar las acciones necesarias y los recursos de entrada y salida.",
      "explanation": "Esto convierte los requisitos en permisos."
    },
    {
      "id": "B",
      "text": "Conceder permisos de administrador para todos los recursos con el fin de comprobar el funcionamiento.",
      "explanation": "Esto concede más permisos de los necesarios."
    },
    {
      "id": "C",
      "text": "Asignar al principal del trabajo únicamente los roles necesarios.",
      "explanation": "Esto separa los permisos por principal."
    },
    {
      "id": "D",
      "text": "Compartir una sola clave de acceso de larga duración con todas las personas y aplicaciones.",
      "explanation": "No se puede realizar el seguimiento del principal ni revocar la clave."
    },
    {
      "id": "E",
      "text": "Revisar los permisos según el uso real.",
      "explanation": "Se pueden reducir los permisos no utilizados."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "Un administrador de operaciones configura un trabajo de ingesta de CSV que se ejecuta a diario para que pueda leer archivos de la ubicación de entrada y escribir únicamente los resultados del procesamiento. Seleccione dos opciones incorrectas como diseño de mínimo privilegio.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Prácticas recomendadas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Mínimo privilegio y credenciales de corta duración",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
