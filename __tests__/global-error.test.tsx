// tamtam inspected 2026-12-22
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import GlobalError from "@/app/global-error";

describe("GlobalError", () => {
  it("shows what failed instead of a bare button", () => {
    const error = Object.assign(new TypeError("x is not a function"), { digest: "abc123" });
    const html = renderToStaticMarkup(<GlobalError error={error} reset={vi.fn()} />);

    expect(html).toContain("TypeError: x is not a function");
    expect(html).toContain("digest: abc123");
    expect(html).toContain("Try again");
    expect(html).toContain("Reload page");
  });

  it("still renders when the error has no message", () => {
    const html = renderToStaticMarkup(<GlobalError error={new Error("")} reset={vi.fn()} />);
    expect(html).toContain("Unknown error");
  });
});
