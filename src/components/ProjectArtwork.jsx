import { useId } from 'react'

const mono = 'IBM Plex Mono, monospace'
const cream = '#fff7e9'

function Fade({ id, colors, x2 = '100%', y2 = '100%' }) {
  return (
    <linearGradient id={id} x2={x2} y2={y2}>
      {colors.map((color, i) => (
        <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  )
}

function Marketplace({ uid, paint }) {
  return (
    <>
      <defs>
        <Fade id={uid('paper')} colors={['#ff8039', '#ff551d', '#ff3711', '#e42c0b']} x2="42%" />
        <Fade id={uid('fold')} colors={['#9b210a', '#e2370e', '#a71d05']} y2="25%" />
        <Fade id={uid('strap')} colors={['#ff9762', '#ff5b28', '#c4250a']} x2="15%" />
      </defs>
      <g transform="translate(296 174) rotate(-12) scale(.915) translate(-300 -180)">
        <path d="M142 103 195 78 448 91 411 124Z" fill="#b5290a" />
        <path d="M259 96V66a53 49 0 0 1 106 0v34" fill="none" stroke={paint('strap')} strokeWidth="16" />
        <path d="M411 123 448 91 465 310 417 354Z" fill={paint('fold')} />
        <path d="M431 112 440 312 417 354 411 123Z" fill="#b7290a" />
        <path d="m417 354 20-57 28 13Z" fill="#ee4517" />
        <path d="M142 103 411 123l6 231-283-19Z" fill={paint('paper')} />
        <path d="M142 103 411 123 448 91" fill="none" stroke="#ffaf76" strokeWidth="2" />
        <g transform="matrix(1 .074 0 1 142 103)">
          <path d="M80 28v-53a54 51 0 0 1 108 0v53" fill="none" stroke="#af250b" strokeWidth="16" transform="translate(3 5)" />
          <path d="M80 28v-53a54 51 0 0 1 108 0v53" fill="none" stroke={paint('strap')} strokeWidth="16" />
          <path d="M72 28v-53a62 59 0 0 1 124 0" fill="none" stroke="#ff9860" strokeWidth="2" />
          {[80, 188].map(x => <circle key={x} cx={x} cy="24" r="4" fill="#ffac6e" />)}
          <text x="130" y="150" textAnchor="middle" fontSize="107" fontWeight="1000" letterSpacing="-9" fill={cream}>TLG</text>
          <text x="134" y="179" textAnchor="middle" fontFamily={mono} fontSize="13" letterSpacing="3" fill={cream}>THEELOCALGUY</text>
        </g>
      </g>
    </>
  )
}

function StayEase({ uid, paint }) {
  const fob = 'M-167 -24Q-186 0 -167 24L-51 102Q-16 125 21 102L163 24Q191 6 163 -19L24 -100Q-10 -121 -47 -100Z'
  const loop = 'M125 0a72 59 0 1 1 72 59'
  return (
    <>
      <defs>
        <Fade id={uid('resin')} colors={['#ba9bff', '#8856ef', '#6535d1', '#4e23ac']} x2="65%" />
        <Fade id={uid('depth')} colors={['#6e3dc6', '#3f139d', '#6d3fd4', '#38178a', '#230566']} y2="0%" />
        <Fade id={uid('steel')} colors={['#fff', '#83839b', '#fafcff', '#a39eb4', '#584765', '#dadfeb', '#fff']} />
      </defs>
      <g transform="translate(266 195) rotate(-32)">
        <path d={loop} fill="none" stroke="#68587b" strokeWidth="11" transform="translate(1 3)" />
        <path d={loop} fill="none" stroke={paint('steel')} strokeWidth="10" />
        <path d={fob} fill={paint('depth')} transform="translate(-6 17)" />
        <path d={fob} fill={paint('depth')} transform="translate(-3 9)" />
        <path d={fob} fill={paint('resin')} stroke="#ae8efa" strokeWidth="2" />
        <path d={fob} fill="none" stroke="#dccbff" opacity=".7" strokeWidth="1.5" transform="scale(.91 .88)" />
        <g transform="translate(-14 0)" fill={cream} textAnchor="middle">
          <path d="M-20 -44 0 -60 20 -44M-14 -47v14h28v-14" fill="none" stroke={cream} strokeWidth="5" strokeLinejoin="round" />
          <path d="M-3 -44h6v12h-6Z" />
          <text y="14" fontSize="45" fontWeight="800" letterSpacing="-2.7">StayEase</text>
          <text y="49" fontFamily={mono} fontSize="18" letterSpacing="4">027</text>
        </g>
        <circle cx="125" r="15" fill="#442194" />
        <circle cx="125" r="13.5" fill="#d5c6fa" stroke={paint('steel')} strokeWidth="5" />
        <path d="M125 -1C125 34 157 59 197 59" fill="none" stroke="#483160" strokeWidth="11" strokeLinecap="round" transform="translate(1 3)" />
        <path d="M125 -1C125 34 157 59 197 59" fill="none" stroke={paint('steel')} strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  )
}

function Inventory({ uid, paint }) {
  const card = 'M-178 -49 -134 -106H183V106H-134L-178 49Z'
  const cord = 'M-138 1C-161 -8 -177 -6 -215 -20S-274 -67 -253 -117Q-218 -203 -356 -191M-139 2C-179 13 -219 -19 -228 -58S-215 -172 -353 -167'
  return (
    <>
      <defs>
        <Fade id={uid('card')} colors={['#fffdef', '#eee8d8', '#dad0b8']} />
        <Fade id={uid('foil')} colors={['#69401a', '#ffe6a9', '#ae762e', '#674418', '#ffd684']} />
      </defs>
      <g transform="translate(300 172) rotate(16)">
        <path d={card} fill="#847967" transform="translate(2 5)" />
        <path d={card} fill={paint('card')} />
        <path d="M117 -106V106" fill="none" stroke="#b7a88a" strokeDasharray="2 3" />
        <g transform="translate(-138)">
          <circle r="18" fill="#cabda2" />
          <circle r="10" fill="#141413" stroke={paint('foil')} strokeWidth="7" />
        </g>
        <path d={cord} fill="none" stroke="#171611" strokeWidth="7" strokeLinecap="round" />
        <path d={cord} fill="none" stroke="#6c6557" strokeWidth="2" strokeDasharray="1 3" transform="translate(-1 -2)" />
        <g transform="translate(4)" fill="#191815" textAnchor="middle">
          <path d="M-17 -53q10 -2 16 3v19q-5 -4 -16 -3Zm34 0q-10 -2 -16 3v19q5 -4 16 -3Z" fill="#ab7528" />
          <text x="-1" y="14" fontSize="39" fontWeight="1000" letterSpacing="-2.2">THE WORD</text>
          <text y="39" fontFamily={mono} fontSize="10.8" letterSpacing="2.2">LIVE THE MESSAGE</text>
        </g>
        <g transform="translate(165 -79) rotate(90)" fill="#191815">
          {Array.from({ length: 36 }, (_, i) => (
            <rect key={i} x={i * 4.4} width={[3.5, 1.5, 2.2, 1, 3, 1, 1][i % 7]} height="32" />
          ))}
        </g>
      </g>
    </>
  )
}

function Sports({ uid, paint }) {
  return (
    <>
      <defs>
        <clipPath id={uid('sphere')}><circle r="157" /></clipPath>
        <radialGradient id={uid('leather')} cx="34%" cy="24%" r="77%">
          <stop stopColor="#faffc8" />
          <stop offset=".32" stopColor="#e7ff55" />
          <stop offset=".65" stopColor="#c8f817" />
          <stop offset=".93" stopColor="#659400" />
          <stop offset="1" stopColor="#7caa0e" />
        </radialGradient>
        <radialGradient id={uid('panels')} cx="33%" cy="20%" r="80%">
          <stop stopColor="#3b4350" />
          <stop offset=".6" stopColor="#101c2a" />
          <stop offset="1" stopColor="#020c19" />
        </radialGradient>
      </defs>
      <g transform="translate(300 179) rotate(17)">
        <g clipPath={paint('sphere')}>
          <circle r="158" fill={paint('leather')} />
          {[0, 72, 144, 216, 288].map(angle => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M0 -63V-126M48 -138Q72 -132 94 -129M-48 -138Q-72 -132 -94 -129" fill="none" stroke="#536421" strokeWidth="2.4" />
              <path d="M2 -66V-125M48 -135Q72 -129 94 -126M-48 -135Q-72 -129 -94 -126" fill="none" stroke="#f7ffb0" strokeOpacity=".7" strokeWidth="1.5" />
              <path d="M-48 -138Q0 -104 48 -138L36 -163H-36Z" fill="#101c27" />
              <path d="M-43 -139Q0 -109 43 -139" fill="none" stroke="#667078" strokeWidth="1.6" strokeDasharray="3 3" />
            </g>
          ))}
          <path d="M0 -63Q33 -46 60 -19Q53 21 37 51Q0 58 -37 51Q-53 21 -60 -19Q-33 -46 0 -63" fill={paint('panels')} />
          <path d="M0 -58Q31 -42 55 -17Q49 19 34 47Q0 54 -34 47Q-49 19 -55 -17Q-31 -42 0 -58" fill="none" stroke="#5d6162" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      </g>
    </>
  )
}

function Hiring({ uid, paint }) {
  return (
    <>
      <defs>
        <Fade id={uid('board')} colors={['#fe694b', '#d5352e', '#a41b24']} />
        <Fade id={uid('sheet')} colors={['#fffcf5', '#f2e9d5']} />
        <Fade id={uid('clip')} colors={['#989093', '#fff', '#c6c2bc', '#edece7', '#908580']} y2="10%" />
      </defs>
      <g transform="translate(295 213) rotate(-17) scale(.94)">
        <rect x="-147" y="-161" width="294" height="370" rx="16" fill="#87262b" />
        <rect x="-147" y="-170" width="294" height="370" rx="16" fill={paint('board')} />
        <rect x="-127" y="-148" width="258" height="321" fill="#d5c0a5" transform="rotate(3)" />
        <path d="M-128 -150H128V173H-128Z" fill={paint('sheet')} />
        <g fill="#232438">
          <text x="-98" y="-67" fontWeight="900" fontSize="27" letterSpacing="-1">Assessment</text>
          <path d="M-98 -50H98" stroke="#252438" strokeWidth="2" />
          {[-19, 37, 93].map((y, i) => (
            <g key={y} transform={`translate(-98 ${y})`}>
              <rect width="31" height="31" rx="3" fill="none" stroke="#47424c" strokeWidth="2.4" />
              <path d="M4 9 17 21Q32 1 45 -9" fill="none" stroke="#218956" strokeWidth="7.8" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="58" y="4" width={i === 1 ? 107 : 137} height="7" rx="3" />
              <rect x="58" y="21" width={i === 2 ? 98 : 119} height="6" rx="3" opacity=".27" />
            </g>
          ))}
        </g>
        <path d="M-66 -118v-35q0 -11 11 -11h25a30 30 0 1 1 60 0h25q11 0 11 11v35Z" fill="#7d6764" />
        <path d="M-66 -124v-35q0 -11 11 -11h25a30 30 0 1 1 60 0h25q11 0 11 11v35Z" fill={paint('clip')} />
        <circle cy="-173" r="10" fill="#f49794" stroke="#f7faf9" strokeWidth="3" />
        <rect x="-68" y="-135" width="136" height="12" rx="4" fill="#343040" />
      </g>
    </>
  )
}

function Cleaning({ uid, paint }) {
  return (
    <>
      <defs>
        <Fade id={uid('glass')} colors={['#1189af', '#5ce1f3', '#1db9df', '#0385bc', '#04549e']} y2="14%" />
        <Fade id={uid('plastic')} colors={['#429688', '#fbffff', '#dcefe4', '#9bc9bb']} y2="30%" />
        <Fade id={uid('pump')} colors={['#2d61da', '#1a37ad', '#0b2779']} />
      </defs>
      <g fill="#fffef5">
        {[[115, 148, 1.25], [167, 108, .5], [455, 230, .8], [458, 84, 1.6]].map(([x, y, scale]) => (
          <path key={x} transform={`translate(${x} ${y}) scale(${scale})`} d="M0 -29Q2 -2 25 0Q2 2 0 29Q-2 2 -25 0Q-2 -2 0 -29" />
        ))}
      </g>
      <g transform="translate(308 191) rotate(20) scale(.88)">
        <path d="M-34 -67C-34 4 -99 -10 -99 70V186Q-99 204 -78 204H78Q99 204 99 186V70C99 -10 34 4 34 -67Z" fill={paint('glass')} />
        <path d="M-22 -54C-24 10 -78 -7 -78 73" fill="none" stroke="#bcf8fb" strokeOpacity=".63" strokeWidth="9" strokeLinecap="round" />
        <path d="M-99 55Q0 70 99 55V166Q0 184 -99 166Z" fill={paint('plastic')} />
        <g fill="#0a3e98" textAnchor="middle">
          <path d="M0 68Q1 85 17 86Q1 88 0 105Q-1 88 -17 86Q-1 85 0 68M16 68Q17 75 24 76Q17 77 16 84Q15 77 8 76Q15 75 16 68" />
          <text y="131" fontWeight="900" fontSize="32" letterSpacing="-1.5">Mothokwa</text>
          <text y="151" fontSize="10" letterSpacing="1.8" fontFamily={mono}>CLEANING SERVICES</text>
        </g>
        <path d="M-52 -127Q-54 -53 -99 -33L-108 -41Q-82 -67 -83 -127Z" fill={paint('pump')} />
        <path d="M-107 -158H25Q86 -158 95 -96Q26 -124 28 -79H-29Q-33 -116 -107 -116Z" fill={paint('plastic')} />
        <path d="M-104 -155H21Q67 -155 81 -127" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="4" />
        <rect x="-128" y="-161" width="30" height="48" rx="5" fill={paint('pump')} />
        <rect x="-40" y="-89" width="80" height="37" rx="6" fill={paint('pump')} />
        <path d="M-34 -82H35" stroke="#81aaff" strokeWidth="3" opacity=".6" />
      </g>
    </>
  )
}

const covers = {
  marketplace: [Marketplace, '#ffe5ca', '#ffa977', '#9d2804'],
  stayease: [StayEase, '#ebe3ff', '#bb9eff', '#452382'],
  inventory: [Inventory, '#474747', '#161617', '#000'],
  sports: [Sports, '#7087ff', '#2339b0', '#10153c'],
  hiring: [Hiring, '#ffe4d7', '#ef8388', '#74212c'],
  cleaning: [Cleaning, '#c8fff3', '#4ad8cf', '#036073'],
}

export default function ProjectArtwork({ id }) {
  const instance = useId()
  const uid = key => `${instance}-${key}`
  const paint = key => `url(#${uid(key)})`
  if (!Object.hasOwn(covers, id)) return null
  const [Illustration, light, dark, shadow] = covers[id]

  return (
    <svg viewBox="0 0 600 360" width="100%" style={{ display: 'block' }} aria-hidden="true" fontFamily="DM Sans Variable, sans-serif">
      <defs>
        <Fade id={uid('background')} colors={[light, dark]} />
        <filter id={uid('shade')} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="16" dy="20" stdDeviation="15" floodColor={shadow} floodOpacity=".36" />
        </filter>
        <pattern id={uid('grain')} width="130" height="130" patternUnits="userSpaceOnUse">
          <filter id={uid('noise')}><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch" /></filter>
          <rect width="130" height="130" filter={paint('noise')} />
        </pattern>
      </defs>
      <rect width="600" height="360" fill={paint('background')} />
      <g filter={paint('shade')}><Illustration uid={uid} paint={paint} /></g>
      <rect width="600" height="360" fill={paint('grain')} opacity=".09" />
    </svg>
  )
}
