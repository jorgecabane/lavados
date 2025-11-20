"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

interface CalendarProps {
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
  minDate: string;
  maxDate: string;
  disabledDates?: string[];
}

const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const WEEKDAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export function Calendar({
  selectedDate,
  onDateSelect,
  minDate,
  maxDate,
  disabledDates = [],
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(() => {
    const today = new Date();
    return { year: today.getFullYear(), month: today.getMonth() };
  });

  // Parsear fechas mínima y máxima
  const minDateObj = React.useMemo(() => {
    const [year, month, day] = minDate.split("-").map(Number);
    return new Date(year, month - 1, day);
  }, [minDate]);

  const maxDateObj = React.useMemo(() => {
    const [year, month, day] = maxDate.split("-").map(Number);
    return new Date(year, month - 1, day);
  }, [maxDate]);

  // Obtener primer día del mes y cantidad de días
  const firstDayOfMonth = new Date(currentMonth.year, currentMonth.month, 1);
  const lastDayOfMonth = new Date(currentMonth.year, currentMonth.month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  // Navegar meses
  const goToPreviousMonth = () => {
    setCurrentMonth((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const goToNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  // Verificar si una fecha está disponible
  const isDateAvailable = (year: number, month: number, day: number): boolean => {
    const date = new Date(year, month, day);
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    
    // Verificar si está en el rango permitido
    if (date < minDateObj || date > maxDateObj) {
      return false;
    }

    // Verificar si está en la lista de fechas deshabilitadas
    if (disabledDates.includes(dateStr)) {
      return false;
    }

    return true;
  };

  // Verificar si una fecha está seleccionada
  const isDateSelected = (year: number, month: number, day: number): boolean => {
    if (!selectedDate) return false;
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return dateStr === selectedDate;
  };

  // Manejar clic en fecha
  const handleDateClick = (year: number, month: number, day: number) => {
    if (isDateAvailable(year, month, day)) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      onDateSelect(dateStr);
    }
  };

  // Verificar si podemos navegar a meses anteriores/siguientes
  const canGoPrevious = React.useMemo(() => {
    const prevMonth = new Date(currentMonth.year, currentMonth.month - 1, 1);
    return prevMonth >= new Date(minDateObj.getFullYear(), minDateObj.getMonth(), 1);
  }, [currentMonth, minDateObj]);

  const canGoNext = React.useMemo(() => {
    const nextMonth = new Date(currentMonth.year, currentMonth.month + 1, 1);
    return nextMonth <= new Date(maxDateObj.getFullYear(), maxDateObj.getMonth() + 1, 1);
  }, [currentMonth, maxDateObj]);

  // Generar días del mes
  const days = [];
  
  // Días vacíos al inicio
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }

  // Días del mes
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  return (
    <div className="w-full">
      {/* Header del calendario */}
      <div className="flex items-center justify-between mb-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={goToPreviousMonth}
          disabled={!canGoPrevious}
          className="h-8 w-8 p-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h3 className="text-lg font-semibold">
          {MONTHS[currentMonth.month]} {currentMonth.year}
        </h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={goToNextMonth}
          disabled={!canGoNext}
          className="h-8 w-8 p-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-500 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Días del mes */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const isAvailable = isDateAvailable(currentMonth.year, currentMonth.month, day);
          const isSelected = isDateSelected(currentMonth.year, currentMonth.month, day);
          const isToday = (() => {
            const today = new Date();
            return (
              currentMonth.year === today.getFullYear() &&
              currentMonth.month === today.getMonth() &&
              day === today.getDate()
            );
          })();

          return (
            <button
              key={day}
              type="button"
              onClick={() => handleDateClick(currentMonth.year, currentMonth.month, day)}
              disabled={!isAvailable}
              className={cn(
                "aspect-square rounded-lg text-sm font-medium transition-colors",
                "hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                isSelected && "bg-primary text-white hover:bg-primary-dark",
                !isSelected && isAvailable && "bg-white text-gray-900 hover:bg-gray-50",
                !isAvailable && "bg-gray-50 text-gray-400 cursor-not-allowed",
                isToday && !isSelected && "ring-2 ring-primary/50"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

