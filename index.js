/**
 * Host half of the composer tray.
 *
 * The feature is entirely a Client contribution (see ./client.js): the tray
 * collects the plugin entries of the composer's `conversation.input.left` slot
 * and shows them in a panel above the tool row. There is nothing to run on the
 * Host, but the bundle patch still inserts this row so the Client half loads
 * with the profile.
 */
export function apply() {}
