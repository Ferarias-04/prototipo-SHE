import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  MapPin,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  ROLES,
  ZONES,
  buildAlertRecommendations,
} from '../data/hospitalData';
import { AlertRecommendation, Role, StaffMember } from '../types';

interface AlertScreenProps {
  staff: StaffMember[];
  activeAlertZone: string | null;
  activeRecommendations: AlertRecommendation[];
  onActivateAlert: (zone: string, recs: AlertRecommendation[]) => void;
  onCancelAlert: () => void;
}

export function AlertScreen({
  staff,
  activeAlertZone,
  activeRecommendations,
  onActivateAlert,
  onCancelAlert,
}: AlertScreenProps) {
  const [selectedZone, setSelectedZone] = useState<string>('Quiròfan 4');
  const [selectedRoles, setSelectedRoles] = useState<Role[]>(['Anestesista']);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [localRecs, setLocalRecs] = useState<AlertRecommendation[]>(
    activeRecommendations
  );

  useEffect(() => {
    setLocalRecs(activeRecommendations);
  }, [activeRecommendations]);

  // Simulate candidates transitioning from "Avisat" -> "En camí"
  useEffect(() => {
    if (!activeAlertZone) return;
    const timer = window.setTimeout(() => {
      setLocalRecs((prev) =>
        prev.map((rec) =>
          rec.staff && rec.dispatchStatus === 'Avisat'
            ? { ...rec, dispatchStatus: 'En camí' }
            : rec
        )
      );
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [activeAlertZone]);

  const toggleRole = (role: Role) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleConfirm = () => {
    const recs = buildAlertRecommendations(selectedZone, selectedRoles, staff);
    setShowConfirmModal(false);
    onActivateAlert(selectedZone, recs);
  };

  return (
    <div className="relative flex-1 flex flex-col min-h-0 bg-[#F4F8F9]">
      {/* Top Bar (#46A38F) */}
      <header className="px-4 py-3 bg-[#46A38F] text-white shrink-0">
        <h1 className="text-[20px] font-bold text-white tracking-tight leading-tight">
          Activar alerta
        </h1>
        <p className="text-[12px] font-medium text-white/90">
          Assignació automàtica per proximitat i disponibilitat
        </p>
      </header>

      <div className="flex-1 overflow-y-auto mobile-scroll p-4 flex flex-col gap-4">
        {!activeAlertZone ? (
          <>
            {/* Zone Dropdown */}
            <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
              <label
                htmlFor="alert-zone"
                className="block text-[13px] font-semibold text-[#0F172A] mb-2"
              >
                Zona de l&apos;alerta
              </label>
              <select
                id="alert-zone"
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#B6D7DF]/25 text-[14px] font-medium text-[#0F172A] focus:outline-none focus:border-[#46A38F]"
              >
                {ZONES.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </section>

            {/* Roles Checkboxes */}
            <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
              <p className="text-[13px] font-semibold text-[#0F172A] mb-1">
                Rols necessaris
              </p>
              <p className="text-[12px] text-[#475569] mb-3">
                Selecciona un o més perfils professionals
              </p>

              <div className="flex flex-col gap-2">
                {ROLES.map((role) => {
                  const checked = selectedRoles.includes(role);
                  return (
                    <button
                      key={role}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleRole(role)}
                      className={`w-full min-h-[46px] px-3.5 rounded-xl border flex items-center justify-between transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#B6D7DF] border-[#46A38F] text-[#0D353F]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:bg-[#B6D7DF]/30'
                      }`}
                    >
                      <span
                        className={`text-[14px] ${
                          checked ? 'font-semibold' : 'font-medium'
                        }`}
                      >
                        {role}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                          checked
                            ? 'bg-[#46A38F] border-[#46A38F] text-white'
                            : 'bg-white border-[#94A3B8]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Red Activate Button (kept red solely for alerts) */}
            <button
              type="button"
              disabled={selectedRoles.length === 0}
              onClick={() => setShowConfirmModal(true)}
              className={`w-full min-h-[54px] rounded-full text-white text-[15px] font-bold flex items-center justify-center gap-2 shadow-sm transition-all ${
                selectedRoles.length === 0
                  ? 'bg-[#CBD5E1] text-[#475569] cursor-not-allowed'
                  : 'bg-[#C62828] hover:bg-[#B71C1C] active:scale-[0.99] cursor-pointer'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
              <span>Activar alerta</span>
            </button>
          </>
        ) : (
          /* Active Alert + Rule-based Recommendations */
          <div className="flex flex-col gap-4">
            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-4 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C62828] text-white flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[12px] font-bold text-[#991B1B]">
                  Alerta activa
                </p>
                <h2 className="text-[17px] font-bold text-[#7F1D1D]">
                  {activeAlertZone}
                </h2>
                <p className="text-[12px] text-[#991B1B] mt-0.5">
                  Candidats seleccionats segons disponibilitat i proximitat BLE.
                </p>
              </div>
            </div>

            <section className="flex flex-col gap-2.5">
              <h3 className="text-[13px] font-semibold text-[#1E293B] px-1">
                Recomanació per regles
              </h3>

              {localRecs.map((rec) => (
                <div
                  key={rec.role}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-4 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold text-[#0D353F] bg-[#B6D7DF] px-2.5 py-0.5 rounded-lg">
                      {rec.role}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg ${
                        rec.dispatchStatus === 'En camí'
                          ? 'bg-[#E6F4EA] text-[#137333]'
                          : rec.dispatchStatus === 'Avisat'
                          ? 'bg-[#FEF3E2] text-[#B25900]'
                          : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {rec.dispatchStatus}
                    </span>
                  </div>

                  {rec.staff ? (
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[15px] font-bold text-[#0F172A] truncate">
                          {rec.staff.name}
                        </p>
                        <p className="text-[12px] text-[#475569] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#46A38F] shrink-0" />
                          <span>{rec.staff.zone}</span>
                          <span>·</span>
                          <span>{rec.staff.status}</span>
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[11px] text-[#475569]">Estimat</p>
                        <p className="text-[15px] font-bold font-mono-tabular text-[#0F172A] inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#46A38F]" />
                          <span>{rec.estimatedMinutes} min</span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[13px] text-[#475569]">
                      Cap professional disponible d&apos;aquest rol ara mateix.
                    </p>
                  )}
                </div>
              ))}
            </section>

            <button
              type="button"
              onClick={onCancelAlert}
              className="w-full min-h-[48px] rounded-full border-2 border-[#C62828] text-[#C62828] hover:bg-[#FEF2F2] text-[14px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer mt-1"
            >
              <X className="w-4 h-4" />
              <span>Cancel·lar alerta</span>
            </button>
          </div>
        )}
      </div>

      {/* MD3 Confirmation Dialog inside Device Frame */}
      {showConfirmModal && (
        <div
          className="absolute inset-0 z-50 bg-black/45 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-alert-title"
        >
          <div className="w-full bg-white rounded-3xl p-5 shadow-xl flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FEE2E2] text-[#C62828] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2
                id="confirm-alert-title"
                className="text-[17px] font-bold text-[#0F172A]"
              >
                Confirmar alerta
              </h2>
            </div>

            <p className="text-[14px] text-[#334155] leading-relaxed">
              S&apos;enviarà una alerta prioritària a{' '}
              <strong className="text-[#0F172A]">{selectedZone}</strong> per als
              rols: <strong>{selectedRoles.join(', ')}</strong>.
            </p>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-[44px] px-4 rounded-full text-[14px] font-semibold text-[#334155] hover:bg-[#B6D7DF]/40 cursor-pointer"
              >
                Cancel·lar
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="min-h-[44px] px-5 rounded-full bg-[#C62828] hover:bg-[#B71C1C] text-white text-[14px] font-semibold cursor-pointer"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
