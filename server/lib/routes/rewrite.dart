import 'dart:convert';
import 'package:relic/relic.dart';
import '../ai.dart';

const _formatInstructions = {
  'markdown':
      'Reformat the content as clean Markdown with proper # headings, **bold**, lists, and code blocks. Preserve all information.',
  'cleanArticle':
      'Rewrite the content as a clean, readable article. Remove navigation noise, ads, and repeated elements. Use flowing prose with clear paragraph breaks.',
  'bulletOutline':
      'Convert the content into a nested bullet outline. Use • for main points and  – for sub-points. Capture all key ideas hierarchically.',
  'qa':
      'Extract the key information from the content and present it as Q&A pairs. Format as:\n**Q:** question\n**A:** answer',
  'actionItems':
      'Extract all action items, tasks, and to-dos from the content. Format as a checklist with [ ] checkboxes. Group by category if applicable.',
  'postThread':
      'Rewrite the content as a social media thread (Twitter/X style). Each post should be a standalone point, numbered 1/, 2/, etc. Max ~280 chars per post.',
  'plainText':
      'Strip all formatting and rewrite as clean plain text. No markdown, no bullets — just readable paragraphs.',
};

Handler get rewriteHandler => (Request request) async {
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
      final format = body['format'] as String? ?? 'plainText';

      if (content.isEmpty) {
        return Response.badRequest(
          body: Body.fromString(
            jsonEncode({'error': 'content is required'}),
            mimeType: MimeType.json,
          ),
        );
      }

      final instruction =
          _formatInstructions[format] ?? _formatInstructions['plainText']!;

      try {
        final result = await callAi(
          systemPrompt: 'You are a content reformatter. $instruction\n\n'
              'Return only the reformatted content — no preamble, no explanation.',
          userMessage: content,
        );
        return Response.ok(
          body: Body.fromString(
            jsonEncode({'result': result}),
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
