import type { NextId } from "../ids.ts";
import type { GraphicRegistry } from "../../graphics/registry.ts";

/** Shared state while converting one page or pattern. */
export interface ConvertContext {
  prefix: string;
  nextId: NextId;
  /** Page key, written on the first block only. */
  page?: string;
  stats: { blocks: number; html: number; graphics: number };
  /** Graphics become their own blocks (builder/graphics). */
  graphics?: GraphicRegistry;
  /** Page or pattern name, used in graphic block titles. */
  where: string;
}

/** kitPage goes on the first block of a page, then is cleared. */
export function takePage(ctx: ConvertContext) {
  const page = ctx.page;
  ctx.page = undefined;
  return page ? { kitPage: page } : {};
}
