import { describe, expect, it } from "vitest";
import { AI_BOTS } from "../../src/lib/tools/ai-bots";
import { buildRobots, checkRobots, parseRobots, toPath } from "../../src/lib/tools/robots";

const check = (text: string, agent: string, path: string) =>
  checkRobots(parseRobots(text), agent, path);

describe("robots.txt matching (RFC 9309)", () => {
  it("allows everything when no group applies", () => {
    expect(check("", "GPTBot", "/")).toMatchObject({ allowed: true, group: "none" });
    expect(check("User-agent: Bingbot\nDisallow: /", "GPTBot", "/")).toMatchObject({
      allowed: true,
      group: "none",
    });
  });

  it("lets a crawler with its own group ignore the * group", () => {
    const text = "User-agent: *\nDisallow: /\n\nUser-agent: GPTBot\nDisallow: /intern/";
    expect(check(text, "GPTBot", "/blog")).toMatchObject({ allowed: true, group: "own" });
    expect(check(text, "GPTBot", "/intern/a")).toMatchObject({ allowed: false, group: "own" });
    expect(check(text, "ClaudeBot", "/blog")).toMatchObject({ allowed: false, group: "wildcard" });
  });

  it("picks the longest rule and prefers Allow on a tie", () => {
    const text =
      "User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\nDisallow: /a\nAllow: /a";
    expect(check(text, "x", "/wp-admin/options.php").allowed).toBe(false);
    const ajax = check(text, "x", "/wp-admin/admin-ajax.php");
    expect(ajax).toMatchObject({ allowed: true, rule: { line: 3 } });
    expect(check(text, "x", "/a").allowed).toBe(true);
  });

  it("supports * and $ in patterns", () => {
    const text = "User-agent: *\nDisallow: /*.pdf$\nDisallow: /private*/draft";
    expect(check(text, "x", "/files/a.pdf").allowed).toBe(false);
    expect(check(text, "x", "/files/a.pdf?download=1").allowed).toBe(true);
    expect(check(text, "x", "/private-2/draft/1").allowed).toBe(false);
    expect(check(text, "x", "/a.b").allowed).toBe(true);
  });

  it("matches user agents without case and ignores version suffixes", () => {
    const text = "user-agent: gptbot\ndisallow: /";
    expect(check(text, "GPTBot/1.2", "/").allowed).toBe(false);
    expect(check(text, "GPTBot-Extra", "/").allowed).toBe(true);
  });

  it("shares rules between consecutive User-agent lines and merges repeated groups", () => {
    const text =
      "User-agent: GPTBot\nUser-agent: CCBot\nDisallow: /a\n\nUser-agent: CCBot\nDisallow: /b";
    expect(check(text, "GPTBot", "/a").allowed).toBe(false);
    expect(check(text, "GPTBot", "/b").allowed).toBe(true);
    expect(check(text, "CCBot", "/a").allowed).toBe(false);
    expect(check(text, "CCBot", "/b").allowed).toBe(false);
  });

  it("starts a new group after an empty Disallow and ignores comments, BOM and other fields", () => {
    const text =
      "﻿User-agent: GPTBot # training\r\nDisallow:\r\nSitemap: https://example.com/s.xml\r\nUser-agent: CCBot\r\nDisallow: / # all";
    expect(check(text, "GPTBot", "/").allowed).toBe(true);
    expect(check(text, "CCBot", "/").allowed).toBe(false);
  });

  it("turns a URL or a bare path into a path", () => {
    expect(toPath("https://example.com/a/b?c=1#d")).toBe("/a/b?c=1");
    expect(toPath(" blog ")).toBe("/blog");
    expect(toPath("")).toBe("/");
  });
});

describe("robots.txt generator", () => {
  it("blocks the chosen crawlers in one group and leaves the rest open", () => {
    const { text, skipped } = buildRobots({
      blocked: ["GPTBot", "CCBot", "NotABot\nDisallow: /"],
      disallow: [],
      wordpress: false,
      sitemap: "https://example.com/sitemap.xml",
    });
    expect(text).toBe(
      "User-agent: GPTBot\nUser-agent: CCBot\nDisallow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n",
    );
    expect(skipped).toEqual([]);
    const groups = parseRobots(text);
    expect(checkRobots(groups, "GPTBot", "/").allowed).toBe(false);
    expect(checkRobots(groups, "OAI-SearchBot", "/").allowed).toBe(true);
  });

  it("adds WordPress rules and paths, and reports what it left out", () => {
    const { text, skipped } = buildRobots({
      blocked: [],
      disallow: ["/intern/", " ", "kein-pfad", "/a b", "/x#y"],
      wordpress: true,
      sitemap: "javascript:alert(1)",
    });
    expect(text).toBe(
      "User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\nDisallow: /intern/\n",
    );
    expect(skipped).toEqual(["kein-pfad", "/a b", "/x#y", "javascript:alert(1)"]);
    expect(checkRobots(parseRobots(text), "GPTBot", "/wp-admin/admin-ajax.php").allowed).toBe(true);
  });
});

describe("AI crawler list", () => {
  it("has unique tokens the parser reads back unchanged, each with an https source", () => {
    const tokens = AI_BOTS.map((bot) => bot.token);
    expect(new Set(tokens.map((t) => t.toLowerCase())).size).toBe(tokens.length);
    for (const bot of AI_BOTS) {
      expect(bot.source).toMatch(/^https:\/\//);
      expect(check(`User-agent: ${bot.token}\nDisallow: /`, bot.token, "/").group).toBe("own");
    }
  });
});
