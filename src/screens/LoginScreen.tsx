import React, { useState } from 'react';
import { CreditCard, Monitor, Radio, ShieldCheck } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
  onOpenOrMode: () => void;
}

export function LoginScreen({ onLogin, onOpenOrMode }: LoginScreenProps) {
  const [pin, setPin] = useState('');
  const [cardDetected, setCardDetected] = useState(false);
  const [error, setError] = useState('');

  const handleCardTap = () => {
    setCardDetected(true);
    setPin('2048');
    setError('');
  };

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(digitsOnly);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setError('Introdueix un PIN de 4 xifres o apropa la targeta.');
      return;
    }
    onLogin();
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-[#F7F9FC] px-6 pt-8 pb-6 overflow-y-auto mobile-scroll">
      {/* Brand Header */}
      <div className="flex flex-col items-center text-center mt-2">
        <div className="w-16 h-16 rounded-2xl bg-[#46A38F] text-white flex items-center justify-center shadow-sm mb-4">
          <Radio className="w-8 h-8" strokeWidth={2.2} />
        </div>
        <h1 className="text-[28px] font-bold tracking-tight text-[#0F172A] leading-tight">
          SHE
        </h1>
        <p className="text-[13px] font-semibold text-[#1E5E51] mt-0.5">
          Search Hospital Employees
        </p>
        <p className="text-[12px] text-[#475569] mt-1">
          Hospital Mar i Muntanya · Bloc Quirúrgic
        </p>
      </div>

      {/* Auth Form Card */}
      <form onSubmit={handleSubmit} className="my-6 flex flex-col gap-5">
        {/* Tap Card Zone */}
        <button
          type="button"
          onClick={handleCardTap}
          className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer flex items-center gap-3.5 ${
            cardDetected
              ? 'bg-[#B6D7DF] border-[#46A38F]'
              : 'bg-white border-[#CBD5E1] hover:bg-[#B6D7DF]/25'
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              cardDetected
                ? 'bg-[#46A38F] text-white'
                : 'bg-[#B6D7DF]/55 text-[#0D353F]'
            }`}
          >
            {cardDetected ? (
              <ShieldCheck className="w-5 h-5" />
            ) : (
              <CreditCard className="w-5 h-5" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold text-[#0F172A]">
              {cardDetected ? 'Targeta detectada' : 'Apropa la teva targeta'}
            </p>
            <p className="text-[12px] text-[#1E293B] truncate mt-0.5">
              {cardDetected
                ? 'Dr. Marc Ribas · Anestesista'
                : 'Toca aquí per simular lectura NFC / BLE'}
            </p>
          </div>
        </button>

        {/* 4-Digit PIN Field */}
        <div className="bg-white rounded-2xl border border-[#CBD5E1] p-4">
          <label
            htmlFor="she-pin"
            className="block text-[13px] font-medium text-[#1E293B] mb-2.5"
          >
            PIN personal (4 xifres)
          </label>
          <div className="relative">
            <input
              id="she-pin"
              type="password"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              value={pin}
              onChange={handlePinChange}
              placeholder="••••"
              className="w-full h-12 px-4 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-center text-[22px] tracking-[0.5em] font-mono-tabular text-[#0F172A] focus:outline-none focus:border-[#46A38F] focus:ring-2 focus:ring-[#46A38F]/25"
            />
          </div>
          {error ? (
            <p className="text-[12px] text-[#C62828] font-medium mt-2">
              {error}
            </p>
          ) : (
            <p className="text-[11px] text-[#475569] mt-2 text-center">
              Introdueix 4 xifres qualsevols o toca la targeta
            </p>
          )}
        </div>

        {/* Primary CTA */}
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-full bg-[#46A38F] hover:bg-[#3A8E7C] active:scale-[0.99] text-white text-[15px] font-bold shadow-sm transition-all cursor-pointer"
        >
          Entrar
        </button>
      </form>

      {/* Operating Room Mode Link */}
      <div className="pt-2 border-t border-[#E2E8F0] flex flex-col items-center">
        <button
          type="button"
          onClick={onOpenOrMode}
          className="min-h-[44px] px-4 inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D353F] bg-[#B6D7DF]/50 hover:bg-[#B6D7DF] rounded-full transition-colors cursor-pointer"
        >
          <Monitor className="w-4 h-4 text-[#1E5E51]" />
          <span>Mode quiròfan</span>
        </button>
      </div>
    </div>
  );
}
