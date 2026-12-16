import { useEffect, useState } from 'react';
import { AlertOctagon, Check, Clock, X } from 'lucide-react';

interface PriorityAlertScreenProps {
  onClose: () => void;
}

export function PriorityAlertScreen({ onClose }: PriorityAlertScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [response, setResponse] = useState<'vinc' | 'no_puc' | 'expired' | null>(
    null
  );

  useEffect(() => {
    if (response !== null) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setResponse('expired');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [response]);

  return (
    <div className="flex-1 flex flex-col justify-between bg-[#B71C1C] text-white px-6 pt-8 pb-6">
      {/* Emergency Header */}
      <div className="flex flex-col items-center text-center mt-4">
        <div className="w-16 h-16 rounded-full bg-white/15 border border-white/30 flex items-center justify-center mb-5">
          <AlertOctagon className="w-9 h-9 text-white" strokeWidth={2.2} />
        </div>

        <p className="text-[13px] font-semibold tracking-wide text-white/85 mb-2">
          Emergència quirúrgica · Prioritat màxima
        </p>

        <h1 className="text-[24px] font-bold leading-snug text-balance">
          ALERTA – Quiròfan 4 – Es necessita Anestesista
        </h1>
      </div>

      {/* Countdown Box */}
      <div className="my-auto flex flex-col items-center text-center">
        {response === null ? (
          <div className="w-full bg-black/20 border border-white/20 rounded-3xl p-5 flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-2 text-white/90 text-[13px] font-medium">
              <Clock className="w-4 h-4" />
              <span>Temps de resposta</span>
            </div>
            <p className="text-[48px] font-bold font-mono-tabular leading-none my-1">
              {secondsLeft} s
            </p>
            <p className="text-[13px] text-white/90 font-medium">
              Si no respons, s&apos;avisarà el següent
            </p>
          </div>
        ) : (
          <div className="w-full bg-white text-[#0F172A] rounded-3xl p-5 flex flex-col items-center gap-3 shadow-lg">
            <p className="text-[17px] font-bold">
              {response === 'vinc'
                ? 'Confirmació enviada: Vinc'
                : response === 'no_puc'
                ? 'Has respost: No puc'
                : 'Temps esgotat (30 s)'}
            </p>
            <p className="text-[13px] text-[#475569] leading-relaxed">
              {response === 'vinc'
                ? 'El Quiròfan 4 sap que hi ets de camí.'
                : 'S’ha reenviat l’alerta automàticament al següent anestesista disponible.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] mt-1 rounded-full bg-[#46A38F] hover:bg-[#3A8E7C] text-white text-[14px] font-bold cursor-pointer"
            >
              Tornar a El meu estat
            </button>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {response === null ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setResponse('no_puc')}
            className="min-h-[60px] rounded-2xl bg-black/30 hover:bg-black/40 border border-white/25 text-white text-[17px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
            <span>No puc</span>
          </button>
          <button
            type="button"
            onClick={() => setResponse('vinc')}
            className="min-h-[60px] rounded-2xl bg-white hover:bg-[#F8FAFC] text-[#137333] text-[17px] font-bold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer"
          >
            <Check className="w-5 h-5" strokeWidth={2.5} />
            <span>Vinc</span>
          </button>
        </div>
      ) : (
        <div className="h-[60px]" />
      )}
    </div>
  );
}
