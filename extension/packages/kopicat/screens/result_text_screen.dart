import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';

class ResultTextScreen extends StatelessComponent {
  final String title;
  final String content;
  final VoidCallback onBack;

  const ResultTextScreen({
    required this.title,
    required this.content,
    required this.onBack,
  });

  @override
  Component build(BuildContext context) {
    return div(classes: 'screen', [
      // Back row + done badge
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => onBack()},
          [Component.text('‹')],
        ),
        span(classes: 'screen-title', [Component.text(title)]),
        div(classes: 'done-badge', [Component.text('✓  done')]),
      ]),

      // Scrollable content
      div(classes: 'result-text-box', [Component.text(content)]),

      // Actions
      div(classes: 'result-actions', [
        button(classes: 'btn btn-secondary', [Component.text('Copy')]),
        button(classes: 'btn btn-ghost', [Component.text('Download')]),
      ]),
    ]);
  }
}
