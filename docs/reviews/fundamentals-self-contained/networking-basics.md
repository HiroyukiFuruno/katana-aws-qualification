# networking-basics final 12 自己完結性レビュー

## 固定対象

- clone: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/fundamentals-completion-20261216` / `3b6b5e671d43e76408584ca47b8bf0c508ad7043`
- asset: `public/fundamentals/delivery/networking-basics.json`
- asset SHA-256: `3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f`
- contentVersion: `10fa992837b97de879c2348e398c29490b75ed293ea1bb55a8e8cd7fe9e89dcf`
- contentHash: `4322c037c0f2b6fbbf2fbd0e595a3b777eba79436c5280be07c01ca94cc6a20f`

全12問について、日本語deliveryのprompt、全選択肢、各選択肢の解説、正答を個別に実読した。全問で選択肢の解説は非空だった。

## ID別判定

| ID | revision / 正答 | question SHA-256 | 自己完結性 | 確認した対象・前提 |
|---|---:|---|---|---|
| fund-network-001 | 3 / A | `50264c3f9cf7b5bc40ee870d124730138885f1ddc1e25e54b4918c8dce98a5a0` | PASS | EC2、同一IP、SSH/HTTPS、ポートでサービス入口を区別する前提がprompt内にある。 |
| fund-network-002 | 3 / A | `d0e0053bdca95d75237dca4fb1443036c6973be862296db5d9b5d8264857610e` | PASS | SSHは接続可、443 HTTPSは不可、IP到達済みという診断前提と次の確認対象が明記される。 |
| fund-network-101 | 4 / B | `2fa37ac5afe9ef55ee3da2f24d529d37293511ce8bed9310b05b36baf09ffb49` | PASS | クライアント/サーバー、TCPバイト列、順序受信、アプリの注文登録を区別する前提が明記される。 |
| fund-network-102 | 2 / B,C | `052effb129c3106fbda6b39ff978968d6913864d6a1add33ec3f1caf600a199d` | PASS | ライブ音声、遅延した音声の価値、欠落時のアプリ判断、2つ選択という条件が明記される。 |
| fund-network-103 | 3 / B | `f9654900c0a677f2bb4a36222b7cf038b0ddb162dfac1a923f0bfc75bef8f678` | PASS | ライブ表示/ファイル配布、欠落影響、再送待ち時間という比較軸がprompt内にある。 |
| fund-network-104 | 3 / A | `d4da1f5d2e8842a464198536cf244b0b2aaced7366b889db73d5af6076b15937` | PASS | TLS handshake完了後のHTTP 404という段階条件が明記され、判断対象が限定される。 |
| fund-network-105 | 2 / A,B | `6efcd09e4412ff1aad8a606aa7ea89f33a21a12fa18504ad80d1e7e953393cab` | PASS | orders.example、証明書名不一致、HTTP応答なし、TLS検証で2つ選択という前提がある。 |
| fund-network-106 | 2 / B | `b7f86e8298039941f62b4d27ed7c05515297f05cd2a9f0602d6edcd5566bd896` | PASS | TLS成功、GET /orders、HTTP 404という観測済み段階が明記される。 |
| fund-network-107 | 2 / A,B | `d024205b1b528f4a210749ae760e81ba95134eb02bc6c3f12c73e96d99ebf4bb` | PASS | orders.exampleが開けず、失敗段階が未特定という診断開始条件が明記される。 |
| fund-network-108 | 2 / B,D | `4f323abaad39c5a9fc01af182e2749d153732c6d5b9f3f50e0f9240cb8e71160` | PASS | DNS成功、443 TCP拒否、HTTP応答なしという層別の観測条件が揃っている。 |
| fund-network-109 | 4 / A,C | `c55b43256ec02301993323b7bcec54cba0049597993b174ce4f80918a993439f` | PASS | 社内監視元、注文サイトEC2、443 SG変更、効果と許可範囲の確認という対象が明記される。 |
| fund-network-110 | 2 / B,D | `ec654df24d6e4dd8aff40b3c21c49666804ef61ed814001dc5b472ab8365746f` | PASS | DNS失敗、接続先IP未取得という停止段階が明記され、HTTP/TLSを先に扱わない判断ができる。 |

## 結論

設問単独の対象・前提・選択条件について、12/12をPASS。自己完結性に関するP0/P1はなし。

ただし別軸の出典監査として、stage ledgerには102へRFC768、103へRFC768/RFC9293、107/108/110へRoute 53等の補助sourceUrlsが記録されている一方、現行HEADの`questionAdditionalSources`は103のRFC9293/RFC9846しか返さない。したがってstage ledgerの補助URLは現行UIの`QuestionSources`には表示されず、stage証跡と現行UIに差がある。特にprimary `source` がVPC security group rulesの102/103/107/108/110について、補助出典のUI結合を別途解消する必要がある。これは自己完結性とは別の出典provenance P1候補として残す。
