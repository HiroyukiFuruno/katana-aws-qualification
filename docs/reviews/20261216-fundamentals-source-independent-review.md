# 現行formal ledger 独立レビュー: network-102/103/110

- repo: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/fundamentals-192-completion-20261216`
- 対象: 現行 `docs/reviews/20261216-fundamentals-audit-ledger.json`、`docs/reviews/fundamentals-audit/`、`src/question-source-overrides.json`
- stageは参照していない。trackedファイルは変更していない。

## 192問全体と既存48 / 追加144

- current entries: 192; locale cells: 1920
- HEAD時点 entries: 48; currentとの共通48件は entry全体が完全一致（変更0件）。
- current追加: 144件。
- 全1,920 evidence fileのSHA: ledger記録と一致。
- 全1,920 evidenceにAWS URL/display URL/display sources/support/question SHAの必須行あり。

## 対象30セルの結果

|ID|revision|10 locale evidence SHA|stale文言|display/source整合|判定|
|---|---:|---:|---|---|---|
|`fund-network-102`|2|10/10|0|10/10|PASS|

`fund-network-102` display/source:
- ja: display=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html; sourceUrls=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html
- en: display=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html; sourceUrls=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html
|`fund-network-103`|3|10/10|0|10/10|PASS|

`fund-network-103` display/source:
- ja: display=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html; https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html; https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html; sourceUrls=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html; https://www.rfc-editor.org/rfc/rfc9293.html; https://www.rfc-editor.org/rfc/rfc9846.html
- en: display=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html; https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html; https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html; sourceUrls=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://www.rfc-editor.org/rfc/rfc768.html; https://www.rfc-editor.org/rfc/rfc9293.html; https://www.rfc-editor.org/rfc/rfc9846.html
|`fund-network-110`|2|10/10|0|10/10|PASS|

`fund-network-110` display/source:
- ja: display=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html; sourceUrls=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html; https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- en: display=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html; sourceUrls=https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html; https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html; https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html

## override label / URL 実出力

- `fund-network-102@2`: `RFC 768 User Datagram Protocol` → `https://www.rfc-editor.org/rfc/rfc768.html`
- `fund-network-103@3`: RFC 768 / RFC 9293 / RFC 9846の各labelと`.html` URLが一致
- `fund-network-110@2`: `Troubleshooting Amazon Route 53` → `https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html`
- `questionAdditionalSources`の実出力とformal evidenceのdisplaySourcesは30セル全て一致。

## 根拠本文との照合

- network-102: RFC 768はUDPの非保証（配送・重複・順序）とportの役割を直接支持。ライブ音声への適用はevidenceで推論として分離。
- network-103: RFC 768/9293/9846の直接事実とsecurity-group資料を区別し、用途（ライブ音声/ファイル配布）への適用を推論として記録。
- network-110: 現行formal evidenceはRoute 53 troubleshooting本文とhealth-check本文を区別し、DNS失敗からTLS/HTTPへ短絡しない推論を明記。旧`Global Resolver公式本文`文言は0件。

## 判定

- P0: なし。
- P1: なし。30セルのrevision、正答、question/asset/evidence SHA、display URL、label、証跡本文に不整合なし。
- 補足: network-110のhealth-check URLはsourceUrls/supportに補助根拠として記録され、QuestionSourcesのdisplaySourcesには主sourceとoverride（Troubleshooting）のみを表示する現行設計。これは表示経路と監査補助根拠の区別であり、URL不一致ではない。
