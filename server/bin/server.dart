import 'dart:io';

import 'package:relic/relic.dart';

import 'package:kopicat_server/routes/entitlement.dart';
import 'package:kopicat_server/routes/rewrite.dart';
import 'package:kopicat_server/routes/summarize.dart';

void main() async {
  final port = int.tryParse(Platform.environment['PORT'] ?? '') ?? 8090;

  final app = RelicApp()
    ..post('/summarize', summarizeHandler)
    ..post('/rewrite', rewriteHandler)
    ..get('/entitlement', entitlementHandler)
    ..fallback = respondWith(
      (_) => Response.notFound(body: Body.fromString('Not found')),
    );

  await app.serve(port: port);
  print('KopiCat server running on http://localhost:$port');
}
