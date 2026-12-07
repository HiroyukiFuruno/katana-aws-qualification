-- #207: 006 の切替後も残っていた未使用の監査関数を後方migrationで整理する。
-- 現行の学習進捗・ゲスト移行・履歴読込が使う表とRPCは変更しない。
drop function if exists public.audit_fundamentals_progress_shadow_all(uuid, bigint);
