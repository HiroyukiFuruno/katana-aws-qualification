# domain-dns final 12 自己完結性レビュー

- 対象 clone: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/fundamentals-completion-20261216`
- HEAD: `3b6b5e671d43e76408584ca47b8bf0c508ad7043`
- delivery: `public/fundamentals/delivery/domain-dns.json`
- delivery SHA-256: `f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83`
- contentVersion: `b40b0223d249a5ffd6bf65a3f60809f203137736eb391493120628a43934afd6`
- contentHash: `a62225d00001787d0db46549fb958c2fc736285dfa9dad4df3c93acf956073bc`

## 判定

現行日本語 delivery の final 12 問について、prompt、全 choices の本文・解説、正答、revision を個別に実読した。さらに `public/fundamentals/content.json` の同一 ID の `learning.concept/reason` と照合した。12/12 件で、対象・前提・要求が設問単独から読み取れ、正答の理由も choices の説明と learning で閉じている。自己完結性の P0/P1 はなし。

`learning` は delivery JSON ではなく正本 `public/fundamentals/content.json` 側から確認した。

| ID | rev | 正答 | question SHA-256 | 単独で分かる対象・前提・要求 / learning の確認 |
|---|---:|---|---|---|
| fund-dns-001 | 3 | B,C | `a1a5b4ed516dfe95e0384a704701dcb56da2ebcd7472dc2a2b3a10e65aee33e0` | www.example.com の名前解決の役割を前提に、DNSがTLS証明書検証・アプリ認証まで保証するかを二つ選ぶ問題。Aの接続情報、Bの証明書保証、Cの認証責務を読み比べられる。learningはResolver/ホストゾーン範囲、TLSとアプリ認証はDNS外と明示。PASS |
| fund-dns-002 | 3 | A,C | `e4882f6a3ec29d441dbc69c995396e171ca529923258ae4e96b2d6cbdb27dc2a` | VPC内EC2とRoute 53 private hosted zoneを前提に、誤った設定を二つ選ぶ。private zoneの公開化、名前の関連付け、IPハードコードを区別できる。learningは関連VPC内だけの名前解決と運用分離を明示。PASS |
| fund-dns-101 | 2 | A,B | `bb15abcb64b89eab20950e0282de09e903558356f0697b7d8620720446fbea03` | IPv4/IPv6双方で web.example.com に到達する前提から、A と AAAA を選ぶ。MXだけでは到達先レコードにならないことが choices で明確。learningはA=IPv4、AAAA=IPv6を明示。PASS |
| fund-dns-102 | 2 | A | `edbc78cf08597ba0ea78d36768282de7bb03a23f6d3f48acaeae6c0a7d03d42e` | example.com のゾーン頂点をIPv6対応CloudFrontへ向け、alternate domain/certificate済みという前提で誤った設定を選ぶ。頂点CNAME制約とAlias A/AAAAを比較できる。learningはゾーン頂点CNAME制約を明示。PASS |
| fund-dns-103 | 3 | A | `d49a92bbf4e3ac22c5439d09fc9005bf492df25c7d951366f4e57b53ed5784e4` | 別管理の api.vendor.example.net を api.example.com から参照する前提で、CNAME/AAAA/CAAの役割を比較しレコードを選ぶ。learningはCNAMEが別DNS名を指すことを明示。PASS |
| fund-dns-104 | 3 | B | `cf0089adb7c58b1223412b3102c0d7852403f014841588109dd62aca329e582d` | CloudFrontへ名前解決できるがHTTPS証明書エラーという観測から、DNSではなく証明書名・期限・CloudFront設定を調べる問題。TTLやMX置換を誤答として切り分けられる。learningはDNSとTLSの責務分離を明示。PASS |
| fund-dns-105 | 2 | A | `7c85977771f0341feba01ce12949207fb9878e65db685dfc3aa5a929729f62e7` | authoritative DNSは新IPだが一部利用者が旧IPを見るという観測から、再帰Resolverの旧TTLキャッシュを選ぶ。learningは旧キャッシュが旧TTL満了まで残ることを明示。PASS |
| fund-dns-106 | 3 | B,C | `4156ec6b2b25a0a7101003a6ecbbd663f8f2cca39a506a0eb77695e301f68652` | 翌日のRoute 53切替で旧endpoint利用者を継続させる運用条件から、切替前のTTL短縮と旧キャッシュ満了まで旧endpointを維持する計画を二つ選ぶ。learningは切替をキャッシュ有効期限前提で設計することを明示。PASS |
| fund-dns-107 | 3 | A | `3fbf3da2cf7e06620c07bb3e5d56fc6e85762b0277b72971e7a9d1f401a2418a` | TTL=300のAレコードを再帰Resolverが取得した前提で、TTLの意味に関する誤説明を選ぶ。キャッシュ最大時間とHTTP応答、問い合わせ数制限を区別できる。learningはTTLが秒単位のキャッシュ時間で問い合わせ件数を制限しないと明示。PASS |
| fund-dns-108 | 2 | B | `6134bafe748109cdfb5adf990dcd85c3866660bf08a79859aa771fa00445acb8` | CloudFrontへ名前解決済みだがHTTP 502という観測から、originのhost/protocol/portやログを調べずDNSだけ再作成する誤った調査を選ぶ。learningは名前解決成功後の問題として切り分けることを明示。PASS |
| fund-dns-109 | 2 | B,C | `ae8715de63652192e981640af02ba40a5f5d6c8d410ec92c708af83beb946d40` | Route 53 health check正常でも利用者TLSエラーという観測から、health check条件と証明書名/期限/TLSを別々に確認する二つを選ぶ。learningは監視とTLSの責務を分離することを明示。PASS |
| fund-dns-110 | 2 | A,C | `d6cb521c2071d70dc405535b1654a9ee0899a2d7a2cd5565c229a624007b5503` | 同名のpublic/private hosted zoneがありVPC内外で異なる宛先を返す前提から、private zone公開化とIPハードコードを誤りとして選ぶ。public zone維持とVPC association/応答確認の選択肢も比較可能。learningはprivate zoneの範囲と名前解決管理を明示。PASS |

## 未確認として残した範囲

- この台帳は日本語 delivery の自己完結性確認であり、AWS公式URLの到達性・一次資料の内容、9翻訳の意味監査、実環境のDNS応答は対象外。
- `learning` の確認対象は同一IDの正本 `content.json` の concept/reason。delivery側の `learning: null` を欠落とは扱わず、既存ローダーの正本参照仕様に従った。
