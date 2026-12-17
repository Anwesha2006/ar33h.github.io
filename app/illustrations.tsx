// Small line illustrations for the three experience entries.
export function Drawing({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 260 96" className="drawing" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.25">
      {index === 0 ? (
        <g color="#a66826">
          <circle cx="190" cy="31" r="26" fill="#ffd577" stroke="none" />
          <path d="M12 94H260M70 94V52H132M200 52H251V94M127 94V43H201V94M115 43L164 16L213 43ZM120 48H208M116 85H212M112 90H216M164 16V1L185 5L164 9" />
          <circle cx="164" cy="33" r="5" />
          {[80,98,116,212,230].map(x => <path key={x} d={`M${x} 62h9v15h-9z`} />)}
          {[134,151,168,185].map(x => <path key={x} d={`M${x} 50h7v34h-7z`} />)}
        </g>
      ) : index === 1 ? (
        <g color="#2674ba">
          {[16,36,56,76].map((y,i) => <g key={y}>
            <path d={`M0 ${y}H${70+i*18}l22 -12H250`} strokeDasharray="3 4" />
            <circle cx={70+i*18} cy={y} r="4" fill="#addefd" />
          </g>)}
          <rect x="122" y="10" width="115" height="79" rx="7" fill="#ecf7ff" />
          <path d="M122 26H237M132 18h4m3 0h4m3 0h4M165 45l-14 11 14 11M196 45l14 11-14 11M186 35l-13 42" strokeWidth="2.5" />
        </g>
      ) : (
        <g color="#6945ac">
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M0 55 C60 ${-30+i*8},100 ${132-i*11},153 47 S215 ${i*7},260 39`} opacity=".7" />)}
          <circle cx="152" cy="48" r="6" fill="#b498eb"/>
        </g>
      )}
    </svg>
  );
}

