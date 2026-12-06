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
  /** Was der Anbieter über den Abruf schreibt, sinngemäß; Belege in docs/seo/tools-sources.md. */
  note: { de: string; en: string };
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
  note: AiBot["note"],
  honors = true,
): AiBot => ({
  token,
  vendor,
  kind,
  honors,
  source,
  note,
});

export const AI_BOTS: readonly AiBot[] = [
  bot("GPTBot", "OpenAI", "training", openai, {
    de: "Sperre heißt: Inhalte werden nicht für das Training generativer Modelle genutzt.",
    en: "Blocking it means content is not used to train generative models.",
  }),
  bot("ClaudeBot", "Anthropic", "training", anthropic, {
    de: "Sperre schließt künftige Inhalte vom Training aus.",
    en: "Blocking it excludes future content from training.",
  }),
  bot("Google-Extended", "Google", "training", google, {
    de: "Kein eigener Crawler. Steuert Training und Grounding außerhalb der Google-Suche, ohne Einfluss auf die Suche.",
    en: "Not a crawler of its own. Controls training and grounding outside Google Search, with no effect on Search.",
  }),
  bot("Applebot-Extended", "Apple", "training", apple, {
    de: "Crawlt nicht. Reines Steuer-Token für das Training, Applebot ruft weiter ab.",
    en: "Does not crawl. A control token for training only; Applebot keeps fetching.",
  }),
  bot("CCBot", "Common Crawl", "training", "https://commoncrawl.org/ccbot", {
    de: "Sammelt für einen offenen Datensatz. Per Name sperrbar; andere Bots geben sich fälschlich als CCBot aus.",
    en: "Collects for an open dataset. Can be blocked by name; other bots falsely claim to be CCBot.",
  }),
  bot("meta-externalagent", "Meta", "training", meta, {
    de: "Für das Training von KI-Modellen oder die Indexierung für Produkte.",
    en: "For training AI models or indexing content for products.",
  }),
  bot("Amazonbot", "Amazon", "training", amazon, {
    de: "Inhalte können für das Training von Amazons Modellen genutzt werden.",
    en: "Content may be used to train Amazon's models.",
  }),
  bot("MistralAI-Training", "Mistral", "training", mistral, {
    de: "Per robots.txt vom Training ausschließbar.",
    en: "Can be excluded from training via robots.txt.",
  }),
  bot("OAI-SearchBot", "OpenAI", "search", openai, {
    de: "Ausgesperrte Websites erscheinen nicht in den Antworten der ChatGPT-Suche.",
    en: "Sites that block it are not shown in ChatGPT search answers.",
  }),
  bot("Claude-SearchBot", "Anthropic", "search", anthropic, {
    de: "Sperre verhindert die Indexierung für die Suche.",
    en: "Blocking it prevents indexing for search.",
  }),
  bot("PerplexityBot", "Perplexity", "search", perplexity, {
    de: "Zeigt und verlinkt Websites in Perplexity; nicht für das Training von Foundation-Modellen.",
    en: "Surfaces and links sites in Perplexity; not used to train foundation models.",
  }),
  bot("meta-webindexer", "Meta", "search", meta, {
    de: "Für Zitate und Links in Metas KI-Produkten.",
    en: "For citations and links in Meta's AI products.",
  }),
  bot("Amzn-SearchBot", "Amazon", "search", amazon, {
    de: "Für die Suche; nicht für das Training generativer Modelle.",
    en: "For search; not used to train generative models.",
  }),
  bot("DuckAssistBot", "DuckDuckGo", "search", duck, {
    de: "Ruft Seiten für KI-Antworten ab; Sperre ohne Einfluss auf das normale Ranking.",
    en: "Fetches pages for AI answers; blocking it does not affect regular rankings.",
  }),
  bot(
    "ChatGPT-User",
    "OpenAI",
    "user",
    openai,
    {
      de: "Vom Nutzer ausgelöst; robots.txt gilt womöglich nicht.",
      en: "Triggered by a user; robots.txt rules may not apply.",
    },
    false,
  ),
  bot("Claude-User", "Anthropic", "user", anthropic, {
    de: "Sperre verhindert den Abruf auf Nutzeranfrage.",
    en: "Blocking it prevents fetches on a user's request.",
  }),
  bot(
    "Perplexity-User",
    "Perplexity",
    "user",
    perplexity,
    {
      de: "Vom Nutzer ausgelöst; übergeht robots.txt in der Regel.",
      en: "Triggered by a user; generally ignores robots.txt.",
    },
    false,
  ),
  bot(
    "meta-externalfetcher",
    "Meta",
    "user",
    meta,
    {
      de: "Vom Nutzer ausgelöst; kann robots.txt übergehen.",
      en: "Triggered by a user; may bypass robots.txt.",
    },
    false,
  ),
  bot(
    "Amzn-User",
    "Amazon",
    "user",
    amazon,
    {
      de: "Vom Nutzer ausgelöst; folgt womöglich nicht allen Anweisungen.",
      en: "Triggered by a user; may not follow all rules.",
    },
    false,
  ),
  bot("MistralAI-User", "Mistral", "user", mistral, {
    de: "robots.txt regelt, welche Seiten auf Nutzeranfrage abgerufen werden.",
    en: "robots.txt controls which sites are fetched on a user's request.",
  }),
];

export const BOT_KINDS: readonly BotKind[] = ["training", "search", "user"];
