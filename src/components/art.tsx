import type { ArtName, IconName } from '@/data/profile';

/* Logo khiên chữ Đ, các nơi khác dùng lại bằng <use href="#emblem" />. */
export function EmblemDefs() {
  return (
    <svg width="0" height="0" className="defs" aria-hidden="true">
      <symbol id="emblem" viewBox="0 0 400 400" overflow="visible">
        <path d="M200 26 344 78V214L200 376 56 214V78Z" />
        <path d="M200 58 316 100V204L200 334 84 204V100Z" />
        <path d="M150 116H212L262 160V218L212 262H150V205H122V175H150Z" />
        <path d="M178 144H202L234 172V206L202 234H178Z" />
      </symbol>
    </svg>
  );
}

const FACE = [[150, 80], [116, 112], [184, 112], [150, 128], [150, 172], [128, 204], [172, 204], [150, 232]];

export function Hood({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 300 330" role="img" aria-label={label}>
      <g stroke="#FF3D5A" strokeWidth="2" transform="translate(7 -6)">
        <path d="M150 14C84 22 52 82 54 160L30 214 8 318M150 14C216 22 248 82 246 160L270 214 292 318" />
      </g>
      <g stroke="#20C20E" strokeWidth="2.5">
        <path d="M150 14C84 22 52 82 54 160L30 214 8 318H292L270 214 246 160C248 82 216 22 150 14Z" fill="#050905" />
        <path d="M150 52C104 58 84 104 86 158 88 210 118 246 150 256 182 246 212 210 214 158 216 104 196 58 150 52Z" />
        <path d="M54 160C62 226 104 276 150 292 196 276 238 226 246 160M118 272 106 318M182 272 194 318" />
      </g>
      <path stroke="#3DE8FF" strokeWidth="1.3" opacity=".9" d="M150 80 116 112 150 128 184 112ZM116 112 106 160 150 128 194 160 184 112M106 160 128 204 150 172 172 204 194 160M106 160 150 172 194 160M128 204 150 232 172 204ZM150 128V172" />
      <g fill="#020402" stroke="#EDF5ED" strokeWidth="2">
        {FACE.map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="4" />)}
      </g>
      <path fill="#FF3D5A" d="M112 146 138 154 116 162ZM188 146 162 154 184 162Z" />
    </svg>
  );
}

const LAYERS: [number, number[]][] = [[110, [50, 90, 130]], [170, [34, 72, 108, 146]], [230, [34, 72, 108, 146]], [290, [70, 110]]];
const LINKS = LAYERS.slice(0, -1).flatMap(([x, ys], i) =>
  ys.flatMap(y => LAYERS[i + 1][1].map(y2 => `M${x} ${y}L${LAYERS[i + 1][0]} ${y2}`))).join('');

const ART = {
  web: (
    <>
      <path d="M90 36H310V150H90ZM90 58H310M102 47h6M116 47h6M130 47h6" />
      <path d="M90 128C130 92 160 146 200 108S270 92 310 118M90 104C130 74 160 122 200 86S270 70 310 94M140 58V150M200 58V150M260 58V150" opacity=".6" />
    </>
  ),
  ai: (
    <>
      <path d={LINKS} strokeWidth="1" opacity=".6" />
      {LAYERS.flatMap(([x, ys]) => ys.map(y => <circle key={`${x},${y}`} cx={x} cy={y} r="7" fill="#070C07" />))}
    </>
  ),
  security: (
    <>
      <path d="M160 86V66a40 40 0 0 1 80 0V86M146 86H254V156H146Z" />
      <circle cx="200" cy="114" r="9" />
      <path d="M200 123V138M146 104H96L78 86M146 138H96L78 156M254 104H304L322 86M254 138H304L322 156" />
      {[[74, 82], [74, 160], [326, 82], [326, 160]].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="5" />)}
    </>
  ),
};

export function ProjectArt({ name }: { name: ArtName }) {
  return <svg className="art" viewBox="50 14 300 162" aria-hidden="true">{ART[name]}</svg>;
}

// Icon pixel 12x12, mỗi dấu # là một ô.
const ICONS: Record<IconName, string[]> = {
  flag: ['.##.........', '.########...', '.##########.', '.##########.', '.########...', '.##########.', '.##..#######', '.##.........', '.##.........', '.##.........', '.##.........', '####........'],
  game: ['............', '............', '..###..###..', '.##########.', '##.####.####', '#...##.#.###', '##.####.####', '############', '####....####', '###......###', '.#........#.', '............'],
  music: ['....########', '....########', '....##....##', '....##....##', '....##....##', '....##....##', '....##....##', '..####..####', '.#####.#####', '.#####.#####', '..###...###.', '............'],
  book: ['............', '.####..####.', '############', '##...##...##', '#####..#####', '##...##...##', '#####..#####', '##...##...##', '#####..#####', '############', '.....##.....', '............'],
};

export function PixelIcon({ name }: { name: IconName }) {
  const d = ICONS[name].flatMap((row, y) => [...row].map((c, x) => (c === '#' ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  return <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true"><path d={d} /></svg>;
}
