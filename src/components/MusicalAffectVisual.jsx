const neighborhoods = [
  { center: [121, 151], members: [[84, 145], [107, 114], [127, 161], [155, 126], [164, 179], [110, 192]], edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [2, 5], [4, 5]] },
  { center: [251, 104], members: [[206, 114], [231, 83], [258, 106], [275, 69], [291, 127], [246, 145]], edges: [[0, 1], [0, 5], [1, 2], [1, 3], [2, 3], [2, 4], [2, 5]] },
  { center: [336, 218], members: [[289, 215], [318, 188], [340, 228], [357, 199], [375, 236], [315, 249]], edges: [[0, 1], [0, 5], [1, 2], [1, 3], [2, 3], [2, 4], [2, 5]] },
  { center: [462, 141], members: [[414, 154], [435, 111], [460, 144], [481, 103], [500, 159], [459, 181]], edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [2, 5], [4, 5]] },
];

const outerPoints = [
  [56, 167], [72, 108], [92, 209], [136, 83], [166, 94], [177, 213],
  [189, 148], [202, 180], [221, 224], [232, 174], [251, 244], [259, 204],
  [289, 167], [313, 92], [334, 126], [345, 155], [366, 107], [382, 170],
  [400, 212], [401, 123], [437, 218], [453, 72], [489, 199], [521, 125], [530, 178],
];

const neighborhoodLinks = [
  [155, 126, 206, 114],
  [164, 179, 232, 174],
  [232, 174, 289, 215],
  [291, 127, 334, 126],
  [334, 126, 435, 111],
  [357, 199, 414, 154],
];

function Node({ at: [x, y], kind = "", radius = 2.3 }) {
  return <circle className={kind ? `affect-node affect-node--${kind}` : "affect-node"} cx={x} cy={y} r={radius} />;
}

function NeighborhoodMap() {
  return (
    <g aria-hidden="true">
      {neighborhoodLinks.map(([x1, y1, x2, y2]) => (
        <line className="affect-edge affect-edge--between" key={x1} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
      {neighborhoods.map(({ center: [x, y], members, edges }, index) => (
        <g key={x}>
          <g transform={`translate(${x} ${y}) rotate(${[-14, 23, -39, 12][index]})`}>
            {[1, 0.82, 0.65].map((scale) => (
              <path className="affect-contour" key={scale} transform={`scale(${scale})`} d="M-63 2 C-60-18-38-23-31-42 C-21-65 18-56 41-41 C59-29 59-15 65 3 C76 37 42 57 18 52 C-2 48-12 59-33 44 C-56 29-68 23-63 2Z" />
            ))}
          </g>
          {edges.map(([from, to]) => (
            <line className="affect-edge" key={`${from}-${to}`} x1={members[from][0]} y1={members[from][1]} x2={members[to][0]} y2={members[to][1]} />
          ))}
          {members.map((at, index) => <Node key={at[0]} at={at} kind={index === 1 ? "open" : ""} />)}
        </g>
      ))}
      {outerPoints.map((at) => <Node key={at[0]} at={at} kind="faint" radius={1.45} />)}
    </g>
  );
}

function RelationalMap({ routes = false }) {
  return (
    <figure className="affect-diagram affect-diagram--map">
      <svg viewBox="0 0 600 338" role="img" aria-label={routes
        ? "Two routes connect the same starting and destination sounds. One passes through lower neighborhoods and the other through an upper neighborhood."
        : "A schematic map shows sounds arranged in four nearby neighborhoods, with faint links among individual sounds and three sound IDs marked."}>
        <NeighborhoodMap />
        {routes ? (
          <>
            <path className="affect-route affect-route--alternate" d="M84 145 C146 160 180 77 231 83 S300 135 334 126 S393 105 435 111 S480 138 500 159" />
            <path className="affect-route" d="M84 145 C119 142 125 161 155 126 S197 165 232 174 S279 229 318 188 S378 192 414 154 S464 144 500 159" />
            {[[155, 126], [232, 174], [318, 188], [414, 154]].map((at) => <Node key={at[0]} at={at} kind="accent" radius={3.6} />)}
            {[[231, 83], [334, 126], [435, 111]].map((at) => <Node key={at[0]} at={at} kind="open" radius={3.3} />)}
            <Node at={[84, 145]} kind="accent" radius={5} />
            <Node at={[500, 159]} kind="open" radius={5} />
            <path className="affect-leader" d="M84 154 V247 H61 M500 168 V247 H530" />
            <text x="59" y="272" className="affect-map-label">S06 · START</text>
            <text x="531" y="272" textAnchor="end" className="affect-map-label">S21 · DESTINATION</text>
          </>
        ) : (
          <>
            <path className="affect-leader" d="M107 106 V57 H79 M258 98 V41 M460 152 V215 H482" />
            {[[107, 114], [258, 106], [460, 144]].map((at) => <Node key={at[0]} at={at} kind="accent" radius={4} />)}
            <text x="75" y="61" textAnchor="end" className="affect-map-label">S07</text>
            <text x="258" y="33" textAnchor="middle" className="affect-map-label">S14</text>
            <text x="487" y="220" className="affect-map-label">S19</text>
          </>
        )}
      </svg>
      <figcaption className="project-diagram-label">{routes ? "Illustrative routes between the same sounds" : "Illustrative neighborhoods of perceived musical affect"}</figcaption>
    </figure>
  );
}

function DifferentiationDiagram() {
  return (
    <figure className="affect-diagram affect-diagram--panels">
      <div className="affect-diagram-panels affect-diagram-panels--pair">
        <div className="affect-diagram-panel">
          <p className="project-diagram-label">Broad description</p>
          <dl className="affect-diagram-descriptions">
            <div><dt>A</dt><dd>Melancholic</dd></div>
            <div><dt>B</dt><dd>Melancholic</dd></div>
            <div><dt>C</dt><dd>Hopeful</dd></div>
          </dl>
        </div>
        <span className="affect-diagram-arrow" aria-hidden="true">→</span>
        <div className="affect-diagram-panel">
          <p className="project-diagram-label">Perceived relationship</p>
          <svg viewBox="0 0 240 154" role="img" aria-label="A and B are close but distinct. B is nearer to C than A is.">
            <path className="affect-leader" d="M55 64 L179 111 L104 52" />
            <path className="affect-route" d="M55 64 L104 52" />
            <Node at={[55, 64]} radius={3.4} />
            <Node at={[104, 52]} radius={3.4} />
            <Node at={[179, 111]} kind="open" radius={3.4} />
            <text x="49" y="51" className="affect-panel-label">A</text>
            <text x="101" y="39" className="affect-panel-label">B</text>
            <text x="190" y="116" className="affect-panel-label">C</text>
          </svg>
        </div>
      </div>
      <figcaption className="project-diagram-label">A shared description can contain distinct relationships</figcaption>
    </figure>
  );
}

function Arrangement({ points }) {
  return (
    <g>
      <circle cx="0" cy="0" r="28" className="affect-leader" />
      {points.map((at) => <Node key={at[0]} at={at} radius={2.7} />)}
    </g>
  );
}

function ComparisonProgression() {
  return (
    <figure className="affect-diagram affect-diagram--panels">
      <div className="affect-diagram-panels affect-diagram-panels--sequence">
        <div className="affect-diagram-panel">
          <p className="project-diagram-label">01 / Represent</p>
          <svg viewBox="0 0 180 120" role="img" aria-label="Two overlapping sets of sounds arranged by a listener.">
            <g transform="translate(47 60)"><Arrangement points={[[-13, -9], [1, -15], [9, 6], [-5, 14]]} /></g>
            <g transform="translate(133 60)"><Arrangement points={[[-15, 8], [-4, -12], [7, -5], [12, 12]]} /></g>
            <path className="affect-leader" d="M56 66 L118 68 M48 45 L129 48" />
          </svg>
          <p className="affect-diagram-note">Repeated listening arrangements</p>
        </div>
        <span className="affect-diagram-arrow" aria-hidden="true">→</span>
        <div className="affect-diagram-panel">
          <p className="project-diagram-label">02 / Differentiate</p>
          <svg viewBox="0 0 180 120" role="img" aria-label="The combined map highlights a nearby pair for comparison.">
            <path className="affect-contour" d="M26 60 C32 28 64 29 82 40 S114 17 146 45 S154 89 131 92 S91 71 71 88 S20 92 26 60Z" />
            <path className="affect-edge" d="M44 67 L62 50 L97 66 L128 46 L145 66 L129 82 L97 66 L56 77 L44 67" />
            <path className="affect-route" d="M62 50 L73 61" />
            {[[44, 67], [56, 77], [97, 66], [128, 46], [145, 66], [129, 82]].map((at) => <Node key={at[0]} at={at} />)}
            <Node at={[62, 50]} kind="accent" radius={3} />
            <Node at={[73, 61]} kind="accent" radius={3} />
          </svg>
          <p className="affect-diagram-note">Compare neighbors in the estimated map</p>
        </div>
        <span className="affect-diagram-arrow" aria-hidden="true">→</span>
        <div className="affect-diagram-panel">
          <p className="project-diagram-label">03 / Navigate</p>
          <svg viewBox="0 0 180 120" role="img" aria-label="A proposed ordering links five sounds, with three intermediate sounds.">
            <path className="affect-leader" d="M32 74 L62 82 L95 41 L121 44 L150 57" />
            <path className="affect-route" d="M32 74 L56 54 L87 62 L113 70 L150 57" />
            {[[62, 82], [95, 41], [121, 44]].map((at) => <Node key={at[0]} at={at} kind="faint" />)}
            {[[32, 74], [56, 54], [87, 62], [113, 70], [150, 57]].map((at) => <Node key={at[0]} at={at} kind="open" />)}
          </svg>
          <p className="affect-diagram-note">Test a proposed progression</p>
        </div>
      </div>
      <figcaption className="project-diagram-label">From listener judgments to comparisons and testable progressions</figcaption>
    </figure>
  );
}

export default function MusicalAffectVisual({ sectionId }) {
  switch (sectionId) {
    case "musical-affect": return <RelationalMap />;
    case "affect-01": return <DifferentiationDiagram />;
    case "affect-02": return <ComparisonProgression />;
    case "affect-03": return <RelationalMap routes />;
  }
}
