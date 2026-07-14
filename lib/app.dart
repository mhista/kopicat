import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import 'models/app_state.dart';
import 'components/popup_shell.dart';

class App extends StatefulComponent {
  const App();

  @override
  State<App> createState() => _AppState();
}

class _AppState extends State<App> {
  AppState _state = AppState.initial();

  void _onStateChange(AppState next) => setState(() => _state = next);

  @override
  Component build(BuildContext context) {
    return PopupShell(
      state: _state,
      onStateChange: _onStateChange,
    );
  }
}
