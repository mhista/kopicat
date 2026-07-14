import 'dart:js_interop';
import 'package:jaspr/jaspr.dart';
import 'package:jaspr/dom.dart';

// ── JS interop ─────────────────────────────────────────────────
@JS('localStorage.getItem')
external JSString? _lsGet(String key);

@JS('localStorage.setItem')
external void _lsSet(String key, JSString value);

@JS('window._getRegEmail')
external JSString _getRegEmail();

@JS('window._initScrollReveal')
external void _initScrollReveal();

@JS('window._wireInstallLinks')
external void _wireInstallLinks();

void main() {
  runApp(const LandingApp());
}

// ── Root component ─────────────────────────────────────────────
class LandingApp extends StatefulComponent {
  const LandingApp();

  @override
  State<LandingApp> createState() => _LandingAppState();
}

class _LandingAppState extends State<LandingApp> {
  bool _dark = true;
  bool _success = false;
  String _emailErr = '';

  @override
  void initState() {
    super.initState();
    // Restore saved theme preference
    try {
      final saved = _lsGet('kopicat_theme')?.toDart;
      if (saved == 'light') _dark = false;
    } catch (_) {}
    // Init scroll-reveal after Jaspr's first paint
    Future.microtask(() {
      try { _initScrollReveal(); } catch (_) {}
    });
  }

  void _toggleTheme() {
    final next = !_dark;
    setState(() => _dark = next);
    try { _lsSet('kopicat_theme', (next ? 'dark' : 'light').toJS); } catch (_) {}
    // Re-run scroll-reveal after theme switch (DOM reflow may reset observers)
    Future.microtask(() {
      try { _initScrollReveal(); } catch (_) {}
    });
  }

  void _signup() {
    String email = '';
    try { email = _getRegEmail().toDart.trim(); } catch (_) {}
    if (!RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(email)) {
      setState(() => _emailErr = 'Please enter a valid email address.');
      return;
    }
    // TODO: POST to /api/signup — replace localStorage demo with real API call
    setState(() { _emailErr = ''; _success = true; });
    Future.microtask(() {
      try { _wireInstallLinks(); } catch (_) {}
    });
  }

  @override
  Component build(BuildContext context) {
    return div(
      attributes: {'data-theme': _dark ? 'dark' : 'light'},
      classes: 'page',
      [
        _nav(),
        _hero(),
        _trust(),
        _seeIt(),
        _features(),
        _how(),
        _browsers(),
        _pricing(),
        _register(),
        _footer(),
      ],
    );
  }

  // ── NAV ───────────────────────────────────────────────────────
  Component _nav() => div(classes: 'nav', [
    div(classes: 'nav-inner', [
      div(classes: 'brand', [
        span(classes: 'brand-face', [Component.text('=^.^=')]),
        span(classes: 'brand-name', [Component.text('kopicat')]),
      ]),
      div(classes: 'nav-links', [
        a(classes: 'nav-link', [Component.text('features')], href:  '#features'),
        a( classes: 'nav-link', [Component.text('how it works')], href: '#how'), 
        a(classes: 'nav-link', [Component.text('pricing')], href: '#pricing'),
      ]),
      div(classes: 'nav-actions', [
        button(
          classes: 'theme-toggle',
          attributes: {'aria-label': 'Toggle theme'},
          events: {'click': (e) => _toggleTheme()},
          [Component.text(_dark ? '☀' : '☾')],
        ),
        a(classes: 'btn btn-primary btn-sm', [Component.text('Get kopicat')], href: '#register'),
      ]),
    ]),
  ]);

  // ── HERO ──────────────────────────────────────────────────────
  Component _hero() => div(classes: 'hero', [
    div(classes: 'hero-grid', [
      // ── Left: copy ────────────────────────────────────────────
      div(classes: 'hero-copy', [
        div(classes: 'pill', [
          span(classes: 'pill-dot', []),
          Component.text('one-click page cloner'),
          span(classes: 'cursor', [Component.text('_')]),
        ]),
        div(classes: 'hero-title', [
          Component.text('Clone the whole page in '),
          span(classes: 'accent', [Component.text('one click.')]),
        ]),
        p(classes: 'hero-sub', [Component.text(
          'Copy clean text, summarize or rewrite it with AI, snapshot the full scroll, '
          'or save a print-perfect PDF — no matter how long the page. '
          'No more highlight-and-drag.',
        )]),
        div(classes: 'hero-cta', [
          a(classes: 'btn btn-primary', [
            span(classes: 'copy-glyph', [span([]), span([])]),
            Component.text('Create your free account'),
            
          ], href: '#register'),
          a(classes: 'btn btn-ghost', [
            Component.text('See how it works ›'),
          ], href: '#how'),
        ]),
        div(classes: 'hero-browsers', [
          span(classes: 'mono dim', [Component.text('also on')]),
          _heroBrowser('#f4b400', 'Chrome'),
          _heroBrowser('#3aa0ff', 'Edge'),
          _heroBrowser('#ff7a3d', 'Firefox'),
          _heroBrowser('#fb542b', 'Brave'),
          _heroBrowser('#e35fd0', 'Arc'),
        ]),
      ]),

      // ── Right: animated popup demo ────────────────────────────
      div(classes: 'hero-demo', [
        div(classes: 'hero-halo', []),
        div(classes: 'hero-float', [
          // Browser toolbar
          div(classes: 'toolbar', [
            div(classes: 'dots', [span([]), span([]), span([])]),
            div(classes: 'urlbar', [
              span(classes: 'urldot', []),
              span(classes: 'mono', [Component.text('claude.ai/chat/9f2a8c1e')]),
            ]),
            div(classes: 'toolbar-badge', [Component.text('^.^')]),
          ]),
          // Extension popup
          div(classes: 'popup-wrap', [
            div(classes: 'popup-arrow', []),
            div(classes: 'popup', [
              div(classes: 'scanbeam', []),
              div(classes: 'popup-head', [
                div(classes: 'brand', [
                  span(classes: 'brand-face', [Component.text('=^.^=')]),
                  span(classes: 'popup-name', [Component.text('kopicat')]),
                ]),
                span(classes: 'tag', [Component.text('FREE')]),
              ]),
              div(classes: 'popup-body', [
                div(classes: 'doc-row', [
                  div(classes: 'doc-ico', [Component.text('^.^')]),
                  div(classes: 'doc-meta', [
                    div(classes: 'doc-title', [Component.text('Designing a browser extension')]),
                    div(classes: 'mono dim doc-sub', [Component.text('6,240 words · scrollable')]),
                  ]),
                ]),
                button(classes: 'copy-btn', [
                  span(classes: 'copy-glyph lg', [span([]), span([])]),
                  span(classes: 'copy-btn-txt', [
                    span(classes: 'copy-btn-t1', [Component.text('Copy entire page')]),
                    span(classes: 'copy-btn-t2', [
                      Component.text('Clean text + structure → clipboard'),
                    ]),
                  ]),
                  span(classes: 'mono kbd', [Component.text('⇧⌘C')]),
                ]),
                div(classes: 'action-grid', [
                  _popupCard('0s', true, 'Summarize', [
                    div(classes: 'lines', [
                      i(attributes: {'style': 'width:18px;background:var(--accent)'}, []),
                      i(attributes: {'style': 'width:12px'}, []),
                      i(attributes: {'style': 'width:16px'}, []),
                    ]),
                  ]),
                  _popupCard('2s', true, 'Rewrite', [
                    div(classes: 'lines', [
                      i(attributes: {'style': 'width:16px'}, []),
                      i(attributes: {'style': 'width:20px;background:var(--accent);margin-left:3px'}, []),
                      i(attributes: {'style': 'width:11px'}, []),
                    ]),
                  ]),
                  _popupCard('4s', false, 'Snapshot', [
                    div(classes: 'snap-ico', [i([]), b([])]),
                  ]),
                  _popupCard('6s', false, 'Save PDF', [
                    div(classes: 'pdf-ico', [i([]), b([])]),
                  ]),
                ]),
              ]),
            ]),
          ]),
        ]),
      ]),
    ]),
  ]);

  Component _heroBrowser(String tint, String name) =>
    a(attributes: { 'style': '--tint:$tint'}, classes: 'hero-browser', [
      span(classes: 'dotring', [span([])]),
      Component.text(name),
    ] , href: '#register');

  Component _popupCard(String delay, bool hasAi, String name, List<Component> icon) =>
    div(classes: 'action-card', attributes: {'style': 'animation-delay:$delay'}, [
      ...icon,
      div(classes: 'action-name', [Component.text(name)]),
      if (hasAi) span(classes: 'ai-tag', [Component.text('AI')]),
    ]);

  // ── TRUST STRIP ───────────────────────────────────────────────
  Component _trust() => div(classes: 'trust', [
    div(classes: 'trust-inner mono', [
      span(classes: 'accent', [Component.text('✦')]),
      Component.text(' works on any site'),
      span(classes: 'sep', [Component.text('  ·  ')]),
      Component.text('even endless chat threads'),
      span(classes: 'sep', [Component.text('  ·  ')]),
      Component.text('auto-scrolls so you don\'t'),
      span(classes: 'sep', [Component.text('  ·  ')]),
      Component.text('nothing leaves your tab unless you ask'),
    ]),
  ]);

  // ── SEE IT WORK ───────────────────────────────────────────────
  Component _seeIt() => div(classes: 'seeit', [
    div(classes: 'section-head', [
      div(classes: 'eyebrow mono', [
        span(classes: 'live-dot', []),
        Component.text(' see it work'),
      ]),
      div(classes: 'h2', [Component.text('Junk in. Clean copy out.')]),
      p(classes: 'lede', [Component.text(
        'kopicat strips the nav, ads and cookie banners — and hands you just the content.',
      )]),
    ]),
    div(classes: 'seeit-card', [
      div(classes: 'seeit-halo', []),
      div(classes: 'seeit-grid', [
        // Source panel (raw page with junk)
        div(classes: 'src-panel', [
          div(classes: 'panel-head', [
            div(classes: 'dots sm', [span([]), span([]), span([])]),
            div(classes: 'urlbar sm', [
              span(classes: 'mono', [Component.text('somelongarticle.com/post')]),
            ]),
            span(classes: 'mono dim tiny', [Component.text('RAW')]),
          ]),
          div(classes: 'src-body', [
            div(classes: 'junk cookie', [
              span([Component.text('🍪 We use cookies to…')]),
              span(classes: 'mini-btn', [Component.text('Accept')]),
            ]),
            div(classes: 'junk navbar', [
              i(attributes: {'style': 'width:34px'}, []),
              i(attributes: {'style': 'width:28px'}, []),
              i(attributes: {'style': 'width:30px'}, []),
              i(attributes: {'style': 'width:22px;margin-left:auto'}, []),
            ]),
            div(classes: 'kept', [div(classes: 'head-bar', [])]),
            div(classes: 'kept', [
              i(attributes: {'style': 'width:100%'}, []),
              i(attributes: {'style': 'width:96%'}, []),
              i(attributes: {'style': 'width:88%'}, []),
            ]),
            div(classes: 'junk ad mono', [Component.text('ADVERTISEMENT')]),
            div(classes: 'kept', [
              i(attributes: {'style': 'width:94%'}, []),
              i(attributes: {'style': 'width:70%'}, []),
            ]),
            div(classes: 'beam', []),
          ]),
        ]),
        // Output panel (clean markdown)
        div(classes: 'out-panel', [
          div(classes: 'panel-head', [
            span(classes: 'out-title', [
              span(classes: 'mono accent', [Component.text('^.^')]),
              Component.text(' clean copy'),
            ]),
            span(classes: 'mono accent tiny', [Component.text('MARKDOWN')]),
          ]),
          div(classes: 'out-body mono', [
            div(classes: 'out l1 accent bold', [Component.text('# Designing a browser extension')]),
            div(classes: 'out l2', [Component.text('A one-click cloner that copies the')]),
            div(classes: 'out l3', [Component.text('full page — headings and lists intact,')]),
            div(classes: 'out l4', [Component.text('with none of the clutter.')]),
            div(classes: 'copied', [Component.text('✓ Copied to clipboard')]),
          ]),
        ]),
      ]),
    ]),
  ]);

  // ── FEATURES ──────────────────────────────────────────────────
  Component _features() => div(
    attributes: {'id': 'features'},
    classes: 'features',
    [
      div(classes: 'reveal', [
        div(classes: 'eyebrow-plain mono', [Component.text('five actions, one click')]),
        div(classes: 'h2 left', [
          Component.text('Everything you\'d do by hand — done the moment you click.'),
        ]),
      ]),
      div(classes: 'feature-grid', [
        div(classes: 'feature-card reveal', [
          div(classes: 'fi copy-fi', [span([]), span([])]),
          div(classes: 'h3', [Component.text('Copy entire page')]),
          p(classes: 'p', [Component.text(
            'Pulls clean, readable text — no nav, no ads, no junk. Headings and lists keep their structure.',
          )]),
        ]),
        div(classes: 'feature-card featured reveal', [
          span(classes: 'ai-tag corner', [Component.text('AI')]),
          div(classes: 'fi lines-fi', [
            i(attributes: {'style': 'width:34px;background:var(--accent)'}, []),
            i(attributes: {'style': 'width:22px'}, []),
            i(attributes: {'style': 'width:30px'}, []),
          ]),
          div(classes: 'h3', [Component.text('Summarize')]),
          p(classes: 'p', [Component.text(
            'Turn a 6,000-word thread into the five things that actually matter, in seconds.',
          )]),
        ]),
        div(classes: 'feature-card reveal', [
          span(classes: 'ai-tag corner soft', [Component.text('AI')]),
          div(classes: 'fi pen-fi', [i([]), b([])]),
          div(classes: 'h3', [Component.text('Rewrite')]),
          p(classes: 'p', [Component.text(
            'Shorter, simpler, or in another tone. Paste it straight into your doc, ready to go.',
          )]),
        ]),
        div(classes: 'feature-card reveal', [
          div(classes: 'fi cam-fi', [
            i([]),
            b([]),
            raw('<u></u>'),
          ]),
          div(classes: 'h3', [Component.text('Full-page snapshot')]),
          p(classes: 'p', [Component.text(
            'A single PNG of the entire scroll — top to bottom — not just what\'s on screen.',
          )]),
        ]),
        div(classes: 'feature-card reveal', [
          div(classes: 'fi file-fi', [
            i([]),
            b([]),
            raw('<em>PDF</em>'),
          ]),
          div(classes: 'h3', [Component.text('Save as PDF')]),
          p(classes: 'p', [Component.text(
            'Print-perfect, paginated, link-preserving. Filed and shareable in one click.',
          )]),
        ]),
      ]),
    ],
  );

  // ── HOW IT WORKS ──────────────────────────────────────────────
  Component _how() => div(
    attributes: {'id': 'how'},
    classes: 'how',
    [
      div(classes: 'how-inner', [
        div(classes: 'section-head', [
          div(classes: 'eyebrow-plain mono center', [Component.text('how it works')]),
          div(classes: 'h2', [Component.text('Three seconds, start to clipboard.')]),
        ]),
        div(classes: 'steps', [
          _step('1', 'Click the cat',
            'Hit the toolbar icon (or ⇧⌘C). The popup opens already aware of the page you\'re on.'),
          _step('2', 'Pick an action',
            'Copy, summarize, rewrite, snapshot, or PDF. kopicat auto-scrolls the whole page so nothing is missed.'),
          _step('3', 'Paste anywhere',
            'It\'s on your clipboard or saved to a file — clean and structured, ready for wherever it\'s going.'),
        ]),
      ]),
    ],
  );

  Component _step(String n, String title, String body) =>
    div(classes: 'step reveal', [
      div(classes: 'step-n', [Component.text(n)]),
      div(classes: 'h3', [Component.text(title)]),
      p(classes: 'p', [Component.text(body)]),
    ]);

  // ── BROWSERS ──────────────────────────────────────────────────
  Component _browsers() => div(classes: 'browsers', [
    div(classes: 'section-head', [
      div(classes: 'eyebrow-plain mono center', [Component.text('install anywhere')]),
      div(classes: 'h2', [Component.text('Whatever you browse with, kopicat is there.')]),
      p(classes: 'lede', [Component.text(
        'One extension, every major engine. Same shortcut, same popup, everywhere.',
      )]),
    ]),
    div(classes: 'browser-grid', [
      _browserCard('#f4b400', 'Chrome',  '0s',   'available'),
      _browserCard('#3aa0ff', 'Edge',    '.4s',  'available'),
      _browserCard('#ff7a3d', 'Firefox', '.8s',  'available'),
      _browserCard('#fb542b', 'Brave',   '1.2s', 'available'),
      _browserCard('#e35fd0', 'Arc',     '1.6s', 'available'),
      _browserCard('#54c7ec', 'Safari',  '2s',   'coming soon'),
    ]),
  ]);

  Component _browserCard(String tint, String name, String delay, String status) =>
    a(
        [
        span(classes: 'bc-ring', [
          span(classes: 'bc-dot', []),
          span(classes: 'bc-pulse', attributes: {'style': 'animation-delay:$delay'}, []),
        ]),
        span( [
          span(classes: 'bc-name', [Component.text(name)]),
          span(classes: 'bc-status mono', [Component.text(status)]),
        ]),
      ],
      attributes: {'href': '#register', 'style': '--tint:$tint'},
      classes: 'browser-card reveal',
      href: '#register',
    );

  // ── PRICING ───────────────────────────────────────────────────
  Component _pricing() => div(
    attributes: {'id': 'pricing'},
    classes: 'pricing',
    [
      div(classes: 'pricing-inner', [
        div(classes: 'section-head', [
          div(classes: 'eyebrow-plain mono center', [Component.text('pricing')]),
          div(classes: 'h2', [Component.text('Free to copy. Pro to think.')]),
        ]),
        div(classes: 'price-grid', [
          // Free card
          div(classes: 'price-card', [
            div(classes: 'mono dim', [Component.text('Free')]),
            div(classes: 'price', [
              span(classes: 'price-num', [Component.text('\$0')]),
              span(classes: 'price-per', [Component.text('forever')]),
            ]),
            div(classes: 'hr', []),
            div(classes: 'price-feats', [
              _feat('Copy entire page to clipboard'),
              _feat('Full-page snapshot & PDF'),
              _feat('Every browser, every site'),
            ]),
            a(attributes: {'href': '#register'}, classes: 'btn btn-ghost block', [
              Component.text('Add it free'),
            ],
            href: '#register',
            ),
          ]),
          // Pro card
          div(classes: 'price-card pro', [
            span(classes: 'pro-tag mono', [Component.text('UNLOCK AI')]),
            div(classes: 'mono accent', [Component.text('Pro')]),
            div(classes: 'price', [
              span(classes: 'price-num', [Component.text('\$4')]),
              span(classes: 'price-per', [Component.text('/ month')]),
            ]),
            div(classes: 'hr', []),
            div(classes: 'price-feats', [
              _feat('Everything in Free'),
              _feat('AI summarize, any length'),
              _feat('AI rewrite & tone shift'),
              _feat('Unlimited clips, synced'),
            ]),
            a(attributes: {'href': '#register'}, classes: 'btn btn-primary block', [
              Component.text('Start free, upgrade anytime'),
            ],
            href: '#register'
            ),
          ]),
        ]),
      ]),
    ],
  );

  Component _feat(String text) => div(classes: 'feat', [
    span(classes: 'check', [Component.text('✓')]),
    Component.text(text),
  ]);

  // ── REGISTER ──────────────────────────────────────────────────
  Component _register() => div(
    attributes: {'id': 'register'},
    classes: 'register',
    [
      div(classes: 'register-halo', []),
      div(classes: 'register-inner', [
        if (!_success) ...[
          div(classes: 'reg-face', [Component.text('=^.^=')]),
          div(classes: 'h2 big', [Component.text('Create your free account.')]),
          p(classes: 'lede narrow', [Component.text(
            'One sign-up, every browser. Be among the first to clone any page in a single click — '
            'we\'ll send your install link the moment it\'s live.',
          )]),
          div(classes: 'reg-form', [
            input(attributes: {
              'type': 'email',
              'id': 'regEmail',
              'placeholder': 'you@email.com',
              'autocomplete': 'email',
            }, classes: 'reg-input'),
            // type="button" prevents form submit; click handler calls _signup()
            button(
              attributes: {'type': 'button'},
              classes: 'btn btn-primary',
              events: {'click': (e) => _signup()},
              [Component.text('Create account & install')],
            ),
          ]),
          div(classes: 'reg-error', [
            Component.text(_emailErr),
          ]),
          div(classes: 'mono dim reg-fine', [
            Component.text('free forever · no card · unsubscribe anytime'),
          ]),
        ] else ...[
          div(classes: 'reg-success', [
            div(classes: 'success-check', [Component.text('✓')]),
            div(classes: 'h2', [Component.text('You\'re in!')]),
            p(classes: 'lede narrow', [
              Component.text('You\'re cloner '),
              span(classes: 'accent bold mono', [Component.text('#1')]),
              Component.text('. Pick your browser and install — your account is ready.'),
            ]),
            div(classes: 'success-cta', [
              a(
                attributes: {'href': '#', 'target': '_blank', 'data-install': ''},
                classes: 'btn btn-primary',
                [
                  span(classes: 'mono', [Component.text('^.^')]),
                  Component.text(' Add to Chrome'),
                ],
                href: '#',
              ),
            ]),
            div(classes: 'success-browsers', [
              _successBrowser('#f4b400', 'Chrome'),
              _successBrowser('#3aa0ff', 'Edge'),
              _successBrowser('#ff7a3d', 'Firefox'),
              _successBrowser('#fb542b', 'Brave'),
              _successBrowser('#e35fd0', 'Arc'),
              _successBrowser('#54c7ec', 'Safari'),
            ]),
          ]),
        ],
      ]),
    ],
  );

  Component _successBrowser(String tint, String name) =>
    a(attributes: {'href': '#', 'style': '--tint:$tint', 'data-install': ''}, classes: 'sb', [
      span(classes: 'sb-ring', [span([])]),
      Component.text(name),
    ],
    href: '#'
    );

  // ── FOOTER ────────────────────────────────────────────────────
  Component _footer() => div(classes: 'footer', [
    div(classes: 'footer-inner', [
      div(classes: 'brand', [
        span(classes: 'brand-face', [Component.text('=^.^=')]),
        span(classes: 'footer-name', [Component.text('kopicat')]),
        span(classes: 'mono dim footer-year', [Component.text('© 2025')]),
      ]),
      div(classes: 'footer-links mono', [
        a(attributes: {'href': '#register'}, classes: 'foot-link', [Component.text('download')], href: '#register'),
        a(attributes: {'href': '#features'}, classes: 'foot-link', [Component.text('features')], href: '#features'),
        a(attributes: {'href': '#pricing'}, classes: 'foot-link', [Component.text('pricing')], href: '#pricing'),
        a(attributes: {'href': '#register'}, classes: 'foot-link', [Component.text('privacy')], href: '#register'),
      ]),
    ]),
  ]);
}
