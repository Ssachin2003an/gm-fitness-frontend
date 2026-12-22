
import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import './CustomCalendar.css';

interface CustomCalendarProps {
  value: string;
  onChange: (date: string) => void;
  minDate?: string;
  initialDate?: string;
  placeholder?: string;
  disabled?: boolean;
}

function getDaysInMonth(dateString?: string) {
  const date = dateString ? new Date(dateString) : new Date();
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const firstDayOfWeek = firstDay.getDay();

  const days: {
    day: number;
    disabled: boolean;
    date: number;
    isToday: boolean;
    isSelected: boolean;
  }[] = [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = dateString ? new Date(dateString) : null;
  if (selectedDate) selectedDate.setHours(0, 0, 0, 0);

  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push({
      day: 0,
      disabled: true,
      date: new Date(year, month, -firstDayOfWeek + i + 1).getTime(),
      isToday: false,
      isSelected: false,
    });
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const currentDate = new Date(year, month, i);
    currentDate.setHours(0, 0, 0, 0);

    days.push({
      day: i,
      disabled: false,
      date: currentDate.getTime(),
      isToday: currentDate.getTime() === today.getTime(),
      isSelected: selectedDate
        ? currentDate.getTime() === selectedDate.getTime()
        : false,
    });
  }

  const remainingCells = 42 - days.length;

  for (let i = 1; i <= remainingCells; i++) {
    days.push({
      day: 0,
      disabled: true,
      date: new Date(year, month + 1, i).getTime(),
      isToday: false,
      isSelected: false,
    });
  }

  return days;
}

const CustomCalendar: React.FC<CustomCalendarProps> = ({
  value,
  onChange,
  minDate,
  initialDate,
  placeholder,
  disabled,
}) => {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const [monthDate, setMonthDate] = useState(() => {
    if (initialDate) return new Date(initialDate);
    if (value) return new Date(value);
    return new Date();
  });

  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setShow(false);
        setShowYearDropdown(false);
        setShowMonthDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const min = minDate
    ? new Date(minDate).setHours(0, 0, 0, 0)
    : undefined;

  const currentYear = new Date().getFullYear();
  const startYear = 1950;
  const endYear = currentYear + 25;

  const yearOptions = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i
  );

  const monthOptions = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="gm-custom-calendar relative w-full" ref={ref}>
      {/* Date Input */}
      <div className="relative">
        <input
          type="text"
          value={
            value
              ? (() => {
                  try {
                    const date = new Date(value);
                    return isNaN(date.getTime())
                      ? ''
                      : date.toLocaleDateString();
                  } catch {
                    return '';
                  }
                })()
              : ''
          }
          readOnly
          className="w-full rounded-xl border border-[#555B65] bg-[#14161A] py-4 pl-12 pr-4 font-medium text-[#F5F5F5] shadow-sm transition-all duration-300 placeholder:text-[#858C98] hover:border-[#C5C9D0]/70 focus:border-[#C5C9D0] focus:outline-none focus:ring-2 focus:ring-[#C5C9D0]/20 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={placeholder || 'Select date'}
          onClick={() => !disabled && setShow(!show)}
          disabled={disabled}
        />

        <div className="pointer-events-none absolute left-4 top-0 flex h-full items-center">
          <Calendar className="h-5 w-5 text-[#C5C9D0]" />
        </div>
      </div>

      {/* Calendar Popup */}
      {show && (
        <div className="absolute bottom-full z-50 mb-2 w-full min-w-[280px] overflow-visible rounded-2xl border border-[#C5C9D0]/30 bg-[#090A0C] p-4 shadow-[0_15px_50px_rgba(0,0,0,0.65)]">

          {/* Gold Top Accent */}
          <div className="absolute left-0 right-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-transparent via-[#C5C9D0] to-transparent" />

          {/* Header */}
          <div className="mb-5 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              className="rounded-lg border border-[#555B65] p-2 text-[#AEB4BE] transition-all hover:border-[#C5C9D0] hover:bg-[#252A31] hover:text-[#C5C9D0]"
              onClick={() =>
                setMonthDate(
                  new Date(
                    monthDate.getFullYear(),
                    monthDate.getMonth() - 1,
                    1
                  )
                )
              }
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {/* Month Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-bold text-[#F5F5F5] transition-colors hover:bg-[#252A31] hover:text-[#C5C9D0]"
                  onClick={() => {
                    setShowMonthDropdown(!showMonthDropdown);
                    setShowYearDropdown(false);
                  }}
                >
                  {monthOptions[monthDate.getMonth()]}
                  <ChevronDown size={14} />
                </button>

                {showMonthDropdown && (
                  <div className="absolute left-0 top-full z-[60] mt-2 max-h-48 min-w-[130px] overflow-y-auto rounded-xl border border-[#C5C9D0]/30 bg-[#1B1E23] p-1 shadow-xl">
                    {monthOptions.map((month, index) => (
                      <button
                        key={month}
                        type="button"
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          monthDate.getMonth() === index
                            ? 'bg-[#C5C9D0] font-bold text-[#090A0C]'
                            : 'text-[#F5F5F5] hover:bg-[#252A31] hover:text-[#C5C9D0]'
                        }`}
                        onClick={() => {
                          setMonthDate(
                            new Date(monthDate.getFullYear(), index, 1)
                          );
                          setShowMonthDropdown(false);
                        }}
                      >
                        {month}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Year Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-bold text-[#C5C9D0] transition-colors hover:bg-[#252A31]"
                  onClick={() => {
                    setShowYearDropdown(!showYearDropdown);
                    setShowMonthDropdown(false);
                  }}
                >
                  {monthDate.getFullYear()}
                  <ChevronDown size={14} />
                </button>

                {showYearDropdown && (
                  <div className="absolute right-0 top-full z-[60] mt-2 max-h-48 min-w-[90px] overflow-y-auto rounded-xl border border-[#C5C9D0]/30 bg-[#1B1E23] p-1 shadow-xl">
                    {yearOptions.map((year) => (
                      <button
                        key={year}
                        type="button"
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          monthDate.getFullYear() === year
                            ? 'bg-[#C5C9D0] font-bold text-[#090A0C]'
                            : 'text-[#F5F5F5] hover:bg-[#252A31] hover:text-[#C5C9D0]'
                        }`}
                        onClick={() => {
                          setMonthDate(
                            new Date(year, monthDate.getMonth(), 1)
                          );
                          setShowYearDropdown(false);
                        }}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              aria-label="Next month"
              className="rounded-lg border border-[#555B65] p-2 text-[#AEB4BE] transition-all hover:border-[#C5C9D0] hover:bg-[#252A31] hover:text-[#C5C9D0]"
              onClick={() =>
                setMonthDate(
                  new Date(
                    monthDate.getFullYear(),
                    monthDate.getMonth() + 1,
                    1
                  )
                )
              }
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Weekdays */}
          <div className="mb-2 grid grid-cols-7 gap-1">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div
                key={day}
                className="py-2 text-center text-[11px] font-bold uppercase tracking-wider text-[#858C98]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {getDaysInMonth(monthDate.toISOString()).map((day, index) => {
              const isBlockedByMin =
                min !== undefined && day.date < min && !day.disabled;

              return (
                <button
                  key={index}
                  type="button"
                  disabled={day.disabled || isBlockedByMin}
                  className={`relative flex aspect-square items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 ${
                    day.disabled
                      ? 'cursor-default text-transparent'
                      : isBlockedByMin
                        ? 'cursor-not-allowed bg-red-500/5 text-red-500/40'
                        : day.isSelected
                          ? 'bg-gradient-to-br from-[#F5F5F5] to-[#C5C9D0] font-bold text-[#090A0C] shadow-[0_3px_12px_rgba(213,166,74,0.3)]'
                          : day.isToday
                            ? 'border border-[#C5C9D0] font-bold text-[#C5C9D0] hover:bg-[#252A31]'
                            : 'text-[#F5F5F5] hover:bg-[#252A31] hover:text-[#C5C9D0]'
                  }`}
                  onClick={() => {
                    if (!day.disabled && (min === undefined || day.date >= min)) {
                      onChange(formatDate(new Date(day.date)));
                      setShow(false);
                    }
                  }}
                >
                  {day.day > 0 ? day.day : ''}
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-[#555B65] pt-3">
            <button
              type="button"
              className="rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#C5C9D0] transition-colors hover:bg-[#252A31] hover:text-[#F5F5F5]"
              onClick={() => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                if (min !== undefined && today.getTime() < min) return;

                onChange(formatDate(today));
                setShow(false);
              }}
            >
              Today
            </button>

            <button
              type="button"
              className="rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#858C98] transition-colors hover:bg-[#252A31] hover:text-[#F5F5F5]"
              onClick={() => setShow(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomCalendar;
