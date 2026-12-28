// One for the road: the pull-apart waffle.
export default function Footer({ v }) {
  return (
    <footer style={{ background: '#CF2E24', color: '#FFF7EC', overflow: 'clip' }}>
      <div style={{ width: '100%', maxWidth: '1280px', margin: '0 auto', boxSizing: 'border-box', padding: '0 clamp(24px, 4vw, 56px)', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '32px 64px', paddingTop: 'var(--sec)' }}>
        <div style={{ flex: '1 1 420px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'flex-start' }}>
          <h2 style={{ margin: '0', fontFamily: "'Bagel Fat One', 'Arial Rounded MT Bold', sans-serif", fontWeight: '400', fontSize: 'clamp(40px, 5.6vw, 76px)', lineHeight: '1.02', textWrap: 'balance' }}>One for the road</h2>
          <p style={{ margin: '0', maxWidth: '26em', fontSize: '20px', lineHeight: '1.5' }}>Grab a piece and pull until it gives, then let go to eat it.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', minHeight: '54px' }}>
            <button type="button" onClick={v.reset} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '54px', padding: '0 24px', borderRadius: '999px', background: '#FFF7EC', color: '#7A130C', fontSize: '20px', fontWeight: '600', textDecoration: 'none', border: '0', fontFamily: 'inherit', cursor: 'pointer' }}>Make a fresh one</button>
            <p aria-live="polite" style={{ margin: '0', fontSize: '20px', fontWeight: '600', lineHeight: '1.5', color: '#FFF7EC' }}>{v.message}</p>
          </div>
        </div>
        <p className="credit">
          Concept redesign by Tay. Not the official Eggettes site, which is <a href="http://www.eggettes.com">eggettes.com</a>.
        </p>
      </div>
      <div id="pull" style={{ marginTop: 'var(--gut)', height: 'calc(max(116vw, 900px) * 0.2811)' }}>
        <div className="waffle" ref={v.waffleRef} style={{ position: 'relative', left: '50%', width: 'max(116vw, 900px)', marginLeft: 'calc(max(116vw, 900px) / -2)', aspectRatio: '1440 / 471' }}>
          <svg aria-hidden="true" viewBox="-60 -70 1440 471" style={{ display: 'block', position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
            <path d="M-26.2 283.6L-10.9 290.5L-6.6 294.3L-4.5 297.4L-2.5 302.8L-2.0 308.5L-3.9 318.2L-4.9 327.2L-4.4 340.9L-3.0 349.2L-0.5 357.9L5.3 370.4L12.8 381.0L18.2 386.5L24.7 391.6L36.1 397.5L42.9 399.7L50.7 400.9L62.5 400.6L67.1 399.7L74.6 397.3L85.3 391.6L99.8 379.4L105.2 377.2L109.0 376.6L114.8 377.2L120.2 379.4L131.9 389.6L142.4 396.0L152.9 399.7L164.6 401.1L176.3 399.8L187.6 396.0L198.1 389.6L209.8 379.4L213.3 377.7L219.0 376.6L224.8 377.2L230.2 379.4L241.9 389.6L252.4 396.0L262.9 399.7L274.6 401.1L286.3 399.8L297.6 396.0L308.1 389.6L319.8 379.4L325.2 377.2L329.0 376.6L334.8 377.2L340.2 379.4L351.9 389.6L362.4 396.0L372.9 399.7L384.6 401.1L396.3 399.8L407.6 396.0L418.1 389.6L429.8 379.4L435.2 377.2L439.0 376.6L444.8 377.2L450.2 379.4L461.9 389.6L472.4 396.0L482.9 399.7L494.6 401.1L506.3 399.8L517.6 396.0L528.1 389.6L539.8 379.4L543.3 377.7L549.0 376.6L554.8 377.2L560.2 379.4L571.9 389.6L582.4 396.0L592.9 399.7L604.6 401.1L616.3 399.8L627.6 396.0L638.1 389.6L649.8 379.4L653.3 377.7L659.0 376.6L664.8 377.2L670.2 379.4L681.9 389.6L692.4 396.0L702.9 399.7L714.6 401.1L726.3 399.8L737.6 396.0L748.1 389.6L759.8 379.4L763.3 377.7L769.0 376.6L774.8 377.2L780.2 379.4L791.9 389.6L802.4 396.0L812.9 399.7L821.5 401.0L833.2 400.4L844.6 397.3L855.3 391.6L869.8 379.4L873.3 377.7L879.0 376.6L884.8 377.2L890.2 379.4L901.9 389.6L912.4 396.0L922.9 399.7L931.5 401.0L943.2 400.4L954.6 397.3L965.3 391.6L979.8 379.4L985.2 377.2L989.0 376.6L994.8 377.2L1000.2 379.4L1011.9 389.6L1022.4 396.0L1029.8 398.8L1040.7 400.9L1052.5 400.6L1057.1 399.7L1064.6 397.3L1075.3 391.6L1089.8 379.4L1093.3 377.7L1099.0 376.6L1104.8 377.2L1110.2 379.4L1121.9 389.6L1131.7 395.6L1139.8 398.8L1147.5 400.6L1154.6 401.1L1162.5 400.6L1173.9 397.5L1185.3 391.6L1199.8 379.4L1203.3 377.7L1209.0 376.6L1214.8 377.2L1220.2 379.4L1235.3 392.0L1241.7 395.6L1249.1 398.6L1256.8 400.4L1261.5 401.0L1269.3 400.9L1276.3 399.8L1284.6 397.3L1295.3 391.6L1304.8 383.6L1312.8 373.6L1317.1 366.0L1320.3 358.4L1323.9 344.8L1324.9 335.8L1324.9 327.2L1322.0 306.6L1322.5 302.8L1323.6 299.2L1326.6 294.3L1329.4 291.6L1332.5 289.5L1342.6 285.4L1349.7 281.5L1356.3 276.4L1362.2 270.5L1367.4 263.6L1371.8 256.1L1375.3 247.9L1377.9 239.3L1379.8 225.8L1379.4 211.6L1376.7 198.4L1373.9 190.5L1370.0 182.6L1362.6 172.0L1356.3 165.6L1346.2 158.4L1330.9 151.5L1327.9 149.1L1325.5 146.2L1323.0 141.1L1322.1 137.4L1322.0 133.5L1324.4 119.9L1325.0 110.2L1324.4 101.1L1322.0 85.6L1322.5 81.8L1323.6 78.2L1325.5 74.8L1327.9 71.9L1332.5 68.5L1346.2 62.6L1353.6 57.7L1362.6 49.0L1370.0 38.4L1373.9 30.5L1376.7 22.6L1379.4 9.4L1379.9 -4.3L1378.0 -17.7L1375.3 -26.9L1370.0 -38.4L1364.9 -46.1L1356.8 -55.0L1349.7 -60.5L1339.6 -65.8L1331.3 -68.3L1320.4 -69.6L1308.7 -68.3L1297.4 -64.4L1286.9 -58.1L1275.2 -47.9L1269.8 -45.7L1266.0 -45.1L1260.2 -45.7L1254.8 -47.9L1243.1 -58.1L1232.6 -64.4L1222.1 -68.2L1210.4 -69.6L1198.7 -68.3L1187.4 -64.4L1176.9 -58.1L1165.2 -47.9L1159.8 -45.7L1156.0 -45.1L1150.2 -45.7L1144.8 -47.9L1133.1 -58.1L1122.6 -64.4L1112.1 -68.2L1100.4 -69.6L1088.7 -68.3L1077.4 -64.4L1066.9 -58.1L1055.2 -47.9L1051.7 -46.2L1046.0 -45.1L1040.2 -45.7L1034.8 -47.9L1023.1 -58.1L1012.6 -64.4L1002.1 -68.2L990.4 -69.6L978.7 -68.3L967.4 -64.4L956.9 -58.1L945.2 -47.9L941.7 -46.2L936.0 -45.1L930.2 -45.7L924.8 -47.9L913.1 -58.1L902.6 -64.4L892.1 -68.2L880.4 -69.6L868.7 -68.3L857.4 -64.4L846.9 -58.1L835.2 -47.9L831.7 -46.2L826.0 -45.1L820.2 -45.7L814.8 -47.9L803.1 -58.1L792.6 -64.4L782.1 -68.2L770.4 -69.6L758.7 -68.3L747.4 -64.4L736.9 -58.1L725.2 -47.9L721.7 -46.2L716.0 -45.1L710.2 -45.7L704.8 -47.9L693.1 -58.1L682.6 -64.4L672.1 -68.2L660.4 -69.6L648.7 -68.3L637.4 -64.4L626.9 -58.1L615.2 -47.9L611.7 -46.2L606.0 -45.1L600.2 -45.7L594.8 -47.9L583.1 -58.1L572.6 -64.4L562.1 -68.2L550.4 -69.6L538.7 -68.3L527.4 -64.4L516.9 -58.1L505.2 -47.9L499.8 -45.7L496.0 -45.1L490.2 -45.7L484.8 -47.9L473.1 -58.1L462.6 -64.4L452.1 -68.2L443.5 -69.5L431.8 -68.9L420.4 -65.8L409.7 -60.1L395.2 -47.9L389.8 -45.7L386.0 -45.1L380.2 -45.7L374.8 -47.9L363.1 -58.1L352.6 -64.4L342.1 -68.2L333.5 -69.5L321.8 -68.9L310.4 -65.8L299.7 -60.1L285.2 -47.9L281.7 -46.2L276.0 -45.1L270.2 -45.7L264.8 -47.9L253.1 -58.1L242.6 -64.4L235.2 -67.3L224.3 -69.4L212.5 -69.0L207.9 -68.2L200.4 -65.8L189.7 -60.1L175.2 -47.9L171.7 -46.2L166.0 -45.1L160.2 -45.7L154.8 -47.9L143.1 -58.1L133.3 -64.1L125.2 -67.3L117.5 -69.0L110.4 -69.6L102.5 -69.0L91.1 -66.0L79.7 -60.1L65.2 -47.9L59.8 -45.7L56.0 -45.1L50.2 -45.7L44.8 -47.9L29.7 -60.5L23.3 -64.1L15.9 -67.1L8.2 -68.9L3.5 -69.5L-4.3 -69.4L-11.3 -68.3L-19.6 -65.8L-29.7 -60.5L-36.8 -55.0L-45.3 -45.6L-52.1 -34.5L-56.7 -22.6L-58.9 -13.3L-60.0 -0.3L-58.9 13.3L-56.7 22.6L-52.1 34.5L-47.4 42.6L-39.8 52.1L-33.1 58.1L-23.3 64.1L-12.5 68.5L-7.9 71.9L-4.5 76.4L-3.0 79.9L-2.1 83.7L-2.0 87.5L-4.4 101.1L-5.0 110.2L-4.4 119.9L-2.0 133.5L-2.1 137.4L-3.6 142.8L-6.6 147.7L-9.4 150.4L-14.2 153.3L-23.3 156.9L-30.3 160.9L-39.3 168.4L-44.9 174.9L-50.0 182.6L-55.3 194.1L-58.0 203.3L-59.8 216.2L-59.5 229.8L-57.9 239.3L-53.9 251.5L-49.7 259.9L-42.6 270.0L-33.6 278.7Z" fill="#F7BDB2" />
            <ellipse cx="0.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="110.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="220.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="330.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="440.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="550.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="660.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="770.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="880.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="990.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1100.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1210.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1320.0" cy="0.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="55.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="165.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="275.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="385.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="495.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="605.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="715.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="825.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="935.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1045.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1155.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1265.0" cy="110.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="0.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="110.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="220.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="330.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="440.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="550.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="660.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="770.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="880.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="990.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1100.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1210.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1320.0" cy="221.0" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="55.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="165.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="275.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="385.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="495.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="605.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="715.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="825.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="935.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1045.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1155.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
            <ellipse cx="1265.0" cy="331.5" rx="47" ry="55.0" fill="#CF2E24" />
          </svg>
          <svg aria-hidden="true" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', overflow: 'visible', zIndex: '4', pointerEvents: 'none' }}>
            <path className="skin" d="" fill="none" stroke="#F7BDB2" strokeLinejoin="round" strokeLinecap="round" />
            <path className="strand" d="" fill="none" stroke="#FFE7B0" strokeLinecap="round" />
            <path className="dough" d="" fill="#FFE7B0" />
          </svg>
          {v.eggs.map((e, i) => (
            <button key={i} type="button" className="egg" tabIndex={e.tab} aria-label={e.label} onPointerDown={e.down} onPointerMove={v.eggMove} onPointerUp={v.eggUp} onPointerCancel={v.eggUp} onClick={e.tap} onKeyDown={e.keys} disabled={e.gone} style={e.css}>
              {e.face && (
                <>
                  <svg aria-hidden="true" viewBox="-85 -75 170 165" style={{ display: 'block', width: '76%', margin: '0 auto' }}>
                    <g transform="translate(0 -6) scale(1)">
                      <circle cx="-48" cy="0" r="29" fill="#FFFFFF" />
                      <clipPath id="e73688170">
                        <circle cx="-48" cy="0" r="29" />
                      </clipPath>
                      <g clipPath="url(#e73688170)">
                        <ellipse className="pupil" data-r="15.1" cx="-32.9" cy="0" rx="18.0" ry="23.2" fill="#7A130C" />
                      </g>
                      <path d="M-67 -42Q-48 -56 -29 -41" fill="none" stroke="#CF2E24" strokeWidth="6.5" strokeLinecap="round" />
                      <circle cx="48" cy="0" r="29" fill="#FFFFFF" />
                      <clipPath id="e73688171">
                        <circle cx="48" cy="0" r="29" />
                      </clipPath>
                      <g clipPath="url(#e73688171)">
                        <ellipse className="pupil" data-r="15.1" cx="63.1" cy="0" rx="18.0" ry="23.2" fill="#7A130C" />
                      </g>
                      <path d="M29 -48Q48 -67 67 -48" fill="none" stroke="#CF2E24" strokeWidth="6.5" strokeLinecap="round" />
                      <path d="M-42.8 49.6L-38.3 53.9L-32.1 58.7L-26.8 61.7L-19.9 64.6L-14.7 65.9L-8.6 66.6L-1.1 66.5L4.9 65.5L12.5 63.3L20.7 59.8L28.7 55.3L37.0 49.5L44.9 43.0L49.2 38.9L50.4 37.0L51.1 34.9L51.5 31.9L51.3 29.6L50.6 27.5L49.5 25.5L48.1 23.8L46.3 22.4L44.3 21.3L42.1 20.7L39.1 20.5L36.9 20.9L33.5 22.5L23.0 31.2L18.7 34.4L12.5 38.2L8.6 40.1L3.2 42.2L-1.7 43.4L-6.1 43.7L-8.8 43.5L-12.8 42.7L-18.0 40.4L-21.9 37.7L-28.6 31.2L-31.1 29.6L-34.8 28.6L-38.5 28.8L-42.0 30.2L-44.3 32.1L-46.1 34.5L-47.3 38.0L-47.5 41.0L-46.8 43.9L-45.4 46.6Z" fill="#FFFFFF" />
                      <path d="M-24.3 36.2L-27.7 60.7M-8.0 44.1L-8.0 66.2M9.4 40.3L11.7 63.1M24.7 30.6L31.0 53.2" fill="none" stroke="#CF2E24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </svg>
                </>
              )}
            </button>
          ))}
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '6px', height: '6px', borderRadius: '50%', background: '#FFCB52', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '9px', height: '9px', borderRadius: '50%', background: '#F7BDB2', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: '#FFE7B0', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '6px', height: '6px', borderRadius: '50%', background: '#FFCB52', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '9px', height: '9px', borderRadius: '50%', background: '#F7BDB2', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: '#FFE7B0', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '6px', height: '6px', borderRadius: '50%', background: '#FFCB52', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '9px', height: '9px', borderRadius: '50%', background: '#F7BDB2', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: '#FFE7B0', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '6px', height: '6px', borderRadius: '50%', background: '#FFCB52', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '9px', height: '9px', borderRadius: '50%', background: '#F7BDB2', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
          <span aria-hidden="true" className="crumb" style={{ position: 'absolute', left: '0', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: '#FFE7B0', opacity: '0', zIndex: '6', pointerEvents: 'none' }} />
        </div>
      </div>
    </footer>
  );
}
