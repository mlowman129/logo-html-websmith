import { createFileRoute } from "@tanstack/react-router";

import logo from "../assets/logo.png.asset.json";

const title = "Sharks Orchestra Booster";
const description =
  "Sharks Orchestra Booster supports the Shadow Creek High School Orchestra. Sponsor, donate, join or volunteer.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <>
      {/* ===== Top ribbon: update for the next big event ===== */}
      <div className="ribbon"><b>Winter Concert, Dec 16.</b> Dress in your holiday best. Our musicians are fin-ished practicing (mostly).</div>

      <header>
        <div className="wrap">
          <a className="brand" href="#top"><img src={logo.url} alt="" width={52} height={52} />Sharks Orchestra Booster</a>
          <nav aria-label="Main">
            <a href="#help">Get Involved</a>
            <a href="#money">About</a>
            <a href="#events">Events</a>
            <a href="#sponsors">Sponsors</a>
            <a href="#officers">Officers</a>
            <a href="#contact">Contact</a>
            <a className="btn main" href="https://www.zeffy.com/en-US/donation-form/donate-to-make-a-difference-20213">Donate</a>
          </nav>
        </div>
      </header>

      <main id="top">

      {/* ===== Hero ===== */}
      <div className="hero">
        <div className="wrap">
          <div>
            <div className="kicker">Shadow Creek High School Orchestra</div>
            <h1>Jaws-dropping music, <em>fin-anced</em> by people like you.</h1>
            <p className="lead">We are a volunteer crew of parents and guardians raising money to support, grow and celebrate every student in the Shadow Creek High School Orchestra.</p>
            <div className="cta">
              <a className="btn main" href="https://www.zeffy.com/en-US/donation-form/leveled-sponsorship-sharks-orchestra-booster">Become a Sponsor</a>
              <a className="btn alt" href="https://www.zeffy.com/en-US/donation-form/donate-to-make-a-difference-20213">Make a Donation</a>
            </div>
            <div className="sticker">No humans were bitten during rehearsal.</div>
          </div>

          {/* Illustration: a friendly shark playing violin */}
          <div className="art">
            <svg viewBox="0 0 520 470" role="img" aria-label="A cartoon shark in a bow tie playing the violin, with music notes floating up">
              <circle cx="260" cy="250" r="205" fill="#fff"/>
              <circle cx="260" cy="250" r="205" fill="none" stroke="#14202B" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round"/>
              {/* bubbles */}
              <g fill="none" stroke="#2BE4F5" strokeWidth="3">
                <circle className="bub" cx="80" cy="420" r="9"/>
                <circle className="bub" cx="110" cy="440" r="5" style={{ animationDelay: "-2s" }}/>
                <circle className="bub" cx="450" cy="430" r="7" style={{ animationDelay: "-4s" }}/>
              </g>
              <g className="shark">
                {/* dorsal fin */}
                <path d="M232 86C252 50 282 24 318 8C304 40 302 66 310 96Z" fill="#2BE4F5" stroke="#14202B" strokeWidth="5" strokeLinejoin="round"/>
                {/* body */}
                <path d="M260 72C345 72 386 155 386 255C386 345 332 412 260 420C188 412 134 345 134 255C134 155 175 72 260 72Z" fill="#7FB3C2" stroke="#14202B" strokeWidth="5"/>
                <path d="M260 205C318 205 346 268 342 330C334 384 292 410 260 412C228 410 186 384 178 330C174 268 202 205 260 205Z" fill="#fff"/>
                {/* gills */}
                <g fill="none" stroke="#14202B" strokeWidth="4" strokeLinecap="round">
                  <path d="M160 215q8 14 0 28M150 225q7 12 0 24"/>
                  <path d="M360 215q-8 14 0 28M370 225q-7 12 0 24"/>
                </g>
                {/* eyes */}
                <g className="eye"><circle cx="218" cy="158" r="20" fill="#fff" stroke="#14202B" strokeWidth="4"/><circle cx="223" cy="162" r="10" fill="#14202B"/><circle cx="227" cy="157" r="3.5" fill="#fff"/></g>
                <g className="eye"><circle cx="302" cy="158" r="20" fill="#fff" stroke="#14202B" strokeWidth="4"/><circle cx="307" cy="162" r="10" fill="#14202B"/><circle cx="311" cy="157" r="3.5" fill="#fff"/></g>
                {/* cheeks */}
                <ellipse cx="186" cy="200" rx="14" ry="8" fill="#FF8A65" opacity=".45"/>
                <ellipse cx="334" cy="200" rx="14" ry="8" fill="#FF8A65" opacity=".45"/>
                {/* smile with friendly teeth */}
                <path d="M206 214Q260 268 314 214Q260 236 206 214Z" fill="#14202B" stroke="#14202B" strokeWidth="4" strokeLinejoin="round"/>
                <path d="M222 222l8 12 8-9 8 11 8-10 8 10 8-11 8 9 8-12Z" fill="#fff"/>
                {/* bow tie */}
                <path d="M260 290L222 270V310ZM260 290L298 270V310Z" fill="#00788A" stroke="#14202B" strokeWidth="4" strokeLinejoin="round"/>
                <circle cx="260" cy="290" r="9" fill="#2BE4F5" stroke="#14202B" strokeWidth="4"/>
                {/* violin */}
                <g transform="translate(20 0) rotate(55 360 270)">
                  <path d="M360 205c22 0 30 14 26 30c-4 12 -12 16 -12 26c0 10 16 16 16 40c0 26 -16 40 -30 40s-30-14-30-40c0-24 16-30 16-40c0-10-8-14-12-26c-4-16 4-30 26-30Z" fill="#E08A43" stroke="#14202B" strokeWidth="4"/>
                  <rect x="355" y="130" width="10" height="80" rx="4" fill="#14202B"/>
                  <circle cx="360" cy="126" r="9" fill="#14202B"/>
                  <path d="M350 270q-6 8 0 16M370 270q6 8 0 16" stroke="#14202B" strokeWidth="3" fill="none"/>
                  <path d="M356 210V325M364 210V325" stroke="#FFF3D6" strokeWidth="1.5"/>
                </g>
                {/* bow + arm (animated) */}
                <g className="bowarm">
                  <path d="M331 212L439 368" stroke="#14202B" strokeWidth="6" strokeLinecap="round"/>
                  <path d="M339 210L445 362" stroke="#FFF3D6" strokeWidth="2"/>
                </g>
                {/* fin holding the violin */}
                <path d="M372 332c22 6 40 20 52 40c-28 6-46-4-56-18Z" fill="#7FB3C2" stroke="#14202B" strokeWidth="5" strokeLinejoin="round"/>
              </g>
              {/* floating notes */}
              <g fill="#00788A">
                <g className="note"><ellipse cx="430" cy="210" rx="11" ry="8"/><rect x="438" y="168" width="4" height="42"/></g>
                <g className="note" style={{ animationDelay: "-1.3s", fill: "#2BE4F5" }}><ellipse cx="460" cy="250" rx="11" ry="8"/><rect x="468" y="208" width="4" height="42"/><path d="M472 208q14 6 10 22q-2-10-10-12Z"/></g>
                <g className="note" style={{ animationDelay: "-2.6s" }}><ellipse cx="80" cy="230" rx="11" ry="8"/><rect x="88" y="188" width="4" height="42"/></g>
                <g className="note" style={{ animationDelay: "-3.4s", fill: "#FF8A65" }}><ellipse cx="110" cy="300" rx="10" ry="7"/><rect x="117" y="262" width="4" height="38"/><path d="M121 262q14 6 10 22q-2-10-10-12Z"/></g>
              </g>
            </svg>
          </div>
        </div>
        <svg className="waves" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40Q120 0 240 40T480 40T720 40T960 40T1200 40T1440 40V70H0Z" fill="#00788A"/></svg>
      </div>

      {/* ===== Pun ticker (add your own puns!) ===== */}
      <div className="ticker" aria-hidden="true"><div>
        <span>Fin-tastic musicians</span><i>&#9834;</i><span>Bach to school</span><i>&#9834;</i><span>Sea-riously good strings</span><i>&#9834;</i><span>Treble makers</span><i>&#9834;</i><span>Take a bow (and a bite)</span><i>&#9834;</i><span>Viola-ting no rules</span><i>&#9834;</i>
        <span>Fin-tastic musicians</span><i>&#9834;</i><span>Bach to school</span><i>&#9834;</i><span>Sea-riously good strings</span><i>&#9834;</i><span>Treble makers</span><i>&#9834;</i><span>Take a bow (and a bite)</span><i>&#9834;</i><span>Viola-ting no rules</span><i>&#9834;</i>
      </div></div>

      {/* ===== 4 key links ===== */}
      <section id="help" className="staff">
        <div className="wrap">
          <div className="center">
            <div className="kicker">Get involved</div>
            <h2>Four ways to make some noise</h2>
            <p className="lead">Pick your instrument. Every one of these goes straight to helping our students.</p>
          </div>
          <div className="cards">
            <a className="card" href="https://www.zeffy.com/en-US/donation-form/leveled-sponsorship-sharks-orchestra-booster">
              <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="#E3F8FB"/><path d="M28 12l4.6 9.6 10.4 1.4-7.6 7.2 1.9 10.4L28 35.6l-9.3 5 1.9-10.4-7.6-7.2 10.4-1.4Z" fill="#2BE4F5" stroke="#14202B" strokeWidth="2.5" strokeLinejoin="round"/></svg>
              <h3>Become a Sponsor</h3>
              <p>Businesses and families: grab a front-row seat. Choose a sponsorship level and we will sing your praises.</p>
              <span className="go">Sponsor now &rarr;</span>
            </a>
            <a className="card" href="https://www.zeffy.com/en-US/donation-form/donate-to-make-a-difference-20213">
              <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="#FFF4D6"/><path d="M28 41S13 32 13 22.5A7.5 7.5 0 0 1 28 19a7.5 7.5 0 0 1 15 3.5C43 32 28 41 28 41Z" fill="#FF8A65" stroke="#14202B" strokeWidth="2.5" strokeLinejoin="round"/></svg>
              <h3>General Donation</h3>
              <p>Any amount is music to our ears. Employer matching gifts go here too.</p>
              <span className="go">Donate &rarr;</span>
            </a>
            <a className="card" href="https://www.zeffy.com/en-US/ticketing/memberships-21">
              <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="#E3F8FB"/><path d="M12 33c6-8 13-8 18 0-5 8-12 8-18 0Zm18 0 6-5v10Z" fill="#7FB3C2" stroke="#14202B" strokeWidth="2.5" strokeLinejoin="round"/><path d="M26 22c5-7 11-7 15 0-4 7-10 7-15 0Zm15 0 5-4v8Z" fill="#2BE4F5" stroke="#14202B" strokeWidth="2.5" strokeLinejoin="round"/></svg>
              <h3>Membership</h3>
              <p>Join the school (of fish) for the year. Meetings, votes and the inside scoop.</p>
              <span className="go">Join &rarr;</span>
            </a>
            <a className="card" href="https://ws3.alvinisd.net/volunteers/">
              <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="#FFE4DA"/><path d="M28 44s12-6 12-15V17l-12-4-12 4v12c0 9 12 15 12 15Z" fill="#fff" stroke="#14202B" strokeWidth="2.5" strokeLinejoin="round"/><path d="M22 28l4.5 4.5L34 25" fill="none" stroke="#00788A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <h3>Volunteer Background Check</h3>
              <p>Required by Alvin ISD before you volunteer. Quick, painless, zero sharks involved.</p>
              <span className="go">Start check &rarr;</span>
            </a>
          </div>

          {/* Next meeting: update the date */}
          <div className="meet">
            <div>
              <h3>Next booster meeting</h3>
              <p>Monday, January 11, 2027 at 6:30 PM, in the Orchestra classroom or on Google Meet. Snack attendance strongly encouraged.</p>
            </div>
            <a className="btn alt" href="https://meet.google.com/jwc-vxnf-dmr">Join on Google Meet</a>
          </div>
        </div>
      </section>

      {/* ===== Where the money goes ===== */}
      <section id="money" className="money">
        <div className="wrap">
          <div>
            <div className="kicker">Every dollar stays with our students</div>
            <h2>Where your support swims</h2>
            <p className="lead" style={{ marginTop: "14px" }}>Sharks Orchestra Booster is a volunteer organization of parents and guardians, operated exclusively to raise money for the enhancement, development and support of the Shadow Creek High School Orchestra, for all orchestra students.</p>
            <div className="uses">
              <div className="use"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#E3F8FB"/><path d="M15 31V14l16-3v17" fill="none" stroke="#00788A" strokeWidth="3"/><circle cx="12" cy="31" r="4" fill="#00788A"/><circle cx="28" cy="28" r="4" fill="#00788A"/></svg><div><b>Classroom materials</b><span>The stuff that keeps every bow moving.</span></div></div>
              <div className="use"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#FFF4D6"/><rect x="10" y="15" width="24" height="14" rx="4" fill="#FFD166" stroke="#14202B" strokeWidth="2.5"/><circle cx="16" cy="31" r="3" fill="#14202B"/><circle cx="28" cy="31" r="3" fill="#14202B"/><path d="M14 19h6v5h-6zM24 19h6v5h-6z" fill="#fff"/></svg><div><b>Field trip</b><span>Taking the whole school of fish on the road.</span></div></div>
              <div className="use"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#FFE4DA"/><path d="M14 32l4-16 12 12Z" fill="#FF8A65" stroke="#14202B" strokeWidth="2.5" strokeLinejoin="round"/><circle cx="29" cy="13" r="2" fill="#00788A"/><circle cx="33" cy="20" r="2" fill="#2BE4F5"/><circle cx="24" cy="10" r="2" fill="#FFD166"/></svg><div><b>End-of-year celebration</b><span>A well-earned feeding frenzy.</span></div></div>
            </div>
          </div>
          <div className="meter">
            <span className="tag">Thank you!</span>
            <div className="kicker">Sponsor a Day fundraiser</div>
            <div className="big">$6,901</div>
            <div className="bar"><div></div></div>
            <p>raised so far. It truly takes a village, and we are so fortunate to have you in ours.</p>
          </div>
        </div>
      </section>

      {/* ===== Events: edit, add or remove .ev blocks ===== */}
      <section id="events" style={{ background: "var(--glass)" }}>
        <div className="wrap">
          <div className="top">
            <div><div className="kicker">Concert season</div><h2>Coming up</h2></div>
            <a className="btn alt" href="https://www.signupgenius.com/go/10C0949ACAD2AA4FDCE9-67954667-winter">Volunteers needed: sign up</a>
          </div>
          <div className="events">
            <div className="ev"><div className="date">DEC<b>16</b></div><div><h3>Winter Concert</h3><p>Dress in your holiday best! Marco's Pizza Spirit Day (code: Sharks) and a merch sale.</p></div></div>
            <div className="ev"><div className="date">JAN<b>11</b></div><div><h3>Booster Meeting</h3><p>6:30 PM, Orchestra classroom or Google Meet. Bring ideas, leave with friends.</p></div></div>
            <div className="ev tbd"><div className="date">[MON]<b>[DD]</b></div><div><h3>[Spring event]</h3><p>Details coming soon. Keep your fins crossed.</p></div></div>
          </div>
        </div>
      </section>

      {/* ===== Sponsors: add names as <span> ===== */}
      <section id="sponsors" className="sponsors">
        <div className="wrap center">
          <div className="kicker">A standing ovation (with fins)</div>
          <h2>Thank you to our sponsors</h2>
          <p className="lead">Gift card and food donors for Sponsor a Day and the Winter Social.</p>
          <div className="logos">
            <span>Cinemark</span><span>Cold Stone</span><span>Fish City Grill</span><span>Jersey Mike's</span><span>Salata</span><span>Starbucks</span><span>Thai Cottage</span><span>HEB</span><span>Marco's Pizza</span>
          </div>
          <a className="btn main" href="https://www.zeffy.com/en-US/donation-form/leveled-sponsorship-sharks-orchestra-booster">Become a Sponsor</a>
        </div>
      </section>

      {/* ===== Officers ===== */}
      <section id="officers" className="staff">
        <div className="wrap">
          <div className="center">
            <div className="kicker">2026-27 Booster Club Officers</div>
            <h2>Meet the shiver</h2>
            <p className="lead">A group of sharks is called a shiver. We looked it up. Here is ours.</p>
          </div>
          <div className="crew">
            <div className="person"><div className="face" style={{ background: "#E3F8FB" }}><svg viewBox="0 0 84 60" aria-hidden="true"><path d="M8 54C24 30 44 10 76 4C64 22 62 38 66 54Z" fill="#2BE4F5" stroke="#14202B" strokeWidth="4" strokeLinejoin="round"/></svg></div><h3>Marine' David</h3><div className="role">President</div><div className="quip">Sets the tempo.</div></div>
            <div className="person"><div className="face" style={{ background: "#FFF4D6" }}><svg viewBox="0 0 84 60" aria-hidden="true"><path d="M8 54C24 30 44 10 76 4C64 22 62 38 66 54Z" fill="#FFD166" stroke="#14202B" strokeWidth="4" strokeLinejoin="round"/></svg></div><h3>Tiffany Lowman</h3><div className="role">Vice President</div><div className="quip">Second chair, first to help.</div></div>
            <div className="person"><div className="face" style={{ background: "#FFE4DA" }}><svg viewBox="0 0 84 60" aria-hidden="true"><path d="M8 54C24 30 44 10 76 4C64 22 62 38 66 54Z" fill="#FF8A65" stroke="#14202B" strokeWidth="4" strokeLinejoin="round"/></svg></div><h3>Marguerite Hairston</h3><div className="role">Secretary</div><div className="quip">Takes notes (the written kind).</div></div>
            <div className="person"><div className="face" style={{ background: "#E3F8FB" }}><svg viewBox="0 0 84 60" aria-hidden="true"><path d="M8 54C24 30 44 10 76 4C64 22 62 38 66 54Z" fill="#00788A" stroke="#14202B" strokeWidth="4" strokeLinejoin="round"/></svg></div><h3>Nipa Joshi</h3><div className="role">Treasurer</div><div className="quip">Counts every clam.</div></div>
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="staff" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="join">
            <div>
              <h2>Want in on the fun?</h2>
              <p>Join our sponsorship committee, share our sponsor link, or just ask us anything. We reply faster than a shark smells snacks.</p>
              <span className="mail">sharksorchestrabooster@gmail.com</span>
            </div>
            <a className="btn" href="mailto:sharksorchestrabooster@gmail.com">Email us</a>
            <svg className="swimmer" viewBox="0 0 84 60" aria-hidden="true"><path d="M8 54C24 30 44 10 76 4C64 22 62 38 66 54Z" fill="#fff"/></svg>
          </div>
        </div>
      </section>

      </main>

      <footer>
        <div className="wrap">
          <a className="brand" href="#top"><img src={logo.url} alt="" width={36} height={36} loading="lazy" />Sharks Orchestra Booster</a>
          <span>Supporting the Shadow Creek High School Orchestra, Pearland, TX. Powered by parents and a lot of rosin.</span>
          <span>[Facebook] · [Instagram]</span>
        </div>
      </footer>
    </>
  );
}
