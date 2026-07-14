import 'dart:convert';
import 'dart:js_interop';
import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../interop/chrome.dart';

class ResultMediaScreen extends StatelessComponent {
  final String title;
  final String content; // JSON: { dataUrl, width, height }
  final VoidCallback onBack;

  const ResultMediaScreen({
    required this.title,
    required this.content,
    required this.onBack,
  });

  String? get _dataUrl {
    if (content.isEmpty) return null;
    try {
      final map = jsonDecode(content) as Map<String, dynamic>;
      return map['dataUrl'] as String?;
    } catch (_) {
      return null;
    }
  }

  String get _sizeLabel {
    if (content.isEmpty) return 'Save snapshot as PNG';
    try {
      final map = jsonDecode(content) as Map<String, dynamic>;
      final w = map['width'] ?? '–';
      final h = map['height'] ?? '–';
      return '$w × $h px · PNG';
    } catch (_) {
      return 'Save snapshot as PNG';
    }
  }

  Future<void> _download() async {
    final url = _dataUrl;
    if (url == null) return;
    // bridge.js downloadDataUrl is now async → returns a real Promise
    await kopicatDownloadDataUrl(url, 'kopicat-snapshot.png').toDart;
  }

  @override
  Component build(BuildContext context) {
    final dataUrl = _dataUrl;

    return div(classes: 'screen', [
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => onBack()},
          [Component.text('‹')],
        ),
        span(classes: 'screen-title', [Component.text(title)]),
        div(classes: 'done-badge', [Component.text('✓ done')]),
      ]),

      // Preview area
      div(classes: 'result-media-box', [
        if (dataUrl != null)
          img(
            classes: 'result-media-preview',
            src: dataUrl,
            attributes: {'alt': 'Full page snapshot'},
          )
        else
          // Fallback stripe pattern when no image
          div(classes: 'result-media-stripe', [
            div([], classes: 'stripe-block', attributes: {'style': 'top:20px;width:55%;'}),
            div([], classes: 'stripe-block', attributes: {'style': 'top:42px;width:75%;'}),
            div([], classes: 'stripe-block', attributes: {'style': 'top:64px;width:60%;'}),
            div([], classes: 'stripe-block', attributes: {'style': 'top:96px;width:85%;height:60px;'}),
            div([], classes: 'stripe-block', attributes: {'style': 'top:172px;width:70%;'}),
          ]),
        div(classes: 'media-size-badge', [Component.text(_sizeLabel)]),
      ]),

      // ── Download hero button — same style as Copy entire page ──
      button(
        classes: 'copy-hero',
        events: {'click': (e) => _download()},
        [
          div(classes: 'copy-hero-icon', [raw(_iconDownload)]),
          div(classes: 'copy-hero-text', [
            span(classes: 'copy-hero-label', [Component.text('Download PNG')]),
            span(classes: 'copy-hero-sub', [Component.text(_sizeLabel)]),
          ]),
          span(classes: 'copy-hero-arrow', [raw(_iconArrow)]),
        ],
      ),
    ]);
  }
}

// ── SVG icons ─────────────────────────────────────────────────
const _iconDownload =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'
    '<polyline points="7 10 12 15 17 10"/>'
    '<line x1="12" y1="15" x2="12" y2="3"/>'
    '</svg>';

const _iconArrow =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'
    '<polyline points="9 18 15 12 9 6"/>'
    '</svg>';
