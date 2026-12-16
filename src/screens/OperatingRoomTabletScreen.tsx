import {
  ArrowLeft,
  BellRing,
  Check,
  Footprints,
  MapPin,
  Plus,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { OrTeamNotice } from '../types';

interface OperatingRoomTabletScreenProps {
  notices: OrTeamNotice[];
  onReplyNotice: (id: string, reply: 'vinc' | 'no_puc') => void;
  onSimulateNewNotice: () => void;
  onBack: () => void;
}

export function OperatingRoomTabletScreen({
  notices,
  onReplyNotice,
  onSimulateNewNotice,
  onBack,
}: OperatingRoomTabletScreenProps) {
  const pendingCount = notices.filter((n) => n.reply === 'pending').length;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F4F8F9]">
      {/* Tablet Top Bar (#46A38F) */}
      <header className="px-5 py-3 bg-[#46A38F] text-white flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[42px] px-3.5 rounded-full bg-[#B6D7DF] hover:bg-[#A3CBD5] text-[#0D353F] text-[13px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tornar</span>
          </button>

          <div className="min-w-0">
            <h1 className="text-[18px] font-bold text-white truncate leading-tight">
              Quiròfan 4 · Mode quiròfan
            </h1>
            <p className="text-[12px] font-medium text-white/90 truncate">
              Tauleta de paret · Infermera circulant
            </p>
          </div>
        </div>

        {/* Foot pedal indicator + Simulate new notice */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E6F4EA] border border-[#CEEAD6] text-[#137333] text-[12px] font-semibold whitespace-nowrap">
            <Footprints className="w-4 h-4 shrink-0" />
            <span>Polsador de peu connectat</span>
          </div>

          <button
            type="button"
            onClick={onSimulateNewNotice}
            className="min-h-[38px] px-3 rounded-xl bg-[#B6D7DF] hover:bg-[#A3CBD5] text-[#0D353F] text-[12px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nou avís</span>
          </button>
        </div>
      </header>

      {/* Landscape Tablet Body: Left Team Column + Right Incoming Notices */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-4 p-4 overflow-hidden">
        {/* Left Sidebar: Team inside Quiròfan 4 */}
        <aside className="col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 flex flex-col justify-between min-h-0 overflow-y-auto mobile-scroll">
          <div>
            <div className="flex items-center gap-2 text-[#46A38F] mb-3">
              <Users className="w-4 h-4" />
              <h2 className="text-[13px] font-bold text-[#0F172A]">
                Equip dins del Quiròfan 4
              </h2>
            </div>

            <div className="flex flex-col gap-2">
              {[
                { name: 'Dr. Joan Vidal', role: 'Cirurgià/ana' },
                { name: 'Dra. Elena Roca', role: 'Anestesista' },
                { name: 'Anna Prat', role: 'Infermer/a instrumentista' },
                { name: 'Marta Valls', role: 'Infermera circulant (Tu)' },
              ].map((member) => (
                <div
                  key={member.name}
                  className="px-3 py-2.5 rounded-xl bg-[#B6D7DF]/30 border border-[#B6D7DF]"
                >
                  <p className="text-[13px] font-semibold text-[#0F172A]">
                    {member.name}
                  </p>
                  <p className="text-[11px] text-[#334155] flex items-center gap-1 mt-0.5">
                    <Stethoscope className="w-3 h-3 text-[#6B21A8]" />
                    <span>{member.role}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#F1F5F9] text-[12px] text-[#475569]">
            <p className="font-semibold text-[#0F172A]">
              {pendingCount}{' '}
              {pendingCount === 1 ? 'avís pendent' : 'avisos pendents'}
            </p>
            <p className="text-[11px] text-[#475569] mt-0.5">
              Respon en nom de l&apos;equip sense interrompre la intervenció.
            </p>
          </div>
        </aside>

        {/* Right Main List: Notices for Inside Team */}
        <section className="col-span-8 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2.5 px-1 shrink-0">
            <h2 className="text-[14px] font-bold text-[#0F172A] flex items-center gap-2">
              <BellRing className="w-4 h-4 text-[#46A38F]" />
              <span>Avisos adreçats a l&apos;equip de dins</span>
            </h2>
            <span className="text-[12px] text-[#475569]">
              Total: {notices.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto mobile-scroll flex flex-col gap-3 pr-1">
            {notices.map((notice) => {
              const isPending = notice.reply === 'pending';
              return (
                <div
                  key={notice.id}
                  className={`rounded-2xl border p-4 flex items-center justify-between gap-4 transition-colors ${
                    isPending
                      ? 'bg-white border-[#CBD5E1] shadow-sm'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-85'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[14px] font-bold text-[#0F172A]">
                        Per a: {notice.targetName}
                      </span>
                      <span className="text-[12px] text-[#475569]">
                        ({notice.targetRole})
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                          notice.reason === 'Urgent'
                            ? 'bg-[#FEE2E2] text-[#C62828]'
                            : notice.reason === 'Consulta'
                            ? 'bg-[#FEF3E2] text-[#B25900]'
                            : 'bg-[#B6D7DF] text-[#0D353F]'
                        }`}
                      >
                        {notice.reason}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[12px] text-[#475569] mt-1.5">
                      <span>De: {notice.senderName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#0F172A]">
                        <MapPin className="w-3 h-3 text-[#46A38F]" />
                        {notice.fromZone}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular text-[#475569]">
                        {notice.time}
                      </span>
                    </div>
                  </div>

                  {/* Response Buttons on Behalf of Team */}
                  {isPending ? (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onReplyNotice(notice.id, 'no_puc')}
                        className="min-h-[46px] px-4 rounded-xl bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#1E293B] text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                        <span>No puc</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onReplyNotice(notice.id, 'vinc')}
                        className="min-h-[46px] px-4 rounded-xl bg-[#1B873F] hover:bg-[#137333] text-white text-[13px] font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        <span>Vinc</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`px-3.5 py-2 rounded-xl text-[12px] font-bold shrink-0 inline-flex items-center gap-1.5 ${
                        notice.reply === 'vinc'
                          ? 'bg-[#E6F4EA] text-[#137333]'
                          : 'bg-[#E2E8F0] text-[#475569]'
                      }`}
                    >
                      {notice.reply === 'vinc' ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Respost: Vinc</span>
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4" />
                          <span>Respost: No puc</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
