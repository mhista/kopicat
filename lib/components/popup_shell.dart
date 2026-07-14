import 'dart:convert';
import 'dart:js_interop';
import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';
import '../interop/chrome.dart';
import 'header.dart';
import '../screens/home_screen.dart';
import '../screens/rewrite_screen.dart';
import '../screens/snapshot_options_screen.dart';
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

  // ── Action helpers ──────────────────────────────────────────

  void _startProcessing({
    required String label,
    required String sub,
    required Future<String> Function() action,
    bool isMedia = false,
    String resultTitle = '',
  }) {
    onStateChange(state.copyWith(
      screen: Screen.processing,
      processingLabel: label,
      processingSub: sub,
      isMediaResult: isMedia,
      resultTitle: resultTitle,
      resultContent: '',
    ));
    // Store the action so ProcessingScreen can pick it up.
    // We use a side-channel via _pendingAction since AppState is immutable.
    _pendingAction = action;
  }

  Future<String> Function()? get _action => _pendingAction;

  void _onProcessingDone(String result) {
    _pendingAction = null;
    onStateChange(state.copyWith(
      screen: state.isMediaResult ? Screen.resultMedia : Screen.resultText,
      resultContent: result,
    ));
  }

  void _onProcessingError(String error) {
    _pendingAction = null;
    // Show the error on the result screen so the user can read it
    onStateChange(state.copyWith(
      screen: Screen.resultText,
      resultTitle: 'Error',
      resultContent: error,
      isMediaResult: false,
    ));
  }

  // ── Copy page (no processing screen — instant) ───────────────
  Future<void> _copyPage() async {
    try {
      final statsJson = (await kopicatCopyPage().toDart).toDart;
      // Parse charCount from stats so we can show it
      String sub = 'Page content copied to clipboard — paste anywhere.';
      try {
        final m = jsonDecode(statsJson) as Map<String, dynamic>;
        final chars = (m['charCount'] as num?)?.toInt();
        final words = (m['words'] as num?)?.toInt();
        if (words != null && words > 0) {
          sub = '$words words copied to clipboard — paste anywhere.';
        } else if (chars != null && chars > 0) {
          sub = '$chars characters copied to clipboard — paste anywhere.';
        }
      } catch (_) {}
      onStateChange(state.copyWith(
        screen: Screen.resultText,
        resultTitle: '✓ Copied',
        resultContent: sub,
        isMediaResult: false,
      ));
    } catch (e) {
      _onProcessingError('Copy failed: ${e.toString()}');
    }
  }

  // ── Summarize ────────────────────────────────────────────────
  void _summarize() {
    _startProcessing(
      label: 'Summarizing page...',
      sub: 'reading content · building digest',
      action: () async => (await kopicatSummarize().toDart).toDart,
      resultTitle: 'Summary',
    );
  }

  // ── Rewrite ──────────────────────────────────────────────────
  void _rewrite(RewriteFormat fmt) {
    _startProcessing(
      label: 'Rewriting page...',
      sub: 'applying ${fmt.label} format',
      action: () async =>
          (await kopicatRewrite(fmt.name).toDart).toDart,
      resultTitle: fmt.label,
    );
  }

  // ── Snapshot — navigate to mode picker first ──────────────────
  void _onSnapshotMode(SnapshotMode mode) {
    switch (mode) {
      case SnapshotMode.visibleArea:
        _startProcessing(
          label: 'Capturing viewport...',
          sub: 'screenshot of the visible area',
          action: () async =>
              (await kopicatCaptureVisibleSnapshot().toDart).toDart,
          isMedia: true,
          resultTitle: 'Visible area',
        );
      case SnapshotMode.fullPage:
        _startProcessing(
          label: 'Capturing full page...',
          sub: 'scrolling · stitching tiles',
          action: () async =>
              (await kopicatCaptureSnapshot().toDart).toDart,
          isMedia: true,
          resultTitle: 'Full-page snapshot',
        );
    }
  }

  // ── Save PDF ─────────────────────────────────────────────────
  void _savePdf() {
    _startProcessing(
      label: 'Opening print dialog...',
      sub: 'save as PDF from the dialog',
      action: () async {
        await kopicatSavePdf().toDart;
        return '';
      },
      resultTitle: 'PDF',
    );
  }

  @override
  Component build(BuildContext context) {
    final theme = state.isDark ? 'dark' : 'light';

    final body = switch (state.screen) {
      Screen.home => HomeScreen(
          plan: state.plan,
          onCopyPage: _copyPage,
          onSummarize: _summarize,
          onRewrite: () => go(Screen.rewrite),
          onSnapshot: () => go(Screen.snapshotOptions),
          onSavePdf: _savePdf,
          onUpgrade: () => go(Screen.pro),
        ),
      Screen.rewrite => RewriteScreen(
          onBack: () => go(Screen.home),
          onSelect: _rewrite,
        ),
      Screen.snapshotOptions => SnapshotOptionsScreen(
          onBack: () => go(Screen.home),
          onSelect: _onSnapshotMode,
        ),
      Screen.processing => ProcessingScreen(
          label: state.processingLabel,
          sub: state.processingSub,
          onDone: _onProcessingDone,
          onError: _onProcessingError,
          action: _action,
        ),
      Screen.resultText => ResultTextScreen(
          title: state.resultTitle.isEmpty
              ? (state.selectedFormat?.label ?? 'Result')
              : state.resultTitle,
          content: state.resultContent.isEmpty ? _sampleMarkdown : state.resultContent,
          onBack: () => go(Screen.home),
        ),
      Screen.resultMedia => ResultMediaScreen(
          title: state.resultTitle,
          content: state.resultContent,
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
        // Persistent scan-beam overlay — gives the popup a "live scanning" feel
        div(classes: 'ext-scanbeam', []),
        Header(
          plan: state.plan,
          isDark: state.isDark,
          onThemeToggle: () =>
              onStateChange(state.copyWith(isDark: !state.isDark)),
        ),
        body,
      ],
    );
  }
}

// Side-channel for passing the async action to ProcessingScreen.
// StatelessComponent can't hold mutable state, so we use a module-level variable.
Future<String> Function()? _pendingAction;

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
