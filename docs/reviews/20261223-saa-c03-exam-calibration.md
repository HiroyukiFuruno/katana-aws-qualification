# SAA-C03 模試の出題調整

## 目的

既存325問を削除・改稿せず、SAA-C03の模試を、要件からAWS上の構成を選ぶ練習に寄せる。SAPなど他資格は変更しない。

- [AWS公式のSAA-C03試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-associate-03.html)
- [AWS公式のSAA-C03サンプル](https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Sample-Questions.pdf)
- [AWS公式のSAP-C03試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03.html)

## 選定基準

- 模試候補: よく使うサービス・構成を要件で比較する。例: S3へのプライベート接続、Auroraの読み取り分離、SQS FIFOの順序制御、RDSの時点復元、S3ストレージクラスの選択。複数選択や、構成に必要な設定の判断も残す。
- 発展側: 組織全体の例外統制、製品固有のAPI設定名の想起、細かな制御仕様などを正答条件とする問題。例: KMSグラントの暗号化コンテキスト制約、AWS BatchのN_TO_N依存、ARCのアサーションルール。今回の候補外には、これらの発展問題に加え、初回調整で標準候補に含めていない問題もある。「試験範囲外」と判定したわけではない。
- 公開例題は校正の目安で、本試験の難易度や合格確率を測定したわけではない。

## 変更の境界

新規模試の抽出と、学習の問題セットだけ変更。65問・130分・分野別19/17/16/13は維持。設問ID、本文、正答、翻訳、保存済みの試験と学習履歴は変更せず、試験再開時は従来どおり全問題バンクから照合する。候補外の問題は「発展演習」で利用可能。
新規・改版した問題を模試候補に加えるときは上記基準で再点検し、候補ID一覧を更新する。
