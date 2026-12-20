import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { createZipBuffer } from "../../../scripts/zip-utils.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const kitRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(kitRoot, "../..");
const distDir = path.join(kitRoot, "dist");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// 1. Bundle single-file self-contained IIFE widget (Shadow DOM + pdf-lib inside!)
const aliasPlugin = {
  name: "quote-core-alias",
  setup(b) {
    b.onResolve({ filter: /^@quote-core$/ }, () => ({
      path: path.join(repoRoot, "packages/quote-core/src/index.ts"),
    }));
  },
};

const widgetOutPath = path.join(distDir, "quote-widget.js");
await build({
  entryPoints: [path.join(kitRoot, "src/widget.ts")],
  outfile: widgetOutPath,
  bundle: true,
  format: "iife",
  target: ["es2020"],
  minify: true,
  sourcemap: false,
  plugins: [aliasPlugin],
});

const widgetJsBuffer = fs.readFileSync(widgetOutPath);

// 2. Generate WordPress plugin PHP file with [quote_calculator] shortcode & WP Admin Settings
const wpPluginPhp = `<?php
/**
 * Plugin Name: QuoteCraft Interactive Quote & PDF Calculator
 * Description: Embed interactive ROI, Solar, and Contractor Quote Calculators with instant branded PDF proposals and WhatsApp lead capture using [quote_calculator].
 * Version: 1.0.0
 * Author: QuoteCraft Studio
 * License: GPLv2 or later
 */

if (!defined('ABSPATH')) {
    exit;
}

class QuoteCraft_WP_Calculator {
    const OPTION_KEY = 'quotecraft_calc_settings';

    public function __construct() {
        add_shortcode('quote_calculator', array($this, 'render_shortcode'));
        add_action('admin_menu', array($this, 'add_settings_page'));
        add_action('admin_init', array($this, 'register_settings'));
    }

    public function get_defaults() {
        return array(
            'company_name' => get_bloginfo('name'),
            'tagline' => 'Instant interactive estimate & branded PDF proposal',
            'primary_color' => '#0F766E',
            'currency' => 'USD',
            'whatsapp' => '',
            'email' => get_option('admin_email'),
            'webhook_url' => '',
            'default_preset' => 'solar-quote',
        );
    }

    public function get_options() {
        $saved = get_option(self::OPTION_KEY, array());
        return wp_parse_args(is_array($saved) ? $saved : array(), $this->get_defaults());
    }

    public function add_settings_page() {
        add_options_page(
            'QuoteCraft Calculator',
            'QuoteCraft Calculator',
            'manage_options',
            'quotecraft-calculator',
            array($this, 'render_settings_page')
        );
    }

    public function register_settings() {
        register_setting('quotecraft_calc_group', self::OPTION_KEY, array($this, 'sanitize_options'));
    }

    public function sanitize_options($input) {
        $defaults = $this->get_defaults();
        $allowed_currencies = array('USD', 'PKR', 'AED', 'GBP', 'EUR', 'SAR');
        $allowed_presets = array('solar-quote', 'saas-roi', 'contractor-estimate');

        $currency = isset($input['currency']) && in_array($input['currency'], $allowed_currencies, true)
            ? $input['currency'] : $defaults['currency'];
        $preset = isset($input['default_preset']) && in_array($input['default_preset'], $allowed_presets, true)
            ? $input['default_preset'] : $defaults['default_preset'];
        $color = isset($input['primary_color']) ? sanitize_hex_color($input['primary_color']) : $defaults['primary_color'];

        return array(
            'company_name' => sanitize_text_field($input['company_name'] ?? $defaults['company_name']),
            'tagline' => sanitize_text_field($input['tagline'] ?? $defaults['tagline']),
            'primary_color' => $color ? $color : '#0F766E',
            'currency' => $currency,
            'whatsapp' => sanitize_text_field($input['whatsapp'] ?? ''),
            'email' => sanitize_email($input['email'] ?? ''),
            'webhook_url' => esc_url_raw($input['webhook_url'] ?? ''),
            'default_preset' => $preset,
        );
    }

    public function render_settings_page() {
        $opts = $this->get_options();
        ?>
        <div class="wrap">
            <h1>QuoteCraft Interactive Calculator Settings</h1>
            <p>Paste <code>[quote_calculator]</code> into any page or post. Optional override: <code>[quote_calculator preset="solar-quote"]</code>, <code>saas-roi</code>, or <code>contractor-estimate</code>.</p>
            <form method="post" action="options.php">
                <?php settings_fields('quotecraft_calc_group'); ?>
                <table class="form-table">
                    <tr><th>Company Name</th><td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[company_name]" value="<?php echo esc_attr($opts['company_name']); ?>" /></td></tr>
                    <tr><th>Tagline</th><td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[tagline]" value="<?php echo esc_attr($opts['tagline']); ?>" /></td></tr>
                    <tr><th>Brand Color</th><td><input type="color" name="<?php echo esc_attr(self::OPTION_KEY); ?>[primary_color]" value="<?php echo esc_attr($opts['primary_color']); ?>" /></td></tr>
                    <tr><th>Currency</th><td>
                        <select name="<?php echo esc_attr(self::OPTION_KEY); ?>[currency]">
                            <?php foreach (array('USD', 'PKR', 'AED', 'GBP', 'EUR', 'SAR') as $cur) : ?>
                                <option value="<?php echo esc_attr($cur); ?>" <?php selected($opts['currency'], $cur); ?>><?php echo esc_html($cur); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </td></tr>
                    <tr><th>Default Preset</th><td>
                        <select name="<?php echo esc_attr(self::OPTION_KEY); ?>[default_preset]">
                            <option value="solar-quote" <?php selected($opts['default_preset'], 'solar-quote'); ?>>Solar Savings &amp; Payback</option>
                            <option value="saas-roi" <?php selected($opts['default_preset'], 'saas-roi'); ?>>B2B SaaS / Agency ROI</option>
                            <option value="contractor-estimate" <?php selected($opts['default_preset'], 'contractor-estimate'); ?>>Contractor Instant Estimate</option>
                        </select>
                    </td></tr>
                    <tr><th>WhatsApp Number (E.164)</th><td><input type="text" class="regular-text" placeholder="+923001234567" name="<?php echo esc_attr(self::OPTION_KEY); ?>[whatsapp]" value="<?php echo esc_attr($opts['whatsapp']); ?>" /></td></tr>
                    <tr><th>Contact Email</th><td><input type="email" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[email]" value="<?php echo esc_attr($opts['email']); ?>" /></td></tr>
                    <tr><th>Lead Webhook URL (Optional)</th><td><input type="url" class="regular-text" placeholder="https://formspree.io/f/..." name="<?php echo esc_attr(self::OPTION_KEY); ?>[webhook_url]" value="<?php echo esc_attr($opts['webhook_url']); ?>" /></td></tr>
                </table>
                <?php submit_button('Save Calculator Settings'); ?>
            </form>
        </div>
        <?php
    }

    public function render_shortcode($atts) {
        $opts = $this->get_options();
        $a = shortcode_atts(array(
            'preset' => $opts['default_preset'],
            'company' => $opts['company_name'],
            'color' => $opts['primary_color'],
            'currency' => $opts['currency'],
            'whatsapp' => $opts['whatsapp'],
        ), $atts, 'quote_calculator');

        wp_enqueue_script(
            'quotecraft-widget',
            plugins_url('assets/quote-widget.js', __FILE__),
            array(),
            '1.0.0',
            true
        );

        return sprintf(
            '<div data-quickquote-calc="%s" data-company="%s" data-tagline="%s" data-color="%s" data-currency="%s" data-whatsapp="%s" data-email="%s" data-webhook="%s"></div>',
            esc_attr($a['preset']),
            esc_attr($a['company']),
            esc_attr($opts['tagline']),
            esc_attr($a['color']),
            esc_attr($a['currency']),
            esc_attr($a['whatsapp']),
            esc_attr($opts['email']),
            esc_attr($opts['webhook_url'])
        );
    }
}

new QuoteCraft_WP_Calculator();
`;

// 3. Package POSIX-compliant WordPress Plugin .zip
const wpZipEntries = [
  { name: "wp-quote-calculator/wp-quote-calculator.php", data: wpPluginPhp },
  { name: "wp-quote-calculator/assets/quote-widget.js", data: widgetJsBuffer },
];
const wpZipPath = path.join(distDir, "wp-quote-calculator.zip");
const wpZipBuf = createZipBuffer(wpZipEntries);
fs.writeFileSync(wpZipPath, wpZipBuf);

// 4. Generate standalone local Demo Gallery HTML (record Loom videos / show Upwork clients immediately!)
const demoGalleryHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QuoteCraft Client Calculator Portfolio — 3 Live Demos</title>
    <style>
      body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f1f5f9; color: #0f172a; padding: 32px 16px; }
      .wrap { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 36px; }
      .hero { text-align: center; }
      .hero h1 { margin: 0 0 8px; font-size: 28px; }
      .hero p { margin: 0; color: #475569; font-size: 15px; }
      .snippet { background: #0f172a; color: #e2e8f0; padding: 16px; border-radius: 12px; font-family: monospace; font-size: 12.5px; overflow-x: auto; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hero">
        <h1>Interactive Calculator &amp; Instant PDF Quote Demos</h1>
        <p>Zero server cost • Shadow DOM isolated • Works on WordPress (.zip), Shopify, Webflow, Wix &amp; HTML</p>
      </div>

      <div
        data-quickquote-calc="solar-quote"
        data-company="SunPeak Solar EPC"
        data-color="#0F766E"
        data-currency="USD"
        data-whatsapp="+15550102020"
      ></div>

      <div
        data-quickquote-calc="saas-roi"
        data-company="FlowScale Automation"
        data-color="#4F46E5"
        data-currency="USD"
      ></div>

      <div
        data-quickquote-calc="contractor-estimate"
        data-company="PrimeCraft Renovations"
        data-color="#1D4ED8"
        data-currency="USD"
      ></div>

      <div>
        <h3>Universal 2-Line Embed Snippet (Shopify / Webflow / Wix / HTML)</h3>
        <pre class="snippet">&lt;div data-quickquote-calc="solar-quote" data-company="Your Brand" data-color="#0F766E" data-currency="USD" data-whatsapp="+15550102020"&gt;&lt;/div&gt;
&lt;script src="./quote-widget.js" defer&gt;&lt;/script&gt;</pre>
      </div>
    </div>
    <script src="./quote-widget.js"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(distDir, "demo-gallery.html"), demoGalleryHtml, "utf8");

console.log(`Built WP Calculator Kit -> ${distDir}`);
console.log(`  - quote-widget.js (${widgetJsBuffer.length} bytes)`);
console.log(`  - wp-quote-calculator.zip (${wpZipBuf.length} bytes)`);
console.log(`  - demo-gallery.html`);
