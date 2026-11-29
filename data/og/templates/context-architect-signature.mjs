import { h } from '../jsx.mjs';
import { brand, categoryStyles } from '../brand.mjs';
import { typography, px } from '../typography.mjs';
import { articleHeroFrame, articleOgFrameWithDiagram, panelBox, ogWorksheetShell } from './base.mjs';

const d = typography.hero.diagram;
const od = typography.og.diagram;

const SIGN = categoryStyles['AI Agents'].accent;
const REFUSE = categoryStyles.Opinion.accent;

const SIGNED = ['What may enter', 'In this order', 'From this source', 'Never this paste'];
const REFUSED = ['Model pin', 'Window size', 'Send, pay, or a record write'];
const FOOTER = 'No name on the spec means the title is empty.';

function markIcon(kind, accent, size) {
  const box = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    style: { flexShrink: 0 },
  };
  if (kind === 'sign') {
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

function line(text, compact, accent) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: compact ? '8px' : '10px',
      },
    },
    markIcon('sign', accent, compact ? 14 : 18),
    h(
      'div',
      {
        style: {
          display: 'flex',
          color: brand.colors.textOnDark,
          fontSize: px(compact ? od.moduleDesc : d.caption),
          fontWeight: 600,
          lineHeight: 1.25,
        },
      },
      text
    )
  );
}

function signCard(compact) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: compact ? 0 : 1,
        flexBasis: compact ? 'auto' : '0',
        justifyContent: 'center',
        backgroundColor: 'rgba(52, 211, 153, 0.14)',
        border: `2px solid ${SIGN}`,
        borderRadius: '12px',
        padding: compact ? '14px 14px' : '28px 22px',
        rowGap: compact ? '8px' : '12px',
      },
    },
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          columnGap: compact ? '8px' : '12px',
        },
      },
      markIcon('sign', SIGN, compact ? 22 : 32),
      h(
        'div',
        {
          style: {
            display: 'flex',
            color: SIGN,
            fontSize: px(compact ? 18 : 28),
            fontWeight: 800,
            letterSpacing: '0.04em',
            lineHeight: 1,
          },
        },
        'SIGNS'
      )
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          color: brand.colors.textOnDark,
          fontSize: px(compact ? 22 : 18),
          fontWeight: 700,
          lineHeight: 1.25,
        },
      },
      'What this workflow may see'
    ),
    ...(compact
      ? []
      : [
          h(
            'div',
            {
              style: {
                display: 'flex',
                flexDirection: 'column',
                rowGap: '8px',
              },
            },
            ...SIGNED.map((text) => line(text, false, SIGN))
          ),
        ])
  );
}

function refuseCard(compact) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: compact ? 0 : 1.45,
        flexBasis: compact ? 'auto' : '0',
        justifyContent: 'center',
        backgroundColor: 'rgba(251, 146, 60, 0.16)',
        border: `3px solid ${REFUSE}`,
        borderRadius: '12px',
        padding: compact ? '18px 16px' : '36px 28px',
        rowGap: compact ? '10px' : '14px',
      },
    },
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          columnGap: compact ? '8px' : '12px',
        },
      },
      markIcon('refuse', REFUSE, compact ? 28 : 44),
      h(
        'div',
        {
          style: {
            display: 'flex',
            color: REFUSE,
            fontSize: px(compact ? 20 : 32),
            fontWeight: 800,
            letterSpacing: '0.04em',
            lineHeight: 1,
          },
        },
        'DOES NOT SIGN'
      )
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          color: brand.colors.textOnDark,
          fontSize: px(compact ? 22 : 20),
          fontWeight: 700,
          lineHeight: 1.25,
        },
      },
      compact ? 'Model, window, or a send' : 'These stay with other seats'
    ),
    ...(compact
      ? []
      : [
          h(
            'div',
            {
              style: {
                display: 'flex',
                flexDirection: 'column',
                rowGap: '10px',
              },
            },
            ...REFUSED.map((text) =>
              h(
                'div',
                {
                  style: {
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    columnGap: '12px',
                  },
                },
                markIcon('refuse', REFUSE, 22),
                h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      color: brand.colors.textOnDark,
                      fontSize: px(20),
                      fontWeight: 700,
                      lineHeight: 1.25,
                    },
                  },
                  text
                )
              )
            )
          ),
        ])
  );
}

function sheet(compact) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      },
    },
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: compact ? 'column' : 'row',
          width: '100%',
          alignItems: 'stretch',
          columnGap: '16px',
          rowGap: compact ? '10px' : '0px',
        },
      },
      signCard(compact),
      refuseCard(compact)
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          marginTop: compact ? '10px' : '16px',
          paddingTop: compact ? '10px' : '14px',
          borderTop: `1px solid ${brand.colors.borderDark}`,
          color: brand.colors.textOnDark,
          fontSize: px(compact ? od.moduleTitle : d.metric - 4),
          fontWeight: 700,
          lineHeight: 1.25,
        },
      },
      FOOTER
    )
  );
}

function heroDiagram() {
  return panelBox(sheet(false), {
    width: '100%',
    padding: '28px 24px',
    boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
    border: '1px solid rgba(251, 191, 36, 0.35)',
    borderTop: `3px solid ${brand.colors.brandAccent}`,
  });
}

function ogDiagram() {
  return ogWorksheetShell(sheet(true));
}

export function buildContextArchitectSignature(props) {
  return articleHeroFrame({
    category: props.category || 'AI Governance',
    badgeLabel: 'CONTEXT SEAT',
    title: props.satoriTitle || props.title,
    subtitle: props.subtitle || 'The seat is a signature, not a prompt.',
    diagram: heroDiagram(),
  });
}

export function buildContextArchitectSignatureOg(props) {
  return articleOgFrameWithDiagram({
    category: props.category || 'AI Governance',
    badgeLabel: 'CONTEXT SEAT',
    title: props.satoriTitle || props.title,
    subtitle: props.subtitle || 'The seat is a signature, not a prompt.',
    diagram: ogDiagram(),
  });
}
