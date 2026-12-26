# 資格別の練習問題と模試の品質評価

対象は2026年12月26日の14資格、現行16ファイル、4,925問。日本語を先に校正し、英語・ドイツ語・スペイン語・フランス語・イタリア語・韓国語・ポルトガル語・簡体字・繁体字を同じIDで照合した。MLA-C02の配信用原文は引き続き英語。履歴用の設問は改稿対象に含めない。

## 判断の基準

[AWS公式サンプル](https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Sample-Questions.pdf)の状況、制約、判断、選択数の示し方と、[試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html)の誤答の考え方を参照した。[AIP-C01試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/ai-professional-01/ai-professional-01.html)の実装・運用の観点、[ウカラボの公開例題](https://ukalabo.com/aws-solutions-architect-associate/)の要件の絞り方、[AWS演習道場](https://aws-exam-dojo.com/)の選択肢別解説も比較した。問題文や解答の転載はしていない。

公開条件は各問・各言語の設問と解答がともに90点以上。KAQ独自の編集基準で、受験者の得点や本試験の難度との一致を示すものではない。平均で不合格を相殺しない。

- `bun run quality:questions` で現行分を検査する。日本語のみは `bun scripts/score-qualification.ts --ja`、ID別の点数と減点理由は `bun scripts/score-qualification.ts --json` で取得できる。既存の `content:check` とCIの `check` でも実行する。
- 設問は100点から、選択数の欠落・矛盾30、文脈の不足・形式不整合・正答の漏えい各25、出典や出題範囲の欠落・日本語の問いの欠落各20、命令調の選択指示・対象の曖昧な問い・過密な文各5を引く。対応付けと並べ替えは専用形式で検査する。
- 解答は100点から、正答キーやIDの不整合35、選択肢の重複・欠落と理由の重複・復唱・欠落各25、学習理由や概念の欠落20、日本語で8文字未満の説明15、冗長な判定語・理由の再掲・長さの偏り各5を引く。短文と長さの差は再確認の目安。正答の妥当性は文字数では判断できない。
- 自動検査で全問の技術的正しさや自然な言い回しまで保証することはできない。以下の9問はAWS資料で条件を確かめ、選択肢ごとに成立・不成立を再判定した。語句の調整は同じ版を維持し、要件や選択肢を変えた問題は版を上げた。

## AIP-C01の改版内容

学習目標は、生成AIの実装担当者が必要な変更箇所を特定し、似た設定が要件を満たさない理由を説明できること。図は使わず、判断条件は設問だけで分かるようにした。下表の記号は保存用のIDで、表示順には依存しない。

| ID末尾 | 決め手と正答 | 条件を変えた場合の判断 |
|---|---|---|
| d3-006 | [IAMの属性ベースのアクセス制御](https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/introduction_attribute-based-access-control.html)で主体と資源のtenantを比較する A | ロールを共有しているとARNだけでは区別できない。テナントごとに専用ロールを用意した場合はロールを区別できる。 |
| d3-021 | [KMSグラント](https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/grants.html)で生成操作だけを許可し終了時に取り消す D | 定期的に鍵素材を変えるのが目的ならローテーション。権限の取り消しにはならない。 |
| d2-055 | [SNS統合](https://docs.aws.amazon.com/ja_jp/step-functions/latest/dg/connect-sns.html)でTaskから通知する A | データ整形だけならPassで足りる。SNSの発行には権限も必要になる。 |
| d3-031 | [Bedrockガードレール](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/guardrails-use.html)を用途別に指定する A | 同じ禁止事項を共通管理するなら同じ版を使える。温度を変えても禁止事項は変わらない。 |
| d3-050 | [モデルの暗号鍵](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CreateModelCustomizationJob.html)をジョブ作成時に指定する D | 入力オブジェクトを保護する場合はS3側の暗号化を確認する。 |
| d3-062 | [SCIM](https://docs.aws.amazon.com/ja_jp/singlesignon/latest/userguide/provision-automatically.html)でIdPから同期する B | 発行済みセッションの即時無効化が目的なら、同期だけで完了とは判断できない。 |
| d4-028 | 同じ本番入力を[シャドウテスト](https://docs.aws.amazon.com/ja_jp/sagemaker/latest/dg/shadow-tests.html)で比較する D | 新モデルの応答を一部の利用者に返す検証なら本番バリアントへの分配を使える。 |
| d4-035 | [部分バッチ応答](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/services-sqs-errorhandling.html)で失敗項目を返す D | バッチ全体を失敗させると成功分も再試行される。重複配信対策は別に必要になる。 |
| d4-040 | [SQSロングポーリング](https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/best-practices-setting-up-long-polling.html)で空応答を減らす D | 受信したデータを処理中に他のワーカーから隠す目的なら可視性タイムアウトを調整する。 |

## 追跡と保存

過去の監査は当時の内容に対するもの。変更対象を参照していた3台帳には、旧ファイルのSHA-256を確認して圧縮した原本を対応付けた。解答の表示では、誤答と選び忘れを先に示し、選択肢と重複する説明は各選択肢で一度だけ表示する。独立した総括と追加の確認問題は維持する。

## 改訂前後の照合

基準は e64cf204。各得点欄は改訂前の平均 → 改訂後の平均（改訂後の最低点）。修正数は同じ設問の重複を除いた言語別の件数。

| 言語 | 修正数 | 設問 | 解答 | 90点未満の設問または解答 |
|---|---:|---:|---:|---:|
| en | 273 | 99.989 → 99.989（95） | 99.094 → 99.118（90） | 2 → 0 |
| ja | 636 | 99.519 → 99.930（95） | 98.671 → 98.930（90） | 24 → 0 |
| zh-CN | 339 | 99.997 → 99.997（95） | 99.045 → 99.068（90） | 2 → 0 |
| zh-TW | 346 | 99.997 → 99.997（95） | 99.036 → 99.064（90） | 3 → 0 |
| ko | 235 | 99.770 → 99.770（95） | 99.020 → 99.036（90） | 2 → 0 |
| pt | 303 | 99.946 → 99.946（95） | 99.073 → 99.096（90） | 2 → 0 |
| fr | 290 | 99.832 → 99.832（95） | 99.064 → 99.087（90） | 2 → 0 |
| de | 291 | 99.870 → 99.869（95） | 99.065 → 99.088（90） | 2 → 0 |
| es | 313 | 99.899 → 99.898（95） | 99.071 → 99.086（90） | 2 → 0 |
| it | 288 | 99.909 → 99.909（95） | 99.067 → 99.090（90） | 2 → 0 |
| total | 3314 | 99.873 → 99.914（95） | 99.021 → 99.066（90） | 43 → 0 |

全言語を通じて684個の設問IDを修正。日本語は設問文447問、選択肢または解説220問、両者の重複を除き636問。各言語で一般選択の全部分集合と、対応付け・並べ替えの重複しない全順列（未完了を含む）を比較し、計871,630通りで採点結果が一致した。改版9問の旧版90件は、旧ファイルから抽出した設問と全フィールドが一致した。

## 形式点を通過した問題の再評価

上表は最初の改訂時の形式点。a831fa1d からは、同じ形式検査を維持し、内容の評価を別に行う。基準は [SAA-C03](https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Sample-Questions.pdf)、[DOP-C02](https://d1.awsstatic.com/training-and-certification/docs-devops-pro/AWS-Certified-DevOps-Engineer-Professional_Sample-Questions_C02.pdf)、[ANS-C01](https://d1.awsstatic.com/training-and-certification/docs-advnetworking-spec/AWS-Certified-Advanced-Networking-Specialty_Sample-Questions_C01.pdf) の閲覧できる各10問を比較して決めた。資格ごとに等しい重みで集計した公開例題の判断難度は3.43、誤答の妥当性は68.33。採点規則はKAQ独自のもの。

- 判断難度は、用語の再生を1、単独の条件を適用する判断を2、複数要件の照合を3、制約・因果関係の比較を4、複数領域の統合を5とする。改訂対象では2以上を要求する。実測の受験者正答率とは区別する。
- 誤答を一つずつ採点する。無関係、自己矛盾、設問文だけで除外できるものは0、現場で生じる取り違えは1、条件変更で使える有力な対案は2。各1以上かつ合計4/6以上が必要。対案の成立条件を記録する。元の設問で複数の解が残る場合は原稿から見直す。
- 各選択肢の解説と総合解説の中心的な主張を一次資料と照合する。矛盾0、条件不足1、支持2、未確認は保留。全項目が2で、正答の根拠が成立する場合だけ採用する。平均による救済はしない。
- 本文を隠した状態で、長さや文体から正答が推測できるかも確認した。長い選択肢が必要な場合もあるため、単独で合否を決める材料には使わない。

14資格から抽出した92問のうち74問と、上記の改版9問のうち5問を手直しした。学習目標は、設問の制約に基づいて手段を選び、条件を変えたときに判断が変わる理由を説明できること。図は追加せず、操作の対象・時点・権限を文章だけで特定できるか確認した。たとえば [Scheduler の配信失敗](https://docs.aws.amazon.com/scheduler/latest/UserGuide/configuring-schedule-dlq.html) では、リトライは設定済みで実行ロールの送信権限は未設定と明記した。処理開始後の失敗を扱う選択肢と区別できる。

各IDの版、選択肢順の誤答評点（正答は -）、解説評点（末尾は総合解説）、正答、条件を変えた対案、参考資料は [qualification-depth.json](qualification-depth.json) に記録した。正答キーを渡さずに内容を再検査し、設問と選択肢の修正後に判定が分かれた箇所は条件と資料を再確認した。AIによる編集評価であり、採点を自動で確定しない。

`bun run quality:questions` は日本語原稿の指紋と記録の一致、各項目の下限、資料と条件の記載を検査する。全件の事実を自動判定する機能はない。今回の内容審査の対象外は4,846問で、ファイル単位で残りの原稿の指紋を記録し、変更時に評価漏れを検出する。今後は追加・変更対象を個別に審査し、個別の記録を追加した上で未審査部分の指紋を更新する。旧版は10言語で別ファイルに保存した。
