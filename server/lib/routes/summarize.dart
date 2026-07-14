import 'dart:convert';
import 'package:relic/relic.dart';
import '../ai.dart';

Handler get summarizeHandler => (Request request) async {
      final bodyText = await request.readAsString();
      Map<String, dynamic> body;
      try {
        body = jsonDecode(bodyText) as Map<String, dynamic>;
      } catch (_) {
        return Response.badRequest(
          body: Body.fromString(
            jsonEncode({'error': 'Invalid JSON'}),
            mimeType: MimeType.json,
          ),
        );
      }

      final content = body['content'] as String? ?? '';
      if (content.isEmpty) {
        return Response.badRequest(
          body: Body.fromString(
            jsonEncode({'error': 'content is required'}),
            mimeType: MimeType.json,
          ),
        );
      }

      try {
        final summary = await callAi(
          systemPrompt:
              'You are a concise summarizer. Summarize the provided web page content in clear, well-structured markdown. '
              'Use ## headings for sections, bullet points for lists. Keep it under 400 words.',
          userMessage: content,
        );
        return Response.ok(
          body: Body.fromString(
            jsonEncode({'result': summary}),
            mimeType: MimeType.json,
          ),
        );
      } catch (e) {
        return Response.internalServerError(
          body: Body.fromString(
            jsonEncode({'error': e.toString().replaceFirst('Exception: ', '')}),
            mimeType: MimeType.json,
          ),
        );
      }
    };
