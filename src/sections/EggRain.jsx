// Easter egg: falling eggs and the pun, after pulling the sign.
export default function EggRain({ v }) {
  return (
    <div style={v.rainBox}>
      {v.drops.map((d, i) => (
        <div key={i} style={d.css}>
          <div style={d.spin}>
            {d.face && (
              <>
                <svg aria-hidden="true" viewBox="-158 -182 316 364" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path d="M0.0 -176.0L9.2 -175.5L23.0 -172.6L36.8 -167.4L50.5 -159.8L64.2 -150.1L77.6 -138.2L90.7 -124.5L103.1 -109.0L114.8 -92.0L125.3 -73.7L134.5 -54.4L139.7 -41.1L145.9 -20.7L148.9 -6.9L151.5 13.8L151.9 27.5L150.5 47.8L148.2 60.9L144.7 73.7L140.2 86.0L134.6 97.8L127.9 109.0L120.3 119.5L107.2 133.8L97.4 142.4L86.9 150.1L75.7 156.8L57.9 165.1L45.5 169.4L32.7 172.6L19.7 174.8L0.0 176.0L-19.7 174.8L-32.7 172.6L-45.5 169.4L-57.9 165.1L-75.7 156.8L-86.9 150.1L-97.4 142.4L-107.2 133.8L-120.3 119.5L-127.9 109.0L-134.6 97.8L-140.2 86.0L-144.7 73.7L-148.2 60.9L-150.5 47.8L-151.9 27.5L-151.5 13.8L-148.9 -6.9L-145.9 -20.7L-139.7 -41.1L-134.5 -54.4L-125.3 -73.7L-114.8 -92.0L-103.1 -109.0L-90.7 -124.5L-77.6 -138.2L-64.2 -150.1L-50.5 -159.8L-36.8 -167.4L-23.0 -172.6L-9.2 -175.5Z" fill="#FFCB52" />
                  <g transform="translate(4 -14) scale(1.12)">
                    <circle cx="-48" cy="0" r="29" fill="#FFFFFF" />
                    <clipPath id="e44649950a33">
                      <circle cx="-48" cy="0" r="29" />
                    </clipPath>
                    <g clipPath="url(#e44649950a33)">
                      <ellipse className="pupil" data-r="15.1" cx="-32.9" cy="0" rx="18.0" ry="23.2" fill="#7A130C" />
                    </g>
                    <path d="M-67 -42Q-48 -56 -29 -41" fill="none" stroke="#CF2E24" strokeWidth="6.5" strokeLinecap="round" />
                    <circle cx="48" cy="0" r="29" fill="#FFFFFF" />
                    <clipPath id="e44649951a33">
                      <circle cx="48" cy="0" r="29" />
                    </clipPath>
                    <g clipPath="url(#e44649951a33)">
                      <ellipse className="pupil" data-r="15.1" cx="63.1" cy="0" rx="18.0" ry="23.2" fill="#7A130C" />
                    </g>
                    <path d="M29 -48Q48 -67 67 -48" fill="none" stroke="#CF2E24" strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M-42.8 49.6L-38.3 53.9L-32.1 58.7L-26.8 61.7L-19.9 64.6L-14.7 65.9L-8.6 66.6L-1.1 66.5L4.9 65.5L12.5 63.3L20.7 59.8L28.7 55.3L37.0 49.5L44.9 43.0L49.2 38.9L50.4 37.0L51.1 34.9L51.5 31.9L51.3 29.6L50.6 27.5L49.5 25.5L48.1 23.8L46.3 22.4L44.3 21.3L42.1 20.7L39.1 20.5L36.9 20.9L33.5 22.5L23.0 31.2L18.7 34.4L12.5 38.2L8.6 40.1L3.2 42.2L-1.7 43.4L-6.1 43.7L-8.8 43.5L-12.8 42.7L-18.0 40.4L-21.9 37.7L-28.6 31.2L-31.1 29.6L-34.8 28.6L-38.5 28.8L-42.0 30.2L-44.3 32.1L-46.1 34.5L-47.3 38.0L-47.5 41.0L-46.8 43.9L-45.4 46.6Z" fill="#FFFFFF" />
                    <path d="M-24.3 36.2L-27.7 60.7M-8.0 44.1L-8.0 66.2M9.4 40.3L11.7 63.1M24.7 30.6L31.0 53.2" fill="none" stroke="#CF2E24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </>
            )}
            {d.plain && (
              <>
                <svg aria-hidden="true" viewBox="-158 -182 316 364" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path d="M0.0 -176.0L9.2 -175.5L23.0 -172.6L36.8 -167.4L50.5 -159.8L64.2 -150.1L77.6 -138.2L90.7 -124.5L103.1 -109.0L114.8 -92.0L125.3 -73.7L134.5 -54.4L139.7 -41.1L145.9 -20.7L148.9 -6.9L151.5 13.8L151.9 27.5L150.5 47.8L148.2 60.9L144.7 73.7L140.2 86.0L134.6 97.8L127.9 109.0L120.3 119.5L107.2 133.8L97.4 142.4L86.9 150.1L75.7 156.8L57.9 165.1L45.5 169.4L32.7 172.6L19.7 174.8L0.0 176.0L-19.7 174.8L-32.7 172.6L-45.5 169.4L-57.9 165.1L-75.7 156.8L-86.9 150.1L-97.4 142.4L-107.2 133.8L-120.3 119.5L-127.9 109.0L-134.6 97.8L-140.2 86.0L-144.7 73.7L-148.2 60.9L-150.5 47.8L-151.9 27.5L-151.5 13.8L-148.9 -6.9L-145.9 -20.7L-139.7 -41.1L-134.5 -54.4L-125.3 -73.7L-114.8 -92.0L-103.1 -109.0L-90.7 -124.5L-77.6 -138.2L-64.2 -150.1L-50.5 -159.8L-36.8 -167.4L-23.0 -172.6L-9.2 -175.5Z" fill="currentColor" />
                </svg>
              </>
            )}
          </div>
        </div>
      ))}
      <div style={{ position: 'absolute', zIndex: '60', left: '0', right: '0', top: '38vh', display: 'flex', justifyContent: 'center', padding: '0 20px' }}>
        <p role="status" style={v.toast}>{v.found}</p>
      </div>
    </div>
  );
}
