/**
 * The app's mail identity — the sender every email is posted as, and the mailbox that owns them.
 *
 * Both are deployment values, so each sender reads its environment first and falls back here.
 * They are shared rather than owned by a feature: a mismatch is a delivery failure.
 */
export const MailConstants = {
    from: 'noreply@tschiboka.com',
    ownerAddress: 'tibi.aki.tivadar@gmail.com',
} as const
