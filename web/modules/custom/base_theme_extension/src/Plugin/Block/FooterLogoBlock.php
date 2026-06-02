<?php

namespace Drupal\base_theme_extension\Plugin\Block;

use Drupal\Core\Block\BlockBase;

/**
 * Provides a Footer Logo block.
 *
 * @Block(
 *   id = "base_blocks_footer_logo",
 *   admin_label = @Translation("Footer Logo Block"),
 *   category = @Translation("base Custom")
 * )
 */
class FooterLogoBlock extends BlockBase {

  /**
   * {@inheritdoc}
   */
  public function build() {

    // Get the active domain.
    $domain_negotiator = \Drupal::service('domain.negotiator');
    $active_domain = $domain_negotiator->getActiveDomain();
    $domain_id = $active_domain->id();

    // Load domain-specific copyright from state.
    $state = \Drupal::state();
    $state_key = 'base_site.settings.' . $domain_id;
    $settings = $state->get($state_key, []);

    $copyright = $settings['copyright'] ?? '';

    return [
      '#theme' => 'base_footer_logo',
      '#copyright' => $copyright,
      '#cache' => [
        'contexts' => ['theme'],
        'tags' => ['config:system.theme'],
      ],
    ];
  }

}
