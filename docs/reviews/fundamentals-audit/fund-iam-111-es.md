## fund-iam-111
- locale: es
- revision: 4
- correct: A,E
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 193c715db0ec45e1d90d70d3840fdae25deea5d6e4d2dc86befdc88b8c14102f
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Permitir siempre la eliminación en todos los buckets.",
      "explanation": "Los destinos y las acciones deben limitarse a lo necesario."
    },
    {
      "id": "B",
      "text": "Identificar los buckets y prefijos de S3 utilizados para la entrada y la salida.",
      "explanation": "Esto limita los recursos de destino."
    },
    {
      "id": "C",
      "text": "Conceder al rol del trabajo únicamente las operaciones necesarias.",
      "explanation": "Esto sigue el principio de mínimo privilegio."
    },
    {
      "id": "D",
      "text": "Considerar un rol que pueda utilizar credenciales temporales.",
      "explanation": "Esto evita distribuir claves de larga duración."
    },
    {
      "id": "E",
      "text": "Copiar la clave de acceso personal del desarrollador en la configuración del trabajo.",
      "explanation": "Compartir claves personales perjudica el seguimiento y la revocación."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "Un desarrollador permite que un trabajo de ingesta de CSV lea los archivos CSV del bucket de entrada de S3 y escriba los resultados en el bucket de salida, y nada más. Seleccione dos formas incorrectas de conceder permisos.",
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
