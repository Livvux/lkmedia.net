import { describe, expect, it } from "vitest";
import { GET } from "../../src/pages/llms.txt";
import { buildLlms, checkLlms } from "../../src/lib/tools/llms";

const codes = (text: string) => checkLlms(text).problems.map((p) => `${p.line}:${p.code}`);

describe("llms.txt validator", () => {
  it("reads the structure of a valid file", () => {
    const result = checkLlms(
      "﻿# Beispiel\n\n> Kurz\n> und gut.\n\nBase URL: https://example.com/docs/\n\nText mit **Details**.\n\n### Unterpunkt\n\n## Docs\n\nKurzer Absatz.\n\n- [Start](start.md): Einstieg\n- [API](https://example.com/api)\n",
    );
    expect(result).toMatchObject({
      title: "Beispiel",
      summary: "Kurz und gut.",
      problems: [],
      sections: [{ title: "Docs", links: [{ name: "Start", url: "start.md", notes: "Einstieg" }, { name: "API" }] }],
    });
  });

  it("flags the required H1, link format and URLs by line", () => {
    expect(codes("Kein Titel\n# Spät\n## A\n- Text ohne Link\n- [x]()\n- [y](javascript:alert(1))")).toEqual([
      "1:h1",
      "2:h1-extra",
      "4:link",
      "5:link",
      "6:url",
    ]);
    expect(codes("# T\n> s\nBase URL: /relativ\n## A\n- [x](ftp://example.com/a)")).toEqual(["3:base", "5:url"]);
    expect(codes("")).toEqual(["1:h1"]);
  });

  it("warns about a missing summary, notes without colon and empty sections", () => {
    expect(codes("# T\n\nText\n## Leer\n## B\n- [x](https://a.example) ohne Doppelpunkt")).toEqual([
      "1:summary",
      "4:empty",
      "6:notes",
    ]);
  });

  it("accepts parentheses in URLs and leaves indented sub-items alone", () => {
    expect(
      codes("# T\n> s\n## A\n- [Rust](https://en.wikipedia.org/wiki/Rust_(programming_language)): Sprache\n  - Unterpunkt ohne Link\n    - [x](https://a.example)"),
    ).toEqual([]);
  });

  it("ignores headings and list items inside code fences", () => {
    expect(codes("# T\n> s\n```md\n# Nicht\n## Auch nicht\n- kein Link\n```\n## A\n- [x](https://a.example)")).toEqual([]);
  });

  it("passes lkmedia.net's own llms.txt", async () => {
    const result = checkLlms(await (await GET({} as never)).text());
    expect(result.problems).toEqual([]);
    expect(result.sections.length).toBeGreaterThan(2);
  });
});

describe("llms.txt generator", () => {
  it("writes a file the validator accepts and reports unusable lines", () => {
    const { text, skipped, dropped } = buildLlms({
      name: " Beispiel\nGmbH ",
      summary: "Kurz.",
      details: "# entfernt\nDetails bleiben.\n## auch entfernt",
      links: "Start | https://example.com/ | Einstieg\nkeine-url | /relativ\n\n## Wissen\nhttps://example.com/a(b) \n[Name] | https://example.com/n | eins | zwei",
      section: "Seiten",
    });
    expect(text).toBe(
      "# Beispiel GmbH\n\n> Kurz.\n\nDetails bleiben.\n\n## Seiten\n- [Start](https://example.com/): Einstieg\n\n## Wissen\n- [https://example.com/a(b)](https://example.com/a%28b%29)\n- [Name](https://example.com/n): eins | zwei\n",
    );
    expect(skipped).toEqual([2]);
    expect(dropped).toEqual([1, 3]);
    expect(checkLlms(text).problems).toEqual([]);
  });
});
