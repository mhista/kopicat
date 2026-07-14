import 'dart:convert';
import 'dart:js_interop';
import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';
import '../interop/chrome.dart';

class HomeScreen extends StatefulComponent {
  final Plan plan;
  final VoidCallback onCopyPage;
  final VoidCallback onSummarize;
  final VoidCallback onRewrite;
  final VoidCallback onSnapshot;
  final VoidCallback onSavePdf;
  final VoidCallback onUpgrade;

  const HomeScreen({
    required this.plan,
    required this.onCopyPage,
    required this.onSummarize,
    required this.onRewrite,
    required this.onSnapshot,
    required this.onSavePdf,
    required this.onUpgrade,
  });

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  String _title = '';
  String _url = '';
  int _words = 0;
  int _codeBlocks = 0;
  bool _isScrollable = false;
  bool _statsLoaded = false;

  @override
  void initState() {
    super.initState();
    _loadStats();
  }

  Future<void> _loadStats() async {
    try {
      final jsonStr = (await kopicatGetStats().toDart).toDart;
      final map = jsonDecode(jsonStr) as Map<String, dynamic>;
      setState(() {
        _title = map['title'] as String? ?? '';
        _url = (map['url'] as String? ?? '').replaceFirst(RegExp(r'^https?://'), '');
        _words = (map['words'] as num?)?.toInt() ?? 0;
        _codeBlocks = (map['codeBlocks'] as num?)?.toInt() ?? 0;
        _isScrollable = map['isScrollable'] as bool? ?? false;
        _statsLoaded = true;
      });
    } catch (_) {
      setState(() => _statsLoaded = true);
    }
  }

  bool get _hasAi => component.plan == Plan.pro || component.plan == Plan.trial;

  @override
  Component build(BuildContext context) {
    return div(classes: 'screen', [
      // ── Page card ────────────────────────────────────────
      div(classes: 'page-card', [
        div(classes: 'page-card-icon', [Component.text('=^.^=')]),
        div(classes: 'page-card-body', [
          span(classes: 'page-card-title', [
            Component.text(_title.isEmpty ? 'Loading page info…' : _title),
          ]),
          span(classes: 'page-card-url', [
            Component.text(_url.isEmpty ? '' : _url),
          ]),
        ]),
      ]),

      // ── Stats chips ──────────────────────────────────────
      if (_statsLoaded && _words > 0)
        div(classes: 'stats-row', [
          span(classes: 'stat-chip', [Component.text('$_words words')]),
          if (_codeBlocks > 0)
            span(classes: 'stat-chip', [Component.text('$_codeBlocks code blocks')]),
          if (_isScrollable)
            span(classes: 'stat-chip active', [Component.text('↕ scrollable')]),
        ]),

      // ── Copy entire page (hero) ──────────────────────────
      button(
        classes: 'copy-hero',
        events: {'click': (e) => component.onCopyPage()},
        [
          div(classes: 'copy-hero-icon', [raw(_iconCopy)]),
          div(classes: 'copy-hero-text', [
            span(classes: 'copy-hero-label', [Component.text('Copy entire page')]),
            span(classes: 'copy-hero-sub', [
              Component.text('Clean text + structure → clipboard'),
            ]),
          ]),
          span(classes: 'copy-hero-arrow', [Component.text('⌘C')]),
        ],
      ),

      // ── AI section ───────────────────────────────────────
      div(classes: 'section-label', [Component.text('AI')]),

      div(classes: 'action-grid', [
        _actionTile(
          icon: _iconSummarize,
          name: 'Summarize',
          desc: 'AI digest of the page',
          showAiBadge: true,
          locked: !_hasAi,
          onTap: _hasAi ? component.onSummarize : component.onUpgrade,
        ),
        _actionTile(
          icon: _iconRewrite,
          name: 'Rewrite',
          desc: 'Reformat into...',
          showAiBadge: true,
          locked: !_hasAi,
          onTap: _hasAi ? component.onRewrite : component.onUpgrade,
        ),
      ]),

      // ── Save section ─────────────────────────────────────
      div(classes: 'section-label', [Component.text('SAVE')]),

      div(classes: 'action-grid', [
        _actionTile(
          icon: _iconSnapshot,
          name: 'Snapshot',
          desc: 'Full-page auto-scroll',
          showAiBadge: false,
          locked: false,
          onTap: component.onSnapshot,
        ),
        _actionTile(
          icon: _iconPdf,
          name: 'Save PDF',
          desc: 'Print-perfect export',
          showAiBadge: false,
          locked: false,
          onTap: component.onSavePdf,
        ),
      ]),
    ]);
  }

  Component _actionTile({
    required String icon,
    required String name,
    required String desc,
    required bool showAiBadge,
    required bool locked,
    required VoidCallback onTap,
  }) {
    return button(
      classes: 'action-tile',
      events: {'click': (e) => onTap()},
      [
        div(classes: 'action-tile-top', [
          span(classes: 'action-tile-icon', [raw(icon)]),
          div(classes: 'action-tile-badges', [
            if (locked)
              span(classes: 'badge-lock', [raw(_iconLock)]),
            if (showAiBadge)
              span(classes: 'badge-ai', [Component.text('AI')]),
          ]),
        ]),
        div([
          div(classes: 'action-tile-name', [Component.text(name)]),
          div(classes: 'action-tile-desc', [Component.text(desc)]),
        ]),
      ],
    );
  }
}

// ── SVG icons ────────────────────────────────────────────────
const _iconCopy = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

const _iconSummarize = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="7" y2="18"/></svg>';

const _iconRewrite = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';

const _iconSnapshot = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';

const _iconPdf = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';

const _iconLock = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
