import { getIntentColor } from '@/utils/colors';

interface Props {
  label: string;
  size?: 'sm' | 'md';
}

export default function LabelChip({ label, size = 'sm' }: Props) {
  const color = getIntentColor(label);
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm';
  return (
    <span
      className={`chip font-medium ${padding}`}
      style={{
        backgroundColor: `${color}20`,
        color: color,
        border: `1px solid ${color}40`,
      }}
    >
      {label}
    </span>
  );
}
