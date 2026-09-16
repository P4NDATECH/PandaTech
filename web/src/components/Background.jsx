import "../styles/Background.css";

const topoPaths = [
  "M-80 330 C180 40 430 70 640 250 S1080 520 1370 170",
  "M-100 390 C160 90 430 115 650 285 S1090 565 1410 205",
  "M-120 450 C150 145 430 165 665 320 S1110 610 1450 245",
  "M-150 515 C140 205 430 220 680 355 S1130 655 1480 285",
  "M-170 585 C120 270 425 280 695 395 S1150 705 1510 330",
  "M-190 660 C100 340 420 345 710 440 S1170 755 1540 380",
  "M-210 735 C80 415 415 410 725 485 S1190 805 1570 435",
  "M-230 810 C60 490 410 475 740 530 S1210 855 1600 490",
];

export default function Background() {
  return (
    <div className="background-system" aria-hidden="true">
      <svg className="topographic-field" viewBox="0 0 1280 900" preserveAspectRatio="xMidYMid slice">
        <g>{topoPaths.map((d, i) => <path key={i} d={d} />)}</g>
      </svg>
    </div>
  );
}
