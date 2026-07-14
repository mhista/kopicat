import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';

class ProScreen extends StatelessComponent {
  final BillingCycle billingCycle;
  final void Function(BillingCycle) onBillingChange;
  final VoidCallback onBack;
  final VoidCallback onRegister;

  const ProScreen({
    required this.billingCycle,
    required this.onBillingChange,
    required this.onBack,
    required this.onRegister,
  });

  @override
  Component build(BuildContext context) {
    final isYearly = billingCycle == BillingCycle.yearly;
    final price = isYearly ? r'$3.50' : r'$6.99';
    final period = isYearly ? '/mo, billed yearly' : '/mo';
    final annualTotal = isYearly ? r'$42.00 / year' : r'$83.88 / year';

    return div(classes: 'screen', [
      // Back row
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => onBack()},
          [Component.text('‹')],
        ),
      ]),

      div(classes: 'pro-screen', [
        // Large cat mark
        div(classes: 'pro-cat-mark', [Component.text('=^. .^=')]),

        p(classes: 'pro-heading', [Component.text('KopiCat Pro')]),
        p(classes: 'pro-tagline', [Component.text('every page, every format, no limits')]),

        // Feature list
        ul(classes: 'pro-features', [
          _feature('Unlimited AI summaries & rewrites'),
          _feature('Full-page snapshots, stitched in HD'),
          _feature('Export to PDF, Markdown & more'),
          _feature('Every output format unlocked'),
          _feature('Priority processing'),
        ]),

        // Billing toggle
        div(classes: 'billing-toggle', [
          button(
            classes: 'billing-opt ${isYearly ? "active" : ""}',
            events: {'click': (e) => onBillingChange(BillingCycle.yearly)},
            [Component.text('Yearly · save 30%')],
          ),
          button(
            classes: 'billing-opt ${!isYearly ? "active" : ""}',
            events: {'click': (e) => onBillingChange(BillingCycle.monthly)},
            [Component.text('Monthly')],
          ),
        ]),

        // Price display
        div(attributes: {'style': 'text-align:center'}, [
          span(attributes: {'style': 'font-size:28px;font-weight:700;color:var(--text)'}, [Component.text(price)]),
          span(attributes: {'style': 'font-size:12px;color:var(--text-dim);margin-left:4px'}, [Component.text(period)]),
        ]),

        // CTA
        button(
          classes: 'btn btn-primary',
          events: {'click': (e) => onRegister()},
          [Component.text('Start 14-day free trial')],
        ),

        p(attributes: {'style': 'font-size:11px;color:var(--text-dim);text-align:center'}, [
          Component.text('\$0.00 today · then $annualTotal · cancel anytime'),
        ]),
      ]),
    ]);
  }

  Component _feature(String text_) {
    return li(classes: 'pro-feature', [
      div(classes: 'pro-check', [Component.text('✓')]),
      span([Component.text(text_)]),
    ]);
  }
}
