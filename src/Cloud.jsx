export default function Cloud() {
  return (
<svg className="cloud-stack" viewBox="0 0 400 400" aria-hidden="true">
<defs>
<pattern id="gridAN" width="50" height="28" patternUnits="userSpaceOnUse"><path d="M0 0L50 28M0 28L50 0" stroke="#729ded" opacity=".35"/></pattern>
<linearGradient id="iceAN" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".5" stopColor="#94dfff"/><stop offset="1" stopColor="#4063ff"/></linearGradient>
<g id="slabAN" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"><path d="M60 160L200 82L340 160V182L200 260L60 182Z" fill="#1250dc"/><path d="M60 160L200 238V260L60 182Z" fill="#4590ff"/><path d="M60 160L200 82L340 160L200 238Z" fill="url(#iceAN)"/></g>
</defs>
<rect width="400" height="400" fill="url(#gridAN)"/>
<g className="plane"><use href="#slabAN" y="95"/></g><g className="plane"><use href="#slabAN" y="45"/></g><g className="plane"><use href="#slabAN" y="-5"/></g>
<path className="plane" d="M132 167C107 148 132 127 158 130C181 92 265 108 258 145C298 152 283 183 250 183H154Q130 183 132 167" fill="#fff" stroke="#347aff" strokeWidth="3"/>
<g className="nodes" fill="#1856ef" stroke="white" strokeWidth="3"><circle cx="61" cy="90" r="7"/><circle cx="339" cy="292" r="7"/><circle cx="60" cy="312" r="7"/></g>
</svg>
  )
}
