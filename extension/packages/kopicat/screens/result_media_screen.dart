import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';

class ResultMediaScreen extends StatelessComponent {
  final String title;
  final VoidCallback onBack;

  const ResultMediaScreen({required this.title, required this.onBack});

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
        span(classes: 'screen-title', [text(title)]),
        div(classes: 'done-badge', [Component.text('✓  done')]),
      ]),

      // Media preview area
      div(classes: 'result-media-box', [
        div(classes: 'result-media-stripe', [
          // Simulated page content blocks
          div([], classes: 'stripe-block', attributes: {'style': 'top: 20px; width: 55%;'}),
          div([], classes: 'stripe-block', attributes: {'style': 'top: 42px; width: 75%;'}),
          div([], classes: 'stripe-block', attributes: {'style': 'top: 64px; width: 60%;'}),
          div([], classes: 'stripe-block', attributes: {'style': 'top: 96px; width: 85%; height: 60px;'}),
          div([], classes: 'stripe-block', attributes: {'style': 'top: 172px; width: 70%;'}),
        ]),
        div(classes: 'media-size-badge', [Component.text('PNG · 1280 × 5,800 px')]),
      ]),

      // Actions
      div(classes: 'result-actions', [
        button(classes: 'btn btn-primary', [Component.text('Download PNG')]),
      ]),
    ]);
  }
}
