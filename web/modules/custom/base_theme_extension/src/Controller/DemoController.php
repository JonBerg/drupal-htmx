<?php

namespace Drupal\base_theme_extension\Controller;

use Drupal\Core\Controller\ControllerBase;

/**
 * Controller for theme component demo pages.
 *
 * Provides simple demo renderables for the theme components page used during
 * development and QA.
 */
class DemoController extends ControllerBase {

  /**
   * Builds the Theme Components demo page.
   *
   * The returned render array uses the 'components_demo' theme hook which
   * should map to the Twig template `templates/demo/components-demo.html.twig`.
   *
   * @return array
   *   A renderable array for the demo page.
   */
  public function components() {
    $base_theme = \Drupal::service('extension.list.theme')->get('base');
    if (!$base_theme) {
      return [
        '#type' => 'inline_template',
        '#template' => '<p>{{ message }}</p>',
        '#context' => [
          'message' => $this->t('The "base" theme is not available in this environment, so the components demo cannot be rendered.'),
        ],
      ];
    }

    return [
      '#theme' => 'components_demo',
      '#attached' => [
        'library' => [
          'base/global',
        ],
      ],
    ];
  }

}
