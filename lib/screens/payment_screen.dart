import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';

class PaymentScreen extends StatelessComponent {
  final BillingCycle billingCycle;
  final PayTab payTab;
  final void Function(PayTab) onTabChange;
  final VoidCallback onBack;
  final VoidCallback onPay;

  const PaymentScreen({
    required this.billingCycle,
    required this.payTab,
    required this.onTabChange,
    required this.onBack,
    required this.onPay,
  });

  @override
  Component build(BuildContext context) {
    final isYearly = billingCycle == BillingCycle.yearly;
    final price = isYearly ? r'$3.50' : r'$6.99';
    final annualNote = isYearly ? r'Then $42.00 / year · cancel anytime' : r'Then $83.88 / year · cancel anytime';
    final trialEnd = 'July 13, 2026';

    return div(classes: 'screen', [
      // Back row
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => onBack()},
          [Component.text('‹')],
        ),
        span(classes: 'screen-title', [Component.text('Payment')]),
      ]),

      // Order summary card
      div(classes: 'order-card', [
        div(classes: 'order-row', [
          div([
            p(classes: 'order-plan', [Component.text('KopiCat Pro')]),
            p(classes: 'order-period', [text(isYearly ? 'Yearly plan' : 'Monthly plan')]),
          ]),
          div(attributes: {'style': 'text-align:right'}, [
            p(classes: 'order-price', [text(price)]),
            p(classes: 'order-price-sub', [Component.text('/mo')]),
          ]),
        ]),
        div([], classes: 'order-divider'),
        div(classes: 'trial-row', [
          div([
            p(classes: 'trial-label', [Component.text('14-day free trial')]),
            p(classes: 'trial-sub', [text(annualNote)]),
          ]),
          div(attributes: {'style': 'text-align:right'}, [
            p(classes: 'trial-price', [text(r'$0.00')]),
            p(classes: 'trial-today', [Component.text('today')]),
          ]),
        ]),
      ]),

      // Payment tabs
      div(classes: 'pay-tabs', [
        button(
          classes: 'pay-tab ${payTab == PayTab.card ? "active" : ""}',
          events: {'click': (e) => onTabChange(PayTab.card)},
          [Component.text('Card')],
        ),
        button(
          classes: 'pay-tab ${payTab == PayTab.googlePay ? "active" : ""}',
          events: {'click': (e) => onTabChange(PayTab.googlePay)},
          [Component.text('Google Pay')],
        ),
        button(
          classes: 'pay-tab ${payTab == PayTab.applePay ? "active" : ""}',
          events: {'click': (e) => onTabChange(PayTab.applePay)},
          [Component.text('Apple Pay')],
        ),
      ]),

      // Tab content
      if (payTab == PayTab.card) _cardForm(),
      if (payTab == PayTab.googlePay) _walletPanel('Google Pay', 'You\'ll confirm payment in the\nGoogle Pay sheet after you continue.'),
      if (payTab == PayTab.applePay) _walletPanel('Apple Pay', 'You\'ll confirm payment with\nTouch ID or Face ID after you continue.'),

      // CTA
      button(
        classes: 'btn btn-primary',
        events: {'click': (e) => onPay()},
        [Component.text('Start free trial')],
      ),

      p(attributes: {'style': 'font-size:11px;color:var(--text-dim);text-align:center'}, [
        Component.text('No charge until $trialEnd'),
      ]),

      p(classes: 'stripe-note', [
        raw('''<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'''),
        Component.text('Secured by Stripe'),
      ]),
    ]);
  }

  Component _cardForm() {
    return div(classes: 'card-form', [
      div(classes: 'field-group', [
        div(classes: 'card-field-header', [
          label(classes: 'field-label', [Component.text('CARD NUMBER')]),
          div(classes: 'card-logos', [
            span(classes: 'card-logo visa', [Component.text('VISA')]),
            span(classes: 'card-logo mc', [Component.text('MC')]),
          ]),
        ]),
        input(
          classes: 'field-input',
          type: InputType.text,
          name: 'card',
          attributes: {'placeholder': '1234  1234  1234  1234'},
        ),
      ]),
      div(classes: 'card-row', [
        div(classes: 'field-group', [
          label(classes: 'field-label', [Component.text('EXPIRY')]),
          input(
            classes: 'field-input',
            type: InputType.text,
            name: 'expiry',
            attributes: {'placeholder': 'MM / YY'},
          ),
        ]),
        div(classes: 'field-group', [
          label(classes: 'field-label', [Component.text('CVC')]),
          input(
            classes: 'field-input',
            type: InputType.text,
            name: 'cvc',
            attributes: {'placeholder': '···'},
          ),
        ]),
      ]),
      div(classes: 'field-group', [
        label(classes: 'field-label', [Component.text('NAME ON CARD')]),
        input(
          classes: 'field-input',
          type: InputType.text,
          name: 'cardName',
          attributes: {'placeholder': 'Ada Lovelace'},
        ),
      ]),
    ]);
  }

  Component _walletPanel(String name, String desc) {
    return div(classes: 'wallet-panel', [
      p(classes: 'wallet-panel-title', [text(name)]),
      p(classes: 'wallet-panel-desc', [text(desc)]),
    ]);
  }
}
