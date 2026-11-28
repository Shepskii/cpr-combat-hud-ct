/**
 * Error guard for the HUD's event handlers. A failed roll or update would
 * otherwise surface as an unhandled rejection with nothing shown to the
 * player; the guard shows a short notification, logs the error once, and
 * lets the next click work as usual.
 */
import { MODULE_ID } from "./constants.js";

function notifyFailure() {
  ui.notifications.error(game.i18n.localize("CPR-CHUD.error.actionFailed"));
}

function logFailure(error) {
  console.error(`${MODULE_ID} | HUD action failed`, error);
}

/**
 * Wrap an event handler so that it never throws or rejects. The handler is
 * called synchronously, so anything it does before its first await (such as
 * event.preventDefault()) still happens during the event's dispatch.
 *
 * @param {(event: Event) => unknown} handler
 * @param {{ notify?: () => void, log?: (error: unknown) => void }} [options]
 *   Replacements for the notification and the console entry (for tests).
 * @returns {(event: Event) => Promise<void>}
 */
export function guardHandler(
  handler,
  { notify = notifyFailure, log = logFailure } = {}
) {
  return async (event) => {
    try {
      await handler(event);
    } catch (error) {
      log(error);
      try {
        notify();
      } catch {
        // The console entry above is enough if notifications are unavailable.
      }
    }
  };
}
