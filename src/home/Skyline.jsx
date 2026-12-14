import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { introSeen } from './Intro.jsx'

// Hand-drawn night landscape: a mountain with a tower going up on its summit.
// Layers rise into place once, then drift with the pointer and the scroll.
const rand = n => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v) }
const STARS = Array.from({ length: 150 }, (_, i) => [rand(i) * 1500 - 30, rand(i + 300) * 560, rand(i + 700) * 1.5 + .4])
const TREES = [[30,905,190],[78,915,250],[130,920,160],[1190,880,170],[1236,900,260],[1284,890,210],[1340,905,330],[1392,900,250],[1436,910,300],[1140,915,120],[360,930,90]]
const LANTERNS = [[748,772],[810,744],[880,726],[948,700],[986,664],[948,628],[900,600],[924,564],[972,538],[996,506],[968,478],[952,450]]
const HOUSES = [[520,742],[566,756],[610,748],[1010,748],[1052,734],[1096,752],[860,790],[906,800],[300,790],[338,802]]

const cypress = (x, base, h) => `M${x} ${base - h}C${x + h * .07} ${base - h * .7} ${x + h * .14} ${base - h * .38} ${x + h * .09} ${base - h * .08}L${x + 3} ${base}H${x - 3}L${x - h * .09} ${base - h * .08}C${x - h * .14} ${base - h * .38} ${x - h * .07} ${base - h * .7} ${x} ${base - h}Z`

function Layer({ px, py, sx, sy, depth, order, start, children }) {
  const x = useTransform(sx, v => v * -depth)
  const y = useTransform([sy, py], ([p, s]) => p * -depth * .4 + s * (1 - depth / 40))
  return <motion.g style={{ x, y }}>
    <motion.g initial={start === null ? false : { y: 50 + order * 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.4, delay: (start ?? 0) + order * .14, ease: [.16, 1, .3, 1] }}>{children}</motion.g>
  </motion.g>
}

export default function Skyline() {
  const reduce = useReducedMotion()
  const [start] = useState(() => reduce ? null : introSeen() ? 0 : 1.5)
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 720px)').matches)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 20 }), sy = useSpring(my, { stiffness: 40, damping: 20 })
  const { scrollY } = useScroll()
  const drop = useTransform(scrollY, v => reduce ? 0 : Math.min(v, 900) * .22)
  const layer = { sx, sy, py: drop, start }

  useEffect(() => {
    const q = window.matchMedia('(max-width: 720px)')
    const change = () => setNarrow(q.matches)
    q.addEventListener('change', change)
    const move = e => { mx.set(e.clientX / window.innerWidth - .5); my.set(e.clientY / window.innerHeight - .5) }
    if (!reduce) window.addEventListener('pointermove', move)
    return () => { q.removeEventListener('change', change); window.removeEventListener('pointermove', move) }
  }, [mx, my, reduce])

  return <svg className="skyline" viewBox={narrow ? '790 0 440 900' : '0 0 1440 900'} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05060f"/><stop offset=".34" stopColor="#141536"/><stop offset=".58" stopColor="#3b2f68"/><stop offset=".72" stopColor="#7a6794"/><stop offset="1" stopColor="#3a4560"/></linearGradient>
      <radialGradient id="halo"><stop offset="0" stopColor="#dfe8ff" stopOpacity=".6"/><stop offset=".35" stopColor="#aab4f0" stopOpacity=".2"/><stop offset="1" stopColor="#aab4f0" stopOpacity="0"/></radialGradient>
      <radialGradient id="moon" cx=".38" cy=".35" r=".75"><stop offset="0" stopColor="#fff"/><stop offset=".6" stopColor="#dbe2f4"/><stop offset="1" stopColor="#8f9ac4"/></radialGradient>
      <radialGradient id="mist"><stop offset="0" stopColor="#c3cbe8" stopOpacity=".5"/><stop offset="1" stopColor="#c3cbe8" stopOpacity="0"/></radialGradient>
      <radialGradient id="lime"><stop offset="0" stopColor="#b7f36b" stopOpacity=".55"/><stop offset="1" stopColor="#b7f36b" stopOpacity="0"/></radialGradient>
      <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#555080"/><stop offset="1" stopColor="#323a5c"/></linearGradient>
      <linearGradient id="peak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#363a5e"/><stop offset=".5" stopColor="#1f2740"/><stop offset="1" stopColor="#141b2c"/></linearGradient>
      <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#18263a"/><stop offset="1" stopColor="#0b1018"/></linearGradient>
    </defs>

    <rect x="-60" y="-60" width="1560" height="1020" fill="url(#sky)"/>
    {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} className={i % 3 ? 'star' : 'star still'} style={{ animationDelay: `${(i % 12) * .5}s` }}/>)}
    <path className="shooting" d="M330 190l90 34" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>

    <Layer {...layer} depth={6} order={0}>
      <circle cx="1120" cy="285" r="230" fill="url(#halo)"/>
      <circle cx="1120" cy="285" r="78" fill="url(#moon)"/>
      <g fill="#8d98c2" opacity=".35"><circle cx="1096" cy="262" r="15"/><circle cx="1142" cy="306" r="21"/><circle cx="1138" cy="250" r="7"/><circle cx="1090" cy="316" r="9"/></g>
    </Layer>

    <Layer {...layer} depth={10} order={1}>
      <path fill="url(#far)" d="M-60 660L70 590L150 614L268 520L330 560L392 540L500 636L610 584L700 610L1080 600L1170 520L1222 546L1300 470L1386 552L1500 510V960H-60Z"/>
      <ellipse className="drift" cx="300" cy="650" rx="420" ry="54" fill="url(#mist)"/>
    </Layer>

    <Layer {...layer} depth={16} order={2}>
      <path fill="url(#peak)" d="M340 800C460 752 520 690 612 660C668 640 690 590 742 566C786 546 800 492 846 476C872 466 884 440 910 434H1006C1024 450 1040 452 1056 478C1090 532 1124 540 1156 592C1196 655 1270 668 1330 720C1380 762 1450 772 1500 790V960H340Z"/>
      <path fill="#8f8bb8" opacity=".22" d="M910 434H962L930 470L944 500L898 540L912 570L850 610L864 640L780 690C800 640 786 622 742 610C786 580 800 492 846 476C872 466 884 440 910 434Z"/>
      {/* summit: tower going up, crane beside it */}
      <circle cx="955" cy="400" r="150" fill="url(#lime)" opacity=".6"/>
      <rect x="918" y="384" width="66" height="52" fill="#10141f"/>
      <g fill="#b7f36b">{[0,1,2].flatMap(c => [0,1].map(r => <rect key={`${c}${r}`} className={(c + r) % 2 ? 'win-blink' : undefined} x={927 + c * 19} y={393 + r * 19} width="9" height="11" rx="1"/>))}</g>
      <g stroke="#b7f36b" strokeWidth="2" fill="none">
        <path d="M918 384V352H984V384M918 368H984M951 352V384M918 384L951 352L984 384"/>
        <path d="M1004 436V282M1016 436V282M1004 300L1016 318L1004 336L1016 354L1004 372L1016 390L1004 408L1016 426"/>
        <path d="M884 282H1062M1010 282V258L912 282M1010 258L1054 282"/>
      </g>
      <rect x="1040" y="282" width="22" height="15" fill="#b7f36b" opacity=".6"/>
      <g className="hoist"><path d="M936 282V312" stroke="#b7f36b" strokeWidth="1.2"/><rect x="923" y="312" width="26" height="17" rx="2" fill="#b7f36b"/></g>
      {/* lantern path up the mountain */}
      <path d={`M700 790${LANTERNS.map(([x, y]) => `L${x} ${y}`).join('')}L948 436`} fill="none" stroke="#b7f36b" strokeOpacity=".28" strokeWidth="2" strokeDasharray="3 7"/>
      {LANTERNS.map(([x, y], i) => <g key={i} className="lantern" style={{ animationDelay: `${i * .28}s` }}><circle cx={x} cy={y} r="11" fill="url(#lime)"/><circle cx={x} cy={y} r="2.6" fill="#d9ffa6"/></g>)}
    </Layer>

    <Layer {...layer} depth={24} order={3}>
      <ellipse className="drift slow" cx="760" cy="736" rx="520" ry="46" fill="url(#mist)" opacity=".75"/>
      <path fill="url(#hill)" d="M-60 746C90 700 190 718 290 764C380 806 440 728 560 730C680 732 730 824 860 800C960 782 1010 706 1130 718C1270 732 1330 800 1500 752V960H-60Z"/>
      <g fill="none" stroke="#7f93b8" strokeOpacity=".2" strokeWidth="2">
        {[22,44,66,90].map(d => <path key={d} d={`M-60 ${746 + d}C90 ${700 + d} 190 ${718 + d} 290 ${764 + d}C380 ${806 + d} 440 ${728 + d} 560 ${730 + d}C680 ${732 + d} 730 ${824 + d} 860 ${800 + d}C960 ${782 + d} 1010 ${706 + d} 1130 ${718 + d}C1270 ${732 + d} 1330 ${800 + d} 1500 ${752 + d}`}/>)}
      </g>
      {HOUSES.map(([x, y]) => <g key={x}><path d={`M${x - 14} ${y}L${x} ${y - 11}L${x + 14} ${y}V${y + 17}H${x - 14}Z`} fill="#090d15"/><rect x={x - 4} y={y + 3} width="8" height="8" fill="#b7f36b"/></g>)}
    </Layer>

    <Layer {...layer} depth={36} order={4}>
      <path fill="#080b12" d="M-60 850C80 806 220 868 380 880C520 890 640 846 780 868C940 892 1080 880 1200 846C1310 816 1420 850 1500 832V970H-60Z"/>
      <g fill="#070a10">{TREES.map(([x, base, h]) => <path key={x} d={cypress(x, base, h)}/>)}</g>
      {Array.from({ length: 22 }, (_, i) => <circle key={i} className="firefly" cx={420 + rand(i + 40) * 940} cy={720 + rand(i + 90) * 150} r={1.4 + rand(i) * 1.4} fill="#d9ffa6" style={{ animationDelay: `${rand(i + 5) * 6}s` }}/>)}
    </Layer>
  </svg>
}
