import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';

class ProcessingScreen extends StatefulComponent {
  final String label;
  final String sub;
  final void Function(String result) onDone;
  final void Function(String error) onError;

  /// When provided, this async function is called instead of the demo timer.
  /// Its return value is passed to [onDone].
  final Future<String> Function()? action;

  const ProcessingScreen({
    required this.label,
    required this.sub,
    required this.onDone,
    required this.onError,
    this.action,
  });

  @override
  State<ProcessingScreen> createState() => _ProcessingScreenState();
}

class _ProcessingScreenState extends State<ProcessingScreen> {
  @override
  void initState() {
    super.initState();
    _run();
  }

  Future<void> _run() async {
    try {
      if (component.action != null) {
        final result = await component.action!();
        component.onDone(result);
      } else {
        // Demo mode — auto-advance after 2.5 s
        await Future.delayed(const Duration(milliseconds: 2500));
        component.onDone('');
      }
    } catch (e) {
      component.onError(e.toString());
    }
  }

  @override
  Component build(BuildContext context) {
    return div(classes: 'processing-screen', [
      div(classes: 'spinner-ring', [
        raw('''
<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="34" stroke="var(--surface-2)" stroke-width="5"/>
  <circle cx="40" cy="40" r="34"
    stroke="var(--accent)"
    stroke-width="5"
    stroke-linecap="round"
    stroke-dasharray="60 154"
    stroke-dashoffset="0"/>
</svg>'''),
        div(classes: 'spinner-cat', [Component.text('=^.^=')]),
      ]),
      p(classes: 'processing-label', [Component.text(component.label)]),
      p(classes: 'processing-sub', [Component.text(component.sub)]),
    ]);
  }
}
