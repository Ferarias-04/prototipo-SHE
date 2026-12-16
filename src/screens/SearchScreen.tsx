import { useMemo, useState } from 'react';
import { ChevronRight, MapPin, Search, X } from 'lucide-react';
import { ROLES } from '../data/hospitalData';
import { Role, StaffMember } from '../types';
import { StatusChip } from '../components/StatusChip';

interface SearchScreenProps {
  staff: StaffMember[];
  onSelectStaff: (member: StaffMember) => void;
  initialFilterOnlyAvailable?: boolean;
}

export function SearchScreen({
  staff,
  onSelectStaff,
  initialFilterOnlyAvailable = false,
}: SearchScreenProps) {
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role | 'Tots'>('Tots');
  const [onlyAvailable, setOnlyAvailable] = useState(initialFilterOnlyAvailable);

  const filteredStaff = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return staff.filter((person) => {
      if (selectedRole !== 'Tots' && person.role !== selectedRole) {
        return false;
      }
      if (onlyAvailable && person.status !== 'Disponible') {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        person.name.toLowerCase().includes(normalizedQuery) ||
        person.role.toLowerCase().includes(normalizedQuery) ||
        person.zone.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [staff, query, selectedRole, onlyAvailable]);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F4F8F9]">
      {/* Top App Bar (#46A38F) */}
      <header className="px-4 pt-3 pb-3 bg-[#46A38F] text-white shrink-0">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h1 className="text-[20px] font-bold text-white tracking-tight leading-tight">
              Cerca de personal
            </h1>
            <p className="text-[12px] font-medium text-white/90">
              Hospital Mar i Muntanya · Bloc Quirúrgic
            </p>
          </div>
          {onlyAvailable && (
            <button
              type="button"
              onClick={() => setOnlyAvailable(false)}
              className="text-[11px] font-semibold text-[#0D353F] bg-[#B6D7DF] px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Només disponibles ×
            </button>
          )}
        </div>

        {/* Search Field */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#1E5E51] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca per nom o rol..."
            aria-label="Cerca per nom o rol"
            className="w-full h-11 pl-10 pr-9 rounded-full bg-white border border-transparent text-[14px] text-[#0F172A] placeholder:text-[#475569] focus:border-[#0D353F] focus:outline-none transition-colors shadow-xs"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Esborrar cerca"
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#475569] hover:text-[#0F172A] absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Role Filter Chips Row */}
      <div className="px-4 py-2.5 bg-white border-b border-[#E2E8F0] shrink-0">
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Filtres per rol"
        >
          {(['Tots', ...ROLES] as const).map((role) => {
            const active = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRole(role)}
                className={`min-h-[34px] px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B6D7DF] text-[#0D353F] border-[#46A38F] font-semibold'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-[#B6D7DF]/30'
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>
      </div>

      {/* Staff List */}
      <div className="flex-1 overflow-y-auto mobile-scroll px-4 py-3">
        <div className="flex items-center justify-between text-[12px] text-[#475569] mb-2 px-1">
          <span>
            {filteredStaff.length}{' '}
            {filteredStaff.length === 1 ? 'professional' : 'professionals'}
          </span>
          {!onlyAvailable && (
            <button
              type="button"
              onClick={() => setOnlyAvailable(true)}
              className="text-[#1E5E51] font-semibold hover:underline cursor-pointer"
            >
              Filtrar disponibles
            </button>
          )}
        </div>

        {filteredStaff.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 text-center mt-4">
            <p className="text-[14px] font-medium text-[#0F172A]">
              Cap professional trobat
            </p>
            <p className="text-[12px] text-[#475569] mt-1">
              Prova amb un altre nom o canvia el filtre de rol.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedRole('Tots');
                setOnlyAvailable(false);
              }}
              className="mt-3 px-4 py-2 rounded-full bg-[#B6D7DF] text-[#0D353F] text-[12px] font-semibold cursor-pointer"
            >
              Restablir filtres
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filteredStaff.map((person) => (
              <button
                key={person.id}
                type="button"
                onClick={() => onSelectStaff(person)}
                className="w-full min-h-[76px] bg-white hover:bg-[#B6D7DF]/20 active:bg-[#B6D7DF]/35 rounded-2xl border border-[#E2E8F0] px-3.5 py-3 flex items-center gap-3 text-left transition-colors cursor-pointer"
              >
                {/* Initials Avatar */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 ${
                    person.status === 'Fora de torn' ||
                    person.status === 'Sense senyal'
                      ? 'bg-[#F1F5F9] text-[#64748B]'
                      : 'bg-[#B6D7DF] text-[#0D353F]'
                  }`}
                >
                  {person.initials}
                </div>

                {/* Info (No truncation on role or zone — wraps cleanly onto 2 lines if needed) */}
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold text-[#0F172A] leading-snug">
                    {person.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[12px] text-[#475569] mt-0.5 leading-snug">
                    <span>{person.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#0F172A]">
                      <MapPin className="w-3 h-3 text-[#46A38F] shrink-0" />
                      <span>{person.zone}</span>
                    </span>
                  </div>
                  <div className="mt-2">
                    <StatusChip status={person.status} size="sm" />
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
