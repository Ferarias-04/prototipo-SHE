import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  CheckCheck,
  Clock,
  MapPin,
  RefreshCw,
  Send,
  XCircle,
} from 'lucide-react';
import { AlertReason, StaffMember } from '../types';
import { StatusChip } from '../components/StatusChip';

interface StaffDetailScreenProps {
  person: StaffMember;
  onBack: () => void;
  onResendToAnother: () => void;
}

type DeliveryStage = 'idle' | 'sent' | 'read' | 'accepted' | 'no_response';

const REASONS: AlertReason[] = ['Urgent', 'Consulta', 'Relleu'];

export function StaffDetailScreen({
  person,
  onBack,
  onResendToAnother,
}: StaffDetailScreenProps) {
  const [selectedReason, setSelectedReason] = useState<AlertReason | null>(null);
  const [stage, setStage] = useState<DeliveryStage>('idle');
  const [secondsLeft, setSecondsLeft] = useState(60);

  const willAutoAccept = person.status === 'Disponible';

  useEffect(() => {
    if (stage !== 'sent' && stage !== 'read') return;

    const countdownInterval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setStage('no_response');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    let readTimer: number | undefined;
    let acceptTimer: number | undefined;

    if (
      stage === 'sent' &&
      person.status !== 'Sense senyal' &&
      person.status !== 'Fora de torn'
    ) {
      readTimer = window.setTimeout(() => {
        setStage('read');
      }, 1400);
    }

    if (stage === 'read' && willAutoAccept) {
      acceptTimer = window.setTimeout(() => {
        setStage('accepted');
      }, 2200);
    }

    return () => {
      window.clearInterval(countdownInterval);
      if (readTimer) window.clearTimeout(readTimer);
      if (acceptTimer) window.clearTimeout(acceptTimer);
    };
  }, [stage, person.status, willAutoAccept]);

  const handleSendNotice = () => {
    setSecondsLeft(60);
    setStage('sent');
  };

  const handleSimulateTimeout = () => {
    setSecondsLeft(0);
    setStage('no_response');
  };

  const handleReset = () => {
    setStage('idle');
    setSecondsLeft(60);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F4F8F9]">
      {/* Top Bar (#46A38F) */}
      <header className="h-14 px-2 bg-[#46A38F] text-white flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Tornar a Cerca"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white hover:bg-[#3A8E7C] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[17px] font-bold text-white truncate">
          Fitxa del professional
        </h1>
      </header>

      <div className="flex-1 overflow-y-auto mobile-scroll p-4 flex flex-col gap-4">
        {/* Profile Card */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[#B6D7DF] text-[#0D353F] flex items-center justify-center text-[18px] font-bold shrink-0">
              {person.initials}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-[18px] font-bold text-[#0F172A] leading-snug">
                {person.name}
              </h2>
              <p className="text-[13px] font-medium text-[#475569] mt-0.5">
                {person.role}
              </p>
              <div className="mt-2.5">
                <StatusChip status={person.status} size="md" />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] grid grid-cols-2 gap-3 text-[13px]">
            <div>
              <p className="text-[11px] font-medium text-[#475569]">
                Zona actual
              </p>
              <p className="font-semibold text-[#0F172A] mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#46A38F] shrink-0" />
                <span>{person.zone}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#475569]">
                Darrera detecció BLE
              </p>
              <p className="font-medium text-[#334155] mt-0.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#475569] shrink-0" />
                <span>{person.lastSeenText}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Reason & Send Section */}
        {stage === 'idle' ? (
          <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4 flex flex-col gap-4">
            <div>
              <p className="text-[14px] font-semibold text-[#0F172A]">
                Motiu de l&apos;avís (opcional)
              </p>
              <p className="text-[12px] text-[#475569] mt-0.5">
                Ajuda el company a prioritzar la resposta sense megafonia.
              </p>
              <div className="grid grid-cols-3 gap-2 mt-3">
                {REASONS.map((reason) => {
                  const active = selectedReason === reason;
                  return (
                    <button
                      key={reason}
                      type="button"
                      onClick={() =>
                        setSelectedReason(active ? null : reason)
                      }
                      className={`min-h-[44px] rounded-xl border text-[13px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#B6D7DF] border-[#46A38F] text-[#0D353F] font-bold'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] font-medium hover:bg-[#B6D7DF]/30'
                      }`}
                    >
                      {reason}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendNotice}
              className="w-full min-h-[52px] rounded-full bg-[#46A38F] hover:bg-[#3A8E7C] active:scale-[0.99] text-white text-[15px] font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              <span>Enviar avís</span>
            </button>
          </section>
        ) : (
          /* Delivery Status Tracker */
          <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-semibold text-[#0F172A]">
                Estat de l&apos;avís
              </h3>
              {selectedReason && (
                <span className="text-[12px] font-semibold text-[#0D353F] bg-[#B6D7DF]/60 px-2.5 py-0.5 rounded-lg">
                  Motiu: {selectedReason}
                </span>
              )}
            </div>

            {/* Step-by-step progress */}
            <div className="flex flex-col gap-3">
              {/* Step 1: Enviat */}
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#B6D7DF] text-[#0D353F] flex items-center justify-center shrink-0">
                  <Send className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-[#0F172A]">
                    Enviat
                  </p>
                  <p className="text-[11px] text-[#475569]">
                    Notificació tramesa a l&apos;etiqueta {person.bleTagId}
                  </p>
                </div>
                <Check className="w-4 h-4 text-[#1E5E51]" />
              </div>

              {/* Step 2: Llegit */}
              <div
                className={`flex items-center gap-3 transition-opacity ${
                  stage === 'sent' ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    stage === 'sent'
                      ? 'bg-[#F1F5F9] text-[#64748B]'
                      : 'bg-[#B6D7DF] text-[#0D353F]'
                  }`}
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-[#0F172A]">
                    Llegit
                  </p>
                  <p className="text-[11px] text-[#475569]">
                    {stage === 'sent'
                      ? 'Esperant confirmació de recepció...'
                      : 'Visualitzat al dispositiu'}
                  </p>
                </div>
                {stage !== 'sent' && <Check className="w-4 h-4 text-[#1E5E51]" />}
              </div>

              {/* Step 3: Resposta or Sense resposta */}
              {stage === 'accepted' && (
                <div className="flex items-center gap-3 bg-[#E6F4EA] border border-[#CEEAD6] rounded-xl p-3">
                  <div className="w-8 h-8 rounded-full bg-[#137333] text-white flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-[#137333]">
                      Resposta: Vinc
                    </p>
                    <p className="text-[12px] text-[#1E4620]">
                      {person.name} es dirigeix cap a la teva zona.
                    </p>
                  </div>
                </div>
              )}

              {stage === 'no_response' && (
                <div className="flex flex-col gap-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#C62828] text-white flex items-center justify-center shrink-0">
                      <XCircle className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[14px] font-bold text-[#991B1B]">
                        Sense resposta
                      </p>
                      <p className="text-[12px] text-[#7F1D1D]">
                        Han passat 60 s sense confirmació.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onResendToAnother}
                    className="w-full min-h-[46px] rounded-full bg-[#46A38F] hover:bg-[#3A8E7C] text-white text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Reenviar a un altre</span>
                  </button>
                </div>
              )}
            </div>

            {/* Waiting Timer + Demo Shortcut */}
            {(stage === 'sent' || stage === 'read') && (
              <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                <span className="text-[12px] text-[#334155] font-mono-tabular">
                  Temps límit: {secondsLeft} s
                </span>
                <button
                  type="button"
                  onClick={handleSimulateTimeout}
                  className="text-[12px] font-semibold text-[#1E5E51] hover:underline px-2 py-1.5 cursor-pointer"
                >
                  Simular 60 s sense resposta
                </button>
              </div>
            )}

            {(stage === 'accepted' || stage === 'no_response') && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full min-h-[44px] rounded-full border border-[#CBD5E1] bg-[#B6D7DF]/35 hover:bg-[#B6D7DF]/60 text-[#0D353F] text-[13px] font-semibold cursor-pointer"
              >
                Enviar un altre avís
              </button>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
