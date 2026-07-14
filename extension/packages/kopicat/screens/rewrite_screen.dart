import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';

class RewriteScreen extends StatelessComponent {
  final VoidCallback onBack;
  final void Function(RewriteFormat) onSelect;

  const RewriteScreen({required this.onBack, required this.onSelect});

  @override
  Component build(BuildContext context) {
    return div(classes: 'screen', [
      // Back row
      div(classes: 'back-row', [
        button(
          classes: 'back-btn',
          events: {'click': (e) => onBack()},
          [Component.text('‹')],
        ),
        span(classes: 'screen-title', [Component.text('Rewrite page as...')]),
      ]),

      // Format list
      div(classes: 'format-list', [
        for (final fmt in RewriteFormat.values)
          button(
            classes: 'format-item',
            events: {'click': (e) => onSelect(fmt)},
            [
              div(classes: 'format-icon', [Component.text(fmt.icon)]),
              div(classes: 'format-text', [
                div(classes: 'format-name', [Component.text(fmt.label)]),
                div(classes: 'format-desc', [Component.text(fmt.description)]),
              ]),
              span(classes: 'format-chevron', [Component.text('›')]),
            ],
          ),
      ]),
    ]);
  }
}
