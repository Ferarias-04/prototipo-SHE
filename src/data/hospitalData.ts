import {
  AlertRecommendation,
  OrTeamNotice,
  Role,
  StaffMember,
  StatusHistoryItem,
} from '../types';

export const ROLES: Role[] = [
  'Anestesista',
  'Cirurgià/ana',
  'Infermer/a',
  'Zelador/a',
  'Tècnic/a',
];

export const ZONES: string[] = [
  'Quiròfan 1',
  'Quiròfan 2',
  'Quiròfan 3',
  'Quiròfan 4',
  'Quiròfan 5',
  'Quiròfan 6',
  'Quiròfan 7',
  'Quiròfan 8',
  'Quiròfan 9',
  'Quiròfan 10',
  'Quiròfan 11',
  'Quiròfan 12',
  'URPA',
  'Preanestèsia',
  'Magatzem estèril',
  'Zona de descans',
  'Passadís',
];

export const CURRENT_USER = {
  id: 'me-01',
  name: 'Dr. Marc Ribas',
  role: 'Anestesista' as Role,
  zone: 'Preanestèsia',
  bleTagId: 'BLE-MM-042',
};

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'st-01',
    name: 'Dra. Marta Soler',
    role: 'Anestesista',
    zone: 'Preanestèsia',
    status: 'Disponible',
    lastSeenText: 'Vist fa 20 s',
    bleTagId: 'BLE-MM-104',
    initials: 'MS',
  },
  {
    id: 'st-02',
    name: 'Dr. Joan Vidal',
    role: 'Cirurgià/ana',
    zone: 'Quiròfan 4',
    status: 'En intervenció',
    lastSeenText: 'Vist fa 8 s',
    bleTagId: 'BLE-MM-019',
    initials: 'JV',
  },
  {
    id: 'st-03',
    name: 'Núria Camps',
    role: 'Infermer/a',
    zone: 'URPA',
    status: 'Disponible',
    lastSeenText: 'Vist fa 12 s',
    bleTagId: 'BLE-MM-211',
    initials: 'NC',
  },
  {
    id: 'st-04',
    name: 'Pau Ferrer',
    role: 'Zelador/a',
    zone: 'Passadís',
    status: 'Disponible',
    lastSeenText: 'Vist fa 5 s',
    bleTagId: 'BLE-MM-308',
    initials: 'PF',
  },
  {
    id: 'st-05',
    name: 'Laia Martí',
    role: 'Tècnic/a',
    zone: 'Magatzem estèril',
    status: 'Ocupat',
    lastSeenText: 'Vist fa 35 s',
    bleTagId: 'BLE-MM-412',
    initials: 'LM',
  },
  {
    id: 'st-06',
    name: 'Dr. Oriol Serra',
    role: 'Anestesista',
    zone: 'Zona de descans',
    status: 'En pausa',
    lastSeenText: 'Vist fa 48 s',
    bleTagId: 'BLE-MM-117',
    initials: 'OS',
  },
  {
    id: 'st-07',
    name: 'Dra. Carla Puig',
    role: 'Cirurgià/ana',
    zone: 'Quiròfan 2',
    status: 'Disponible',
    lastSeenText: 'Vist fa 16 s',
    bleTagId: 'BLE-MM-025',
    initials: 'CP',
  },
  {
    id: 'st-08',
    name: 'Jordi Mas',
    role: 'Infermer/a',
    zone: 'Quiròfan 7',
    status: 'Ocupat',
    lastSeenText: 'Vist fa 24 s',
    bleTagId: 'BLE-MM-230',
    initials: 'JM',
  },
  {
    id: 'st-09',
    name: 'Sílvia Torres',
    role: 'Tècnic/a',
    zone: 'Zona de descans',
    status: 'Fora de torn',
    lastSeenText: 'Últim registre 07:05',
    bleTagId: 'BLE-MM-403',
    initials: 'ST',
  },
  {
    id: 'st-10',
    name: 'Ramon Costa',
    role: 'Zelador/a',
    zone: 'Magatzem estèril',
    status: 'Sense senyal',
    lastSeenText: 'Sense senyal fa 14 min',
    bleTagId: 'BLE-MM-315',
    initials: 'RC',
  },
  {
    id: 'st-11',
    name: 'Elena Navarro',
    role: 'Infermer/a',
    zone: 'Quiròfan 11',
    status: 'Fora de torn',
    lastSeenText: 'Últim registre ahir',
    bleTagId: 'BLE-MM-244',
    initials: 'EN',
  },
];

export const INITIAL_STATUS_HISTORY: StatusHistoryItem[] = [
  {
    id: 'h-1',
    status: 'Disponible',
    time: '08:42',
    zone: 'Preanestèsia',
  },
  {
    id: 'h-2',
    status: 'En pausa',
    time: '08:15',
    zone: 'Zona de descans',
  },
  {
    id: 'h-3',
    status: 'Ocupat',
    time: '07:20',
    zone: 'Quiròfan 3',
  },
  {
    id: 'h-4',
    status: 'Disponible',
    time: '07:00',
    zone: 'Preanestèsia',
  },
];

export const INITIAL_OR_NOTICES: OrTeamNotice[] = [
  {
    id: 'or-1',
    targetName: 'Dr. Joan Vidal',
    targetRole: 'Cirurgià/ana',
    senderName: 'Dra. Carla Puig',
    senderRole: 'Cirurgiana',
    fromZone: 'Quiròfan 2',
    reason: 'Consulta',
    time: '09:38',
    reply: 'pending',
  },
  {
    id: 'or-2',
    targetName: 'Dra. Elena Roca',
    targetRole: 'Anestesista',
    senderName: 'Núria Camps',
    senderRole: 'Infermera',
    fromZone: 'URPA',
    reason: 'Urgent',
    time: '09:40',
    reply: 'pending',
  },
  {
    id: 'or-3',
    targetName: 'Anna Prat',
    targetRole: 'Infermer/a',
    senderName: 'Pau Ferrer',
    senderRole: 'Zelador',
    fromZone: 'Passadís',
    reason: 'Relleu',
    time: '09:31',
    reply: 'vinc',
  },
];

// Simple surgical block proximity scoring (1-5 min)
function getZoneCoord(zone: string): number {
  if (zone.startsWith('Quiròfan ')) {
    const num = parseInt(zone.replace('Quiròfan ', ''), 10);
    return Number.isNaN(num) ? 6 : num;
  }
  switch (zone) {
    case 'Preanestèsia':
      return 3;
    case 'Passadís':
      return 6;
    case 'URPA':
      return 8;
    case 'Magatzem estèril':
      return 10;
    case 'Zona de descans':
      return 13;
    default:
      return 7;
  }
}

export function estimateMinutesBetween(fromZone: string, toZone: string): number {
  if (fromZone === toZone) return 1;
  const diff = Math.abs(getZoneCoord(fromZone) - getZoneCoord(toZone));
  if (diff <= 2) return 1;
  if (diff <= 5) return 2;
  if (diff <= 8) return 3;
  return 4;
}

export function buildAlertRecommendations(
  targetZone: string,
  roles: Role[],
  staffList: StaffMember[]
): AlertRecommendation[] {
  return roles.map((role) => {
    const candidates = staffList
      .filter((member) => member.role === role)
      .filter((member) => member.status === 'Disponible' || member.status === 'En pausa');

    if (candidates.length === 0) {
      return {
        role,
        staff: null,
        estimatedMinutes: 0,
        dispatchStatus: 'Sense candidat disponible',
      };
    }

    // Prefer Disponible over En pausa, then shortest distance
    const sorted = [...candidates].sort((a, b) => {
      if (a.status === 'Disponible' && b.status !== 'Disponible') return -1;
      if (b.status === 'Disponible' && a.status !== 'Disponible') return 1;
      return (
        estimateMinutesBetween(a.zone, targetZone) -
        estimateMinutesBetween(b.zone, targetZone)
      );
    });

    const chosen = sorted[0];
    return {
      role,
      staff: chosen,
      estimatedMinutes: estimateMinutesBetween(chosen.zone, targetZone),
      dispatchStatus: 'Avisat',
    };
  });
}
