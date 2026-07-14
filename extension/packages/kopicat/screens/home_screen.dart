import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';
import '../models/app_state.dart';

class HomeScreen extends StatelessComponent {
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

  bool get _hasAi => plan == Plan.pro || plan == Plan.trial;

  @override
  Component build(BuildContext context) {
    return div(classes: 'screen', [
      // Page info card
      div(classes: 'page-card', [
        div(classes: 'page-icon', [Component.text('=^.^=')]),
        div(classes: 'page-info', [
          p(classes: 'page-title', [Component.text('Designing a browser extension — Clau...')]),
          p(classes: 'page-url', [Component.text('claude.ai/chat/9f2a8c1e')]),
        ]),
      ]),

      // Stats chips
      div(classes: 'stats-row', [
        div(classes: 'stat-chip', [
          div(classes: 'stat-value', [Component.text('6,240')]),
          div(classes: 'stat-label', [Component.text('words')]),
        ]),
        div(classes: 'stat-chip', [
          div(classes: 'stat-value', [Component.text('12 code')]),
          div(classes: 'stat-label', [Component.text('blocks')]),
        ]),
        div(classes: 'stat-chip scrollable', [
          div(classes: 'stat-value', [
            Component.text('⇕'),
            span([Component.text(' scrollable')]),
          ]),
          div(classes: 'stat-label', [Component.text('')]),
        ]),
      ]),

      // Copy entire page CTA
      button(
        classes: 'copy-cta',
        events: {'click': (e) => onCopyPage()},
        [
          div(classes: 'copy-cta-icon', [
            span([raw(_iconCopy)]),
          ]),
          div(classes: 'copy-cta-text', [
            span(classes: 'copy-cta-label', [Component.text('Copy entire page')]),
            span(classes: 'copy-cta-sub', [Component.text('Clean text + structure → clipboard')]),
          ]),
          span(classes: 'copy-cta-kbd', [Component.text('⌘⌃C')]),
        ],
      ),

      // AI actions (Summarize + Rewrite)
      div(classes: 'actions-grid', [
        _aiTile(
          icon: _iconSummarize,
          name: 'Summarize',
          desc: 'AI digest of the page',
          onTap: _hasAi ? onSummarize : onUpgrade,
          locked: !_hasAi,
        ),
        _aiTile(
          icon: _iconRewrite,
          name: 'Rewrite',
          desc: 'Reformat into...',
          onTap: _hasAi ? onRewrite : onUpgrade,
          locked: !_hasAi,
        ),
      ]),

      // Free actions (Snapshot + Save PDF)
      div(classes: 'actions-grid', [
        _freeTile(
          icon: _iconSnapshot,
          name: 'Snapshot',
          desc: 'Full-page screenshot',
          onTap: onSnapshot,
        ),
        _freeTile(
          icon: _iconPdf,
          name: 'Save PDF',
          desc: 'Print-perfect export',
          onTap: onSavePdf,
        ),
      ]),
    ]);
  }

  Component _aiTile({
    required String icon,
    required String name,
    required String desc,
    required VoidCallback onTap,
    required bool locked,
  }) {
    return button(
      classes: 'action-tile',
      events: {'click': (e) => onTap()},
      [
        div(classes: 'action-tile-top', [
          div(classes: 'action-tile-icon', [raw(icon)]),
          div(classes: 'action-tile-badges', [
            if (locked) span(classes: 'badge-lock', [Component.text('🔒')]),
            span(classes: 'badge-ai', [Component.text('AI')]),
          ]),
        ]),
        div(classes: 'action-tile-name', [Component.text(name)]),
        div(classes: 'action-tile-desc', [Component.text(desc)]),
      ],
    );
  }

  Component _freeTile({
    required String icon,
    required String name,
    required String desc,
    required VoidCallback onTap,
  }) {
    return button(
      classes: 'action-tile',
      events: {'click': (e) => onTap()},
      [
        div(classes: 'action-tile-top', [
          div(classes: 'action-tile-icon', [raw(icon)]),
        ]),
        div(classes: 'action-tile-name', [Component.text(name)]),
        div(classes: 'action-tile-desc', [Component.text(desc)]),
      ],
    );
  }
}

// SVG icons as inline strings
const _iconCopy = '''<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>''';

const _iconSummarize = '''<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="7" y2="18"/></svg>''';

const _iconRewrite = '''<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>''';

const _iconSnapshot = '''<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/><polyline points="16 16 22 16 22 22"/></svg>''';

const _iconPdf = '''<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>''';
