import { h } from '../jsx.mjs';
import { brand, categoryStyles } from '../brand.mjs';
import { typography, px } from '../typography.mjs';
import { articleHeroFrame, articleOgFrameWithDiagram, panelBox, ogWorksheetShell } from './base.mjs';

const d = typography.hero.diagram;
const od = typography.og.diagram;

const PASS = categoryStyles['AI Agents'].accent;
const FAIL = categoryStyles.Opinion.accent;

const ROWS = [
  ['Object', 'Permitted scope'],
  ['Order', 'Precedence on conflict'],
  ['Source', 'Authorized retrieval'],
  ['Refusal', 'Excluded before assembly'],
];

function markIcon(kind, accent, size) {
  const box = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    style: { flexShrink: 0 },
  };
  if (kind === 'pass') {
    return h(
      'svg',
      box,
      h('path', {
        d: 'M5 12.5l5 5L19 7',
        fill: 'none',
        stroke: accent,
        strokeWidth: 2.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      })
    );
  }
  return h(
    'svg',
    box,
    h('path', {
      d: 'M6 6l12 12M18 6L6 18',
      fill: 'none',
      stroke: accent,
      strokeWidth: 2.5,
      strokeLinecap: 'round',
    })
  );
}

function passRow(label, question, compact) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: compact ? '10px' : '14px',
      },
    },
    markIcon('pass', PASS, compact ? 16 : 22),
    h(
      'div',
      {
        style: {
          display: 'flex',
          width: compact ? '108px' : '148px',
          color: PASS,
          fontSize: px(compact ? 16 : 22),
          fontWeight: 800,
          lineHeight: 1.2,
        },
      },
      label
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexGrow: 1,
          color: brand.colors.textOnDark,
          fontSize: px(compact ? od.moduleDesc : d.caption),
          fontWeight: 600,
          lineHeight: 1.25,
        },
      },
      question
    )
  );
}

function passSheet(compact) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        rowGap: compact ? '8px' : '14px',
      },
    },
    ...ROWS.map(([label, question]) => passRow(label, question, compact))
  );
}

function windowOutside(compact) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: compact ? '10px' : '14px',
        marginTop: compact ? '12px' : '18px',
        paddingTop: compact ? '10px' : '14px',
      },
    },
    markIcon('fail', FAIL, compact ? 16 : 22),
    h(
      'div',
      {
        style: {
          display: 'flex',
          color: FAIL,
          fontSize: px(compact ? 15 : 20),
          fontWeight: 700,
          lineHeight: 1.25,
        },
      },
      'Window is capacity'
    )
  );
}

function diagram(compact) {
  const sheet = compact
    ? ogWorksheetShell(passSheet(true))
    : panelBox(passSheet(false), {
        width: '100%',
        padding: '28px 26px',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
        border: '1px solid rgba(251, 191, 36, 0.35)',
        borderTop: `3px solid ${brand.colors.brandAccent}`,
      });
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      },
    },
    sheet,
    windowOutside(compact)
  );
}

export function buildContextModelOneWorkflow(props) {
  return articleHeroFrame({
    category: props.category || 'Framework',
    badgeLabel: 'CONTEXT MODEL',
    title: props.satoriTitle || props.title,
    subtitle: props.subtitle || 'Capacity is not the boundary.',
    diagram: diagram(false),
  });
}

export function buildContextModelOneWorkflowOg(props) {
  return articleOgFrameWithDiagram({
    category: props.category || 'Framework',
    badgeLabel: 'CONTEXT MODEL',
    title: props.satoriTitle || props.title,
    subtitle: props.subtitle || 'Capacity is not the boundary.',
    diagram: diagram(true),
  });
}
