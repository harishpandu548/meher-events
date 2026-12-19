import Image from "next/image";

const CUES = [
  "Setting the stage",
  "Raising the truss",
  "Focusing the lights",
  "Checking the sound",
  "It\u2019s showtime",
];

const MIN_MS = 1300;
const MAX_MS = 2500;

// Inline rather than in React, so it runs at first paint and never waits for the JS bundle.
const script = `(function(){var d=document.documentElement,t=performance.now(),gone;d.dataset.intro="on";function leave(){if(gone)return;gone=1;d.dataset.intro="leaving";setTimeout(function(){d.dataset.intro="done"},600)}function ready(){setTimeout(leave,Math.max(0,${MIN_MS}-(performance.now()-t)))}document.readyState==="complete"?ready():addEventListener("load",ready);setTimeout(leave,${MAX_MS})})()`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div id="intro" aria-hidden>
        <div className="intro-content">
          <Image
            src="/media/brand/logo-520.webp"
            alt=""
            width={520}
            height={240}
            priority
            unoptimized
            className="h-auto w-[230px] sm:w-[260px]"
          />
          <ul className="mt-8 flex flex-col items-center gap-2 font-body text-sm">
            {CUES.map((cue, i) => (
              <li key={cue} className="intro-cue" style={{ animationDelay: `${150 + i * 200}ms` }}>
                {cue}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
