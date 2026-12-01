/**
 * Inline SVGs inside text (icons and small drawings).
 *
 * In the block editor they are images: <img class="kit-i" data-i="arrow"> for sprite icons and
 * <img class="kit-svg" data-svg="hash"> for other drawings. The theme prints the original SVG on the front end
 * (data/svgs.json) and the editor shows the image files written to assets/kit/icons/ and assets/kit/svg/.
 */
import { createHash } from "node:crypto";
import { Element } from "domhandler";

export class SvgStore {
  readonly icons = new Set<string>();
  readonly drawings = new Map<string, string>();

  constructor(readonly themeUrl: string) {}

  image(what: { icon: string } | { svg: string }): Element {
    if ("icon" in what) {
      this.icons.add(what.icon);
      return new Element("img", { class: "kit-i", "data-i": what.icon, src: `${this.themeUrl}/assets/kit/icons/${what.icon}.svg` });
    }
    const hash = createHash("md5").update(what.svg).digest("hex").slice(0, 10);
    this.drawings.set(hash, what.svg);
    return new Element("img", { class: "kit-svg", "data-svg": hash, src: `${this.themeUrl}/assets/kit/svg/${hash}.svg` });
  }
}
