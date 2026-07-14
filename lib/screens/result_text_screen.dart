import 'dart:async';
import 'dart:js_interop';
import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import 'package:markdown/markdown.dart' as md;
import '../interop/chrome.dart';

class ResultTextScreen extends StatefulComponent {
  final String title;
  final String content;
  final VoidCallback onBack;
  final bool showActions;

  const ResultTextScreen({
    required this.title,
    required this.content,
    required this.onBack,
    this.showActions = true,
  });

  @override
  State<ResultTextScreen> createState() => _ResultTextScreenState();
}

class _ResultTextScreenState extends State<ResultTextScreen> {
  bool _copied = false;
  bool _disposed = false;
  Timer? _resetTimer;

  @override
  void dispose() {
    _disposed = true;
    _resetTimer?.cancel();
    super.dispose();
  }

  /// True when this is a notice (success / error) rather than real content.
  bool get _isNotice =>
      component.title.startsWith('✓') || component.title == 'Error';

  /// True when the title indicates raw markdown should be downloaded.
  bool get _isMarkdown =>
      component.title.toLowerCase() == 'markdown';

  String get _html => md.markdownToHtml(
        component.content,
        extensionSet: md.ExtensionSet.gitHubFlavored,
      );

  Future<void> _copy() async {
    try {
      await kopicatCopyText(component.content).toDart;
      setState(() => _copied = true);
      _resetTimer?.cancel();
      _resetTimer = Timer(const Duration(seconds: 2), () {
        if (!_disposed) setState(() => _copied = false);
      });
    } catch (_) {}
  }

  Future<void> _download() async {
    try {
      if (_isMarkdown) {
        // Keep raw .md for Markdown rewrite
        final filename =
            '${component.title.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]+'), '-')}.md';
        await kopicatDownloadText(component.content, filename).toDart;
      } else {
        // All other results (Summary, Clean article, etc.) → PDF via print
        await kopicatDownloadAsPdf(_html, component.title).toDart;
      }
    } catch (_) {}
  }

  @override
  Component build(BuildContext context) {
    return div(classes: 'screen', [
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => component.onBack()},
          [Component.text('‹')],
        ),
        span(classes: 'screen-title', [Component.text(component.title)]),
        if (!_isNotice) div(classes: 'done-badge', [Component.text('✓ done')]),
      ]),

      // ── Content area ────────────────────────────────────────
      if (_isNotice)
        div(classes: 'result-notice-box', [Component.text(component.content)])
      else
        div(classes: 'result-text-box md-body', [raw(_html)]),

      // ── Action buttons — only for real content ───────────────
      if (component.showActions && !_isNotice)
        div(classes: 'result-actions', [
          // Copy button — switches to "✓ Copied" for 2 s
          button(
            classes: _copied ? 'btn btn-primary btn-copied' : 'btn btn-primary',
            events: {'click': (e) => _copy()},
            [
              raw(_copied ? _iconCheck : _iconCopy),
              Component.text(_copied ? ' Copied' : ' Copy'),
            ],
          ),
          // Download button
          button(
            classes: 'btn btn-secondary',
            events: {'click': (e) => _download()},
            [
              raw(_isMarkdown ? _iconDownloadMd : _iconDownloadPdf),
              Component.text(_isMarkdown ? ' Download .md' : ' Download PDF'),
            ],
          ),
        ]),

      // ── For notices, show a back-to-home hero button ─────────
      if (_isNotice)
        button(
          classes: 'copy-hero',
          events: {'click': (e) => component.onBack()},
          [
            div(classes: 'copy-hero-icon', [raw(_iconHome)]),
            div(classes: 'copy-hero-text', [
              span(classes: 'copy-hero-label',
                  [Component.text('Back to home')]),
              span(classes: 'copy-hero-sub',
                  [Component.text('Try another action')]),
            ]),
            span(classes: 'copy-hero-arrow', [raw(_iconChevron)]),
          ],
        ),
    ]);
  }
}

// ── SVG icons ─────────────────────────────────────────────────
const _iconCopy =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<rect x="9" y="9" width="13" height="13" rx="2"/>'
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
    '</svg>';

const _iconCheck =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'
    '<polyline points="20 6 9 17 4 12"/>'
    '</svg>';

const _iconDownloadMd =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'
    '<polyline points="7 10 12 15 17 10"/>'
    '<line x1="12" y1="15" x2="12" y2="3"/>'
    '</svg>';

const _iconDownloadPdf =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>'
    '<polyline points="14 2 14 8 20 8"/>'
    '<line x1="16" y1="13" x2="8" y2="13"/>'
    '<line x1="16" y1="17" x2="8" y2="17"/>'
    '</svg>';

const _iconHome =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'
    '<polyline points="9 22 9 12 15 12 15 22"/>'
    '</svg>';

const _iconChevron =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'
    '<polyline points="9 18 15 12 9 6"/>'
    '</svg>';
