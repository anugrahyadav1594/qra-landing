/**
 * The Championship Prize Arena: layered environment, replaceable artwork
 * configuration and the exact allocation values.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PrizePool } from "@/components/tournament/PrizePool";
import { DEFAULT_TOURNAMENT_CONFIG } from "@/lib/tournament";

const ROOT = resolve(__dirname, "..");

describe("Prize arena — layered environment", () => {
  it("renders the five background layers in front-to-back DOM order", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const section = container.querySelector("#prize-pool");
    expect(section).toBeTruthy();

    const layers = ["fallback", "stack", "veil", "light"].map((name) => {
      const node = container.querySelector(`.mtt-prize-${name}`);
      expect(node, `layer .mtt-prize-${name}`).toBeTruthy();
      return node as Element;
    });

    const order = [...layers].map((node) =>
      Array.prototype.indexOf.call(
        (section as Element).querySelectorAll("*"),
        node,
      ),
    );
    expect(order).toEqual([...order].sort((a, b) => a - b));

    // Content sits above every atmospheric layer.
    const content = container.querySelector(".mtt-prize .relative.z-10");
    expect(content).toBeTruthy();
    const contentIndex = Array.prototype.indexOf.call(
      (section as Element).querySelectorAll("*"),
      content,
    );
    expect(contentIndex).toBeGreaterThan(order[order.length - 1]);
  });

  it("keeps every artwork path in the segment configuration", () => {
    const config = readFileSync(resolve(ROOT, "lib/prizeArtwork.ts"), "utf8");
    // One declared src for the main artwork; the other mention is documentation.
    const paths = config.match(/src: "\/images\/mtt-prize-background\.png"/g) ?? [];
    expect(paths).toHaveLength(1);

    // Neither the stylesheet nor the component hardcodes a filename.
    for (const file of ["app/globals.css", "components/tournament/PrizePool.tsx"]) {
      const source = readFileSync(resolve(ROOT, file), "utf8");
      expect(source, file).not.toMatch(/mtt-prize-background/);
    }
  });

  it("documents the asset location for the person dropping the file in", () => {
    const readme = readFileSync(resolve(ROOT, "public/images/README.md"), "utf8");
    expect(readme).toContain("mtt-prize-background.png");
    expect(readme).toMatch(/webp|avif/i);
  });
});

describe("Prize arena — portrait artwork", () => {
  it("renders the artwork as a real image in its own 3:4 proportions", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const image = container.querySelector<HTMLImageElement>("img.mtt-prize-artwork");
    expect(image).toBeTruthy();
    expect(image?.getAttribute("src")).toBe("/images/mtt-prize-background.png");
    // Intrinsic size declared, so the image cannot shift the layout on load.
    expect(image?.getAttribute("width")).toBe("1200");
    expect(image?.getAttribute("height")).toBe("1600");
    expect(image?.style.aspectRatio).toBe("1200 / 1600");
    expect(image?.getAttribute("loading")).toBe("lazy");
    expect(image?.getAttribute("decoding")).toBe("async");
  });

  it("never covers, crops, repeats or stretches the artwork", () => {
    const css = readFileSync(resolve(ROOT, "app/globals.css"), "utf8");
    const block = css.slice(
      css.indexOf(".mtt-prize {"),
      css.indexOf("/* ── Total prize display"),
    );
    expect(block).not.toMatch(/background-size:\s*cover/);
    expect(block).not.toMatch(/object-fit:\s*cover/);
    expect(block).not.toMatch(/background-repeat:\s*repeat/);
    expect(block).toMatch(/object-fit:\s*contain/);
    expect(block).toMatch(/object-position:\s*center top/);
    expect(block).toMatch(/width:\s*100%/);
    expect(block).toMatch(/height:\s*auto/);
  });

  it("supports future vertically stacked segments without placeholders", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    // Only the enabled main segment renders; upper/lower are absent entirely.
    expect(container.querySelectorAll("img.mtt-prize-artwork")).toHaveLength(1);
    expect(container.querySelector(".mtt-prize-stack-inner")).toBeTruthy();
  });

  it("has removed the graph-paper grid from the section", () => {
    const css = readFileSync(resolve(ROOT, "app/globals.css"), "utf8");
    expect(css).not.toContain(".mtt-prize-grid");
    const component = readFileSync(
      resolve(ROOT, "components/tournament/PrizePool.tsx"),
      "utf8",
    );
    expect(component).not.toContain("mtt-prize-grid");

    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const section = container.querySelector("#prize-pool") as Element;
    expect(section.querySelectorAll(".mtt-prize-grid").length).toBe(0);
    expect(section.querySelectorAll(".mtt-grid").length).toBe(0);
  });
});

describe("Prize arena — withheld pool", () => {
  it("carries the TBA mark and the brief's supporting line", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const mark = container.querySelector('[data-prize="number"]');
    expect(mark?.textContent).toContain("TBA");
    expect(container.textContent).toContain("The stakes will be revealed soon.");
  });

  it("publishes no prize figure, split or breakdown", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const text = container.textContent ?? "";
    expect(text).not.toContain("₹");
    expect(text).not.toMatch(/\b(60|40)\s*%/);
    expect(text).not.toMatch(/winners?\s*×/);
    expect(container.querySelector("[data-prize-bar]")).toBeNull();
    expect(container.querySelector("[data-merit-marker]")).toBeNull();
  });

  it("gives the champion the tallest plinth and the centre place", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const plinths = Array.from(container.querySelectorAll<HTMLElement>("[data-podium-block]"));
    expect(plinths).toHaveLength(3);
    const champion = plinths.find((node) => node.dataset.podiumBlock === "1");
    expect(champion?.className).toContain("sm:h-24");
    expect(container.querySelector('[data-podium-card="1"]')?.className).toContain("sm:order-2");
  });

  it("explains the withholding and lists the withheld states", () => {
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    expect(container.textContent).toContain("Every figure is under seal.");
    expect(container.querySelectorAll("[data-disclosure-state]")).toHaveLength(3);
    expect(container.querySelectorAll("[data-seal-row]")).toHaveLength(3);
  });
});
