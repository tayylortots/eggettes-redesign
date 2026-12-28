// Order-to-go card with the delivery app links.
export default function OrderDialog({ v }) {
  return (
    <>
      {v.ordering && (
        <>
          <div onClick={v.closeOrder} onKeyDown={v.orderKeys} style={{ position: 'fixed', inset: '0', zIndex: '45', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', boxSizing: 'border-box', overflow: 'auto', background: 'rgba(122, 19, 12, .72)' }}>
            <div role="dialog" aria-modal="true" aria-labelledby="orderh" onClick={v.stay} className="ordercard" style={{ position: 'relative', width: '100%', maxWidth: '470px', margin: 'auto', boxSizing: 'border-box', padding: 'var(--card)', borderRadius: '32px', background: '#FFF7EC', color: '#7A130C', display: 'flex', flexDirection: 'column', gap: '16px', animation: 'slam .38s cubic-bezier(.3,1.4,.5,1) both' }}>
              <svg aria-hidden="true" viewBox="25 -10 551 629" style={{ display: 'block', width: '150px', height: '150px', margin: '0 auto' }}>
                <path d="M225.5 520.3L225.0 585.0L226.1 592.1L228.4 597.0L230.5 599.9L234.5 603.6L237.6 605.5L240.9 606.9L246.2 607.9L249.8 607.9L255.1 606.9L261.5 603.6L265.5 599.9L269.2 593.8L270.7 588.6L273.3 524.3L274.9 448.8L274.7 436.1L272.3 428.7L270.2 425.3L266.2 421.0L263.1 418.7L257.7 416.2L252.0 415.1L248.0 415.1L244.2 415.7L238.7 417.7L235.3 419.8L231.0 423.8L228.7 426.9L226.2 432.3L225.0 440.0Z" fill="#F7BDB2" />
                <path d="M272.3 577.1L274.2 578.8L275.0 581.0L275.0 606.0L273.9 609.2L271.0 610.9L208.3 610.9L202.7 608.1L197.9 604.1L194.6 599.9L192.3 593.7L192.1 589.0L193.7 583.7L197.9 577.9L202.7 573.9L208.2 571.0L214.1 568.9L224.3 567.1L232.2 567.2L237.4 564.2L242.5 562.6L250.9 562.2L255.6 563.1L260.5 565.1L267.3 570.1Z" fill="#CF2E24" />
                <path d="M340.4 416.9L335.3 419.8L329.8 425.3L326.9 430.4L325.1 438.0L326.4 512.2L329.1 586.8L330.1 592.1L331.5 595.4L333.4 598.5L337.1 602.5L340.0 604.6L344.9 606.9L350.2 607.9L353.8 607.9L360.8 606.2L366.9 602.5L370.6 598.5L372.5 595.4L374.7 588.6L374.9 438.0L373.8 432.3L371.3 426.9L367.7 422.3L363.1 418.7L357.7 416.2L352.0 415.1L346.1 415.3Z" fill="#F7BDB2" />
                <path d="M327.7 577.1L325.8 578.8L325.0 581.0L325.0 606.0L326.1 609.2L329.0 610.9L391.7 610.9L397.3 608.1L402.1 604.1L405.4 599.9L407.7 593.7L407.9 589.0L406.3 583.7L402.1 577.9L397.3 573.9L391.8 571.0L385.9 568.9L375.7 567.1L367.8 567.2L362.6 564.2L357.5 562.6L349.1 562.2L344.4 563.1L339.5 565.1L332.7 570.1Z" fill="#CF2E24" />
                <path d="M42.3 160.9L38.6 185.3L38.0 205.9L39.7 225.3L42.4 238.7L44.6 246.2L47.2 253.5L53.1 266.3L61.7 280.0L72.5 292.8L84.2 303.2L99.5 313.6L117.4 322.3L137.8 329.2L158.9 333.8L171.4 335.5L194.3 337.1L224.1 336.9L228.3 336.3L234.3 334.1L237.9 331.8L242.5 327.5L246.1 322.3L248.3 316.3L249.0 310.0L248.7 305.8L246.9 299.7L243.8 294.1L239.5 289.5L234.3 285.9L228.3 283.7L224.1 283.1L196.4 284.1L175.5 283.4L157.1 281.2L142.0 277.8L128.9 273.2L123.4 270.7L113.3 264.9L109.0 261.7L101.5 255.0L92.7 243.8L86.1 230.9L83.0 221.8L80.8 212.4L79.4 202.6L78.8 192.6L78.9 182.2L80.1 167.9L84.0 162.9L86.8 156.5L87.7 149.5L86.6 141.5L106.7 120.2L108.3 117.1L108.7 113.1L107.6 109.2L105.0 106.0L101.4 104.0L98.0 103.5L95.3 103.9L92.2 105.4L83.1 114.6L82.0 115.0L81.1 114.6L80.7 113.2L83.9 92.0L83.3 89.3L82.1 86.9L80.2 84.9L77.9 83.4L73.9 82.5L70.5 82.9L67.4 84.4L65.0 86.8L63.3 90.5L60.0 109.7L59.0 110.9L57.2 110.2L51.7 98.4L49.8 96.4L47.5 95.0L43.5 94.1L39.4 94.7L36.0 96.9L33.6 100.2L32.6 104.2L33.1 107.6L45.0 134.4L41.3 141.6L39.8 148.4L40.3 155.4Z" fill="#F7BDB2" />
                <path d="M363.7 295.9L358.5 299.5L353.0 305.9L349.7 313.7L349.0 320.0L349.7 326.3L351.9 332.3L355.5 337.5L361.9 343.0L365.7 344.9L371.8 346.7L406.2 347.5L420.4 348.4L444.5 351.5L464.7 355.8L480.9 361.1L488.0 364.1L499.6 370.5L508.2 377.2L511.7 380.6L517.1 387.6L520.7 394.6L523.0 402.1L524.0 410.0L523.9 418.4L522.6 426.8L520.1 435.6L516.8 443.8L512.7 451.5L508.0 458.5L504.4 459.6L500.3 461.8L495.1 466.6L492.5 470.6L489.6 478.0L460.9 487.0L458.7 488.6L456.9 490.7L455.8 493.2L455.3 495.9L455.8 499.3L457.3 502.3L459.7 504.8L462.7 506.3L467.6 506.6L479.4 503.1L481.0 504.0L480.8 505.4L468.5 520.6L467.0 523.7L466.6 526.4L467.0 529.8L468.6 532.9L471.0 535.3L473.4 536.6L476.7 537.2L479.5 536.9L482.6 535.6L485.2 533.4L497.1 518.7L498.3 518.3L499.4 518.8L499.7 519.8L498.7 532.7L499.4 535.4L500.7 537.8L503.7 540.5L507.5 541.9L511.0 541.9L514.8 540.4L517.8 537.6L519.4 533.8L522.3 504.6L527.1 501.6L530.7 498.7L534.9 493.0L536.7 488.6L537.6 483.0L548.4 468.8L555.5 456.5L561.2 443.2L565.0 430.8L566.4 423.6L567.7 410.5L567.6 401.3L566.9 393.9L564.0 380.7L560.7 371.7L557.3 364.5L553.2 357.5L547.1 349.2L541.3 342.7L534.6 336.4L527.2 330.5L518.9 324.9L501.5 315.6L490.7 311.1L479.0 307.0L466.3 303.4L440.1 298.0L410.0 294.5L376.0 293.0L369.7 293.7Z" fill="#F7BDB2" />
                <path d="M193.4 130.0L188.4 130.5L183.5 132.0L179.0 134.3L175.1 137.5L171.9 141.4L169.4 145.9L167.9 150.7L167.4 155.8L192.9 446.3L194.7 453.8L197.1 458.3L202.2 464.0L206.5 466.9L211.2 468.9L218.8 470.0L381.2 470.0L388.8 468.9L393.5 466.9L399.7 462.3L402.9 458.3L405.3 453.8L407.1 446.3L432.5 158.3L432.1 150.7L429.5 143.6L426.6 139.4L421.0 134.3L416.5 132.0L409.1 130.1Z" fill="#F7BDB2" />
                <circle cx="225" cy="448" r="12.5" fill="#CF2E24" />
                <circle cx="255" cy="448" r="12.5" fill="#CF2E24" />
                <circle cx="285" cy="448" r="12.5" fill="#CF2E24" />
                <circle cx="315" cy="448" r="12.5" fill="#CF2E24" />
                <circle cx="345" cy="448" r="12.5" fill="#CF2E24" />
                <circle cx="375" cy="448" r="12.5" fill="#CF2E24" />
                <circle cx="240" cy="421" r="12.5" fill="#CF2E24" />
                <circle cx="270" cy="421" r="12.5" fill="#CF2E24" />
                <circle cx="300" cy="421" r="12.5" fill="#CF2E24" />
                <circle cx="330" cy="421" r="12.5" fill="#CF2E24" />
                <circle cx="360" cy="421" r="12.5" fill="#CF2E24" />
                <circle cx="225" cy="394" r="12.5" fill="#CF2E24" />
                <circle cx="255" cy="394" r="12.5" fill="#CF2E24" />
                <circle cx="285" cy="394" r="12.5" fill="#CF2E24" />
                <circle cx="315" cy="394" r="12.5" fill="#CF2E24" />
                <circle cx="345" cy="394" r="12.5" fill="#CF2E24" />
                <circle cx="375" cy="394" r="12.5" fill="#CF2E24" />
                <g transform="translate(300 232) scale(1)">
                  <circle cx="-48" cy="0" r="29" fill="#FFFFFF" />
                  <clipPath id="e21961310a35">
                    <circle cx="-48" cy="0" r="29" />
                  </clipPath>
                  <g clipPath="url(#e21961310a35)">
                    <ellipse className="pupil" data-r="15.1" cx="-63.1" cy="0" rx="18.0" ry="23.2" fill="#7A130C" />
                  </g>
                  <path d="M-67 -42Q-48 -56 -29 -41" fill="none" stroke="#CF2E24" strokeWidth="6.5" strokeLinecap="round" />
                  <circle cx="48" cy="0" r="29" fill="#FFFFFF" />
                  <clipPath id="e21961311a35">
                    <circle cx="48" cy="0" r="29" />
                  </clipPath>
                  <g clipPath="url(#e21961311a35)">
                    <ellipse className="pupil" data-r="15.1" cx="32.9" cy="0" rx="18.0" ry="23.2" fill="#7A130C" />
                  </g>
                  <path d="M29 -48Q48 -67 67 -48" fill="none" stroke="#CF2E24" strokeWidth="6.5" strokeLinecap="round" />
                  <path d="M-42.8 49.6L-38.3 53.9L-32.1 58.7L-26.8 61.7L-19.9 64.6L-14.7 65.9L-8.6 66.6L-1.1 66.5L4.9 65.5L12.5 63.3L20.7 59.8L28.7 55.3L37.0 49.5L44.9 43.0L49.2 38.9L50.4 37.0L51.1 34.9L51.5 31.9L51.3 29.6L50.6 27.5L49.5 25.5L48.1 23.8L46.3 22.4L44.3 21.3L42.1 20.7L39.1 20.5L36.9 20.9L33.5 22.5L23.0 31.2L18.7 34.4L12.5 38.2L8.6 40.1L3.2 42.2L-1.7 43.4L-6.1 43.7L-8.8 43.5L-12.8 42.7L-18.0 40.4L-21.9 37.7L-28.6 31.2L-31.1 29.6L-34.8 28.6L-38.5 28.8L-42.0 30.2L-44.3 32.1L-46.1 34.5L-47.3 38.0L-47.5 41.0L-46.8 43.9L-45.4 46.6Z" fill="#FFFFFF" />
                  <path d="M-24.3 36.2L-27.7 60.7M-8.0 44.1L-8.0 66.2M9.4 40.3L11.7 63.1M24.7 30.6L31.0 53.2" fill="none" stroke="#CF2E24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <path d="M42.3 160.9L38.6 185.3L38.0 205.9L39.7 225.3L42.4 238.7L44.6 246.2L47.2 253.5L53.1 266.3L61.7 280.0L72.5 292.8L84.2 303.2L99.5 313.6L117.4 322.3L137.8 329.2L158.9 333.8L171.4 335.5L194.3 337.1L224.1 336.9L228.3 336.3L234.3 334.1L237.9 331.8L242.5 327.5L246.1 322.3L248.3 316.3L249.0 310.0L248.7 305.8L246.9 299.7L243.8 294.1L239.5 289.5L234.3 285.9L228.3 283.7L224.1 283.1L196.4 284.1L175.5 283.4L157.1 281.2L142.0 277.8L128.9 273.2L123.4 270.7L113.3 264.9L109.0 261.7L101.5 255.0L92.7 243.8L86.1 230.9L83.0 221.8L80.8 212.4L79.4 202.6L78.8 192.6L78.9 182.2L80.1 167.9L84.0 162.9L86.8 156.5L87.7 149.5L86.6 141.5L106.7 120.2L108.3 117.1L108.7 113.1L107.6 109.2L105.0 106.0L101.4 104.0L98.0 103.5L95.3 103.9L92.2 105.4L83.1 114.6L82.0 115.0L81.1 114.6L80.7 113.2L83.9 92.0L83.3 89.3L82.1 86.9L80.2 84.9L77.9 83.4L73.9 82.5L70.5 82.9L67.4 84.4L65.0 86.8L63.3 90.5L60.0 109.7L59.0 110.9L57.2 110.2L51.7 98.4L49.8 96.4L47.5 95.0L43.5 94.1L39.4 94.7L36.0 96.9L33.6 100.2L32.6 104.2L33.1 107.6L45.0 134.4L41.3 141.6L39.8 148.4L40.3 155.4Z" fill="#F7BDB2" />
                <path d="M79.6 171.9L80.1 167.6L84.0 162.9L86.8 156.5L87.7 149.5L86.6 141.5L106.3 120.7L108.3 117.2L108.7 113.8L107.9 109.8L105.5 106.4L102.0 104.2L98.0 103.5L95.3 103.9L92.2 105.4L83.1 114.6L81.1 114.6L80.7 113.4L83.8 94.7L83.9 91.3L82.8 88.1L81.2 85.8L78.5 83.8L75.3 82.6L71.9 82.6L69.2 83.4L66.3 85.3L64.3 88.0L63.1 91.2L59.9 109.8L59.1 110.8L57.2 110.2L51.7 98.4L49.3 96.1L46.9 94.8L42.8 94.1L38.8 95.0L35.5 97.4L33.3 100.8L32.6 104.2L33.3 108.2L45.0 134.4L41.3 141.6L39.8 148.4L40.3 155.4L42.3 160.9L41.4 165.4" fill="none" stroke="#CF2E24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M363.7 295.9L358.5 299.5L353.0 305.9L349.7 313.7L349.0 320.0L349.7 326.3L351.9 332.3L355.5 337.5L361.9 343.0L365.7 344.9L371.8 346.7L406.2 347.5L420.4 348.4L444.5 351.5L464.7 355.8L480.9 361.1L488.0 364.1L499.6 370.5L508.2 377.2L511.7 380.6L517.1 387.6L520.7 394.6L523.0 402.1L524.0 410.0L523.9 418.4L522.6 426.8L520.1 435.6L516.8 443.8L512.7 451.5L508.0 458.5L504.4 459.6L500.3 461.8L495.1 466.6L492.5 470.6L489.6 478.0L460.9 487.0L458.7 488.6L456.9 490.7L455.8 493.2L455.3 495.9L455.8 499.3L457.3 502.3L459.7 504.8L462.7 506.3L467.6 506.6L479.4 503.1L481.0 504.0L480.8 505.4L468.5 520.6L467.0 523.7L466.6 526.4L467.0 529.8L468.6 532.9L471.0 535.3L473.4 536.6L476.7 537.2L479.5 536.9L482.6 535.6L485.2 533.4L497.1 518.7L498.3 518.3L499.4 518.8L499.7 519.8L498.7 532.7L499.4 535.4L500.7 537.8L503.7 540.5L507.5 541.9L511.0 541.9L514.8 540.4L517.8 537.6L519.4 533.8L522.3 504.6L527.1 501.6L530.7 498.7L534.9 493.0L536.7 488.6L537.6 483.0L548.4 468.8L555.5 456.5L561.2 443.2L565.0 430.8L566.4 423.6L567.7 410.5L567.6 401.3L566.9 393.9L564.0 380.7L560.7 371.7L557.3 364.5L553.2 357.5L547.1 349.2L541.3 342.7L534.6 336.4L527.2 330.5L518.9 324.9L501.5 315.6L490.7 311.1L479.0 307.0L466.3 303.4L440.1 298.0L410.0 294.5L376.0 293.0L369.7 293.7Z" fill="#F7BDB2" />
                <path d="M510.5 455.0L508.0 458.5L502.3 460.6L496.6 464.9L492.5 470.5L489.5 478.0L462.1 486.4L458.7 488.6L456.6 491.3L455.4 495.2L455.8 499.3L457.7 502.9L460.9 505.5L463.5 506.5L466.8 506.7L479.3 503.1L481.0 504.2L480.8 505.4L468.9 520.1L467.2 523.1L466.6 526.4L466.8 529.2L468.2 532.3L470.4 534.8L472.8 536.3L476.1 537.2L479.5 536.9L482.6 535.6L485.2 533.4L497.1 518.7L498.3 518.3L499.7 519.8L498.7 532.7L499.6 535.9L501.1 538.3L504.3 540.8L508.2 542.0L512.3 541.6L515.9 539.6L518.2 537.0L519.6 533.2L522.2 504.7L529.0 500.2L533.7 495.0L536.7 488.7L537.6 483.0L540.6 479.5" fill="none" stroke="#CF2E24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M330 118L352 22L400 10" fill="none" stroke="#CF2E24" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="142" y="100" width="316" height="44" rx="22" fill="#CF2E24" />
              </svg>
              <h2 id="orderh" style={{ margin: '0', textAlign: 'center', fontFamily: "'Bagel Fat One', sans-serif", fontWeight: '400', fontSize: '40px', lineHeight: '1.1', color: '#CF2E24' }}>Order to go</h2>
              <p style={{ margin: '0 0 8px', textAlign: 'center', fontSize: '20px', lineHeight: '1.5' }}>Delivery from the Noriega St shop. Pick your app.</p>
              <a href="https://www.doordash.com/store/eggettes-san-francisco-24397203/" target="_blank" rel="noopener noreferrer" aria-label="DoorDash, opens in a new tab" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', minHeight: '68px', padding: '0 24px', borderRadius: '999px', background: '#FFCB52', color: '#CF2E24', textDecoration: 'none', fontFamily: "'Bagel Fat One', sans-serif", fontSize: 'clamp(26px, 2.4vw, 32px)', letterSpacing: '.02em', lineHeight: '1.1' }}>
                DoorDash
                <svg aria-hidden="true" viewBox="0 0 28 28" width="28" height="28" style={{ flex: 'none' }}>
                  <path d="M5 14H22M15 6L23 14L15 22" fill="none" stroke="#CF2E24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="https://www.ubereats.com/store/eggettes-outer-sunset/5hpQ4A-wW_yDkEfALcYWRg" target="_blank" rel="noopener noreferrer" aria-label="Uber Eats, opens in a new tab" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', minHeight: '68px', padding: '0 24px', borderRadius: '999px', background: '#F7BDB2', color: '#CF2E24', textDecoration: 'none', fontFamily: "'Bagel Fat One', sans-serif", fontSize: 'clamp(26px, 2.4vw, 32px)', letterSpacing: '.02em', lineHeight: '1.1' }}>
                Uber Eats
                <svg aria-hidden="true" viewBox="0 0 28 28" width="28" height="28" style={{ flex: 'none' }}>
                  <path d="M5 14H22M15 6L23 14L15 22" fill="none" stroke="#CF2E24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="https://postmates.com/store/eggettes-outer-sunset/5hpQ4A-wW_yDkEfALcYWRg" target="_blank" rel="noopener noreferrer" aria-label="Postmates, opens in a new tab" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', minHeight: '68px', padding: '0 24px', borderRadius: '999px', background: '#FFE7B0', color: '#CF2E24', textDecoration: 'none', fontFamily: "'Bagel Fat One', sans-serif", fontSize: 'clamp(26px, 2.4vw, 32px)', letterSpacing: '.02em', lineHeight: '1.1' }}>
                Postmates
                <svg aria-hidden="true" viewBox="0 0 28 28" width="28" height="28" style={{ flex: 'none' }}>
                  <path d="M5 14H22M15 6L23 14L15 22" fill="none" stroke="#CF2E24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <p style={{ margin: '8px 0 0', textAlign: 'center', fontSize: '17px', lineHeight: '1.5' }}>
                {"Closer to El Camino? Call "}
                <a href="tel:+16502669919" style={{ color: '#7A130C', whiteSpace: 'nowrap' }}>(650) 266-9919</a>
              </p>
              <button type="button" onClick={v.closeOrder} aria-label="Close" style={{ position: 'absolute', top: '18px', right: '18px', width: '48px', height: '48px', padding: '0', border: '0', borderRadius: '50%', background: '#FFE7B0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
                  <path d="M5 5L19 19M19 5L5 19" stroke="#CF2E24" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
