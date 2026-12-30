// Colores mediante --panda-ink, --panda-face, --panda-eye y --panda-line (ver styles/theme.css).
// Orejas, contorno y ojos van por separado para poder animarlos en la portada; en reposo forman la misma silueta.
export default function PandaMark({ size = 34, className = "" }) {
  return <svg className={`panda-mark ${className}`} width={size} height={size} viewBox="252 192 520 530" aria-hidden="true" focusable="false">
    <path className="panda-ink panda-outline" pathLength="1" d="M322 350L280 462L294 530L512 712L730 530L744 462L702 350"/>
    <path className="panda-ink panda-outline" pathLength="1" d="M440 268L502 254L548 228L528 260L584 268"/>
    <path className="panda-ink panda-ear panda-ear-left" pathLength="1" d="M440 268A84 84 0 1 0 322 350Z"/>
    <path className="panda-ink panda-ear panda-ear-right" pathLength="1" d="M702 350A84 84 0 1 0 584 268Z"/>
    <path className="panda-skull" d="M440 268L322 350L280 462L294 530L512 712L730 530L744 462L702 350L584 268L528 260L548 228L502 254Z"/>
    <path className="panda-seam" d="M433 273L329 345M695 345L591 273"/>
    <path className="panda-face" d="M512 282C590 280 640 308 656 334L700 416L697 500L622 578Q664 512 664 462L616 407L546 450L539 484L594 540L570 590L545 602L512 593L479 602L454 590L430 540L485 484L478 450L408 407L360 462Q360 512 402 578L327 500L324 416L368 334C384 308 434 284 512 282Z"/>
    <g className="panda-eyes"><path className="panda-eye" d="M408 449L470 487L434 487Z"/><path className="panda-eye panda-eye-right" d="M616 449L554 487L590 487Z"/></g>
    <path className="panda-nose" d="M479 553L545 553L542 573L512 592L482 573Z"/>
  </svg>;
}
