import type { CSSProperties } from 'react';
import type { SuccessEffectId } from '../types';

type DotSpec = { x: string; y: string; size: number; tone: string; delay: string };
type ConfettiSpec = {
  kind: 'is-ribbon' | 'is-dot' | 'is-diamond';
  x: string;
  y: string;
  r1: string;
  r2: string;
  delay: string;
  dur: string;
  tone: string;
};
type SparkleSpec = { left: string; top: string; size: number; tone: string; delay: string };
type PetalSpec = { x: string; y: string; rot: string; sway: string; tone: string; delay: string; scale: number };
type SealFloatSpec = { kind: 'heart' | 'spark'; left: string; top: string; x: string; y: string; size: number; tone: string; delay: string };

const RIPPLE_DOTS: readonly DotSpec[] = [
  { x: '52px', y: '-22px', size: 6, tone: 'var(--primary)', delay: '80ms' },
  { x: '42px', y: '34px', size: 5, tone: 'var(--doodle-teal)', delay: '120ms' },
  { x: '-50px', y: '-26px', size: 5, tone: 'var(--doodle-apricot)', delay: '100ms' },
  { x: '-44px', y: '30px', size: 6, tone: 'var(--primary)', delay: '140ms' },
  { x: '4px', y: '-48px', size: 4, tone: 'var(--doodle-teal)', delay: '160ms' },
  { x: '-6px', y: '48px', size: 4, tone: 'var(--doodle-apricot)', delay: '180ms' }
];

const CONFETTI_PIECES: readonly ConfettiSpec[] = [
  { kind: 'is-ribbon', x: '-84px', y: '-34px', r1: '-25deg', r2: '42deg', delay: '50ms', dur: '760ms', tone: 'var(--primary)' },
  { kind: 'is-dot', x: '-62px', y: '-44px', r1: '0deg', r2: '20deg', delay: '85ms', dur: '700ms', tone: 'var(--doodle-apricot)' },
  { kind: 'is-diamond', x: '-40px', y: '-42px', r1: '18deg', r2: '95deg', delay: '110ms', dur: '740ms', tone: 'var(--doodle-pink)' },
  { kind: 'is-ribbon', x: '-16px', y: '-48px', r1: '20deg', r2: '-36deg', delay: '70ms', dur: '780ms', tone: 'var(--doodle-blue)' },
  { kind: 'is-dot', x: '22px', y: '-46px', r1: '0deg', r2: '-25deg', delay: '95ms', dur: '710ms', tone: 'var(--doodle-teal)' },
  { kind: 'is-diamond', x: '48px', y: '-40px', r1: '-12deg', r2: '-88deg', delay: '60ms', dur: '750ms', tone: 'var(--doodle-periwinkle)' },
  { kind: 'is-ribbon', x: '78px', y: '-30px', r1: '28deg', r2: '-45deg', delay: '105ms', dur: '770ms', tone: 'var(--doodle-apricot)' },
  { kind: 'is-dot', x: '90px', y: '-12px', r1: '0deg', r2: '30deg', delay: '130ms', dur: '690ms', tone: 'var(--primary)' },
  { kind: 'is-ribbon', x: '-92px', y: '-10px', r1: '-34deg', r2: '28deg', delay: '125ms', dur: '730ms', tone: 'var(--doodle-teal)' },
  { kind: 'is-dot', x: '6px', y: '-40px', r1: '0deg', r2: '15deg', delay: '140ms', dur: '680ms', tone: 'var(--doodle-pink)' }
];

const SEAL_FLOATS: readonly SealFloatSpec[] = [
  { kind: 'heart', left: 'calc(50% - 48px)', top: '42px', x: '-12px', y: '-28px', size: 13, tone: 'var(--doodle-pink)', delay: '90ms' },
  { kind: 'spark', left: 'calc(50% + 38px)', top: '46px', x: '12px', y: '-26px', size: 11, tone: 'var(--primary)', delay: '130ms' },
  { kind: 'heart', left: 'calc(50% + 26px)', top: '18px', x: '16px', y: '-22px', size: 10, tone: 'var(--doodle-pink)', delay: '190ms' },
  { kind: 'spark', left: 'calc(50% - 34px)', top: '20px', x: '-14px', y: '-24px', size: 9, tone: 'var(--primary)', delay: '160ms' }
];

const STARLIGHT_ARCS: readonly SparkleSpec[] = [
  { left: 'calc(50% - 66px)', top: '28px', size: 14, tone: 'var(--rating-star)', delay: '70ms' },
  { left: 'calc(50% - 44px)', top: '6px', size: 9, tone: 'var(--primary)', delay: '130ms' },
  { left: 'calc(50% - 10px)', top: '2px', size: 11, tone: 'var(--doodle-periwinkle)', delay: '170ms' },
  { left: 'calc(50% + 36px)', top: '8px', size: 13, tone: 'var(--rating-star)', delay: '105ms' },
  { left: 'calc(50% + 56px)', top: '34px', size: 10, tone: 'var(--primary)', delay: '155ms' },
  { left: 'calc(50% + 44px)', top: '66px', size: 8, tone: 'var(--doodle-periwinkle)', delay: '205ms' }
];

const PETAL_SPECS: readonly PetalSpec[] = [
  { x: '-62px', y: '-24px', rot: '-44deg', sway: '-14deg', tone: 'var(--doodle-pink)', delay: '60ms', scale: 0.95 },
  { x: '-38px', y: '-40px', rot: '-20deg', sway: '12deg', tone: 'var(--doodle-apricot)', delay: '100ms', scale: 0.85 },
  { x: '-8px', y: '-44px', rot: '8deg', sway: '-10deg', tone: 'var(--doodle-teal)', delay: '135ms', scale: 0.8 },
  { x: '32px', y: '-40px', rot: '26deg', sway: '14deg', tone: 'var(--doodle-pink)', delay: '80ms', scale: 0.95 },
  { x: '60px', y: '-20px', rot: '48deg', sway: '-12deg', tone: 'var(--primary)', delay: '115ms', scale: 0.9 },
  { x: '-52px', y: '24px', rot: '-118deg', sway: '12deg', tone: 'var(--primary)', delay: '150ms', scale: 0.82 },
  { x: '52px', y: '24px', rot: '116deg', sway: '-12deg', tone: 'var(--doodle-apricot)', delay: '165ms', scale: 0.82 }
];

export function SuccessEffect({ effect }: { effect: SuccessEffectId }) {
  return (
    <div className='success-emblem-stage' data-effect={effect} aria-hidden='true'>
      {effect === 'ripple-bloom' && (
        <span className='success-fx fx-ripple-bloom'>
          <span className='fx-ripple-ring' style={{ '--delay': '40ms' } as CSSProperties} />
          <span className='fx-ripple-ring is-outer' style={{ '--delay': '170ms' } as CSSProperties} />
          {RIPPLE_DOTS.map((dot, index) => (
            <span
              key={index}
              className='fx-ripple-dot'
              style={
                {
                  '--rx': dot.x,
                  '--ry': dot.y,
                  '--size': `${dot.size}px`,
                  '--tone': dot.tone,
                  '--delay': dot.delay
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}

      {effect === 'paper-plane' && (
        <span className='success-fx fx-paper-plane'>
          <span className='fx-soft-ring' />
          <svg className='fx-plane-trail' viewBox='0 0 240 104' fill='none'>
            <path
              className='fx-plane-trail-path'
              d='M24 82 Q 86 20 214 22'
              pathLength={1}
              stroke='currentColor'
              strokeWidth='1.75'
              strokeLinecap='round'
              strokeDasharray='0.06 0.05'
            />
          </svg>
          <svg className='fx-plane-craft' width='22' height='22' viewBox='0 0 24 24' fill='none'>
            <path
              d='M3 11.5L21 4L14.5 20.5L11.2 13.8L3 11.5Z'
              fill='var(--secondary)'
              stroke='var(--primary)'
              strokeWidth='1.7'
              strokeLinejoin='round'
            />
            <path d='M21 4L11.2 13.8' stroke='var(--primary)' strokeWidth='1.6' strokeLinecap='round' />
          </svg>
        </span>
      )}

      {effect === 'soft-confetti' && (
        <span className='success-fx fx-soft-confetti'>
          <span className='fx-soft-ring' />
          {CONFETTI_PIECES.map((piece, index) => (
            <span
              key={index}
              className={`fx-confetti-piece ${piece.kind}`}
              style={
                {
                  '--cx': piece.x,
                  '--cy': piece.y,
                  '--cr1': piece.r1,
                  '--cr2': piece.r2,
                  '--delay': piece.delay,
                  '--dur': piece.dur,
                  '--tone': piece.tone
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}

      {effect === 'envelope-seal' && (
        <span className='success-fx fx-envelope-seal'>
          <span className='fx-seal-halo' />
          {SEAL_FLOATS.map((item, index) => (
            <svg
              key={index}
              className='fx-seal-float'
              width={item.size}
              height={item.size}
              viewBox='0 0 16 16'
              fill='none'
              style={
                {
                  left: item.left,
                  top: item.top,
                  color: item.tone,
                  '--fx': item.x,
                  '--fy': item.y,
                  '--delay': item.delay
                } as CSSProperties
              }
            >
              {item.kind === 'heart' ? (
                <path
                  d='M8 13.7C4.1 10.7 2 8.6 2 5.9C2 4.1 3.4 2.7 5.2 2.7C6.3 2.7 7.3 3.3 8 4.2C8.7 3.3 9.7 2.7 10.8 2.7C12.6 2.7 14 4.1 14 5.9C14 8.6 11.9 10.7 8 13.7Z'
                  fill='currentColor'
                />
              ) : (
                <path
                  d='M8 1.5L9.5 6.5L14.5 8L9.5 9.5L8 14.5L6.5 9.5L1.5 8L6.5 6.5Z'
                  fill='currentColor'
                />
              )}
            </svg>
          ))}
        </span>
      )}

      {effect === 'starlight-arc' && (
        <span className='success-fx fx-starlight-arc'>
          {STARLIGHT_ARCS.map((star, index) => (
            <svg
              key={index}
              className='fx-starlight-star'
              width={star.size}
              height={star.size}
              viewBox='0 0 16 16'
              fill='none'
              style={
                {
                  left: star.left,
                  top: star.top,
                  color: star.tone,
                  '--delay': star.delay
                } as CSSProperties
              }
            >
              <path d='M8 1L9.7 6.3L15 8L9.7 9.7L8 15L6.3 9.7L1 8L6.3 6.3Z' fill='currentColor' />
            </svg>
          ))}
        </span>
      )}

      {effect === 'petal-drift' && (
        <span className='success-fx fx-petal-drift'>
          <span className='fx-soft-ring' />
          {PETAL_SPECS.map((petal, index) => (
            <svg
              key={index}
              className='fx-petal'
              width='12'
              height='16'
              viewBox='0 0 14 18'
              fill='none'
              style={
                {
                  color: petal.tone,
                  '--px': petal.x,
                  '--py': petal.y,
                  '--prot': petal.rot,
                  '--psway': petal.sway,
                  '--pscale': petal.scale,
                  '--delay': petal.delay
                } as CSSProperties
              }
            >
              <path d='M7 1C11 5.5 12 11.5 7 17C2 11.5 3 5.5 7 1Z' fill='currentColor' />
            </svg>
          ))}
        </span>
      )}

      <span className='success-badge'>
        <span className='success-icon'>
          <svg className='success-check-svg' width='28' height='28' viewBox='0 0 28 28' fill='none'>
            <path
              className='success-check-path'
              d='M7.5 14.5 12 19 20.5 9.5'
              pathLength={1}
              stroke='currentColor'
              strokeWidth='2.4'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </span>
      </span>
    </div>
  );
}
