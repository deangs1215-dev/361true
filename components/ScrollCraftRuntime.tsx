"use client";

import { useEffect } from "react";

export function ScrollCraftRuntime() {
  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void import("../scrollcraft/builds/361true/engine/scrollcraft.js").then(() => {
      const root = document.getElementById("top");
      const engine = (window as Window & {
        ScrollCraft?: { mount: (root: HTMLElement) => { destroy: () => void } };
      }).ScrollCraft;
      if (!cancelled && root && engine) destroy = engine.mount(root).destroy;
    }).catch(() => {
      // The page and all manual controls remain available without the engine.
    });
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return null;
}
