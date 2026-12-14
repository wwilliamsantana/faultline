import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import RootLayout from "../../src/app/layout";
import Home from "../../src/app/page";

test("the English home page renders its heading on the server", () => {
  const html = renderToStaticMarkup(<RootLayout><Home /></RootLayout>);
  expect(html).toContain('<html lang="en">');
  expect(html).toContain("<h1>Stop solving puzzles.");
});
