import 'dart:convert';
import 'package:relic/relic.dart';

// TODO: replace stub with real JWT validation + database lookup
Handler get entitlementHandler => (Request request) async {
      // Stub: any token → pro; no token → free
      // During development all users get pro (no entitlement check on client either)
      return Response.ok(
        body: Body.fromString(
          jsonEncode({'plan': 'pro', 'trialDaysLeft': null}),
          mimeType: MimeType.json,
        ),
      );
    };
