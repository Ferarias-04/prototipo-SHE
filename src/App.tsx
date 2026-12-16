import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { DeviceFrame } from './components/DeviceFrame';
import {
  CURRENT_USER,
  INITIAL_OR_NOTICES,
  INITIAL_STAFF,
  INITIAL_STATUS_HISTORY,
} from './data/hospitalData';
import { AlertScreen } from './screens/AlertScreen';
import { IncomingNoticeScreen } from './screens/IncomingNoticeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { MyStatusScreen } from './screens/MyStatusScreen';
import { OperatingRoomTabletScreen } from './screens/OperatingRoomTabletScreen';
import { PriorityAlertScreen } from './screens/PriorityAlertScreen';
import { SearchScreen } from './screens/SearchScreen';
import { StaffDetailScreen } from './screens/StaffDetailScreen';
import {
  AlertRecommendation,
  MainTab,
  MySelectableStatus,
  OrTeamNotice,
  ScreenId,
  StaffMember,
  StatusHistoryItem,
} from './types';

function formatCurrentTime(): string {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('login');
  const [activeTab, setActiveTab] = useState<MainTab>('search');
  const [staff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [filterOnlyAvailableNext, setFilterOnlyAvailableNext] = useState(false);

  // My Status state (Screen 5)
  const [myStatus, setMyStatus] = useState<MySelectableStatus>('Disponible');
  const [statusHistory, setStatusHistory] = useState<StatusHistoryItem[]>(
    INITIAL_STATUS_HISTORY
  );

  // Active Alert state (Screen 6)
  const [activeAlertZone, setActiveAlertZone] = useState<string | null>(null);
  const [activeRecommendations, setActiveRecommendations] = useState<
    AlertRecommendation[]
  >([]);

  // OR Tablet Notices state (Screen 8)
  const [orNotices, setOrNotices] =
    useState<OrTeamNotice[]>(INITIAL_OR_NOTICES);

  const handleSelectTab = (tab: MainTab) => {
    setActiveTab(tab);
    setFilterOnlyAvailableNext(false);
    setScreen(tab);
  };

  const handleSelectStaff = (member: StaffMember) => {
    setSelectedStaff(member);
    setScreen('detail');
  };

  const handleResendToAnother = () => {
    setFilterOnlyAvailableNext(true);
    setActiveTab('search');
    setScreen('search');
  };

  const handleChangeMyStatus = (newStatus: MySelectableStatus) => {
    if (newStatus === myStatus) return;
    setMyStatus(newStatus);
    const entry: StatusHistoryItem = {
      id: `h-${Date.now()}`,
      status: newStatus,
      time: formatCurrentTime(),
      zone: CURRENT_USER.zone,
    };
    setStatusHistory((prev) => [entry, ...prev]);
  };

  const handleActivateAlert = (zone: string, recs: AlertRecommendation[]) => {
    setActiveAlertZone(zone);
    setActiveRecommendations(recs);
  };

  const handleCancelAlert = () => {
    setActiveAlertZone(null);
    setActiveRecommendations([]);
  };

  const handleReplyOrNotice = (id: string, reply: 'vinc' | 'no_puc') => {
    setOrNotices((prev) =>
      prev.map((notice) => (notice.id === id ? { ...notice, reply } : notice))
    );
  };

  const handleSimulateNewOrNotice = () => {
    const newNotice: OrTeamNotice = {
      id: `or-${Date.now()}`,
      targetName: 'Dr. Joan Vidal',
      targetRole: 'Cirurgià/ana',
      senderName: 'Laia Martí',
      senderRole: 'Tècnica',
      fromZone: 'Magatzem estèril',
      reason: 'Urgent',
      time: formatCurrentTime(),
      reply: 'pending',
    };
    setOrNotices((prev) => [newNotice, ...prev]);
  };

  const showBottomNav =
    screen === 'search' || screen === 'alert' || screen === 'status';
  const isTablet = screen === 'or_tablet';
  const isPriorityRed = screen === 'priority_alert';

  return (
    <DeviceFrame
      mode={isTablet ? 'tablet' : 'phone'}
      darkStatusBar={isPriorityRed}
    >
      {screen === 'login' && (
        <LoginScreen
          onLogin={() => {
            setActiveTab('search');
            setScreen('search');
          }}
          onOpenOrMode={() => setScreen('or_tablet')}
        />
      )}

      {screen === 'search' && (
        <SearchScreen
          staff={staff}
          onSelectStaff={handleSelectStaff}
          initialFilterOnlyAvailable={filterOnlyAvailableNext}
        />
      )}

      {screen === 'detail' && selectedStaff && (
        <StaffDetailScreen
          person={selectedStaff}
          onBack={() => setScreen('search')}
          onResendToAnother={handleResendToAnother}
        />
      )}

      {screen === 'incoming' && (
        <IncomingNoticeScreen
          onRespond={() => {
            setActiveTab('status');
            setScreen('status');
          }}
          onBack={() => {
            setActiveTab('status');
            setScreen('status');
          }}
        />
      )}

      {screen === 'status' && (
        <MyStatusScreen
          currentStatus={myStatus}
          currentZone={CURRENT_USER.zone}
          history={statusHistory}
          onChangeStatus={handleChangeMyStatus}
          onSimulateIncomingNotice={() => setScreen('incoming')}
          onSimulatePriorityAlert={() => setScreen('priority_alert')}
          onLogout={() => setScreen('login')}
        />
      )}

      {screen === 'alert' && (
        <AlertScreen
          staff={staff}
          activeAlertZone={activeAlertZone}
          activeRecommendations={activeRecommendations}
          onActivateAlert={handleActivateAlert}
          onCancelAlert={handleCancelAlert}
        />
      )}

      {screen === 'priority_alert' && (
        <PriorityAlertScreen
          onClose={() => {
            setActiveTab('status');
            setScreen('status');
          }}
        />
      )}

      {screen === 'or_tablet' && (
        <OperatingRoomTabletScreen
          notices={orNotices}
          onReplyNotice={handleReplyOrNotice}
          onSimulateNewNotice={handleSimulateNewOrNotice}
          onBack={() => setScreen('login')}
        />
      )}

      {showBottomNav && (
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          hasActiveAlert={activeAlertZone !== null}
        />
      )}
    </DeviceFrame>
  );
}
