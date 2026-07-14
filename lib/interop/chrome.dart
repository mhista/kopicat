// Dart bindings to window.kopicat.* functions defined in bridge.js
@JS()
library;

import 'dart:js_interop';

@JS('window.kopicat.copyPage')
external JSPromise<JSString> kopicatCopyPage();

@JS('window.kopicat.getStats')
external JSPromise<JSString> kopicatGetStats();

/// Captures just the current viewport. Returns JSON: { dataUrl, width, height }
@JS('window.kopicat.captureVisibleSnapshot')
external JSPromise<JSString> kopicatCaptureVisibleSnapshot();

/// Captures full page (scrolls + stitches). Returns JSON: { dataUrl, width, height }
@JS('window.kopicat.captureSnapshot')
external JSPromise<JSString> kopicatCaptureSnapshot();

@JS('window.kopicat.savePdf')
external JSPromise<JSString> kopicatSavePdf();

@JS('window.kopicat.summarize')
external JSPromise<JSString> kopicatSummarize();

@JS('window.kopicat.rewrite')
external JSPromise<JSString> kopicatRewrite(String format);

/// Copy arbitrary text to the clipboard.
@JS('window.kopicat.copyText')
external JSPromise<JSString> kopicatCopyText(String text);

/// Download [text] as a file named [filename].
@JS('window.kopicat.downloadText')
external JSPromise<JSString> kopicatDownloadText(String text, String filename);

/// Download a data URL as [filename].
@JS('window.kopicat.downloadDataUrl')
external JSPromise<JSString> kopicatDownloadDataUrl(String dataUrl, String filename);

/// Open [htmlContent] in a new tab and auto-trigger the print dialog
/// so the user can "Save as PDF".
@JS('window.kopicat.downloadAsPdf')
external JSPromise<JSString> kopicatDownloadAsPdf(String htmlContent, String title);
