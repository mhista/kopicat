import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';

class Header extends StatelessComponent {
  final Plan plan;
  final bool isDark;
  final VoidCallback onThemeToggle;

  const Header({
    required this.plan,
    required this.isDark,
    required this.onThemeToggle,
  });

  @override
  Component build(BuildContext context) {
    final badgeClass = plan == Plan.pro || plan == Plan.trial
        ? 'plan-badge pro'
        : 'plan-badge';
    final badgeText = switch (plan) {
      Plan.free => 'FREE',
      Plan.trial => 'TRIAL',
      Plan.pro => 'PRO',
    };

    return header(
      classes: 'header',
      [
        div(classes: 'header-logo', [
          span(classes: 'cat-mark', [Component.text('=^.^=')]),
          span(classes: 'wordmark', [Component.text('kopicat')]),
        ]),
        span(classes: badgeClass, [Component.text(badgeText)]),
        button(
          classes: 'theme-toggle',
          events: {'click': (e) => onThemeToggle()},
          [Component.text(isDark ? '☀' : '☾')],
        ),
      ],
    );
  }
}
