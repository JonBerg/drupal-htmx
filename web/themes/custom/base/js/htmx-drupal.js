/**
 * @file
 * HTMX + Drupal behaviors bridge.
 *
 * Re-attaches Drupal.behaviors after HTMX swaps content so all
 * Drupal JS (menus, dialogs, form enhancements) keeps working.
 */

(function () {
  'use strict';

  /**
   * Re-attaches Drupal behaviors to swapped content.
   *
   * @param {Event} event - The htmx:afterSwap event.
   */
  function reattachBehaviors(event) {
    if (typeof Drupal === 'undefined' || typeof Drupal.attachBehaviors !== 'function') {
      return;
    }
    const target = event.detail.target || document.body;
    Drupal.attachBehaviors(target, drupalSettings);
  }

  /**
   * Exclude admin paths from HTMX boost.
   *
   * Sets hx-boost="false" on links pointing to /admin/* so those
   * always do a full navigation (keeps Gin admin intact).
   */
  function excludeAdminLinks(container) {
    container = container || document.body;
    container.querySelectorAll('a[href*="/admin"]').forEach(function (link) {
      if (link.getAttribute('hx-boost') !== 'false') {
        link.setAttribute('hx-boost', 'false');
      }
    });
  }

  // On initial load, exclude admin links.
  document.addEventListener('DOMContentLoaded', function () {
    excludeAdminLinks(document.body);
  });

  // After each HTMX swap: re-attach behaviors and re-exclude admin links.
  document.body.addEventListener('htmx:afterSwap', function (event) {
    reattachBehaviors(event);
    excludeAdminLinks(event.detail.target);
  });

  // After HTMX settles (including OOB swaps), run a final behavior pass.
  document.body.addEventListener('htmx:afterSettle', function (event) {
    excludeAdminLinks(event.detail.target);
  });
})();
