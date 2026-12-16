import React from 'react';
import { Battery, Bluetooth, Wifi } from 'lucide-react';

interface DeviceFrameProps {
  mode: 'phone' | 'tablet';
  darkStatusBar?: boolean;
  children: React.ReactNode;
}

export function DeviceFrame({
  mode,
  darkStatusBar = false,
  children,
}: DeviceFrameProps) {
  if (mode === 'tablet') {
    return (
      <div className="min-h-screen w-full bg-[#E8EEF5] flex flex-col items-center justify-center p-4 sm:p-6">
        <div
          className="relative w-full max-w-[860px] h-[540px] max-h-[90vh] bg-[#1E242B] rounded-[28px] p-3.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] border border-[#323B46] flex flex-col"
          role="region"
          aria-label="Tauleta de paret Quiròfan 4"
        >
          {/* Tablet camera dot on top bezel */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#334155]" />

          <div className="relative flex-1 w-full h-full bg-[#F7F9FC] rounded-[18px] overflow-hidden flex flex-col">
            {/* Android Tablet Status Bar */}
            <div className="h-7 px-5 flex items-center justify-between text-[11px] font-medium bg-[#F0F4F9] text-[#334155] border-b border-[#E2E8F0] shrink-0 select-none">
              <div className="flex items-center gap-2">
                <span className="font-mono-tabular font-semibold">09:41</span>
                <span className="text-[#64748B]">·</span>
                <span>Hospital Mar i Muntanya</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#475569]">
                <Bluetooth className="w-3.5 h-3.5 text-[#46A38F]" />
                <Wifi className="w-3.5 h-3.5" />
                <span className="inline-flex items-center gap-1 font-mono-tabular">
                  100%
                  <Battery className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#E8EEF5] flex items-center justify-center p-3 sm:p-6">
      {/* Centered 390x844 Android Phone Frame */}
      <div
        className="relative w-[390px] h-[844px] max-w-full max-h-[95vh] bg-[#1B2026] rounded-[42px] p-[11px] shadow-[0_28px_70px_-18px_rgba(15,23,42,0.32)] border border-[#343D48] flex flex-col shrink-0"
        style={{ aspectRatio: '390 / 844' }}
        role="region"
        aria-label="Prototip mòbil Android SHE"
      >
        {/* Side hardware buttons (subtle aesthetic detail) */}
        <div className="hidden sm:block absolute -right-[3px] top-[156px] w-[3px] h-14 bg-[#343D48] rounded-r-sm" />
        <div className="hidden sm:block absolute -right-[3px] top-[226px] w-[3px] h-10 bg-[#343D48] rounded-r-sm" />

        {/* Inner screen */}
        <div
          className={`relative flex-1 w-full h-full rounded-[32px] overflow-hidden flex flex-col ${
            darkStatusBar ? 'bg-[#B71C1C]' : 'bg-[#F7F9FC]'
          }`}
        >
          {/* Android Status Bar with punch-hole camera */}
          <div
            className={`relative h-9 px-6 flex items-center justify-between text-[12px] font-medium shrink-0 select-none ${
              darkStatusBar
                ? 'bg-[#B71C1C] text-white'
                : 'bg-transparent text-[#1E293B]'
            }`}
          >
            <span className="font-mono-tabular font-semibold">09:41</span>
            {/* Punch-hole camera */}
            <div className="absolute left-1/2 top-2.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#11161B] ring-1 ring-black/20" />
            <div className="flex items-center gap-2">
              <Bluetooth
                className={`w-3.5 h-3.5 ${
                  darkStatusBar ? 'text-white/90' : 'text-[#46A38F]'
                }`}
              />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* Screen Content Area */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {children}
          </div>

          {/* Android Gesture Navigation Pill */}
          <div
            className={`h-5 flex items-center justify-center shrink-0 ${
              darkStatusBar ? 'bg-[#B71C1C]' : 'bg-white'
            }`}
          >
            <div
              className={`w-28 h-1 rounded-full ${
                darkStatusBar ? 'bg-white/40' : 'bg-[#CBD5E1]'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
