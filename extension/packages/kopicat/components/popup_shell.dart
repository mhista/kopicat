import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';
import 'header.dart';
import '../screens/home_screen.dart';
import '../screens/rewrite_screen.dart';
import '../screens/processing_screen.dart';
import '../screens/result_text_screen.dart';
import '../screens/result_media_screen.dart';
import '../screens/pro_screen.dart';
import '../screens/register_screen.dart';
import '../screens/payment_screen.dart';

class PopupShell extends StatelessComponent {
  final AppState state;
  final void Function(AppState) onStateChange;

  const PopupShell({required this.state, required this.onStateChange});

  void go(Screen s) => onStateChange(state.copyWith(screen: s));

  @override
  Component build(BuildContext context) {
    final theme = state.isDark ? 'dark' : 'light';

    final body = switch (state.screen) {
      Screen.home => HomeScreen(
          plan: state.plan,
          onCopyPage: () {},
          onSummarize: () => go(Screen.processing),
          onRewrite: () => go(Screen.rewrite),
          onSnapshot: () => go(Screen.processing),
          onSavePdf: () => go(Screen.processing),
          onUpgrade: () => go(Screen.pro),
        ),
      Screen.rewrite => RewriteScreen(
          onBack: () => go(Screen.home),
          onSelect: (fmt) => onStateChange(
            state.copyWith(
              screen: Screen.processing,
              selectedFormat: fmt,
              processingLabel: 'Rewriting page...',
              processingSub: 'applying ${fmt.label} format',
            ),
          ),
        ),
      Screen.processing => ProcessingScreen(
          label: state.processingLabel,
          sub: state.processingSub,
          onDone: () => onStateChange(
            state.copyWith(
              screen: state.isMediaResult ? Screen.resultMedia : Screen.resultText,
            ),
          ),
        ),
      Screen.resultText => ResultTextScreen(
          title: state.resultTitle.isEmpty ? (state.selectedFormat?.label ?? 'Result') : state.resultTitle,
          content: state.resultContent.isEmpty ? _sampleMarkdown : state.resultContent,
          onBack: () => go(Screen.home),
        ),
      Screen.resultMedia => ResultMediaScreen(
          title: 'Full-page snapshot',
          onBack: () => go(Screen.home),
        ),
      Screen.pro => ProScreen(
          billingCycle: state.billingCycle,
          onBillingChange: (c) => onStateChange(state.copyWith(billingCycle: c)),
          onBack: () => go(Screen.home),
          onRegister: () => go(Screen.register),
        ),
      Screen.register => RegisterScreen(
          onBack: () => go(Screen.pro),
          onContinue: () => go(Screen.payment),
        ),
      Screen.payment => PaymentScreen(
          billingCycle: state.billingCycle,
          payTab: state.payTab,
          onTabChange: (t) => onStateChange(state.copyWith(payTab: t)),
          onBack: () => go(Screen.register),
          onPay: () => onStateChange(
            state.copyWith(screen: Screen.home, plan: Plan.trial),
          ),
        ),
    };

    return div(
      attributes: {'data-theme': theme},
      classes: 'popup',
      [
        Header(
          plan: state.plan,
          isDark: state.isDark,
          onThemeToggle: () => onStateChange(state.copyWith(isDark: !state.isDark)),
        ),
        body,
      ],
    );
  }
}

const _sampleMarkdown = '''# KopiCat

Clone any page in one click.

## Actions
- **Copy** — full text + structure
- **Summarize** — AI digest
- **Rewrite** — reformat the page
- **Snapshot** — stitched full-page image
- **PDF** — print-perfect export

## Why
> Moving a long chat between tabs means manually highlighting while scrolling — fiddly and breaks easily. KopiCat does it in one click.''';
