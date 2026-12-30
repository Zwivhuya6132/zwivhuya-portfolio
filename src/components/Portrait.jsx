import { profile } from '../data'

// The SVG uses the original photo’s pixel coordinates to frame the portrait.
// Keep the full-colour source intact for the About page.
export default function Portrait() {
  return (
    <figure className="portrait">
      <svg viewBox="275 163 535 480" role="img" aria-label={profile.name}>
        <defs>
          <clipPath id="silhouette">
            <path d="M511.9 311.3Q511 296 511.5 284C510 255 526 232.2 556 232
              C585 230.5 605 250 608.1 276Q610.4 291 605.6 315
              Q615 310 609.9 325Q611.6 337 604 345Q603 348 600.6 347.6
              Q599 362 590 373Q589 377 591 381L601.5 400
              Q628 409 652 425L662 436Q672 465 677 506
              L688 575L688.6 589L687.2 597Q688.5 614 685 642L688 649
              H452Q453 641 459 635L463 584L460.6 565Q459 547 452 536
              L448.3 590Q446 603 434 609Q439 622 438.4 649
              H392Q374 629 388 617Q374 606 382 591Q386 551 391 522
              Q407 448 421 421Q426 411 436 404Q473 391 487 389L496 390
              L514 366L515 342Q504 340 503.5 320Q501.7 301 511.9 311.3Z"/>
          </clipPath>
          <pattern id="squares" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" stroke="currentColor" opacity=".18" fill="none" strokeWidth="1"/>
          </pattern>
          <radialGradient id="soft-edges"><stop offset=".6" stopColor="#fff"/><stop offset="1" stopColor="#000"/></radialGradient>
          <mask id="fade"><ellipse cx="540" cy="432" rx="331" ry="331" fill="url(#soft-edges)"/></mask>
        </defs>
        <path fill="url(#squares)" mask="url(#fade)" d="M275 163h535v480H275z"/>
        <circle cx="540" cy="440" r="194" fill="var(--accent)"/>
        <image href={import.meta.env.BASE_URL + profile.image} width="1086" height="1448"
          clipPath="url(#silhouette)" className="cutout" fetchPriority="high" />
        <g fill="none" stroke="currentColor" strokeWidth="1.45">
          <path d="M316 252h16m-8-8v16m424-8h16m-8-8v16M316 576h16m-8-8v16m424-8h16m-8-8v16"/>
        </g>
      </svg>
    </figure>
  )
}
