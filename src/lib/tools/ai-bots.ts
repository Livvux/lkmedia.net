/**
 * KI-Crawler mit robots.txt-Token, jeweils aus der Dokumentation des Anbieters.
 * Belege und Prüfdatum: docs/seo/tools-sources.md. Tokens ohne offizielle Quelle bleiben draußen.
 */
export type BotKind = "training" | "search" | "user";

export interface AiBot {
  token: string;
  vendor: string;
  kind: BotKind;
  /** false: Der Anbieter schreibt selbst, dass der Abruf robots.txt übergehen kann. */
  honors: boolean;
  source: string;
}

export const AI_BOTS_CHECKED = "2026-12-06";

const openai = "https://developers.openai.com/api/docs/bots";
const anthropic = "https://support.claude.com/en/articles/8896518";
const perplexity = "https://docs.perplexity.ai/guides/bots";
const google = "https://developers.google.com/crawling/docs/google-extended";
const apple = "https://support.apple.com/en-us/119829";
const meta = "https://developers.facebook.com/docs/sharing/webmasters/web-crawlers";
const amazon = "https://developer.amazon.com/amazonbot";
const mistral = "https://docs.mistral.ai/robots";
const duck = "https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot";

const bot = (
  token: string,
  vendor: string,
  kind: BotKind,
  source: string,
  honors = true,
): AiBot => ({
  token,
  vendor,
  kind,
  honors,
  source,
});

export const AI_BOTS: readonly AiBot[] = [
  bot("GPTBot", "OpenAI", "training", openai),
  bot("ClaudeBot", "Anthropic", "training", anthropic),
  bot("Google-Extended", "Google", "training", google),
  bot("Applebot-Extended", "Apple", "training", apple),
  bot("CCBot", "Common Crawl", "training", "https://commoncrawl.org/ccbot"),
  bot("meta-externalagent", "Meta", "training", meta),
  bot("Amazonbot", "Amazon", "training", amazon),
  bot("MistralAI-Training", "Mistral", "training", mistral),
  bot("OAI-SearchBot", "OpenAI", "search", openai),
  bot("Claude-SearchBot", "Anthropic", "search", anthropic),
  bot("PerplexityBot", "Perplexity", "search", perplexity),
  bot("meta-webindexer", "Meta", "search", meta),
  bot("Amzn-SearchBot", "Amazon", "search", amazon),
  bot("DuckAssistBot", "DuckDuckGo", "search", duck),
  bot("ChatGPT-User", "OpenAI", "user", openai, false),
  bot("Claude-User", "Anthropic", "user", anthropic),
  bot("Perplexity-User", "Perplexity", "user", perplexity, false),
  bot("meta-externalfetcher", "Meta", "user", meta, false),
  bot("Amzn-User", "Amazon", "user", amazon, false),
  bot("MistralAI-User", "Mistral", "user", mistral),
];

export const BOT_KINDS: readonly BotKind[] = ["training", "search", "user"];
