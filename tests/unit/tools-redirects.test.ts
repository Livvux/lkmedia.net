import { describe, expect, it } from "vitest";
import { buildRedirects } from "../../src/lib/tools/redirects";

const input = "/alt/seite/ /neu\nhttps://alt.example/blog/a.html\thttps://neu.example/b";

describe("redirect generator", () => {
  it("writes each target's syntax for both trailing-slash variants", () => {
    expect(buildRedirects(input, "astro").output).toBe(
      "redirects: {\n  '/alt/seite': '/neu',\n  '/blog/a.html': 'https://neu.example/b',\n},",
    );
    expect(buildRedirects(input, "next").output).toBe(
      "async redirects() {\n  return [\n    { source: '/alt/seite', destination: '/neu', permanent: true },\n    { source: '/blog/a.html', destination: 'https://neu.example/b', permanent: true },\n  ];\n},",
    );
    expect(buildRedirects(input, "nginx").output).toBe(
      "location = /alt/seite { return 301 /neu; }\nlocation = /alt/seite/ { return 301 /neu; }\nlocation = /blog/a.html { return 301 https://neu.example/b; }\nlocation = /blog/a.html/ { return 301 https://neu.example/b; }",
    );
    expect(buildRedirects(input, "apache").output).toBe(
      'RedirectMatch 301 "^/alt/seite/?$" "/neu"\nRedirectMatch 301 "^/blog/a\\.html/?$" "https://neu.example/b"',
    );
    expect(buildRedirects(input, "apache")).toMatchObject({ count: 2, problems: [] });
  });

  it("accepts comma and semicolon separated rows and a bare origin as destination", () => {
    expect(buildRedirects("/a,/b\n\n/c;https://neu.example", "nginx")).toMatchObject({
      count: 2,
      problems: [],
    });
    expect(buildRedirects("/c https://neu.example", "astro").output).toContain(
      "'/c': 'https://neu.example/'",
    );
  });

  it("rejects anything that could break out of the config instead of escaping it", () => {
    const hostile = [
      "/a;} /b",
      "/a /b; }",
      '/a "/b"',
      "/a' /b",
      "/a{x} /b",
      "/a /b$uri",
      "/a(.*) /b",
      "/:slug /b",
      "/a /b?x=1",
      "/a?x=1 /b",
      "/a%20b /c",
      "/ä /b",
      "/ /b",
      "//a /b",
      "a /b",
      "/a b",
      "/a /b#c",
      "/a javascript:alert(1)",
      "/a https://neu.example:8080/b",
      "/a",
      "/a /b /c",
      "/a ,",
    ].join("\n");
    for (const target of ["astro", "next", "nginx", "apache"] as const) {
      const result = buildRedirects(hostile, target);
      expect(result.output, target).toBe("");
      expect(result.problems.map((p) => p.line)).toEqual(
        hostile.split("\n").map((_, index) => index + 1),
      );
    }
  });

  it("reports duplicates, identical pairs, chains and loops", () => {
    const result = buildRedirects(
      ["/a /b", "/a/ /c", "/d /d/", "/b /e", "/x /y", "/y /z", "/z /x", "/in /x"].join("\n"),
      "apache",
    );
    expect(result.problems).toEqual([
      { line: 1, code: "chain" },
      { line: 2, code: "duplicate" },
      { line: 3, code: "same" },
      { line: 5, code: "loop" },
      { line: 6, code: "loop" },
      { line: 7, code: "loop" },
      { line: 8, code: "loop" },
    ]);
    expect(result.output).toBe(
      'RedirectMatch 301 "^/a/?$" "/b"\nRedirectMatch 301 "^/b/?$" "/e"',
    );
  });

  it("drops case-only pairs for Next.js, which matches sources without case", () => {
    expect(buildRedirects("/About /about", "next").problems).toEqual([{ line: 1, code: "case" }]);
    expect(buildRedirects("/About /about", "nginx").count).toBe(1);
  });
});
