import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { IconMoodPlus } from '@tabler/icons-react';
import { Popover, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import { reactionIcons } from '../reaction-icons';
import {
  REACTION_CODES,
  reactionLabels,
  reactionTotal,
  topReactions,
  type ReactionCode,
  type ReactionSummary
} from '../reactions';

type Props = {
  summary: ReactionSummary;
  onReact: (code: ReactionCode) => void;
};

const OPEN_DELAY = 180;
const CLOSE_DELAY = 260;

export function ReactionPicker({ summary, onReact }: Props) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number>(undefined);
  const byHover = useRef(false);
  const total = reactionTotal(summary);
  const top = topReactions(summary, 5);
  const breakdown = REACTION_CODES.filter((code) => summary.counts[code] > 0);
  const mine = summary.mine;

  const schedule = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      byHover.current = next;
      setOpen(next);
    }, delay);
  };
  const hover = (next: boolean) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') schedule(next, next ? OPEN_DELAY : CLOSE_DELAY);
  };
  const choose = (code: ReactionCode) => {
    window.clearTimeout(timer.current);
    setOpen(false);
    onReact(code);
  };
  const moveFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button')];
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    buttons[(index + step + buttons.length) % buttons.length]?.focus();
    event.preventDefault();
  };

  const breakdownLabel = breakdown.map((code) => `${reactionLabels[code]}: ${summary.counts[code]}`).join(', ');

  return (
    <div className='reaction-picker'>
      <Popover
        open={open}
        onOpenChange={(next) => {
          window.clearTimeout(timer.current);
          byHover.current = false;
          setOpen(next);
        }}
      >
        <PopoverTrigger asChild>
          <button
            type='button'
            className='reaction-trigger'
            data-active={mine || undefined}
            data-empty={total === 0 || undefined}
            aria-haspopup='dialog'
            aria-label={`${mine ? `Cảm xúc của bạn: ${reactionLabels[mine]}. Đổi cảm xúc` : 'Thả cảm xúc'}${
              total ? `. ${total} cảm xúc: ${breakdownLabel}` : ''
            }`}
            title={
              total > 0
                ? `${mine ? `Cảm xúc của bạn: ${reactionLabels[mine]}\n` : ''}${total} cảm xúc (${breakdownLabel})`
                : 'Thả cảm xúc'
            }
            onPointerEnter={hover(true)}
            onPointerLeave={hover(false)}
            onClick={(event) => {
              event.preventDefault();
              window.clearTimeout(timer.current);
              if (open && byHover.current) byHover.current = false;
              else setOpen(!open);
            }}
          >
            {total > 0 ? (
              <>
                <span className='reaction-stack' aria-hidden='true'>
                  {top.map((code) => (
                    <img key={code} src={reactionIcons[code]} alt='' width={18} height={18} />
                  ))}
                </span>
                <span className='reaction-count' key={total} aria-hidden='true'>
                  {total}
                </span>
              </>
            ) : (
              <span className='reaction-trigger-icon'>
                <IconMoodPlus aria-hidden='true' width={20} height={20} />
              </span>
            )}
          </button>
        </PopoverTrigger>
        <PopoverContent
          side='top'
          align='start'
          sideOffset={8}
          collisionPadding={8}
          className='reaction-popover'
          aria-label='Chọn cảm xúc'
          onClick={(event) => event.stopPropagation()}
          onPointerEnter={hover(true)}
          onPointerLeave={hover(false)}
          onKeyDown={moveFocus}
          onOpenAutoFocus={(event) => {
            if (byHover.current) event.preventDefault();
          }}
        >
          {REACTION_CODES.map((code, index) => (
            <button
              key={code}
              style={{ '--i': index } as CSSProperties}
              type='button'
              className='reaction-option'
              aria-label={reactionLabels[code]}
              aria-pressed={mine === code}
              title={
                summary.counts[code]
                  ? `${reactionLabels[code]} (${summary.counts[code]})`
                  : reactionLabels[code]
              }
              onClick={() => choose(code)}
            >
              <img src={reactionIcons[code]} alt='' width={32} height={32} />
            </button>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}
