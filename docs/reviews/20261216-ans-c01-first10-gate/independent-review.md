# ANS-C01 mock-2026-11 first 10 — independent review

- reviewer: `/root/content_audit` (independent of `/root/recovery_audit`)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/scs-saa-audit-20261216` / `87b263118182679cad381ab614b7a884d1d4c1a1`
- source report: `output/ans-c01-first10-self-audit-20261216.md`
- scope: current Japanese plus 9 translations; all prompts, every choice/explanation, correct answers, learning reason/concept were read per ID and locale.

## Asset SHA-256

| locale | SHA-256 |
|---|---|
| ja | `344a244187590a6913ceb1fe312ac2808eee894b4bc6a3b6732c87a7dc73dfec` |
| en | `98a45464b1cc0527c9aa8faeb0eb9b30c6b71ef97efe1534ededdf3c479047ea` |
| de | `6b10e45fe0fcbc38e855e7877e19797cb58ebc9cd95a196d2ae57e89869cf472` |
| es | `fdf4c5750f7644871da4e99e9778a9abb9677dbac932faa1c7aef48174fce01b` |
| fr | `c652c96815ba85d45a9edd6777cb22c405cc3e5152937a7015df0dd7d0e3c5d1` |
| it | `69c6473ce0243cc190114c3401e019421d1190e401d9628a13d13b7372fc5393` |
| ko | `f0e1c8e886acf2436ccf0bdb4e17a6036a866386070d90cdb2f8a9c4857ae8fe` |
| pt | `0cad4bdf36c32a6b871cbec424c277146477bc354bb02678a64c7da6660f5e03` |
| zh-CN | `0fce30271a694dd07f6cfa522570d13024d93574c5cac8f23343cd9494a580ce` |
| zh-TW | `159f6035917daacc6289474a0da5d4b80768c7929f1b5e27c7ff79c7c8d1074f` |

All locales contain the same first-ten IDs, revisions, and correct answer IDs: `01@2:D, 02@2:B, 03@2:A, 04@2:D, 05@2:B, 06@2:C, 07@1:C, 08@1:BE, 09@1:A, 10@1:B`. Required prompt/choice/explanation/learning fields are present for every locale.

## Independent semantic and primary-source result

| ID/revision | answer | direct AWS fact | premise / inference boundary | result |
|---|---:|---|---|---|
| `ans-c01-practice-01@2` | D | Route 53 Resolver inbound endpoints receive on-premises DNS queries for VPC private hosted zones: [AWS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-inbound-queries.html). | On-premises-to-VPC direction and SG/routing checks apply the fact to the scenario. | PASS |
| `ans-c01-practice-02@2` | B | TGW route-table associations select lookup tables; propagation/static routes populate tables: [AWS](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html). | Keeping shared paths while withholding prod/dev propagation is the scenario's route design. | PASS |
| `ans-c01-practice-03@2` | A | Site-to-Site VPN supports dynamic routing/BGP and route changes with connectivity state: [AWS](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPN_CloudHub.html). | Applying advertisement/withdrawal for failover without changing DNS is scenario application. | PASS |
| `ans-c01-practice-04@2` | D | TGW appliance mode preserves AZ affinity for flows through a stateful appliance VPC attachment: [AWS](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html). | Symmetric inspection routes are an operational check under the stated inspection-VPC premise. | PASS |
| `ans-c01-practice-05@2` | B | PrivateLink exposes a service through endpoint interfaces without routing consumer VPC to provider VPC and supports overlapping CIDRs: [AWS](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html). | Service-only exposure for the single TCP NLB is the explicit scenario application. | PASS |
| `ans-c01-practice-06@2` | C | S3 interface endpoints provide private ENIs; gateway endpoints are not transitively reachable from on-premises via VPN: [AWS](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html). | C applies the private-ENI route; DNS, routes, and TCP/443 controls are operational follow-up. | PASS |
| `ans-c01-practice-07@1` | C | TGW route evaluation and Direct Connect routing define propagated route selection and BGP withdrawal: [TGW](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html), [Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html). | Equal-prefix propagation, withdrawal, and avoiding a static override apply those facts to the premise. | PASS |
| `ans-c01-practice-08@1` | B,E | Direct Connect documents AS_PATH; Site-to-Site VPN documents dynamic route exchange: [Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html), [VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPN_CloudHub.html). | Local Preference controls site-to-AWS choice; AS_PATH prepend on standby controls AWS return preference. | PASS |
| `ans-c01-practice-09@1` | A | Resolver forwarding rules associate outbound rules with VPCs and forward selected domains to target IPs: [AWS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-rules-managing.html). | Domain-specific forwarding while leaving other VPC resolution unchanged is direct application of the rule scope. | PASS |
| `ans-c01-practice-10@1` | B | TGW supports static blackhole routes and longest-prefix route selection: [AWS](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html). | A /24 blackhole taking precedence over a propagated /16 while other destinations remain reachable is scenario application. | PASS |

## Locale boundary

All ten locales preserve each question's target direction, route-table association/propagation distinction, BGP attribute direction, endpoint type, answer set (including multi-answer `BE` for practice-08), choice explanations, and learning concept. No translation reversal, omitted explanation, revision drift, or answer drift was found. Scenario application is not mislabeled as an AWS direct fact.

## Conclusion

Reviewed: 10; partial: 0. This is scratch-only independent evidence; no tracked ledger or教材 was changed.
