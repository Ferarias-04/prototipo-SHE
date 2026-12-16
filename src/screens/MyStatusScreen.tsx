import {
  AlertOctagon,
  BellRing,
  CheckCircle2,
  Clock,
  LogOut,
  MapPin,
  PauseCircle,
} from 'lucide-react';
import { CURRENT_USER } from '../data/hospitalData';
import { MySelectableStatus, StatusHistoryItem } from '../types';
import { StatusChip } from '../components/StatusChip';

interface MyStatusScreenProps {
  currentStatus: MySelectableStatus;
  currentZone: string;
  history: StatusHistoryItem[];
  onChangeStatus: (status: MySelectableStatus) => void;
  onSimulateIncomingNotice: () => void;
  onSimulatePriorityAlert: () => void;
  onLogout: () => void;
}

const STATUS_BUTTONS: Array<{
  status: MySelectableStatus;
  description: string;
  Icon: typeof CheckCircle2;
  activeClass: string;
  iconBg: string;
}> = [
  {
    status: 'Disponible',
    description: 'Pots rebre avisos i alertes',
    Icon: CheckCircle2,
    activeClass: 'bg-[#E6F4EA] border-[#137333] text-[#137333]',
    iconBg: 'bg-[#137333] text-white',
  },
  {
    status: 'Ocupat',
    description: 'En tasca clínica; només urgències',
    Icon: Clock,
    activeClass: 'bg-[#FEF3E2] border-[#B25900] text-[#B25900]',
    iconBg: 'bg-[#B25900] text-white',
  },
  {
    status: 'En pausa',
    description: 'Descans o fora d’activitat activa',
    Icon: PauseCircle,
    activeClass: 'bg-[#F1F5F9] border-[#475569] text-[#334155]',
    iconBg: 'bg-[#475569] text-white',
  },
];

export function MyStatusScreen({
  currentStatus,
  currentZone,
  history,
  onChangeStatus,
  onSimulateIncomingNotice,
  onSimulatePriorityAlert,
  onLogout,
}: MyStatusScreenProps) {
  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F4F8F9]">
      {/* Top Bar (#46A38F) */}
      <header className="px-4 py-3 bg-[#46A38F] text-white flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-[20px] font-bold text-white tracking-tight leading-tight">
            El meu estat
          </h1>
          <p className="text-[12px] font-medium text-white/90">
            {CURRENT_USER.name} · {CURRENT_USER.role}
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          aria-label="Tancar sessió"
          title="Tancar sessió"
          className="min-h-[40px] px-3 rounded-full bg-[#B6D7DF] hover:bg-[#A3CBD5] text-[12px] font-semibold text-[#0D353F] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sortir</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto mobile-scroll p-4 flex flex-col gap-4">
        {/* Current Status & Zone Summary */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium text-[#475569]">
                Estat actual
              </p>
              <div className="mt-1.5">
                <StatusChip status={currentStatus} size="md" />
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium text-[#475569]">
                Zona detectada
              </p>
              <p className="text-[14px] font-semibold text-[#0F172A] mt-1.5 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#46A38F]" />
                <span>{currentZone}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Status Selector Buttons */}
        <section className="flex flex-col gap-2">
          <h2 className="text-[13px] font-semibold text-[#1E293B] px-1">
            Canviar disponibilitat
          </h2>
          <div className="flex flex-col gap-2">
            {STATUS_BUTTONS.map(
              ({ status, description, Icon, activeClass, iconBg }) => {
                const isSelected = currentStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onChangeStatus(status)}
                    className={`w-full min-h-[58px] rounded-2xl border px-4 py-3 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? `${activeClass} border-2`
                        : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:bg-[#B6D7DF]/20'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? iconBg
                          : 'bg-[#B6D7DF]/50 text-[#0D353F]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-bold leading-tight">
                        {status}
                      </p>
                      <p
                        className={`text-[12px] mt-0.5 ${
                          isSelected ? 'opacity-90' : 'text-[#475569]'
                        }`}
                      >
                        {description}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="text-[11px] font-bold shrink-0">
                        Actiu
                      </span>
                    )}
                  </button>
                );
              }
            )}
          </div>
        </section>

        {/* Demo Triggers for Testing Screens 4 & 7 */}
        <section className="bg-[#B6D7DF]/30 rounded-2xl border border-[#B6D7DF] p-4 flex flex-col gap-2.5">
          <h2 className="text-[13px] font-semibold text-[#0D353F]">
            Simulació de recepció (Demo)
          </h2>
          <button
            type="button"
            onClick={onSimulateIncomingNotice}
            className="w-full min-h-[46px] rounded-xl bg-[#46A38F] hover:bg-[#3A8E7C] text-white text-[13px] font-bold px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <BellRing className="w-4 h-4" />
            <span>Simular avís rebut</span>
          </button>
          <button
            type="button"
            onClick={onSimulatePriorityAlert}
            className="w-full min-h-[46px] rounded-xl bg-[#FEE2E2] hover:bg-[#FECACA] text-[#B71C1C] border border-[#FECACA] text-[13px] font-semibold px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <AlertOctagon className="w-4 h-4" />
            <span>Simular alerta prioritària</span>
          </button>
        </section>

        {/* History List */}
        <section className="flex flex-col gap-2 pb-2">
          <h2 className="text-[13px] font-semibold text-[#1E293B] px-1">
            Historial dels darrers canvis
          </h2>
          <div className="bg-white rounded-2xl border border-[#E2E8F0] divide-y divide-[#F1F5F9]">
            {history.map((item) => (
              <div
                key={item.id}
                className="px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono-tabular text-[12px] font-semibold text-[#334155] shrink-0">
                    {item.time}
                  </span>
                  <span className="text-[13px] text-[#0F172A] truncate">
                    {item.zone}
                  </span>
                </div>
                <StatusChip status={item.status} size="sm" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
