// Rewind Jobs — training guide (first login) and update cards (everyone, once)
// Content is plain data: edit the text here. Photos go in the tutorial/ folder next to index.html;
// a missing photo shows as a grey "example photo coming" box.

const TUTORIAL = {
  version: 1,
  modules: [
    {
      id: 'welcome', icon: '👋', title: 'Welcome to Rewind',
      cards: [
        { h: 'Who we are, and who you represent',
          text: `<p>Rewind Repair does onsite warranty repairs for <b>HP and Lenovo</b> devices on behalf of <b>Hemmersbach</b>, the service partner the manufacturers use.</p>
                 <p><b>This guide covers HP and Lenovo work.</b> We also cover other projects, such as TV repair and saunas. Most of this applies there too, but details may vary. We'll brief you on those separately.</p>
                 <p>With customers, introduce yourself as <b>Rewind Repair, on behalf of Hemmersbach</b>: <i>"Hi, this is Alex with Rewind Repair, calling on behalf of Hemmersbach about your HP repair."</i></p>` },
        { h: 'The ticket is yours',
          text: `<p>Once a ticket is assigned to you, you own it from first call to closure: contacting the customer, scheduling, the visit and the closure form.</p>
                 <p>Every ticket has a <b>CNI</b> (a 7-digit number, shown in green next to the company name). It's how we refer to the ticket: always use the CNI when you talk to us about a job.</p>
                 <p>HP and Lenovo use a different number: the <b>CNE</b>, also called the <b>WO number</b>. Give them that one when you call HP or Lenovo support. Both are on the ticket.</p>` },
        { h: 'Use the app for everything',
          text: `<p>Some of your first jobs may be with a trainer. Either way, use the app the whole time: it's where your tickets, parts, scheduling, contact log and closures live.</p>
                 <p>You can reopen this guide any time from your account button at the top.</p>` },
      ],
      quiz: [
        { q: 'You\'re on the phone with Lenovo support about a ticket. Which number do you give them?',
          options: ['The CNI', 'The CNE / WO number', 'Your phone number', 'The serial number only'],
          answer: 1, why: 'HP and Lenovo know the ticket by its CNE (WO number). The CNI is ours.' },
        { q: 'A customer asks who you work for. What do you say?',
          options: ['HP', 'Rewind Repair, on behalf of Hemmersbach', 'Hemmersbach only', 'An independent contractor'],
          answer: 1, why: 'Always Rewind Repair, on behalf of Hemmersbach.' },
      ],
    },
    {
      id: 'daily', icon: '📅', title: 'The daily update rule',
      cards: [
        { h: 'Every open ticket, every day',
          text: `<p>Tickets that sit without an update get flagged, and we get penalized for it. Every open ticket on your list must be in <b>one of these three states</b> each day:</p>
                 <ul><li><b>Scheduled</b>, with a date and time</li>
                 <li><b>On hold</b>, with a specific reason and end date (e.g. "User out of town until 12/15")</li>
                 <li><b>Contacted</b>, with one contact attempt logged that day</li></ul>
                 <p>Tickets with no update show an amber <b>"no update today"</b> tag on Today.</p>` },
        { h: 'Logging a contact attempt',
          text: `<p>Call from the app's <b>Call</b> button. When you come back to the app, it asks how the call went: reached, voicemail, no answer, or text. One tap logs it.</p>
                 <p>No answer still counts. <i>"Called, no answer, left voicemail"</i> is a valid update for the day.</p>` },
        { h: 'Three strikes',
          text: `<p>After <b>3 days of failed contact attempts</b>, the app tells us automatically and we pass it on to Hemmersbach. You don't need to send it separately, but it only works if <b>every attempt is logged</b>.</p>
                 <p>Customer emails go to you as a notification. Answer from the ticket when a reply is needed.</p>` },
        { h: 'Putting a ticket on hold',
          text: `<p>If the customer can't be seen for a while (out of town, on leave, site closed), open the ticket's <b>⋯</b> menu and choose <b>Put on hold</b>. Pick the end date and give the reason.</p>
                 <p>A hold counts as the ticket's update every day until the end date. When it ends, the ticket needs a daily contact again.</p>` },
      ],
      quiz: [
        { q: 'You called a customer, no answer, left a voicemail. What do you do in the app?',
          options: ['Nothing — they didn\'t answer', 'Log it as "Left a voicemail"', 'Put the ticket on hold', 'Close the ticket as a trip'],
          answer: 1, why: 'A logged attempt is the day\'s update, even with no answer.' },
        { q: 'The customer is on vacation until the 15th. What\'s the correct way to handle it?',
          options: ['Call every day anyway', 'Leave it until the 15th', 'Put it on hold until the 15th with the reason', 'Ask us to unassign it'],
          answer: 2, why: 'A hold with a reason counts as the update every day until it ends.' },
      ],
    },
    {
      id: 'schedule', icon: '🗓', title: 'Scheduling',
      cards: [
        { h: 'Confirm first, then book it in the app',
          text: `<p>Agree the date and time with the customer, then book it with <b>Schedule</b> on the ticket. Booking in the app tells Hemmersbach automatically, and updates your Today list and the map.</p>
                 <p>Reschedules go through the app too. A new date agreed only over the phone doesn't reach anyone else.</p>` },
        { h: 'Keep Rewind updated',
          text: `<p>Anything that changes the plan (customer moved the date, wrong address, part missing, device not there) goes in the app the same day: as a contact note, a hold, or a <b>Update</b> on the ticket.</p>
                 <p>If you can't keep an appointment, reschedule with the customer and in the app <b>before</b> the visit time.</p>` },
      ],
      quiz: [
        { q: 'The customer calls and moves tomorrow\'s visit to Friday. What do you do?',
          options: ['Note it on paper', 'Reschedule the ticket in the app to Friday', 'Tell the trainer and let them handle it', 'Nothing, the old date is close enough'],
          answer: 1, why: 'The app is where the new date reaches Hemmersbach and Rewind.' },
      ],
    },
    {
      id: 'rpos', icon: '🚨', title: 'RPOS tickets (urgent)',
      cards: [
        { h: 'What RPOS is',
          text: `<p>RPOS tickets are <b>retail point-of-sale</b> systems: registers and checkout machines a store can't run without. They're urgent and come with either an <b>SBD</b> (same business day, 4-hour) or an <b>NBD</b> (next business day) SLA.</p>
                 <p>They show in red at the top of Today.</p>` },
        { h: 'Confirm or reject right away',
          text: `<p>When an RPOS ticket is assigned to you, the app shows a pop-up. If you can, <b>make room for it</b> and <b>Confirm</b>. If you really can't make it within the SLA, <b>Reject</b> right away with the reason, so we can reassign it fast. We'll often call you about them too, so pick up.</p>
                 <p>RPOS pays extra on top of the ticket rate: <b>SBD +$20</b>, <b>NBD +$10</b>.</p>` },
      ],
      quiz: [
        { q: 'An RPOS SBD ticket pops up while you\'re booked all afternoon. What do you do?',
          options: ['Ignore the pop-up until tonight', 'Confirm and fit it in tomorrow', 'Make room for it today if you can; if not, reject right away and say why', 'Close the app'],
          answer: 2, why: 'RPOS comes first: move things around if you can. If you can\'t make the SLA, a quick reject lets us reassign it.' },
      ],
    },
    {
      id: 'parts', icon: '📦', title: 'Parts',
      cards: [
        { h: 'Where parts come from',
          text: `<p>The <b>Parts</b> tab shows every part for your tickets, with its status.</p>
                 <ul><li><b>FedEx</b> parts are usually held for pickup at a FedEx location. The app shows where, and the last day to pick up.</li>
                 <li><b>UPS and DHL</b> parts usually go straight to the customer's site.</li></ul>
                 <p>Check the part is there (or picked up) before you head to the customer.</p>` },
        { h: 'Extending a FedEx hold',
          text: `<p>If you can't make it before the last pickup day, a <b>FedEx Office</b> (the print &amp; ship stores) can extend the hold by <b>another 5 business days</b>. <b>Call</b> the store, press <b>option 8</b> to reach the staff, and ask them to extend the hold on the tracking number. Then tap <b>Extended?</b> on the part in the app.</p>
                 <p><b>FedEx Ship Centers can't extend a hold.</b> For a Ship Center, pick it up before the deadline, or tell us right away so the part isn't sent back.</p>` },
        { h: 'Which parts go back',
          text: `<ul><li><b>HP</b>: return <b>all</b> parts, used or unused, except SSDs under a <b>"Keep Your Drive"</b> warranty.</li>
                 <li><b>Lenovo</b>: return the <b>high-value parts</b> (system boards, screens and similar). Each Lenovo part comes with a <b>packing slip</b> that says whether it goes back, and the app shows it on Lenovo parts: <b>↩ RETURN: YES</b> or <b>RETURN: NO</b>.</li></ul>
                 <p>HP parts have no tag in the app: they all go back, used or not.</p>
                 <p>When in doubt, return it.</p>`,
          photo: { src: 'tutorial/lenovo-slip.jpg', caption: 'Lenovo packing slip: the return instruction is on it' } },
        { h: 'Returning the old part',
          text: `<p>Pack the defective part in the box the new one came in, with the return label from the box. <b>Take a photo of the return tracking label</b>, drop it off, and enter the <b>return tracking number</b> in the closure form.</p>
                 <p><b>No return label in the box?</b> Contact Rewind right away and we'll get you a replacement label.</p>`,
          photo: { src: 'tutorial/return-box.jpg', caption: 'Return tracking label on the box (take this photo for the closure)' } },
        { h: 'Keep proof of every return',
          text: `<p>If a part that should go back can't be shown as returned, <b>the cost of the part is your responsibility</b>.</p>
                 <p>So keep the drop-off receipt, and add it (or a photo of it) to the closure in the app along with the return label photo. That's your proof.</p>` },
      ],
      quiz: [
        { q: 'You replaced a Lenovo heatsink. The part in the app says RETURN: NO. What do you do with the old one?',
          options: ['Return it anyway, always', 'Nothing to return: follow the slip and the app', 'Keep it as a spare', 'Ask the customer'],
          answer: 1, why: 'Lenovo marks which parts go back on the packing slip and the ticket. High-value parts (boards, screens) go back.' },
        { q: 'The part box has no return label. What do you do?',
          options: ['Keep the old part', 'Ship it back on your own account', 'Contact Rewind for a replacement label', 'Throw it away'],
          answer: 2, why: 'We can provide a replacement return label.' },
        { q: 'What happens if a part that should be returned has no proof of return?',
          options: ['Nothing', 'The part cost is the tech\'s responsibility', 'HP sends a reminder', 'The ticket is reopened'],
          answer: 1, why: 'Keep the drop-off receipt and the return label photo in the closure. That\'s your proof.' },
        { q: 'Your part\'s last pickup day is tomorrow and you can\'t make it. It\'s at a FedEx Ship Center. What do you do?',
          options: ['Call the Ship Center to extend it', 'Tell Rewind right away', 'Let it go back and order another', 'Nothing'],
          answer: 1, why: 'Ship Centers can\'t extend holds, only FedEx Office can. Tell us so the part isn\'t returned.' },
      ],
    },
    {
      id: 'branding', icon: '🏷', title: 'Branding',
      cards: [
        { h: 'What branding is',
          text: `<p>A new <b>system board (motherboard)</b> comes blank. <b>Branding</b> writes the computer's serial number, product number and model back onto it, so the warranty and the customer's IT systems still recognize the machine.</p>
                 <p>A board replacement isn't finished until the board is branded.</p>` },
        { h: 'Make your branding drives',
          text: `<p>Branding is done from a <b>branding USB drive</b>, and <b>HP and Lenovo each need their own drive</b>. Make both branding drives before your first board job. Your trainer will show you how.</p>
                 <p>Keep both in your bag with your tools, so the right one is with you on every board job.</p>` },
        { h: 'Always photograph the branding',
          text: `<p>When you brand a board, <b>take a photo of the branding screen</b> showing the serial number and product number, next to the serial label on the machine when you can. Add it to the closure.</p>
                 <p>It's our proof the board was branded correctly.</p>`,
          photo: { src: 'tutorial/branding.jpg', caption: 'Branding screen with serial and product number filled in' } },
      ],
      quiz: [
        { q: 'You replaced a system board. What has to happen before the job is done?',
          options: ['Nothing, just test it', 'Brand the board and photograph the branding screen', 'Call the customer\'s IT', 'Order another board'],
          answer: 1, why: 'Every replaced board gets branded, with a photo of the branding in the closure.' },
      ],
    },
    {
      id: 'onsite', icon: '🧰', title: 'On site',
      cards: [
        { h: 'Check in, check out',
          text: `<p>On the day, tap <b>On my way</b>, then <b>Arrived</b> when you get there, and <b>Done</b> when you leave. It records your time on site and moves the ticket along.</p>` },
        { h: 'When the repair doesn\'t go to plan',
          text: `<p>Wrong part, the part doesn't fix it, or the machine needs something else? Call support from the ticket's red <b>!</b> button <b>before you leave the site</b>, so the next part can be ordered while you're there.</p>` },
        { h: 'Photos',
          text: `<p>Take these on every job and add them to the closure:</p>
                 <ul><li>The <b>serial number label</b></li>
                 <li>A <b>whole view of the computer before</b> the repair</li>
                 <li>A <b>whole view of the computer after</b> the repair</li>
                 <li>The <b>return tracking label</b> on the return box</li>
                 <li>The <b>branding screen</b>, when you replaced a board</li></ul>`,
          photo: { src: 'tutorial/serial-label.jpg', caption: 'Serial number label, sharp and readable' } },
        { h: 'Example: before and after',
          text: `<p>Get the <b>whole computer</b> in the frame, both before you start and after you finish. The after photo shows it powered on and working (desktop or login screen, or a printer test page).</p>`,
          photo: { src: 'tutorial/before.jpg', caption: 'Before: the whole computer, as you found it' } },
        { h: 'Example: after',
          text: `<p>Same angle as the before photo, powered on and working.</p>`,
          photo: { src: 'tutorial/after.jpg', caption: 'After: the whole computer, powered on and working' } },
      ],
      quiz: [
        { q: 'Which photos go in every closure?',
          options: ['Just the finished repair', 'Serial label and the after photo', 'Serial label, whole computer before and after, return tracking label, plus branding when a board was replaced', 'None, the closure notes are enough'],
          answer: 2, why: 'Serial label, before and after of the whole computer, and the return tracking label every time, plus the branding screen after a board swap.' },
      ],
    },
    {
      id: 'close', icon: '📝', title: 'Closing the ticket',
      cards: [
        { h: 'Same day, from the app',
          text: `<p>Submit the closure the <b>same day</b> as the visit, with <b>Close ticket</b>. Photos upload in the background, so you can keep working. Keep the app open until it shows <b>sent</b>.</p>` },
        { h: 'Which result to pick',
          text: `<ul><li><b>Successful</b>: fixed and tested.</li>
                 <li><b>Not fixed, repair attempted</b>: you did the work (part installed, diagnosed, called in) but it needs another part. <b>This still pays in full.</b></li>
                 <li><b>Trip</b>: the visit couldn't happen. User not there, no access, site closed, or the part never arrived.</li></ul>` },
        { h: 'Write clear work notes',
          text: `<p>Say what you found, what you replaced and how you tested it: <i>"Replaced system board, branded, updated BIOS, tested boot and keyboard. Old board returned, tracking 1234…"</i></p>
                 <p>Notes can be passed on to Hemmersbach, so keep them to the repair and the customer. No pay or internal details.</p>` },
      ],
      quiz: [
        { q: 'You installed the board but the unit still won\'t boot and needs a different part. Trip or full pay?',
          options: ['Trip', 'Full pay: the repair was attempted', 'No pay', 'Half pay'],
          answer: 1, why: 'An attempted repair pays in full. A trip is only when the visit couldn\'t happen.' },
      ],
    },
  ],
  checklist: [
    'I understand I represent Rewind Repair, on behalf of Hemmersbach, with customers.',
    'I understand I need to contact users to schedule, and keep Rewind updated in the app.',
    'I understand every open ticket needs an update every day: scheduled, on hold with a reason, or a contact attempt logged.',
    'I understand I need to log every contact attempt, so 3 days of failed attempts are reported automatically.',
    'I understand I should make room for RPOS tickets when I can, and confirm or reject them right away.',
    'I understand I need to make the branding drives (one for HP, one for Lenovo) and brand every replaced system board.',
    'I understand I need to take photos of the serial label, the whole computer before and after the repair, the return tracking label, and the branding when applicable.',
    'I understand a FedEx Office hold can be extended 5 business days by calling (option 8), but a FedEx Ship Center hold can\'t.',
    'I understand HP wants all parts returned (except Keep Your Drive SSDs), Lenovo wants the parts marked for return, and I keep proof of every return, or the part cost is mine.',
    'I understand I submit the closure the same day, with clear work notes and the return tracking number.',
  ],
};

// One-time update cards: shown once to everyone (also techs who skipped the guide). Add new ones at the top;
// the id must be new each time. They show at the next app start.
const TUTORIAL_UPDATES = [
  { id: 'u-2027-01-new-look', date: '2026-12-31', title: 'A new look',
    text: `<p>Everything is where it was: Today, Jobs, Map, Parts and Pay.</p>
           <p>The <b>training guide</b>, <b>refresh</b> and <b>sign out</b> are now under your account button, at the top right. The button next to it changes the colors. They follow the time of day unless you pick one.</p>
           <p><b>New login:</b> the office will send you a private link to choose a password. Your 6-digit code keeps working until the codes are turned off.</p>` },
  { id: 'u-2026-12-hold-rpos', date: '2026-12-08', title: 'New: hold, RPOS confirm and daily updates',
    text: `<p><b>Put on hold</b> (in a ticket's ⋯ menu): pick an end date and a reason. It counts as the ticket's update every day until then.</p>
           <p><b>RPOS tickets</b> now show a pop-up to confirm or reject. SBD pays +$20, NBD +$10.</p>
           <p>Every open ticket needs an update every day: scheduled, on hold, or a contact attempt logged.</p>` },
];

// ── UI ──────────────────────────────────────────────────────────────────────
(function injectTutStyles() {
  const st = document.createElement('style');
  st.textContent = `
  #tut { position: fixed; inset: 0; z-index: 70; background: var(--bg); color: var(--text); display: flex; flex-direction: column; }
  #tut .tut-head { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid var(--line, rgba(127,127,127,.2)); }
  #tut .tut-head .t { flex: 1; font-weight: 700; }
  #tut .tut-prog { height: 4px; background: var(--panel); }
  #tut .tut-prog i { display: block; height: 100%; background: var(--accent); transition: width .2s; }
  #tut .tut-body { flex: 1; overflow-y: auto; padding: 18px 16px 24px; max-width: 620px; width: 100%; margin: 0 auto; box-sizing: border-box; }
  #tut .tut-kicker { font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; }
  #tut h2 { margin: 0 0 12px; font-size: 22px; line-height: 1.25; }
  #tut p, #tut li { font-size: 16px; line-height: 1.5; }
  #tut ul { padding-left: 20px; }
  #tut .tut-foot { display: grid; grid-template-columns: 1fr 2fr; gap: 10px; padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid var(--line, rgba(127,127,127,.2)); max-width: 620px; width: 100%; margin: 0 auto; box-sizing: border-box; }
  #tut .tut-opt { display: block; width: 100%; text-align: left; padding: 14px; margin: 0 0 8px; border-radius: 12px; border: 1px solid var(--line, rgba(127,127,127,.3)); background: var(--panel); color: var(--text); font-size: 15px; }
  #tut .tut-opt.right { border-color: var(--green); background: color-mix(in srgb, var(--green) 15%, var(--panel)); }
  #tut .tut-opt.wrong { border-color: var(--red); background: color-mix(in srgb, var(--red) 12%, var(--panel)); }
  #tut .tut-why { padding: 12px; border-radius: 12px; background: var(--panel); font-size: 15px; margin-top: 6px; }
  #tut .tut-check { display: flex; gap: 12px; align-items: flex-start; padding: 12px; margin-bottom: 8px; border-radius: 12px; background: var(--panel); font-size: 15px; line-height: 1.4; }
  #tut .tut-check input { width: 22px; height: 22px; flex-shrink: 0; margin-top: 1px; accent-color: var(--accent); }
  .tut-photo { margin: 14px 0 0; }
  .tut-photo img { width: 100%; border-radius: 12px; display: block; }
  .tut-photo figcaption { font-size: 13px; color: var(--sub); margin-top: 6px; }
  .tut-photo.missing img { display: none; }
  .tut-photo.missing::before { content: 'Example photo coming'; display: flex; align-items: center; justify-content: center; height: 160px; border-radius: 12px; border: 1px dashed var(--sub); color: var(--sub); font-size: 14px; }
  #tutbar { display: none; margin: 8px 16px 0; padding: 10px 12px; border-radius: 12px; background: var(--panel); border-left: 4px solid var(--accent); font-size: 14px; cursor: pointer; }
  #tutbar.on { display: flex; align-items: center; gap: 8px; }
  #tutbar span { flex: 1; }`;
  document.head.appendChild(st);
})();

let tutState = null;   // { status from the relay }
const tutKey = () => 'rw_tut_' + (session && session.user ? session.user.name : '');
// Every screen of the guide, in order: cards, then that module's questions; the checklist last
function tutSteps() {
  const out = [];
  TUTORIAL.modules.forEach((m, mi) => {
    m.cards.forEach((c, ci) => out.push({ kind: 'card', m, mi, c, ci }));
    (m.quiz || []).forEach((q, qi) => out.push({ kind: 'quiz', m, mi, q, qi, id: m.id + '-' + qi }));
  });
  out.push({ kind: 'check' });
  return out;
}
const tutNeeded = () => tutState && !tutState.done && !tutState.grandfathered && session && !session.user.trainee;
function tutProgress() { return store.get(tutKey(), { step: 0, answers: {}, checks: [] }); }

// Called from start(): load the status, then open the guide (first time) or show unseen update cards
async function checkTutorial() {
  if (!session || session.user.trainee || (session.user.admin && (!session.user.tech || session.user.tech === 'ADMIN'))) return;
  const settled = store.get(tutKey() + '_settled', null);
  if (settled && TUTORIAL_UPDATES.every(u => store.get('rw_tut_seen_' + u.id, false))) { tutState = settled; renderTutBar(); return; }
  try { tutState = (await api('tutorialget')).tutorial; } catch (e) { return; }
  if (tutState && (tutState.done || tutState.grandfathered)) store.set(tutKey() + '_settled', { done: tutState.done, grandfathered: tutState.grandfathered, seen: tutState.seen || [] });
  (tutState.seen || []).forEach(id => store.set('rw_tut_seen_' + id, true));
  renderTutBar();
  if (tutNeeded()) {
    if (!store.get(tutKey() + '_opened', false)) { store.set(tutKey() + '_opened', true); openTutorial(); }
    return;
  }
  const unseen = TUTORIAL_UPDATES.filter(u => !(tutState.seen || []).includes(u.id) && !store.get('rw_tut_seen_' + u.id, false));
  if (unseen.length && !(tutState.done && Date.parse(tutState.done) > Date.parse(unseen[0].date))) openUpdates(unseen);
}
function renderTutBar() {
  let bar = $('#tutbar');
  if (!bar) { bar = document.createElement('div'); bar.id = 'tutbar'; bar.onclick = () => openTutorial(); const q = $('#qbar'); q.parentNode.insertBefore(bar, q.nextSibling); }
  const on = tutNeeded();
  bar.classList.toggle('on', !!on);
  if (!on) return;
  const steps = tutSteps(), p = tutProgress();
  const mods = TUTORIAL.modules.length, doneMods = Math.min(mods, steps[Math.min(p.step, steps.length - 1)].mi ?? mods);
  bar.innerHTML = '<span><b>Finish your training guide</b> · ' + doneMods + ' of ' + mods + ' sections done</span><span class="chev">›</span>';
}

function openTutorial(at) {
  const steps = tutSteps(), p = tutProgress();
  if (typeof at === 'number') p.step = at;
  p.step = Math.min(Math.max(0, p.step || 0), steps.length - 1);
  let el = $('#tut');
  if (!el) { el = document.createElement('div'); el.id = 'tut'; document.body.appendChild(el); }
  const s = steps[p.step], pct = Math.round(100 * p.step / (steps.length - 1));
  let body = '', nextOk = true, nextLabel = 'Next';
  if (s.kind === 'card') {
    body = '<div class="tut-kicker">' + s.m.icon + ' ' + esc(s.m.title) + ' · ' + (s.ci + 1) + ' of ' + s.m.cards.length + '</div>' +
      '<h2>' + esc(s.c.h) + '</h2>' + s.c.text +
      (s.c.photo ? '<figure class="tut-photo"><img src="' + esc(s.c.photo.src) + '" alt="' + esc(s.c.photo.caption) + '" onerror="this.parentNode.classList.add(\'missing\')"><figcaption>' + esc(s.c.photo.caption) + '</figcaption></figure>' : '');
  } else if (s.kind === 'quiz') {
    const a = p.answers[s.id];
    body = '<div class="tut-kicker">' + s.m.icon + ' Quick check</div><h2>' + esc(s.q.q) + '</h2>' +
      s.q.options.map((o, i) => '<button class="tut-opt' + (a === undefined ? '' : i === s.q.answer ? ' right' : i === a ? ' wrong' : '') + '"' +
        (a === undefined ? ' onclick="tutAnswer(\'' + s.id + '\',' + i + ')"' : ' disabled') + '>' + esc(o) + '</button>').join('') +
      (a === undefined ? '' : '<div class="tut-why"><b>' + (a === s.q.answer ? 'Right.' : 'Not quite.') + '</b> ' + esc(s.q.why) + '</div>');
    nextOk = a !== undefined;
  } else {
    body = '<div class="tut-kicker">Last step</div><h2>Check off each one</h2>' +
      '<p style="color:var(--sub);margin-top:-4px">Tick each line to confirm you understand it.</p>' +
      TUTORIAL.checklist.map((c, i) => '<label class="tut-check"><input type="checkbox"' + (p.checks.includes(i) ? ' checked' : '') + ' onchange="tutCheck(' + i + ',this.checked)"><span>' + esc(c) + '</span></label>').join('');
    nextOk = p.checks.length === TUTORIAL.checklist.length;
    nextLabel = 'Finish';
  }
  el.innerHTML = '<div class="tut-head"><div class="t">Training guide</div><button class="icon-btn" title="Close (you can come back)" onclick="closeTutorial()">✕</button></div>' +
    '<div class="tut-prog"><i style="width:' + pct + '%"></i></div>' +
    '<div class="tut-body">' + body + '</div>' +
    '<div class="tut-foot"><button class="act" ' + (p.step ? 'onclick="tutGo(-1)"' : 'disabled') + '>← Back</button>' +
    '<button class="act primary" id="tut-next" ' + (nextOk ? '' : 'disabled') + ' onclick="' + (s.kind === 'check' ? 'tutFinish()' : 'tutGo(1)') + '">' + nextLabel + '</button></div>';
  el.querySelector('.tut-body').scrollTop = 0;
  store.set(tutKey(), p);
}
function tutGo(d) { const p = tutProgress(); p.step = (p.step || 0) + d; store.set(tutKey(), p); openTutorial(); renderTutBar(); }
function tutAnswer(id, i) { const p = tutProgress(); if (p.answers[id] === undefined) p.answers[id] = i; store.set(tutKey(), p); openTutorial(); }
function tutCheck(i, on) {
  const p = tutProgress();
  p.checks = p.checks.filter(x => x !== i); if (on) p.checks.push(i);
  store.set(tutKey(), p);
  const b = $('#tut-next'); if (b) b.disabled = p.checks.length !== TUTORIAL.checklist.length;
}
function closeTutorial() { const el = $('#tut'); if (el) el.remove(); renderTutBar(); }
async function tutFinish() {
  const p = tutProgress(), qs = tutSteps().filter(s => s.kind === 'quiz');
  const right = qs.filter(s => p.answers[s.id] === s.q.answer).length;
  const b = $('#tut-next'); b.disabled = true; b.innerHTML = '<span class="spin"></span> Saving…';
  try {
    const missed = qs.filter(s => p.answers[s.id] !== s.q.answer).map(s => s.id + ':' + p.answers[s.id]);   // question id : the option they picked
    await api('tutorial', { done: true, version: TUTORIAL.version, checks: p.checks, score: right + '/' + qs.length, missed });
    if (TUTORIAL_UPDATES.length) api('tutorial', { seen: TUTORIAL_UPDATES.map(u => u.id) }).catch(() => {});
    TUTORIAL_UPDATES.forEach(u => store.set('rw_tut_seen_' + u.id, true));
    tutState = Object.assign({}, tutState, { done: new Date().toISOString() });
    store.set(tutKey() + '_settled', { done: tutState.done, grandfathered: !!tutState.grandfathered, seen: TUTORIAL_UPDATES.map(u => u.id) });
    closeTutorial();
    toast('Training guide done — thanks! (' + right + '/' + qs.length + ' quick checks right)', 5000);
  } catch (e) { toast(e.message, 5000); b.disabled = false; b.textContent = 'Finish'; }
}
// Anyone, any time: the button. Techs who already finished or are grandfathered get the full guide to browse.
function openGuide() { openTutorial(tutNeeded() ? undefined : 0); }

// Update cards: one screen per update, "Got it" marks them seen (for this person, on every device)
function openUpdates(list) {
  let i = 0;
  const el = document.createElement('div'); el.id = 'tut'; document.body.appendChild(el);
  const show = () => {
    const u = list[i];
    el.innerHTML = '<div class="tut-head"><div class="t">What\'s new' + (list.length > 1 ? ' · ' + (i + 1) + ' of ' + list.length : '') + '</div></div>' +
      '<div class="tut-body"><div class="tut-kicker">' + esc(nice ? nice(u.date) : u.date) + '</div><h2>' + esc(u.title) + '</h2>' + u.text +
      (u.photo ? '<figure class="tut-photo"><img src="' + esc(u.photo.src) + '" onerror="this.parentNode.classList.add(\'missing\')"><figcaption>' + esc(u.photo.caption) + '</figcaption></figure>' : '') + '</div>' +
      '<div class="tut-foot" style="grid-template-columns:1fr"><button class="act primary" id="tut-got">' + (i < list.length - 1 ? 'Next' : 'Got it') + '</button></div>';
    $('#tut-got').onclick = () => {
      if (i < list.length - 1) { i++; show(); return; }
      el.remove();
      list.forEach(x => store.set('rw_tut_seen_' + x.id, true));
      api('tutorial', { seen: list.map(x => x.id) }).catch(() => {});
    };
  };
  show();
}

// Admin → Training: who finished, who's grandfathered, who hasn't started
async function renderTraining() {
  const box = $('#admin-body');
  box.innerHTML = '<div class="empty"><span class="spin"></span></div>';
  try {
    const d = await api('tutorialstatus');
    // every quiz question by id: "welcome-0" → { q, options, answer, module }
    const Q = {}; TUTORIAL.modules.forEach(m => (m.quiz || []).forEach((q, i) => { Q[m.id + '-' + i] = Object.assign({ module: m.title }, q); }));
    const parse = x => (x.missed || []).map(s => { const [id, pick] = s.split(':'); return { id, pick: pick === undefined || pick === 'undefined' ? null : +pick }; }).filter(m => Q[m.id]);
    const missedHtml = x => {
      if (!x.done) return '';
      if (x.missed === null) return '<div class="small" style="margin-top:4px;color:var(--sub)">Finished before missed questions were recorded' + (x.score ? ' · quiz ' + esc(x.score) : '') + '</div>';
      const l = parse(x);
      if (!l.length) return '<div class="small" style="margin-top:4px;color:var(--green)">All quick checks right' + (x.score ? ' (' + esc(x.score) + ')' : '') + '</div>';
      return '<div class="small" style="margin-top:6px"><b style="color:var(--amber)">Missed ' + l.length + (x.score ? ' · quiz ' + esc(x.score) : '') + '</b></div>' +
        l.map(m => '<div class="small" style="margin-top:4px;padding-left:10px;border-left:3px solid var(--amber)">' + esc(Q[m.id].q) +
          (m.pick !== null && Q[m.id].options[m.pick] ? '<br><span style="color:var(--red)">Picked: ' + esc(Q[m.id].options[m.pick]) + '</span>' : '') +
          '<br><span style="color:var(--green)">Right: ' + esc(Q[m.id].options[Q[m.id].answer]) + '</span></div>').join('');
    };
    const row = x => '<div class="card"><div class="row between"><span class="co">' + esc(x.name) + ' <span class="chip">' + esc(x.tech || '') + '</span></span>' +
      (x.done ? '<span class="chip green">' + esc(nice(String(x.done).slice(0, 10))) + '</span>' : x.grandfathered ? '<span class="chip">Grandfathered</span>' : x.active ? '<span class="chip amber">Not finished</span>' : '<span class="chip">Never logged in</span>') + '</div>' +
      missedHtml(x) +
      (x.app ? '<div class="small" style="margin-top:4px">App v' + esc(x.app.split('|')[0]) + ' · last used ' + esc(nice(x.app.split('|')[1].slice(0, 10))) + ' ' + esc(new Date(x.app.split('|')[1]).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })) +
        (x.app.split('|')[0] !== APP_VERSION ? ' <span class="chip amber">old version</span>' : '') + '</div>' : '') +
      '<div class="small" style="margin-top:4px">Update cards seen: ' + x.seen + ' of ' + TUTORIAL_UPDATES.length + '</div></div>';
    // most-missed questions across everyone who finished
    const count = {}, took = d.users.filter(x => x.done && x.missed !== null).length;
    d.users.forEach(x => parse(x).forEach(m => { count[m.id] = (count[m.id] || 0) + 1; }));
    const top = Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 5);
    const topHtml = top.length ? '<div class="card"><b>Most missed</b> <span class="small">(' + took + ' finished)</span>' +
      top.map(id => '<div class="small" style="margin-top:6px"><b>' + count[id] + '×</b> ' + esc(Q[id].q) + ' <span style="color:var(--sub)">· ' + esc(Q[id].module) + '</span></div>').join('') + '</div>' : '';
    box.innerHTML = '<div class="small" style="margin:0 4px 8px">Training guide v' + TUTORIAL.version + ' · ' + TUTORIAL.modules.length + ' sections · ' + TUTORIAL.checklist.length + ' checklist items. ' +
      'Edit the content in <b>tutorial.js</b>. <a href="#" onclick="openTutorial(0);return false">Preview the guide</a></div>' + topHtml + d.users.map(row).join('');
  } catch (e) { box.innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; }
}
