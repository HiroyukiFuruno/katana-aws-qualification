# routing-connectivity final12 自己完結性レビュー

実施日: 2026-12-16
対象clone: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
branch: release/fundamentals-completion-20261216
asset SHA-256: `2ad500cb7f979807bf15015bea63bec2b84e7ff291b78e67702d83057ee6bde6`
contentHash: `7acc26672e68697133e99cad3ed3ef240faf020f21d0c4037ad403145c486546` / contentVersion: `6c88bb3332969a828593bb1eee9927f8edc6c7d63459a5d755faa0ab35e8ac7a`

## 判定
### fund-route-001 — PASS
- revision: `2`; correct: `A`; requiredChoices: `1`
- prompt: AWSのネットワーク担当者がVPCのサブネットに関連付けたルートテーブルを確認しています。テーブル内の1件のルートは、何を対応付けますか。正しいものを1つ選んでください。
- choices/explanation:
  - `A` 宛先 CIDR またはプレフィックスリストと、パケットを送るターゲット → ルートは、指定した宛先範囲に一致するパケットの送り先を決めます。
  - `B` セキュリティグループで受信を許可するポートだけ → 受信を許可するポートは、セキュリティグループなどのルールで指定します。
  - `C` DNS 名をパブリック IP アドレスに解決する規則 → 名前解決は DNS が担います。
- joined learning.reason: 送信先が一致した場合、そのルートのターゲットへ通信を送ります。
- joined learning.concept: ルートの宛先とターゲット
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-002 — PASS
- revision: `3`; correct: `C`; requiredChoices: `1`
- prompt: 運用担当者が、同じVPCのルートテーブルに10.0.0.0/8と10.1.0.0/16がある状態で、10.1.2.3宛ての通信を調べています。ほかの条件は同じとした場合の経路選択について、誤っている説明を1つ選んでください。
- choices/explanation:
  - `A` 宛先の10.1.2.3は、10.0.0.0/8の範囲に含まれる。 → 10.0.0.0/8は、最初の8ビットが10のIPv4アドレスを含みます。
  - `B` 宛先の10.1.2.3は、10.1.0.0/16の範囲にも含まれる。 → 10.1.0.0/16は、先頭の2オクテットが10.1のIPv4アドレスを含みます。
  - `C` 10.0.0.0/8の範囲の方が広いので、そのルートを使う。 → 両方に一致する候補のうち、より長く具体的なプレフィックスを持つ /16 のルートが優先されます。
- joined learning.reason: 10.1.2.3は両方の宛先範囲に一致しますが、より長く具体的なプレフィックスを持つ10.1.0.0/16のルートが選ばれます。
- joined learning.concept: 最長プレフィックス一致
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-003 — PASS
- revision: `2`; correct: `A,C`; requiredChoices: `2`
- prompt: ネットワーク担当者がVPCピアリングを経由する注文APIを調査しています。呼び出しは相手VPCのサブネットまで届きますが、呼び出し元は応答を受信できません。追加の調査として正しいものを2つ選んでください。
- choices/explanation:
  - `A` 相手VPCに送信元CIDRへの戻りルートがあるか確認する → 正解です。双方向通信には戻り経路が必要です。
  - `B` ルートテーブルがDNS名を解決するか確認する → 名前解決はDNSの責務です。
  - `C` 両側のセキュリティグループとネットワーク ACL の許可を確認する → 正解です。経路とフィルタは別の制御点です。
  - `D` ローカルルートを削除する → VPC内通信のためのローカルルートを削除する必要はありません。
- joined learning.reason: 受信側の戻りルートと、両側で通信を許可する設定をそれぞれ確認します。
- joined learning.concept: プライベート接続の戻り経路
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-004 — PASS
- revision: `2`; correct: `C,E`; requiredChoices: `2`
- prompt: Web担当者は、インターネット上の利用者からVPC内のEC2へIPv4のHTTPS接続を直接受け付けたいと考えています。インターネットから到達できる条件の説明として誤っているものを2つ選んでください。
- choices/explanation:
  - `A` サブネットのルートテーブルに、インターネットゲートウェイへのルートを追加する。 → インターネットとの通信に使う経路が必要です。
  - `B` EC2 にパブリック IPv4 アドレスまたは Elastic IP アドレスを割り当てる。 → EC2 を IPv4 でインターネットから直接利用できるようにするために必要です。
  - `C` プライベートサブネットに NAT ゲートウェイを置けば、インターネットゲートウェイは不要になる。 → この構成で EC2 を IPv4 で直接公開するには、インターネットゲートウェイが必要です。
  - `D` セキュリティグループで対象の HTTPS 通信を許可する。 → 経路の設定に加え、必要な通信を許可します。
  - `E` EC2 にプライベート IPv4 アドレスだけを割り当てても、インターネットゲートウェイが自動で変換する。 → IPv4 の直接通信には、EC2 に対応するパブリック IPv4 アドレスまたは Elastic IP アドレスが必要です。
- joined learning.reason: EC2にパブリックIPv4またはElastic IP、サブネットにインターネットゲートウェイへのルートが必要です。通信を許可する設定も確認します。
- joined learning.concept: EC2へのIPv4インターネット接続
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-005 — PASS
- revision: `2`; correct: `B`; requiredChoices: `1`
- prompt: 運用担当者はパブリックIPv4を持たないEC2から、インターネット上の配布元に接続して更新ファイルを取得させたいと考えています。パブリックNATゲートウェイの使い方として正しいものを1つ選んでください。
- choices/explanation:
  - `A` 外部からEC2へ新規SSH接続を開始させる → NAT ゲートウェイは、EC2 などプライベートサブネット側から開始した外向き通信に使えます。
  - `B` EC2から開始した外向き通信の出口にする → 正解です。
  - `C` 全セキュリティグループ ルールを不要にする → NATは許可機構を置き換えません。
- joined learning.reason: EC2から始めた通信は、パブリックNATゲートウェイとインターネットゲートウェイを通ってインターネットへ出られます。
- joined learning.concept: プライベートサブネットの外向き通信
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-006 — PASS
- revision: `2`; correct: `C`; requiredChoices: `1`
- prompt: 運用担当者が、プライベートサブネットの EC2 から、アベイラビリティーゾーン単位で配置したパブリック NAT ゲートウェイ経由で外部 API に接続できない原因を調べています。手掛かりの解釈として誤っているものを1つ選んでください。
- choices/explanation:
  - `A` プライベートサブネットのデフォルトルートが NAT ゲートウェイを指すか確認する。 → EC2 から NAT ゲートウェイまでパケットを送る経路が必要です。
  - `B` NAT ゲートウェイを置いたパブリックサブネットに、インターネットゲートウェイへのルートがあるか確認する。 → NAT ゲートウェイからインターネットへ出る経路が必要です。
  - `C` NAT ゲートウェイから ping の応答がないことだけで、故障したと判断する。 → NAT ゲートウェイ自体は ping に応答しません。稼働状態、経路、通信の許可を確認します。
- joined learning.reason: NATゲートウェイ自身へのpingを接続確認に使えません。ルート、関連するフィルタ、接続先の応答を確認します。
- joined learning.concept: NATゲートウェイを経由する経路の調査
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-007 — PASS
- revision: `2`; correct: `A,C`; requiredChoices: `2`
- prompt: AWSの設計担当者が、VPCでリクエストとその応答を許可するルールを選びます。セキュリティグループとネットワークACLの動作として正しいものを2つ選んでください。
- choices/explanation:
  - `A` セキュリティグループはステートフルで、許可した通信への応答を接続状態に基づいて通す。 → 許可した通信への応答に、逆向きのルールを追加する必要はありません。
  - `B` ネットワーク ACL はインスタンス単位で適用され、接続状態を追跡する。 → ネットワーク ACL はサブネット単位で適用され、接続状態を追跡しません。
  - `C` ネットワーク ACL ではインバウンドとアウトバウンドを別々に許可する。 → ネットワーク ACL は通信の方向ごとにルールを評価します。
  - `D` ルートがあればネットワーク ACL は評価されない。 → ルートで送り先が決まっても、通信を通すかはネットワーク ACL でも別に評価します。
- joined learning.reason: セキュリティグループは接続状態を追跡します。ネットワークACLは方向ごとにルールを照合します。
- joined learning.concept: 接続状態を追跡するフィルタと追跡しないフィルタ
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-008 — PASS
- revision: `2`; correct: `B,D`; requiredChoices: `2`
- prompt: ネットワーク担当者が、別サブネットにあるApplication Load BalancerとEC2間のHTTPS接続をネットワークACLで制御します。設定時の判断として誤っているものを2つ選んでください。
- choices/explanation:
  - `A` ALB を配置したサブネットとEC2 を配置したサブネットで往復方向のネットワーク ACL ルールを確認する → ネットワーク ACLはステートレスです。
  - `B` セキュリティグループがステートフルならネットワーク ACL のアウトバウンド ルールは不要である → 正解です。ネットワーク ACLは独立してアウトバウンドも評価します。
  - `C` 戻りのエフェメラルポートを考慮する → ネットワーク ACL設計で必要です。
  - `D` ネットワーク ACLはEC2だけに適用されるのでALB を配置したサブネットは見ない → 正解です。ネットワーク ACLはサブネットに適用されます。
- joined learning.reason: ALBとEC2の各サブネットで、要求と応答の両方向に必要なポートを許可します。
- joined learning.concept: サブネット境界の通信許可
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-009 — PASS
- revision: `2`; correct: `B`; requiredChoices: `1`
- prompt: 運用担当者は、VPC内の注文APIが意図したIPに名前解決され、EC2のアプリケーションが443番ポートで待ち受けていることを確認しました。それでも別のサブネットから接続できません。次に確認する内容として正しいものを1つ選んでください。
- choices/explanation:
  - `A` セキュリティグループだけを全開放してからルートを作る → 制御を除去せず、経路と各フィルタを調べます。
  - `B` ルート、サブネット境界のネットワーク ACL、ネットワークインターフェイスに適用されるセキュリティグループを確認する。 → 経路と二つの通信制御を分けて調べます。
  - `C` ネットワーク ACLを削除してから宛先を確認する → 変更で証拠を壊さずに診断します。
- joined learning.reason: 対象のサブネット間のルートと、ネットワークACL、リソースのセキュリティグループを調べます。
- joined learning.concept: 宛先を確認した後の接続経路の調査
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-010 — PASS
- revision: `3`; correct: `B`; requiredChoices: `1`
- prompt: 運用担当者が、インターフェイスVPCエンドポイント経由でAWSサービスに接続できない原因を調べています。サービス名はエンドポイントENIのプライベートIPアドレスに解決されます。次の調査方針として誤っているものを1つ選んでください。
- choices/explanation:
  - `A` サービス名がエンドポイントENIのプライベートIPアドレスに解決されるか確認する。 → 想定したエンドポイントを使うには、名前がそのエンドポイントのアドレスに解決される必要があります。
  - `B` 名前解決に成功したので、送信元サブネットのルート、送信元ENIのセキュリティグループのアウトバウンド許可、エンドポイントENIのセキュリティグループのインバウンド許可を確認しない。 → 名前解決に成功しても、経路や通信の許可に問題が残っている場合があります。
  - `C` VPC エンドポイントポリシーが適用される場合、呼び出し元、操作、対象リソースが許可されているか確認する。 → 通信できる場合でも、エンドポイントポリシーによって必要な操作が拒否されることがあります。
- joined learning.reason: 名前解決を確認した後も、送信元サブネットからエンドポイントENIへの経路と、送信元・エンドポイントENIの両端で通信を許可する設定が必要です。
- joined learning.concept: インターフェイスVPCエンドポイントの到達性
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-011 — PASS
- revision: `2`; correct: `A,C`; requiredChoices: `2`
- prompt: 設計担当者は、重複のないCIDRを使う二つのVPCでピアリングを承認し、一方のEC2からもう一方の内部APIを呼び出したいと考えています。通信前に確認すべき設定を2つ選んでください。
- choices/explanation:
  - `A` 両VPCのルートテーブルに相手CIDRへのルートを置く → 正解です。VPC ピアリング接続を作成しても、各サブネットのルートテーブルに経路は自動で追加されません。
  - `B` セキュリティグループとネットワーク ACLは自動で全開放される → 許可設定は自動変更されません。
  - `C` 両側で必要なセキュリティグループとネットワーク ACL の許可を確認する → 正解です。
  - `D` 戻りルートは不要である → 双方向通信には戻り経路が必要です。
- joined learning.reason: 接続を承認した後、両VPCに相手側へのルートを置き、必要な送受信を許可します。
- joined learning.concept: VPCピアリングで必要な経路と許可
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-route-012 — PASS
- revision: `2`; correct: `B,D`; requiredChoices: `2`
- prompt: 別のVPCにある社内APIにクライアントが接続できません。運用担当者は、API名が正しいプライベートIPアドレスを返すことと、送信元サブネットのルートが正しいことを確認しました。調査中も通信は必要な相手とポートに限ります。この条件で誤っている対応を2つ選んでください。
- choices/explanation:
  - `A` 送信元と宛先のセキュリティグループ、ネットワークACL、戻りの経路を確認する。 → 送信元ルートを確認済みでも、通信を許可する規則や応答が戻る経路に原因が残っていることがあります。
  - `B` API名を正しく解決できたので、通信を許可する規則の確認は省く。 → 名前を解決できても、対象のポートで接続できるとは限りません。
  - `C` VPC エンドポイントポリシーが適用される場合、呼び出し元、操作、対象リソースが許可されているか確認する。 → ポリシーが必要な操作を拒否していると、宛先への経路や通信の許可が正しくても呼び出しに失敗します。
  - `D` 調査が終わるまで、すべてのセキュリティグループの通信を全アドレスに開放する。 → 一時的な変更でも通信先を必要な相手とポートに限定するという条件に反します。
- joined learning.reason: 通信の方向と必要なポートを特定し、戻りルートとフィルタを確認することで、許可を広げずに原因を探れます。
- joined learning.concept: 経路が正しい場合の絞り込み
- 対象・前提・要求: promptがルート/宛先/サブネット/NAT/ACL/SG/endpointなどの対象と通信条件を明示し、choices解説とlearningが正誤理由を補完。

## 実表示経路
`LessonAssessment.tsx` は各choice.explanationを表示し、`LearningNotes.tsx` は結合済みlearning.reason/conceptと選択肢フィードバックを表示する。content.jsonの12 IDにlearningを確認した。

## 結論
12問すべて、設問単独で対象・前提・要求が分かり、choice解説とlearning結合後の説明も存在する。問題・翻訳・tracked filesは変更していない。
