import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';

enum SnapshotMode { visibleArea, fullPage }

class SnapshotOptionsScreen extends StatelessComponent {
  final VoidCallback onBack;
  final void Function(SnapshotMode) onSelect;

  const SnapshotOptionsScreen({required this.onBack, required this.onSelect});

  @override
  Component build(BuildContext context) {
    return div(classes: 'screen', [
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => onBack()},
          [Component.text('‹')],
        ),
        span(classes: 'screen-title', [Component.text('Screenshot')]),
      ]),

      div(classes: 'format-list', [
        // Visible area
        button(
          classes: 'format-item',
          events: {'click': (e) => onSelect(SnapshotMode.visibleArea)},
          [
            div(classes: 'format-icon', [raw(_iconViewport)]),
            div(classes: 'format-text', [
              div(classes: 'format-name', [Component.text('Visible area')]),
              div(classes: 'format-desc', [Component.text('Current viewport only · instant')]),
            ]),
            span(classes: 'format-chevron', [Component.text('›')]),
          ],
        ),

        // Full page
        button(
          classes: 'format-item',
          events: {'click': (e) => onSelect(SnapshotMode.fullPage)},
          [
            div(classes: 'format-icon', [raw(_iconFullPage)]),
            div(classes: 'format-text', [
              div(classes: 'format-name', [Component.text('Full page')]),
              div(classes: 'format-desc', [Component.text('Auto-scroll · stitch all sections')]),
            ]),
            span(classes: 'format-chevron', [Component.text('›')]),
          ],
        ),
      ]),
    ]);
  }
}

const _iconViewport = '''
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="2" y="3" width="20" height="14" rx="2"/>
  <path d="M8 21h8M12 17v4"/>
</svg>''';

const _iconFullPage = '''
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="2" y="2" width="20" height="20" rx="2"/>
  <path d="M2 8h20M2 14h20"/>
</svg>''';
