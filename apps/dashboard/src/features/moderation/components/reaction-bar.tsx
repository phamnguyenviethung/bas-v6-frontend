import { reactionIcons } from '../reaction-icons';
import { REACTION_CODES, reactionLabels, type ReactionCode, type ReactionSummary } from '../reactions';

type Props = {
  summary: ReactionSummary;
  onReact?: (code: ReactionCode) => void;
  disabled?: boolean;
};

export function ReactionBar({ summary, onReact, disabled }: Props) {
  const codes = onReact ? REACTION_CODES : REACTION_CODES.filter((code) => summary.counts[code] > 0);
  if (!codes.length) return null;
  return (
    <ul className='reaction-bar' aria-label='Cảm xúc'>
      {codes.map((code) => {
        const count = summary.counts[code];
        const label = `${reactionLabels[code]}: ${count}`;
        const content = (
          <>
            <img src={reactionIcons[code]} alt='' width={20} height={20} />
            <span>{count}</span>
          </>
        );
        return (
          <li key={code}>
            {onReact ? (
              <button
                type='button'
                className='reaction-chip'
                aria-label={label}
                aria-pressed={summary.mine === code}
                title={reactionLabels[code]}
                disabled={disabled}
                onClick={() => onReact(code)}
              >
                {content}
              </button>
            ) : (
              <span
                className='reaction-chip'
                role='img'
                aria-label={label}
                data-active={summary.mine === code || undefined}
              >
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
