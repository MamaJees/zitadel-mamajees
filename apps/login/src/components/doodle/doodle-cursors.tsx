import curCrosshair from "@/assets/cursors/shar-mouse-outlined/005_shar-mouse_crosshair.png";
import curDResize1 from "@/assets/cursors/shar-mouse-outlined/011_shar-mouse_d-resize1.png";
import curDResize2 from "@/assets/cursors/shar-mouse-outlined/012_shar-mouse_d-resize2.png";
import curHResize from "@/assets/cursors/shar-mouse-outlined/010_shar-mouse_h-resize.png";
import curHelp from "@/assets/cursors/shar-mouse-outlined/002_shar-mouse_help.png";
import curLink from "@/assets/cursors/shar-mouse-outlined/015_shar-mouse_link-select.png";
import curMove from "@/assets/cursors/shar-mouse-outlined/013_shar-mouse_move.png";
import curNormal from "@/assets/cursors/shar-mouse-outlined/001_shar-mouse_normal.png";
import curProgress from "@/assets/cursors/shar-mouse-outlined/003_shar-mouse_progress.png";
import curText from "@/assets/cursors/shar-mouse-outlined/006_shar-mouse_text.png";
import curUnavailable from "@/assets/cursors/shar-mouse-outlined/008_shar-mouse_unavailable.png";
import curVResize from "@/assets/cursors/shar-mouse-outlined/009_shar-mouse_v-resize.png";
import curWait from "@/assets/cursors/shar-mouse-outlined/004_shar-mouse_wait.png";

/**
 * Injects Sharlene Yap's "Mousey Cursor" (outlined) across `html.doodle-skin`.
 * Static imports keep URLs basePath-safe under NEXT_PUBLIC_BASE_PATH.
 */
export function DoodleCursors() {
  const c = {
    normal: `url("${curNormal.src}") 4 21, default`,
    pointer: `url("${curLink.src}") 10 15, pointer`,
    text: `url("${curText.src}") 7 25, text`,
    notAllowed: `url("${curUnavailable.src}") 23 26, not-allowed`,
    wait: `url("${curWait.src}") 15 27, wait`,
    progress: `url("${curProgress.src}") 4 21, progress`,
    help: `url("${curHelp.src}") 4 26, help`,
    crosshair: `url("${curCrosshair.src}") 21 25, crosshair`,
    vResize: `url("${curVResize.src}") 8 25, ns-resize`,
    hResize: `url("${curHResize.src}") 22 26, ew-resize`,
    dResize1: `url("${curDResize1.src}") 16 26, nwse-resize`,
    dResize2: `url("${curDResize2.src}") 16 26, nesw-resize`,
    move: `url("${curMove.src}") 22 25, move`,
  };

  const css = `
html.doodle-skin,
html.doodle-skin body,
html.doodle-skin .cursor-default {
  cursor: ${c.normal};
}
html.doodle-skin a,
html.doodle-skin button,
html.doodle-skin summary,
html.doodle-skin select,
html.doodle-skin label[for],
html.doodle-skin [role="button"],
html.doodle-skin [role="link"],
html.doodle-skin [role="option"],
html.doodle-skin [role="tab"],
html.doodle-skin input[type="button"],
html.doodle-skin input[type="submit"],
html.doodle-skin input[type="reset"],
html.doodle-skin input[type="checkbox"],
html.doodle-skin input[type="radio"],
html.doodle-skin .cursor-pointer,
html.doodle-skin .doodle-reveal-btn {
  cursor: ${c.pointer};
}
html.doodle-skin input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
html.doodle-skin textarea,
html.doodle-skin [contenteditable="true"],
html.doodle-skin .cursor-text {
  cursor: ${c.text};
}
html.doodle-skin :disabled,
html.doodle-skin [aria-disabled="true"],
html.doodle-skin .cursor-not-allowed,
html.doodle-skin .disabled\\:cursor-not-allowed:disabled {
  cursor: ${c.notAllowed};
}
html.doodle-skin .disabled\\:cursor-default:disabled {
  cursor: ${c.normal};
}
html.doodle-skin .cursor-wait { cursor: ${c.wait}; }
html.doodle-skin .cursor-progress { cursor: ${c.progress}; }
html.doodle-skin .cursor-help { cursor: ${c.help}; }
html.doodle-skin .cursor-crosshair { cursor: ${c.crosshair}; }
html.doodle-skin .cursor-ns-resize,
html.doodle-skin .cursor-row-resize { cursor: ${c.vResize}; }
html.doodle-skin .cursor-ew-resize,
html.doodle-skin .cursor-col-resize { cursor: ${c.hResize}; }
html.doodle-skin .cursor-nwse-resize { cursor: ${c.dResize1}; }
html.doodle-skin .cursor-nesw-resize { cursor: ${c.dResize2}; }
html.doodle-skin .cursor-move,
html.doodle-skin .cursor-grab,
html.doodle-skin .cursor-all-scroll { cursor: ${c.move}; }
`;

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
