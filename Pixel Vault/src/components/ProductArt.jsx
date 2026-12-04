import { useId } from 'react';

// Original vector "box art" for the sample games. No external image API needed.
function ArtworkScene({ art }) {
  switch (art) {
    case 'racing':
      return <>
        <circle cx="265" cy="152" r="80" fill="#ffce64" opacity=".9" />
        <path d="M95 300 165 150 219 150 312 300Z" fill="#261b59" />
        <path d="m195 184 2 30m1 25 3 45" stroke="#ffe78b" strokeWidth="6" strokeDasharray="15 15"/>
        <path d="m125 235 33-18 85 3 31 30-7 31-140-1Z" fill="#eaf1ff" stroke="#251c53" strokeWidth="7"/>
        <path d="m163 219 21-31h48l26 36" fill="#6af2eb" stroke="#251c53" strokeWidth="7"/>
        <rect x="134" y="264" width="37" height="15" fill="#26204b"/><rect x="227" y="264" width="37" height="15" fill="#26204b"/>
      </>;
    case 'space':
      return <>
        <circle cx="263" cy="160" r="83" fill="#ff9b8f"/><circle cx="260" cy="163" r="67" fill="#d96dba"/>
        <ellipse cx="256" cy="169" rx="120" ry="24" fill="none" stroke="#ffcd70" strokeWidth="12" transform="rotate(-18 256 169)"/>
        <path d="m151 269 45-125 23 56-22 40-9-8Z" fill="#e5fcff" stroke="#201751" strokeWidth="6"/>
        <path d="m196 144 5 67-32 7Z" fill="#8cf4ed"/>
        <path d="m168 244-8 37 17-12 15 26 2-54" fill="#ffca72" />
        <circle cx="110" cy="122" r="4" fill="white"/><circle cx="317" cy="100" r="4" fill="white"/>
      </>;
    case 'fantasy':
      return <>
        <circle cx="240" cy="158" r="91" fill="#ffb56c" opacity=".95" />
        <path d="m40 290 90-104 56 65 79-112 90 151Z" fill="#4d3176" />
        <path d="m202 270 42-90 40 90" fill="#7f62bd"/>
        <path d="m136 292 74-149 28-13-9 31-65 131Z" fill="#e5fcff" stroke="#333060" strokeWidth="5"/>
        <path d="m141 251 54 17" stroke="#e9ca71" strokeWidth="13"/>
        <path d="m147 277 15 5" stroke="#e9ca71" strokeWidth="7"/>
        <path d="M298 110v-18m-9 9h18" stroke="#fff5bc" strokeWidth="5"/>
      </>;
    case 'monster':
      return <>
        <rect x="116" y="133" width="150" height="124" rx="55" fill="#6c8351" stroke="#2d4c4a" strokeWidth="8"/>
        <rect x="130" y="124" width="42" height="29" fill="#6c8351"/><rect x="218" y="119" width="37" height="31" fill="#6c8351"/>
        <rect x="146" y="176" width="34" height="34" fill="#fbf2d4"/><rect x="210" y="176" width="34" height="34" fill="#fbf2d4"/>
        <rect x="159" y="190" width="14" height="18" fill="#303a49"/><rect x="221" y="190" width="14" height="18" fill="#303a49"/>
        <path d="M170 228q27 21 58-1" stroke="#293c3f" fill="none" strokeWidth="7"/>
        <rect x="101" y="231" width="26" height="25" fill="#6c8351"/><rect x="258" y="230" width="25" height="25" fill="#6c8351"/>
        <path d="m93 118 18-19m168 4 19-20" stroke="#fff5ac" strokeWidth="8"/>
      </>;
    case 'ocean':
      return <>
        <circle cx="254" cy="132" r="63" fill="#fff1a8"/>
        <path d="M0 219Q55 179 110 219T220 219T340 219v91H0Z" fill="#277cbb"/>
        <path d="M0 244Q55 204 110 244T220 244T340 244" fill="none" stroke="#bafaff" strokeWidth="9"/>
        <path d="m115 257 80-102 46 64-39 77Z" fill="#f6a85e" stroke="#36316e" strokeWidth="6"/>
        <path d="m195 155-14-24-17 29 19 21" fill="#bdf2e7"/>
        <circle cx="87" cy="153" r="5" fill="#f9f8f4"/>
      </>;
    case 'horror':
      return <>
        <circle cx="269" cy="133" r="72" fill="#c6e5d8"/>
        <path d="M75 291V173l80-55 77 55v118Z" fill="#24233d" stroke="#120e2b" strokeWidth="9"/>
        <path d="M141 291v-68h35v68" fill="#54466e"/><rect x="101" y="193" width="25" height="30" fill="#ffeb89"/>
        <rect x="184" y="193" width="24" height="30" fill="#ffeb89"/>
        <path d="M244 209q-17-12-22 7-11 27 14 36l6-10 8 10 10-10q22-13 9-33-9-15-25 0Z" fill="#e6f9e9" opacity=".92"/>
        <circle cx="240" cy="223" r="3" fill="#423e61"/><circle cx="254" cy="223" r="3" fill="#423e61"/>
        <path d="m47 270 40-42m222-5 31-32" stroke="#14162d" strokeWidth="7"/>
      </>;
    case 'platform':
      return <>
        <circle cx="270" cy="145" r="72" fill="#ffeea1" />
        <rect x="58" y="245" width="94" height="27" fill="#653d9d"/><rect x="152" y="208" width="86" height="27" fill="#653d9d"/>
        <rect x="235" y="165" width="91" height="27" fill="#653d9d"/>
        <path d="M106 239v-45h45v45Z" fill="#fbefdc" stroke="#322753" strokeWidth="7"/>
        <rect x="115" y="204" width="10" height="10" fill="#322753"/><rect x="134" y="204" width="10" height="10" fill="#322753"/>
        <rect x="109" y="246" width="14" height="22" fill="#322753"/><rect x="139" y="246" width="14" height="22" fill="#322753"/>
        <path d="m275 120 8 18 19 3-14 13 4 19-17-9-18 9 4-19-14-13 19-3Z" fill="#fff6d8"/>
      </>;
    case 'fighter':
      return <>
        <circle cx="250" cy="156" r="83" fill="#fff09c" />
        <path d="m80 290 34-100 30-10 24 41-7 69Z" fill="#292b62"/>
        <circle cx="130" cy="166" r="30" fill="#3b315a"/>
        <path d="m157 218 52-35 26 15-65 53" fill="#292b62"/>
        <path d="m258 295-22-87 29-29 36 8 12 108" fill="#722e69"/>
        <circle cx="273" cy="156" r="29" fill="#722e69"/>
        <path d="m238 205-57-4-14 25 72 15" fill="#722e69"/>
        <path d="m190 111 12-21m22 23 17-22" stroke="#fff4cd" strokeWidth="8"/>
      </>;
    case 'puzzle':
      return <>
        {[[94,162,'#eec36a'],[143,162,'#a4efb9'],[192,162,'#fb99ac'],[241,162,'#f1de85'],[118,211,'#fb99ac'],[167,211,'#eec36a'],[216,211,'#a4efb9']].map(([x,y,color], i) => (
          <rect key={i} x={x} y={y} width="42" height="42" rx="5" fill={color} stroke="#273251" strokeWidth="6" />
        ))}
        <path d="m260 103 10 17 18 4-14 11 2 17-16-9-17 9 3-17-14-11 18-4Z" fill="#fff8ca"/>
      </>;
    case 'robot':
      return <>
        <rect x="120" y="164" width="155" height="113" rx="14" fill="#dae9ef" stroke="#324678" strokeWidth="9"/>
        <rect x="135" y="102" width="127" height="89" rx="10" fill="#ebf3ed" stroke="#324678" strokeWidth="9"/>
        <rect x="152" y="128" width="31" height="24" fill="#ff6d9f"/><rect x="214" y="128" width="31" height="24" fill="#ff6d9f"/>
        <path d="M169 171h62M200 101V80m-11 0h22" stroke="#324678" strokeWidth="8"/>
        <path d="m116 194-42 17 8 48 38-11m154-55 43 17-8 48-35-12" stroke="#324678" fill="#b2dff2" strokeWidth="12"/>
        <rect x="154" y="274" width="27" height="25" fill="#324678"/><rect x="218" y="274" width="27" height="25" fill="#324678"/>
      </>;
    case 'skate':
      return <>
        <circle cx="269" cy="137" r="80" fill="#ffea9c"/>
        <path d="m86 260 64-62 52 24 55-69 23 16-69 100Z" fill="#483972"/>
        <path d="m105 253 85-13 84 15-40 20-113-4Z" fill="#f5f7e0" stroke="#30294f" strokeWidth="7"/>
        <circle cx="145" cy="284" r="13" fill="#30294f"/><circle cx="238" cy="284" r="13" fill="#30294f"/>
        <path d="m130 197 18-50 20 15-11 42m41 12 18-55-28-25" stroke="#30294f" strokeWidth="13" fill="none"/>
        <circle cx="191" cy="121" r="18" fill="#30294f"/>
      </>;
    case 'console':
      return <>
        <path d="m91 180 143-57 78 36-144 66Z" fill="#343a59" stroke="#c8ddf6" strokeWidth="5"/>
        <path d="m91 180 77 45v64l-77-41Z" fill="#1f2339" stroke="#91a6cb" strokeWidth="5"/>
        <path d="m168 225 144-66v70l-144 60Z" fill="#252a42" stroke="#91a6cb" strokeWidth="5"/>
        <path d="m193 242 83-36" stroke="#70bbf2" strokeWidth="5"/>
        <circle cx="124" cy="218" r="5" fill="#c2f76b"/>
        <path d="m209 267 54-25" stroke="#b7b9d9" strokeWidth="4"/>
      </>;
    case 'cube':
      return <>
        <path d="m102 168 105-47 105 49-105 47Z" fill="#b4a5f0" stroke="#332568" strokeWidth="7"/>
        <path d="m102 168 105 49v88l-105-49Z" fill="#6652b0" stroke="#332568" strokeWidth="7"/>
        <path d="m207 217 105-47v88l-105 47Z" fill="#8a70ca" stroke="#332568" strokeWidth="7"/>
        <rect x="125" y="192" width="44" height="12" transform="rotate(25 125 192)" fill="#d4d2fc"/>
        <circle cx="255" cy="227" r="10" fill="#3d306f" />
      </>;
    case 'handheld':
      return <>
        <rect x="122" y="86" width="153" height="230" rx="22" fill="#e6e6d4" stroke="#43485b" strokeWidth="9"/>
        <rect x="144" y="112" width="110" height="100" rx="6" fill="#5d7264" stroke="#43485b" strokeWidth="6"/>
        <rect x="155" y="123" width="90" height="78" fill="#a7c48c"/>
        <path d="m178 184 14-29 12 20 16-36" fill="none" stroke="#405f4c" strokeWidth="8"/>
        <path d="M157 246h42m-21-21v42" stroke="#424559" strokeWidth="12"/>
        <circle cx="235" cy="242" r="10" fill="#a15891"/><circle cx="216" cy="259" r="10" fill="#a15891"/>
        <path d="m170 286 23 0" stroke="#747988" strokeWidth="5"/>
      </>;
    case 'controller':
      return <>
        <path d="M100 198q-17-40 25-52l53-7 40 0 54 7q42 12 25 52l-24 65q-12 30-36 5l-23-28h-34l-23 28q-24 25-36-5Z" fill="#cfa8f7" stroke="#4c356c" strokeWidth="9"/>
        <path d="M151 187v47M128 210h46" stroke="#49376b" strokeWidth="12"/>
        <circle cx="242" cy="200" r="10" fill="#52deba"/><circle cx="260" cy="221" r="10" fill="#e872a3"/>
        <circle cx="207" cy="210" r="7" fill="#605184"/>
      </>;
    case 'memory':
      return <>
        <path d="M132 123h126v154H132Z" fill="#363750" stroke="#e0defe" strokeWidth="9"/>
        <rect x="148" y="142" width="94" height="73" fill="#9c94df"/>
        <text x="195" y="167" fontSize="11" fill="#f4f0ff" textAnchor="middle" fontWeight="800">MEMORY</text>
        <text x="195" y="197" fontSize="29" fill="#f4f0ff" textAnchor="middle" fontWeight="900">8MB</text>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={144 + i * 15} y="274" width="9" height="18" fill="#f6df9a"/>)}
      </>;
    case 'cable':
      return <>
        <path d="M135 145q-60 79 12 100t105-61" stroke="#252b52" strokeWidth="14" fill="none"/>
        <path d="M119 126h31v41h-31Z" fill="#e7e9e6" stroke="#283052" strokeWidth="7"/>
        <path d="M120 112h9v16h-9m15-16h9v16h-9" stroke="#e2c575" strokeWidth="8"/>
        <path d="M235 144h30v40h-30Z" fill="#f4dfaa" stroke="#283052" strokeWidth="7"/>
        <path d="M242 128v16m17-16v16" stroke="#f5f5de" strokeWidth="9"/>
      </>;
    case 'case':
      return <>
        <rect x="101" y="138" width="205" height="141" rx="14" fill="#414968" stroke="#d5e8f1" strokeWidth="8"/>
        <rect x="122" y="161" width="164" height="98" rx="6" fill="#6bbacc"/>
        <path d="m186 181 18-12 18 12v35l-18 12-18-12Z" fill="#f6e39c" stroke="#2d4961" strokeWidth="5"/>
        <path d="M169 138v-18h69v18" stroke="#d5e8f1" strokeWidth="9" fill="none"/>
        <path d="M121 244h166" stroke="#d5e8f1" strokeWidth="6"/>
      </>;
    default:
      return <circle cx="200" cy="200" r="70" fill="#f9e175"/>;
  }
}

export default function ProductArt({ product, className = '', compact = false }) {
  const id = useId().replaceAll(':', '');
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        className={`product-art ${className}`}
      />
    );
  }
  const [start, end] = product.colors;
  const label = product.name.toUpperCase();
  const words = label.split(' ');
  let first = words.slice(0, Math.ceil(words.length / 2)).join(' ');
  let second = words.slice(Math.ceil(words.length / 2)).join(' ');
  if (label.length < 15) { first = label; second = ''; }
  const size = first.length > 17 ? 23 : first.length > 13 ? 28 : 35;

  return (
    <svg className={`product-art ${className}`} viewBox="0 0 340 310" role="img"
      aria-label={`${product.name} illustrated sample cover`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={start}/><stop offset="1" stopColor={end}/>
        </linearGradient>
        <pattern id={`dots-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.4" fill="white" opacity=".25"/>
        </pattern>
      </defs>
      <rect width="340" height="310" fill={`url(#bg-${id})`}/>
      <rect width="340" height="310" fill={`url(#dots-${id})`}/>
      <path d="M0 240 340 106v40L0 278Z" fill="white" opacity=".1"/>
      <path d="M0 277 340 143v40L0 310Z" fill="white" opacity=".1"/>
      <ArtworkScene art={product.art}/>
      {!compact && <>
        <rect x="14" y="13" width="312" height="78" rx="2" fill="#10132d" opacity=".83"/>
        <text x="27" y="31" fill="#a9f0d8" fontSize="8" fontWeight="800" letterSpacing="3">PIXEL VAULT // ARCHIVE</text>
        <text x="25" y="64" fill="#fff9d4" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize={size} letterSpacing="-1">{first}</text>
        {second && <text x="27" y="84" fill="#fff9d4" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="19" letterSpacing=".5">{second}</text>}
        <rect x="17" y="279" width="108" height="19" rx="2" fill="#111533"/>
        <text x="25" y="292" fill="#f6e666" fontSize="10" letterSpacing="1.2" fontWeight="800">{product.platform.toUpperCase().slice(0,17)}</text>
      </>}
    </svg>
  );
}
