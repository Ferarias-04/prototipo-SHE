import { useState } from 'react';
import {
  ArrowLeft,
  BellRing,
  Check,
  MapPin,
  Server,
  User,
  X,
} from 'lucide-react';

interface IncomingNoticeScreenProps {
  onRespond: (reply: 'vinc' | 'no_puc') => void;
  onBack: () => void;
}

export function IncomingNoticeScreen({
  onRespond,
  onBack,
}: IncomingNoticeScreenProps) {
  const [decision, setDecision] = useState<'vinc' | 'no_puc' | null>(null);

  const handleDecision = (reply: 'vinc' | 'no_puc') => {
    setDecision(reply);
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-[#F4F8F9]">
      {/* Top Bar (#46A38F) */}
      <header className="px-2 py-2 bg-[#46A38F] text-white flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Tornar"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white hover:bg-[#3A8E7C] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0D353F] bg-[#B6D7DF] px-2.5 py-1 rounded-full mr-2">
          <Server className="w-3 h-3 text-[#1E5E51]" />
          <span>Connectat al servidor local</span>
        </div>
      </header>

      {/* Incoming Notice Card */}
      <div className="my-auto px-4 flex flex-col gap-4">
        <div className="bg-white rounded-3xl border border-[#CBD5E1] shadow-sm p-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#46A38F] text-white flex items-center justify-center shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#1E5E51]">
                Avís rebut
              </p>
              <h1 className="text-[18px] font-bold text-[#0F172A] leading-tight">
                Sol·licitud d&apos;assistència
              </h1>
            </div>
          </div>

          <div className="bg-[#B6D7DF]/35 rounded-2xl border border-[#B6D7DF] p-4 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-[#0D353F] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-[#334155]">Qui t&apos;avisa</p>
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  Dra. Carla Puig · Cirurgiana
                </p>
              </div>
            </div>

            <div className="h-px bg-[#B6D7DF]" />

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#1E5E51] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-[#334155]">Des d&apos;on</p>
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  Quiròfan 2
                </p>
              </div>
            </div>

            <div className="h-px bg-[#B6D7DF]" />

            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#334155]">Motiu</span>
              <span className="text-[13px] font-semibold text-[#B25900] bg-[#FEF3E2] border border-[#FDE2B8] px-2.5 py-0.5 rounded-lg">
                Consulta
              </span>
            </div>
          </div>

          {decision === null ? (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleDecision('no_puc')}
                className="min-h-[56px] rounded-2xl bg-[#E2E8F0] hover:bg-[#CBD5E1] active:scale-[0.98] text-[#1E293B] text-[16px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
                <span>No puc</span>
              </button>
              <button
                type="button"
                onClick={() => handleDecision('vinc')}
                className="min-h-[56px] rounded-2xl bg-[#1B873F] hover:bg-[#137333] active:scale-[0.98] text-white text-[16px] font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Check className="w-5 h-5" />
                <span>Vinc</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 pt-1">
              <div
                className={`rounded-2xl p-3.5 text-center border ${
                  decision === 'vinc'
                    ? 'bg-[#E6F4EA] border-[#CEEAD6] text-[#137333]'
                    : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
                }`}
              >
                <p className="text-[14px] font-bold">
                  {decision === 'vinc'
                    ? 'Has respost: Vinc'
                    : 'Has respost: No puc'}
                </p>
                <p className="text-[12px] mt-0.5 opacity-90">
                  {decision === 'vinc'
                    ? 'La Dra. Carla Puig ha rebut la confirmació.'
                    : 'El sistema buscarà un altre company disponible.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRespond(decision)}
                className="w-full min-h-[48px] rounded-full bg-[#46A38F] hover:bg-[#3A8E7C] text-white text-[14px] font-bold cursor-pointer"
              >
                Tornar a l&apos;aplicació
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Connection Footer */}
      <div className="text-center pb-4 px-4">
        <p className="text-[11px] text-[#475569]">
          Xarxa interna Hospital Mar i Muntanya · BLE + Wi-Fi local
        </p>
      </div>
    </div>
  );
}
