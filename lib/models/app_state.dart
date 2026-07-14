/// Which screen is showing in the popup.
enum Screen {
  home,
  rewrite,
  snapshotOptions,
  processing,
  resultText,
  resultMedia,
  pro,
  register,
  payment,
}

enum Plan { free, trial, pro }

enum BillingCycle { yearly, monthly }

enum PayTab { card, googlePay, applePay }

enum RewriteFormat {
  markdown,
  cleanArticle,
  bulletOutline,
  qa,
  actionItems,
  postThread,
  plainText,
}

extension RewriteFormatX on RewriteFormat {
  String get label => switch (this) {
        RewriteFormat.markdown => 'Markdown',
        RewriteFormat.cleanArticle => 'Clean article',
        RewriteFormat.bulletOutline => 'Bullet outline',
        RewriteFormat.qa => 'Q & A',
        RewriteFormat.actionItems => 'Action items',
        RewriteFormat.postThread => 'Post thread',
        RewriteFormat.plainText => 'Plain text',
      };

  String get description => switch (this) {
        RewriteFormat.markdown => '# headings, lists, code',
        RewriteFormat.cleanArticle => 'reader view, no clutter',
        RewriteFormat.bulletOutline => 'nested key points',
        RewriteFormat.qa => 'question / answer pairs',
        RewriteFormat.actionItems => 'tasks you can check off',
        RewriteFormat.postThread => 'tweet / thread style',
        RewriteFormat.plainText => 'no formatting, just words',
      };

  String get icon => switch (this) {
        RewriteFormat.markdown => '#',
        RewriteFormat.cleanArticle => '¶',
        RewriteFormat.bulletOutline => '•',
        RewriteFormat.qa => '?',
        RewriteFormat.actionItems => '✓',
        RewriteFormat.postThread => '↗',
        RewriteFormat.plainText => 'T',
      };
}

class AppState {
  final Screen screen;
  final Plan plan;
  final bool isDark;
  final BillingCycle billingCycle;
  final PayTab payTab;
  final RewriteFormat? selectedFormat;
  final String processingLabel;
  final String processingSub;
  final String resultContent;
  final bool isMediaResult;
  final String resultTitle;

  const AppState({
    required this.screen,
    required this.plan,
    required this.isDark,
    required this.billingCycle,
    required this.payTab,
    this.selectedFormat,
    this.processingLabel = 'Capturing page...',
    this.processingSub = 'reading 38 sections · 6,240 words',
    this.resultContent = '',
    this.isMediaResult = false,
    this.resultTitle = '',
  });

  factory AppState.initial() => const AppState(
        screen: Screen.home,
        plan: Plan.pro, // TODO: restore entitlement check before deployment
        isDark: true,
        billingCycle: BillingCycle.yearly,
        payTab: PayTab.card,
      );

  AppState copyWith({
    Screen? screen,
    Plan? plan,
    bool? isDark,
    BillingCycle? billingCycle,
    PayTab? payTab,
    RewriteFormat? selectedFormat,
    String? processingLabel,
    String? processingSub,
    String? resultContent,
    bool? isMediaResult,
    String? resultTitle,
  }) =>
      AppState(
        screen: screen ?? this.screen,
        plan: plan ?? this.plan,
        isDark: isDark ?? this.isDark,
        billingCycle: billingCycle ?? this.billingCycle,
        payTab: payTab ?? this.payTab,
        selectedFormat: selectedFormat ?? this.selectedFormat,
        processingLabel: processingLabel ?? this.processingLabel,
        processingSub: processingSub ?? this.processingSub,
        resultContent: resultContent ?? this.resultContent,
        isMediaResult: isMediaResult ?? this.isMediaResult,
        resultTitle: resultTitle ?? this.resultTitle,
      );
}
