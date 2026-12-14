/* ── Reveal on scroll ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 3, 2) * 65}ms`;
  observer.observe(el);
});

/* ── Sticky header + contrast-aware walking traveller ── */
const header = document.querySelector('.site-header');
const walker = document.querySelector('.walker');
const walkTrack = document.querySelector('.walk-track');
const darkSurfaces = Array.from(document.querySelectorAll('.smart-section, .intelligence-section, .frame-section, .launch, .plan-pro'));
let ticking = false;

function updateScrollUI() {
  const y = window.scrollY;
  if (header) {
    header.classList.toggle('scrolled', y > 48);
  }

  if (walker) {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(y / maxScroll, 0), 1);
    const left = 3 + progress * 91;
    walker.style.left = `${left}vw`;

    const probeX = (left / 100) * window.innerWidth + 16;
    const probeY = window.innerHeight - 24;
    const overDark = darkSurfaces.some((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= probeY && rect.bottom >= probeY && rect.left <= probeX && rect.right >= probeX;
    });
    walker.classList.toggle('on-dark', overDark);
    if (walkTrack) walkTrack.classList.toggle('on-dark', overDark);
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateScrollUI);
    ticking = true;
  }
}, { passive: true });
window.addEventListener('resize', updateScrollUI, { passive: true });
updateScrollUI();

/* ── Interactive 10-Module Intelligence Hub Explorer ── */
const INTEL_DATA = {
  flights: {
    badge: '01 / FLIGHTS',
    tier: 'INCLUDED FREE',
    pro: false,
    info: 'Shows live flight status, terminal, gate, aircraft info, and departure countdown directly on your trip dashboard.',
    alert: 'Pings you immediately if your departure shifts, boarding gate changes, or delays threaten connections.'
  },
  checkin: {
    badge: '02 / CHECK-IN',
    tier: 'INCLUDED FREE',
    pro: false,
    info: 'Tracks your airline online check-in window with a live countdown so you grab the seats you actually want.',
    alert: 'Sends a timely nudge the moment your flight check-in window opens.'
  },
  stays: {
    badge: '03 / STAYS',
    tier: 'INCLUDED FREE',
    pro: false,
    info: 'Surfaces accommodation address, check-in/out times, and booking reference right when you arrive in town.',
    alert: 'Reminds you ahead of check-in and checkout cutoffs so late arrivals never catch you off guard.'
  },
  events: {
    badge: '04 / EVENTS',
    tier: 'INCLUDED FREE',
    pro: false,
    info: 'Keeps today and tomorrow’s booked tours, trains, dinners, and activities front and centre on your Field Desk.',
    alert: 'Notifies you ahead of timed tickets and reservations with enough lead time to get there.'
  },
  weather: {
    badge: '05 / WEATHER',
    tier: 'INCLUDED FREE',
    pro: false,
    info: 'Live local conditions, wind speed, cloud cover, and practical clothing advice tailored to your destination.',
    alert: 'Flags severe storms, heatwaves, and critical weather warnings before they disrupt your day.'
  },
  safety: {
    badge: '06 / SAFETY',
    tier: 'ROAMTRIP PRO',
    pro: true,
    info: 'Displays area safety ratings and local advisories alongside your itinerary so you know the terrain before heading out.',
    alert: 'Delivers urgent disaster, severe weather, and area safety notices only when conditions actually change.'
  },
  photo: {
    badge: '07 / PHOTO ASSIST',
    tier: 'FREE + PRO AI',
    pro: true,
    info: 'Shows golden hour, blue hour, cloud cover, and light quality directly on your dashboard and in RT-Frame.',
    alert: 'Powers RT-Smart photography briefings factored around your camera gear, shooting style, and live light.'
  },
  valley: {
    badge: '08 / VALLEY MODE',
    tier: 'ROAMTRIP PRO',
    pro: true,
    info: 'Switches from flat-terrain forecasts to high-resolution ECMWF modelling corrected for elevation, drainage winds, and valley chill.',
    alert: 'Built for mountain passes, alpine valleys, and ridges above 1,500 m — runs quietly on your Field Desk without noisy buzzes.'
  },
  destination: {
    badge: '09 / DESTINATION INTEL',
    tier: 'INCLUDED FREE',
    pro: false,
    info: 'Local language, offline audio phrases, international dialling code, emergency numbers, and live currency conversion.',
    alert: 'Surfaces essential arrival info when you cross borders so you know local emergency contacts before you land.'
  },
  discovery: {
    badge: '10 / EVENT DISCOVERY',
    tier: 'ROAMTRIP PRO',
    pro: true,
    info: 'Scans twice daily for concerts, markets, and local happenings that fit cleanly into the free gaps on your itinerary.',
    alert: 'Sends a heads-up only when a nearby event genuinely matches your travel style and open time.'
  }
};

const intelButtons = document.querySelectorAll('.intel-btn');
const intelBadge = document.getElementById('intel-badge');
const intelTier = document.getElementById('intel-tier');
const intelInfoText = document.getElementById('intel-info-text');
const intelAlertText = document.getElementById('intel-alert-text');

intelButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.intel;
    const item = INTEL_DATA[key];
    if (!item) return;

    intelButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });

    if (intelBadge) intelBadge.textContent = item.badge;
    if (intelTier) {
      intelTier.textContent = item.tier;
      intelTier.classList.toggle('pro', item.pro);
    }
    if (intelInfoText) intelInfoText.textContent = item.info;
    if (intelAlertText) intelAlertText.textContent = item.alert;
  });
});

/* ── Interactive Scout Category Filter ── */
const SCOUT_DATA = {
  dining: {
    kicker: 'NEARBY SCAN · DINING · 1 KM',
    headline: '19 places found nearby.',
    desc: 'Local cafés, bakeries, and coastal kitchens ranked by real walking distance — with one-tap directions and zero sponsored clutter.'
  },
  bar: {
    kicker: 'NEARBY SCAN · BARS & WINE · 5 KM',
    headline: 'Sunset spots worth the detour.',
    desc: 'Surface neighbourhood wine bars, breweries, and late-evening lounges around your stay without wading through tourist traps.'
  },
  cultural: {
    kicker: 'NEARBY SCAN · CULTURAL · 5 KM',
    headline: 'Galleries, landmarks & architecture.',
    desc: 'Spot museums, historic quarters, and street-level architecture near your current route — and pin favourites straight to your day.'
  },
  nature: {
    kicker: 'NEARBY SCAN · NATURE · 10 KM',
    headline: 'Coastlines, lookouts & trails.',
    desc: 'Find headlands, national park trailheads, and scenic viewpoints nearby — then open them directly in RT-Frame to check sunset light.'
  },
  activity: {
    kicker: 'NEARBY SCAN · ACTIVITY · 10 KM',
    headline: 'Turn an open afternoon into a plan.',
    desc: 'Discover local experiences, kayak launches, markets, and walking loops with travel times from wherever you are standing.'
  }
};

const scoutButtons = document.querySelectorAll('.dot-btn');
const scoutKicker = document.getElementById('scout-kicker');
const scoutHeadline = document.getElementById('scout-headline');
const scoutDesc = document.getElementById('scout-desc');

scoutButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = SCOUT_DATA[btn.dataset.scout];
    if (!item) return;

    scoutButtons.forEach((b) => b.classList.toggle('active', b === btn));
    if (scoutKicker) scoutKicker.textContent = item.kicker;
    if (scoutHeadline) scoutHeadline.textContent = item.headline;
    if (scoutDesc) scoutDesc.textContent = item.desc;
  });
});

/* ── Interactive RT-Frame Light Simulator ── */
const LIGHT_PHASES = {
  'blue-am': {
    time: '05:48 – 06:18',
    az: '104° · -4.2°',
    los: 'CLEAR · HORIZON 0.0°',
    cue: 'Cool cobalt twilight before first sun. Soft, balanced contrast for city streets, harbours, and calm reflections.'
  },
  sunrise: {
    time: '06:18 – 06:45',
    az: '109° · +2.1°',
    los: 'CLEAR · RIDGE 0.4°',
    cue: 'Low, crisp morning rays breaking over the eastern horizon. Check terrain elevation to confirm first-light hit time.'
  },
  golden: {
    time: '19:12 – 19:43',
    az: '255° · +1.5°',
    los: 'CLEAR · RIDGE 0.0°',
    cue: 'Warm directional cross-light across coastal ridges. Ideal for long-lens silhouettes and backlit water.'
  },
  shadow: {
    time: '15:30 – 18:15',
    az: '286° · +24.8°',
    los: 'SHADOW · 106° BEARING',
    cue: 'Live shadow-line projection shows exactly where canyon walls, buildings, and cliffs throw shade onto your subject.'
  },
  astro: {
    time: '22:28 – 04:15',
    az: '079° · -31.7°',
    los: 'MOON BELOW HORIZON',
    cue: 'Full moonrise/moonset arc and dark-sky window plotted over your location so you know when the night sky truly clears.'
  }
};

const frameSection = document.getElementById('frame');
const lightTabs = document.querySelectorAll('.light-tab');
const lightTime = document.getElementById('light-time');
const lightAz = document.getElementById('light-az');
const lightLos = document.getElementById('light-los');
const lightCue = document.getElementById('light-cue');

lightTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const phase = tab.dataset.phase;
    const data = LIGHT_PHASES[phase];
    if (!data) return;

    lightTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (frameSection) frameSection.dataset.light = phase;
    if (lightTime) lightTime.textContent = data.time;
    if (lightAz) lightAz.textContent = data.az;
    if (lightLos) lightLos.textContent = data.los;
    if (lightCue) lightCue.textContent = data.cue;
  });
});
