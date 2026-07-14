import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;

// ── Provider strategy ─────────────────────────────────────────
//
// 1. Groq (DEFAULT — GROQ_API_KEY)
//    • llama-3.3-70b-versatile — best quality, 280 t/s, 131K ctx
//    • llama-3.1-8b-instant    — fastest fallback within Groq
//    Free key: https://console.groq.com
//
// 2. Gemini free tier (GEMINI_API_KEY, fallback)
//    • gemini-2.0-flash-lite  — highest free RPM
//    • gemini-2.0-flash       — fallback within Gemini
//
// 3. OpenRouter free tier (OPENROUTER_API_KEY, last resort)
//    • mistralai/mistral-7b-instruct:free
//    Free key: https://openrouter.ai

const _groqModels = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
const _geminiModels = ['gemini-2.0-flash-lite', 'gemini-2.0-flash'];
const _openRouterModel = 'mistralai/mistral-7b-instruct:free';

Future<String> callAi({
  required String systemPrompt,
  required String userMessage,
  int maxTokens = 1024,
}) async {
  // 1. Groq — default, fastest free tier with best quality
  final groqKey = Platform.environment['GROQ_API_KEY'] ?? '';
  if (groqKey.isNotEmpty) {
    for (final model in _groqModels) {
      try {
        return await _callGroq(
          model: model,
          apiKey: groqKey,
          systemPrompt: systemPrompt,
          userMessage: userMessage,
          maxTokens: maxTokens,
        );
      } catch (_) {
        // Try next Groq model
      }
    }
  }

  // 2. Gemini fallback
  final geminiKey = Platform.environment['GEMINI_API_KEY'] ?? '';
  if (geminiKey.isNotEmpty) {
    for (final model in _geminiModels) {
      try {
        return await _callGemini(
          model: model,
          apiKey: geminiKey,
          systemPrompt: systemPrompt,
          userMessage: userMessage,
          maxTokens: maxTokens,
        );
      } on _QuotaException {
        continue;
      }
    }
  }

  // 3. OpenRouter last resort
  final openRouterKey = Platform.environment['OPENROUTER_API_KEY'] ?? '';
  if (openRouterKey.isNotEmpty) {
    try {
      return await _callOpenRouter(
        apiKey: openRouterKey,
        systemPrompt: systemPrompt,
        userMessage: userMessage,
        maxTokens: maxTokens,
      );
    } catch (_) {}
  }

  throw Exception(
    'No AI provider available. Set at least one API key:\n'
    '• GROQ_API_KEY (recommended, free): https://console.groq.com\n'
    '• GEMINI_API_KEY (free tier): https://aistudio.google.com\n'
    '• OPENROUTER_API_KEY (free models): https://openrouter.ai',
  );
}

// ── Groq  (OpenAI-compatible) ─────────────────────────────────
Future<String> _callGroq({
  required String model,
  required String apiKey,
  required String systemPrompt,
  required String userMessage,
  required int maxTokens,
}) async {
  final res = await http.post(
    Uri.parse('https://api.groq.com/openai/v1/chat/completions'),
    headers: {
      'content-type': 'application/json',
      'authorization': 'Bearer $apiKey',
    },
    body: jsonEncode({
      'model': model,
      'messages': [
        {'role': 'system', 'content': systemPrompt},
        {'role': 'user', 'content': userMessage},
      ],
      'max_tokens': maxTokens,
    }),
  );

  if (res.statusCode != 200) {
    throw Exception('Groq error ${res.statusCode}: ${res.body}');
  }

  final data = jsonDecode(res.body) as Map<String, dynamic>;
  return (data['choices'] as List).first['message']['content'] as String;
}

// ── Gemini ────────────────────────────────────────────────────
Future<String> _callGemini({
  required String model,
  required String apiKey,
  required String systemPrompt,
  required String userMessage,
  required int maxTokens,
}) async {
  final url = Uri.parse(
    'https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent?key=$apiKey',
  );

  final res = await http.post(
    url,
    headers: {'content-type': 'application/json'},
    body: jsonEncode({
      'systemInstruction': {
        'parts': [
          {'text': systemPrompt}
        ]
      },
      'contents': [
        {
          'role': 'user',
          'parts': [
            {'text': userMessage}
          ]
        }
      ],
      'generationConfig': {'maxOutputTokens': maxTokens},
    }),
  );

  if (res.statusCode == 429) throw _QuotaException();
  if (res.statusCode != 200) {
    throw Exception('Gemini error ${res.statusCode}: ${res.body}');
  }

  final data = jsonDecode(res.body) as Map<String, dynamic>;
  final candidates = data['candidates'] as List;
  final parts = (candidates.first as Map)['content']['parts'] as List;
  return (parts.first as Map)['text'] as String;
}

// ── OpenRouter ────────────────────────────────────────────────
Future<String> _callOpenRouter({
  required String apiKey,
  required String systemPrompt,
  required String userMessage,
  required int maxTokens,
}) async {
  final res = await http.post(
    Uri.parse('https://openrouter.ai/api/v1/chat/completions'),
    headers: {
      'content-type': 'application/json',
      'authorization': 'Bearer $apiKey',
      'http-referer': 'https://kopicat.app',
    },
    body: jsonEncode({
      'model': _openRouterModel,
      'messages': [
        {'role': 'system', 'content': systemPrompt},
        {'role': 'user', 'content': userMessage},
      ],
      'max_tokens': maxTokens,
    }),
  );

  if (res.statusCode != 200) {
    throw Exception('OpenRouter error ${res.statusCode}: ${res.body}');
  }

  final data = jsonDecode(res.body) as Map<String, dynamic>;
  return (data['choices'] as List).first['message']['content'] as String;
}

class _QuotaException implements Exception {}
