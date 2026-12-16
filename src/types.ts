export type Role =
  | 'Anestesista'
  | 'Cirurgià/ana'
  | 'Infermer/a'
  | 'Zelador/a'
  | 'Tècnic/a';

export type AvailabilityStatus =
  | 'Disponible'
  | 'Ocupat'
  | 'En pausa'
  | 'En intervenció'
  | 'Fora de torn'
  | 'Sense senyal';

export type MySelectableStatus = 'Disponible' | 'Ocupat' | 'En pausa';

export type AlertReason = 'Urgent' | 'Consulta' | 'Relleu';

export type ScreenId =
  | 'login'
  | 'search'
  | 'detail'
  | 'incoming'
  | 'status'
  | 'alert'
  | 'priority_alert'
  | 'or_tablet';

export type MainTab = 'search' | 'alert' | 'status';

export interface StaffMember {
  id: string;
  name: string;
  role: Role;
  zone: string;
  status: AvailabilityStatus;
  lastSeenText: string;
  bleTagId: string;
  initials: string;
}

export interface StatusHistoryItem {
  id: string;
  status: MySelectableStatus;
  time: string;
  zone: string;
}

export interface AlertRecommendation {
  role: Role;
  staff: StaffMember | null;
  estimatedMinutes: number;
  dispatchStatus: 'Avisat' | 'En camí' | 'Sense candidat disponible';
}

export interface OrTeamNotice {
  id: string;
  targetName: string;
  targetRole: Role;
  senderName: string;
  senderRole: string;
  fromZone: string;
  reason: AlertReason;
  time: string;
  reply: 'pending' | 'vinc' | 'no_puc';
}
