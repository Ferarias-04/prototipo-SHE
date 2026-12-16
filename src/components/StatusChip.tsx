import {
  CheckCircle2,
  Clock,
  MinusCircle,
  PauseCircle,
  Stethoscope,
  WifiOff,
} from 'lucide-react';
import { AvailabilityStatus } from '../types';

interface StatusChipProps {
  status: AvailabilityStatus;
  size?: 'sm' | 'md';
}

const STATUS_STYLES: Record<
  AvailabilityStatus,
  {
    bg: string;
    text: string;
    border: string;
    Icon: typeof CheckCircle2;
  }
> = {
  Disponible: {
    bg: 'bg-[#E6F4EA]',
    text: 'text-[#137333]',
    border: 'border-[#CEEAD6]',
    Icon: CheckCircle2,
  },
  Ocupat: {
    bg: 'bg-[#FEF3E2]',
    text: 'text-[#B25900]',
    border: 'border-[#FDE2B8]',
    Icon: Clock,
  },
  'En pausa': {
    bg: 'bg-[#F1F5F9]',
    text: 'text-[#475569]',
    border: 'border-[#E2E8F0]',
    Icon: PauseCircle,
  },
  'En intervenció': {
    bg: 'bg-[#F3E8FF]',
    text: 'text-[#6B21A8]',
    border: 'border-[#E9D5FF]',
    Icon: Stethoscope,
  },
  'Fora de torn': {
    bg: 'bg-[#F8FAFC]',
    text: 'text-[#64748B]',
    border: 'border-[#CBD5E1]',
    Icon: MinusCircle,
  },
  'Sense senyal': {
    bg: 'bg-[#E2E8F0]',
    text: 'text-[#334155]',
    border: 'border-[#CBD5E1]',
    Icon: WifiOff,
  },
};

export function StatusChip({ status, size = 'sm' }: StatusChipProps) {
  const style = STATUS_STYLES[status];
  const Icon = style.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border font-medium whitespace-nowrap shrink-0 ${
        style.bg
      } ${style.text} ${style.border} ${
        size === 'md' ? 'px-3 py-1.5 text-[13px]' : 'px-2.5 py-1 text-[11px]'
      }`}
    >
      <Icon className={size === 'md' ? 'w-3.5 h-3.5 shrink-0' : 'w-3 h-3 shrink-0'} />
      <span>{status}</span>
    </span>
  );
}
