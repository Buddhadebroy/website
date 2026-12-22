/**
 * A <form> → the VuloForm block. Every form on every website is a VuloForm form (the VuloForm plugin prints it,
 * assets/vuloform/vuloform.css styles it, one section per website), never the site's own controls.
 *
 * The form keeps its box (a Kadence Section with the form's classes: card, padding, background) and its text
 * (heading, intro): only its controls (labels, inputs, fieldsets, buttons …) become ONE `vuloform/form` block, where
 * the first control was. Its form is chosen in the block's sidebar (formId: site.config.ts theme.forms, else 0 until then; GUIDE.md "Forms").
 * The site's CSS for the controls is dropped (css.ts dropFormControlRules): the form's own classes and the classes of
 * the boxes around it that hold no other control are recorded here for that.
 */
import { Element, type ChildNode } from "domhandler";
import { findOne } from "domutils";
import { isElement } from "./classify.ts";
import type { ConvertContext } from "./context.ts";

const CONTROLS = new Set(["input", "select", "textarea", "button", "label", "fieldset", "legend"]);
const MARK = "vuloform-block";

const holdsControl = (n: ChildNode): boolean =>
  isElement(n) && (CONTROLS.has(n.name) || !!findOne((e) => CONTROLS.has(e.name), n.children, true));

const classesOf = (el: Element) => (el.attribs.class ?? "").split(/\s+/).filter(Boolean);

/** Is this the stand-in elementBlock() turns into the VuloForm block? */
export const isVuloformMark = (el: Element) => el.name === MARK;

/** The block: a VuloForm form (chosen in the sidebar). */
export function vuloformBlock(ctx: ConvertContext): string {
  ctx.stats.blocks++;
  ctx.forms = (ctx.forms ?? 0) + 1;
  return `<!-- wp:vuloform/form {"formId":${ctx.formId ?? 0}} /-->`;
}

/**
 * Prepares a <form> for columnBlock(): its controls become one stand-in element (the VuloForm block); the scope
 * classes are recorded for the CSS.
 */
export function prepareForm(el: Element, ctx: ConvertContext): void {
  const kids: ChildNode[] = [];
  let placed = false;
  for (const n of el.children) {
    if (!holdsControl(n)) {
      kids.push(n);
      continue;
    }
    if (placed) continue;
    placed = true;
    const mark = new Element(MARK, {});
    kids.push(mark);
  }
  if (!placed) return;
  kids.forEach((k, i) => {
    k.parent = el;
    k.prev = kids[i - 1] ?? null;
    k.next = kids[i + 1] ?? null;
  });
  el.children = kids;

  // Scope for the CSS: the boxes around the form (2 levels) that hold no control outside it.
  const scope: string[] = [];
  let box = el.parent;
  for (let i = 0; i < 2 && box && isElement(box); i++, box = box.parent) {
    const outside = findOne((e) => CONTROLS.has(e.name) && !inside(e, el), box.children, true);
    if (outside) break;
    scope.push(...classesOf(box));
  }
  if (scope.length) ctx.entries.push({ type: "form", tag: "vuloform-scope", classes: scope });
}

function inside(n: ChildNode, root: Element): boolean {
  for (let p = n.parent; p; p = p.parent) if (p === root) return true;
  return false;
}
