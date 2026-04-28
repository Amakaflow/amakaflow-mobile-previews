/**
 * AmakaFlow hi-fi screens — Agent visibility moments.
 *
 * Ported/adapted for AMA-1596 from the Claude Design handoff brief.
 */
import { type ReactNode, useEffect, useState } from 'react';
import {
  Btn,
  Card,
  Chip,
  Icon,
  Ring,
  TabBar,
  TopBar,
  type IconName,
  type ScreenProps,
} from '../ui';

const coachEvents = [
  {
    kind: 'Plan',
    emoji: '🧭',
    time: 'Today · 6:12 AM',
    title: 'Adjusted today’s threshold run',
    body: 'Kept the stimulus, shortened total volume by 9 minutes after HRV dipped overnight.',
  },
  {
    kind: 'Watch',
    emoji: '⌚',
    time: 'Today · 6:14 AM',
    title: 'Sent workout to Garmin',
    body: '4×8 min @ threshold is queued on your watch.',
  },
  {
    kind: 'Safety',
    emoji: '🚩',
    time: 'Yesterday · 8:44 PM',
    title: 'Flagged calf tightness risk',
    body: 'Tomorrow’s plyos were swapped for tempo strides and mobility.',
  },
  {
    kind: 'Review',
    emoji: '📊',
    time: 'Sun · 7:02 PM',
    title: 'Weekly review complete',
    body: 'You hit 5 of 6 sessions. Next week builds run durability while keeping strength stable.',
  },
  {
    kind: 'Data',
    emoji: '🔌',
    time: 'Sat · 9:17 AM',
    title: 'Sleep data gap detected',
    body: 'Readiness was estimated until Garmin sync recovered.',
  },
  {
    kind: 'Plan',
    emoji: '🔁',
    time: 'Fri · 4:31 PM',
    title: 'Replanned after missed lift',
    body: 'Moved posterior chain work to Monday and protected Sunday long run.',
  },
  {
    kind: 'Coach',
    emoji: '💬',
    time: 'Thu · 12:10 PM',
    title: 'Coach note added',
    body: 'Fuel before threshold work. You faded on interval 4 last week.',
  },
];

function ScreenScroll({ children }: { children: ReactNode }) {
  return (
    <div className="af-scroll" style={{ flex: 1, overflowY: 'auto', padding: '0 20px 18px' }}>
      {children}
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card tight style={{ padding: 12 }}>
      <div className="af-label">{label}</div>
      <div className="af-mono" style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>
        {value}
      </div>
      {sub && <div className="af-muted" style={{ fontSize: 11, marginTop: 2 }}>{sub}</div>}
    </Card>
  );
}

function MiniWorkoutCard() {
  return (
    <Card style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '16px 16px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Icon name="run" size={16} />
              <span className="af-label">TODAY · THRESHOLD RUN</span>
            </div>
            <div className="af-h2">4×8 min @ threshold</div>
            <div className="af-muted" style={{ fontSize: 12, marginTop: 4 }}>64 min · Z3–Z4 · 10.2 km</div>
          </div>
          <Chip>Zone 3–4</Chip>
        </div>
      </div>
    </Card>
  );
}

function Banner({
  tone,
  icon,
  label,
  title,
  body,
  children,
}: {
  tone: 'amber' | 'red' | 'indigo';
  icon: IconName;
  label: string;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  const styles = {
    amber: { bg: 'rgba(245, 158, 11, 0.13)', border: 'rgba(245, 158, 11, 0.32)', fg: '#B45309' },
    red: { bg: 'rgba(239, 68, 68, 0.12)', border: 'rgba(239, 68, 68, 0.32)', fg: 'var(--destructive)' },
    indigo: { bg: 'rgba(99, 102, 241, 0.12)', border: 'rgba(99, 102, 241, 0.30)', fg: '#6366F1' },
  }[tone];

  return (
    <Card style={{ background: styles.bg, borderColor: styles.border, padding: 14 }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ color: styles.fg, marginTop: 1 }}><Icon name={icon} size={18} /></div>
        <div style={{ flex: 1 }}>
          <div className="af-label" style={{ color: styles.fg }}>{label}</div>
          <div className="af-h3" style={{ marginTop: 4 }}>{title}</div>
          <div style={{ color: 'var(--fg-muted)', fontSize: 12, lineHeight: 1.45, marginTop: 4 }}>{body}</div>
          {children && <div style={{ marginTop: 12 }}>{children}</div>}
        </div>
      </div>
    </Card>
  );
}

// ─── Mental Model Card ───────────────────────────────────────────────────
export function MentalModelScreen({ nav }: ScreenProps) {
  const places = [
    { icon: 'home' as IconName, title: 'Phone app', body: 'Plan, review, and approve coach decisions before they change your week.' },
    { icon: 'watch' as IconName, title: 'Garmin watch', body: 'The right workout appears when it is time to train — no copying intervals.' },
    { icon: 'bolt' as IconName, title: 'Coach agent', body: 'Watches recovery, missed sessions, and data gaps so your plan stays current.' },
  ];

  return (
    <>
      <TopBar left="<" onLeft={() => nav('onboarding')} right="Skip" onRight={() => nav('pairing')} />
      <ScreenScroll>
        <div style={{ paddingTop: 30 }}>
          <div className="af-eyebrow">MENTAL MODEL</div>
          <div className="af-h1" style={{ fontSize: 28, marginTop: 8 }}>Three places. One coach.</div>
          <div className="af-muted" style={{ fontSize: 14, lineHeight: 1.55, marginTop: 10 }}>
            AmakaFlow keeps the app, watch, and coach agent in sync so every training decision has a visible home.
          </div>
        </div>

        <Card style={{ marginTop: 28, padding: 4 }}>
          {places.map((place, i) => (
            <div key={place.title} className="af-row" style={{ padding: 14, borderBottom: i === places.length - 1 ? 'none' : '1px solid var(--border)' }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={place.icon} size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="af-h3">{place.title}</div>
                <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.45, marginTop: 3 }}>{place.body}</div>
              </div>
            </div>
          ))}
        </Card>
      </ScreenScroll>
      <div style={{ padding: '12px 20px 18px' }}>
        <Btn size="lg" wide onClick={() => nav('pairing')}>Pair my watch <Icon name="chevR" size={15} /></Btn>
      </div>
    </>
  );
}

// ─── Plan Reveal ─────────────────────────────────────────────────────────
export function PlanRevealScreen({ nav }: ScreenProps) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 2000);
    return () => window.clearTimeout(id);
  }, []);

  const blocks = [
    { week: 'W1', title: 'Foundation', focus: 'Technique + easy volume', load: '6h 20m', color: 'var(--ready-high)' },
    { week: 'W2', title: 'Build', focus: 'Threshold run + strength', load: '7h 05m', color: 'var(--ready-mod)' },
    { week: 'W3', title: 'Peak', focus: 'Race-specific density', load: '7h 40m', color: 'var(--ready-low)' },
    { week: 'W4', title: 'Absorb', focus: 'Deload + test readiness', load: '5h 10m', color: 'var(--fg-muted)' },
  ];

  if (!ready) {
    return (
      <>
        <TopBar title="Building your plan" sub="Coach is periodising your next block." />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center' }}>
          <div>
            <div style={{ width: 74, height: 74, borderRadius: '50%', border: '6px solid var(--border)', borderTopColor: 'var(--fg)', margin: '0 auto 22px', animation: 'af-spin 0.9s linear infinite' }} />
            <div className="af-h2">Reading recent training…</div>
            <div className="af-muted" style={{ fontSize: 13, lineHeight: 1.5, marginTop: 8 }}>Balancing your Hyrox goal, watch history, recovery, and available hours.</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar left="<" onLeft={() => nav('home')} title="Your 4-week block" sub="Periodised around your race goal and recovery data." />
      <ScreenScroll>
        <Card style={{ padding: 16 }}>
          <div className="af-label">COACH RATIONALE</div>
          <div className="af-h2" style={{ marginTop: 6 }}>Build durability without stacking red days.</div>
          <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.55, marginTop: 8 }}>
            Two quality run sessions, two strength touches, and one protected long aerobic day. Week 4 absorbs load before the next assessment.
          </div>
        </Card>
        <div style={{ margin: '18px 0 8px' }} className="af-label">BLOCK TIMELINE</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {blocks.map((block) => (
            <Card key={block.week} tight style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 12 }}>
              <div className="af-mono" style={{ width: 42, height: 42, borderRadius: 12, color: block.color, border: `1px solid ${block.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>{block.week}</div>
              <div style={{ flex: 1 }}>
                <div className="af-h3">{block.title}</div>
                <div className="af-muted" style={{ fontSize: 12, marginTop: 2 }}>{block.focus}</div>
              </div>
              <Chip outline>{block.load}</Chip>
            </Card>
          ))}
        </div>
      </ScreenScroll>
      <div style={{ padding: '12px 20px 18px' }}><Btn size="lg" wide onClick={() => nav('home')}>Use this plan</Btn></div>
    </>
  );
}

// ─── Weekly Review ───────────────────────────────────────────────────────
export function WeeklyReviewScreen({ nav }: ScreenProps) {
  const sessions = [
    { icon: 'run' as IconName, title: 'Threshold run', status: 'Hit', note: 'Intervals held within target.' },
    { icon: 'lift' as IconName, title: 'Lower strength', status: 'Modified', note: 'Reduced hinge load after soreness.' },
    { icon: 'bike' as IconName, title: 'Recovery spin', status: 'Skipped', note: 'Replaced with rest day.' },
  ];
  return (
    <>
      <TopBar left="<" onLeft={() => nav('home')} title="Sunday review" sub="Apr 20–26 · adherence and next-week coaching note" />
      <ScreenScroll>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          <Stat label="DONE" value="5/6" sub="sessions" />
          <Stat label="ADHERENCE" value="83%" sub="green" />
          <Stat label="LOAD" value="+6" sub="TSS vs plan" />
        </div>
        <div className="af-label" style={{ margin: '20px 0 8px' }}>SESSION NOTES</div>
        <Card style={{ padding: 0 }}>
          {sessions.map((s, i) => (
            <div key={s.title} className="af-row" style={{ padding: 14, borderBottom: i === sessions.length - 1 ? 'none' : '1px solid var(--border)' }}>
              <Icon name={s.icon} size={18} />
              <div style={{ flex: 1 }}>
                <div className="af-h3">{s.title}</div>
                <div className="af-muted" style={{ fontSize: 12, marginTop: 2 }}>{s.note}</div>
              </div>
              <Chip outline>{s.status}</Chip>
            </div>
          ))}
        </Card>
        <div className="af-label" style={{ margin: '20px 0 8px' }}>COACH NOTE</div>
        <Card style={{ background: 'var(--bg-subtle)' }}>
          <div className="af-h3">You absorbed the build well.</div>
          <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.55, marginTop: 6 }}>
            Keep Monday easy. We will move the heavy hinge to Wednesday and preserve the Friday threshold run if HRV rebounds.
          </div>
        </Card>
        <div className="af-label" style={{ margin: '20px 0 8px' }}>NEXT WEEK</div>
        <Card style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Ring value={72} size={62} stroke={5} label="LOAD" />
          <div style={{ flex: 1 }}>
            <div className="af-h3">Build week · 7h 05m</div>
            <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.45, marginTop: 3 }}>Two run quality days, one long aerobic day, two strength sessions.</div>
          </div>
        </Card>
      </ScreenScroll>
    </>
  );
}

// ─── Watch Delivery States ───────────────────────────────────────────────
export function WatchDeliveryScreen({ nav }: ScreenProps) {
  const states = [
    { label: 'Queued', icon: 'clock' as IconName, body: 'Workout is waiting for the next Garmin sync.', tone: 'var(--fg-muted)', action: false },
    { label: 'Sending', icon: 'swap' as IconName, body: 'AmakaFlow is pushing intervals to your watch.', tone: 'var(--ready-mod)', action: false },
    { label: 'On watch', icon: 'check' as IconName, body: 'Ready to start from Training Calendar.', tone: 'var(--ready-high)', action: false },
    { label: 'Delayed', icon: 'info' as IconName, body: 'Garmin has not confirmed delivery yet.', tone: 'var(--ready-mod)', action: true },
    { label: 'Failed', icon: 'close' as IconName, body: 'Last send failed. Try again when your watch is nearby.', tone: 'var(--destructive)', action: true },
  ];
  return (
    <>
      <TopBar left="<" onLeft={() => nav('home')} title="Watch delivery" sub="All Garmin workout send states." />
      <ScreenScroll>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {states.map((s) => (
            <Card key={s.label} style={{ padding: 14 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 34, height: 34, borderRadius: 12, background: 'var(--bg-subtle)', color: s.tone, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={s.icon} size={17} /></div>
                <div style={{ flex: 1 }}>
                  <div className="af-h3">{s.label}</div>
                  <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.45, marginTop: 3 }}>{s.body}</div>
                  {s.action && <div style={{ marginTop: 10 }}><Btn size="sm" variant="ghost"><Icon name="watch" size={13} /> Resend to watch</Btn></div>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </ScreenScroll>
    </>
  );
}

// ─── Agent Event Inbox ───────────────────────────────────────────────────
export function AgentInboxScreen({ nav }: ScreenProps) {
  const [filter, setFilter] = useState('All');
  const tabs = ['All', 'Plan', 'Watch', 'Safety'];
  const visible = filter === 'All' ? coachEvents : coachEvents.filter((e) => e.kind === filter);
  return (
    <>
      <TopBar left="<" onLeft={() => nav('home')} title="Coach activity" sub="Every agent decision in chronological order." />
      <div style={{ padding: '0 20px 12px' }}>
        <div className="af-seg">
          {tabs.map((tab) => <div key={tab} className="af-seg-item" data-on={filter === tab} onClick={() => setFilter(tab)}>{tab}</div>)}
        </div>
      </div>
      <ScreenScroll>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visible.map((event) => (
            <Card key={`${event.time}-${event.title}`} tight style={{ padding: 12 }}>
              <div style={{ display: 'flex', gap: 11 }}>
                <div style={{ fontSize: 20, lineHeight: '26px' }}>{event.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <div className="af-h3">{event.title}</div>
                    <Chip outline>{event.kind}</Chip>
                  </div>
                  <div className="af-mono af-muted" style={{ fontSize: 10, marginTop: 3 }}>{event.time}</div>
                  <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.45, marginTop: 6 }}>{event.body}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </ScreenScroll>
    </>
  );
}

function HomeWithBanner({ kind, state, setState }: ScreenProps & { kind: 'replan' | 'redflag' | 'lowconf' }) {
  const readiness = kind === 'redflag' ? 34 : kind === 'lowconf' ? 58 : state.readiness;
  const label = kind === 'lowconf' ? 'Estimated' : readiness >= 70 ? 'Ready' : readiness >= 45 ? 'Moderate' : 'Recover';

  return (
    <>
      <TopBar left={<span className="af-eyebrow">THU · APR 24</span>} right={<Icon name="bolt" size={18} />} />
      <ScreenScroll>
        <Card style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16 }}>
          <Ring value={readiness} size={76} stroke={6} label="READINESS" />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className={`af-dot af-dot-${readiness >= 70 ? 'high' : readiness >= 45 ? 'mod' : 'low'}`} />
              <span className="af-h3">{label}</span>
            </div>
            <div className="af-muted" style={{ fontSize: 12, lineHeight: 1.45, marginTop: 4 }}>
              {kind === 'lowconf' ? 'Missing sleep + HRV. Coach is using recent training trend.' : kind === 'redflag' ? 'Calf tightness + low HRV. Coach recommends rest.' : 'HRV +8 vs baseline. Coach updated the plan.'}
            </div>
          </div>
        </Card>

        {kind === 'replan' && (
          <div style={{ marginTop: 14 }}>
            <Banner tone="amber" icon="swap" label="REPLAN PENDING" title="Coach moved today’s hard run to Friday." body="Your recovery dipped overnight. Approve the safer sequence or edit the change.">
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn size="sm" onClick={() => setState((s) => ({ ...s, toast: 'Replan approved' }))}>Approve</Btn>
                <Btn size="sm" variant="ghost">Edit</Btn>
              </div>
            </Banner>
          </div>
        )}

        {kind === 'redflag' && (
          <div style={{ marginTop: 14 }}>
            <Banner tone="red" icon="flag" label="RED FLAG" title="Rest day recommended." body="Stacked fatigue and calf symptoms make intensity risky today. The coach replaced training with mobility and a walk." />
          </div>
        )}

        {kind === 'lowconf' && (
          <div style={{ marginTop: 14 }}>
            <Banner tone="indigo" icon="info" label="LOW CONFIDENCE" title="Readiness is estimated today." body="Garmin sleep did not sync. Connect your watch or train by feel; the coach will update when data lands." />
          </div>
        )}

        <div className="af-label" style={{ margin: '20px 0 8px' }}>TODAY</div>
        <MiniWorkoutCard />

        {kind === 'redflag' && (
          <div style={{ marginTop: 12 }}>
            <Btn variant="ghost" wide>Safe to continue</Btn>
          </div>
        )}

        <div className="af-label" style={{ margin: '22px 0 8px' }}>THIS WEEK</div>
        <Card tight style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="af-h3">Week 2 · Build</div>
              <div className="af-muted" style={{ fontSize: 12, marginTop: 2 }}>3 completed · 2 upcoming · 1 coach change</div>
            </div>
            <Icon name="chevR" size={16} style={{ color: 'var(--fg-dim)' }} />
          </div>
        </Card>
      </ScreenScroll>
      <TabBar active={state.tab} onChange={(i) => setState((s) => ({ ...s, tab: i }))} />
    </>
  );
}

export function HomeReplanScreen(props: ScreenProps) {
  return <HomeWithBanner {...props} kind="replan" />;
}

export function HomeRedFlagScreen(props: ScreenProps) {
  return <HomeWithBanner {...props} kind="redflag" />;
}

export function HomeLowConfScreen(props: ScreenProps) {
  return <HomeWithBanner {...props} kind="lowconf" />;
}

// ─── Telegram Setup (AMA-1617) ────────────────────────────────────────────────

const TG_BLUE = '#29B6F6';

const PaperPlane = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'block' }}>
    <circle cx="24" cy="24" r="24" fill={TG_BLUE} />
    <path
      d="M11 23.4 L37 13.2 c1.4-.5 2.6.6 2.2 2 L34.8 35.2 c-.3 1.2-1.6 1.5-2.5.8 L25.6 30.7 l-3.4 3.3 c-.4.4-.8.6-1.3.4 l.4-6.5 12-10.8 c.5-.5-.1-.7-.8-.3 L18 23.5 l-6.7-2.1 c-1.4-.4-1.4-1.4.7-2z"
      fill="#fff"
    />
  </svg>
);

type TelegramPhase = 'idle' | 'polling' | 'done';

function TelegramSetupScreenInner({ nav, forceState }: ScreenProps & { forceState?: TelegramPhase }) {
  const [internal, setInternal] = useState<TelegramPhase>('idle');
  const phase = forceState ?? internal;

  useEffect(() => {
    if (forceState) return;
    if (phase === 'polling') {
      const t = setTimeout(() => setInternal('done'), 2400);
      return () => clearTimeout(t);
    }
  }, [phase, forceState]);

  return (
    <>
      <TopBar
        left={phase === 'polling' ? undefined : <Icon name="chevL" size={18} />}
        onLeft={phase === 'polling' ? undefined : () => nav?.('pairing')}
        right={phase === 'idle'
          ? <span className="af-label">STEP 5 OF 6</span>
          : undefined}
      />
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '0 28px 40px',
      }}>
        {phase === 'idle' && (
          <>
            <PaperPlane />
            <div className="af-h1" style={{ fontSize: 26, marginTop: 26, letterSpacing: '-0.015em', textAlign: 'center' }}>
              Connect Telegram
            </div>
            <div className="af-muted" style={{ fontSize: 14, marginTop: 14, textAlign: 'center', lineHeight: 1.6, maxWidth: 280 }}>
              Your morning briefings, evening check-ins, and workout swaps all happen in Telegram. Two taps to connect.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 36, width: '100%', alignItems: 'center' }}>
              <button
                onClick={() => setInternal('polling')}
                style={{
                  background: TG_BLUE, color: '#000', border: '1px solid transparent',
                  borderRadius: 12, padding: '14px 24px', maxWidth: 280, width: '100%',
                  fontWeight: 500, cursor: 'pointer', display: 'inline-flex',
                  alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 15,
                }}
              >
                Open Telegram <Icon name="chevR" size={14} />
              </button>
              <button
                onClick={() => nav?.('home')}
                style={{ all: 'unset', cursor: 'pointer', marginTop: 14, fontSize: 13, color: 'var(--fg-muted)', padding: '6px 12px' }}
              >
                Skip for now
              </button>
            </div>
          </>
        )}

        {phase === 'polling' && (
          <>
            <PaperPlane />
            <div className="af-h1" style={{ fontSize: 26, marginTop: 26, letterSpacing: '-0.015em', textAlign: 'center' }}>
              Connect Telegram
            </div>
            <div className="af-muted" style={{ fontSize: 14, marginTop: 14, textAlign: 'center', lineHeight: 1.6, maxWidth: 280 }}>
              Your morning briefings, evening check-ins, and workout swaps all happen in Telegram. Two taps to connect.
            </div>
            <div style={{
              marginTop: 36, display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 18px', borderRadius: 999,
              background: 'var(--bg-subtle)', border: '1px solid var(--border)',
            }}>
              <style>{`@keyframes af-spin { to { transform: rotate(360deg); } }`}</style>
              <div style={{
                width: 16, height: 16, borderRadius: 999,
                border: '2px solid var(--border)', borderTopColor: TG_BLUE,
                animation: 'af-spin 0.85s linear infinite',
              }} />
              <span className="af-muted" style={{ fontSize: 13 }}>Waiting for Telegram confirmation…</span>
            </div>
            <div className="af-muted af-mono" style={{ fontSize: 10, marginTop: 14, textAlign: 'center', maxWidth: 240, lineHeight: 1.5 }}>
              Tap <span style={{ color: 'var(--fg)', fontWeight: 500 }}>START</span> in the AmakaFlow Telegram chat to confirm.
            </div>
          </>
        )}

        {phase === 'done' && (
          <>
            <div style={{
              width: 64, height: 64, borderRadius: 999,
              background: 'color-mix(in oklch, var(--ready-high), transparent 82%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 999,
                background: 'var(--ready-high)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', color: '#000',
              }}>
                <Icon name="check" size={22} />
              </div>
            </div>
            <div className="af-h1" style={{ fontSize: 24, marginTop: 22, color: 'var(--ready-high)', fontWeight: 600, textAlign: 'center', letterSpacing: '-0.015em' }}>
              Telegram connected
            </div>
            <div className="af-muted" style={{ fontSize: 13, marginTop: 12, textAlign: 'center', lineHeight: 1.6, maxWidth: 260 }}>
              You'll get your first briefing tomorrow at 6am. Reply any time to swap, log, or ask a question.
            </div>
            <div style={{ marginTop: 36, width: '100%', display: 'flex', justifyContent: 'center' }}>
              <button
                onClick={() => nav?.('home')}
                style={{
                  background: 'var(--accent)', color: '#000', border: 'none',
                  borderRadius: 12, padding: '14px 24px', maxWidth: 280, width: '100%',
                  fontWeight: 600, cursor: 'pointer', display: 'inline-flex',
                  alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 15,
                }}
              >
                Continue <Icon name="chevR" size={14} />
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export function TelegramSetupScreen(props: ScreenProps) {
  return <TelegramSetupScreenInner {...props} />;
}

export function TelegramIdleScreen(props: ScreenProps) {
  return <TelegramSetupScreenInner {...props} forceState="idle" />;
}

export function TelegramPollingScreen(props: ScreenProps) {
  return <TelegramSetupScreenInner {...props} forceState="polling" />;
}

export function TelegramDoneScreen(props: ScreenProps) {
  return <TelegramSetupScreenInner {...props} forceState="done" />;
}
