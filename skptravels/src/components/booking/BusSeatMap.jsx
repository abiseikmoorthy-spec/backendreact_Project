import { useMemo, useState } from 'react';
import { Armchair, Disc, RotateCcw } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';

const buildSeaterRows = (layoutType) => {
  if (layoutType === '2x1') {
    return Array.from({ length: 6 }, (_, i) => {
      const row = i + 1;
      return {
        left: [`${row}A`, `${row}B`],
        right: [`${row}C`],
        isBackRow: false,
      };
    });
  }

  if (layoutType === '2x2-25') {
    const rows = Array.from({ length: 5 }, (_, i) => {
      const row = i + 1;
      return {
        left: [`${row}A`, `${row}B`],
        right: [`${row}C`, `${row}D`],
        isBackRow: false,
      };
    });
    rows.push({
      left: ['6A', '6B', '6C', '6D', '6E'],
      right: [],
      isBackRow: true,
    });
    return rows;
  }

  if (layoutType === '2x2-35') {
    const rows = Array.from({ length: 8 }, (_, i) => {
      const row = i + 1;
      return {
        left: [`${row}A`, `${row}B`],
        right: [`${row}C`, `${row}D`],
        isBackRow: false,
      };
    });
    rows.push({
      left: ['9A', '9B', '9C'],
      right: [],
      isBackRow: true,
    });
    return rows;
  }

  const rows = Array.from({ length: 10 }, (_, i) => {
    const row = i + 1;
    return {
      left: [`${row}A`, `${row}B`],
      right: [`${row}C`, `${row}D`],
      isBackRow: false,
    };
  });
  rows.push({
    left: ['11A', '11B', '11C', '11D', '11E'],
    right: [],
    isBackRow: true,
  });
  return rows;
};

const buildSleeperDeck = (prefix) =>
  Array.from({ length: 5 }, (_, i) => {
    const base = i * 3;
    return {
      left: [`${prefix}${base + 1}`],
      right: [`${prefix}${base + 2}`, `${prefix}${base + 3}`],
    };
  });

export const BusSeatMap = ({
  bus,
  selectedSeats,
  onToggleSeat,
  onClearSeats,
  bookingMode,
  onChangeBookingMode,
}) => {
  const [activeDeck, setActiveDeck] = useState('lower');
  const isSleeper = bus.layoutType === 'sleeper';

  const seaterRows = useMemo(
    () => (isSleeper ? [] : buildSeaterRows(bus.layoutType)),
    [bus.layoutType, isSleeper]
  );

  const sleeperRows = useMemo(
    () => (isSleeper ? buildSleeperDeck(activeDeck === 'lower' ? 'L' : 'U') : []),
    [activeDeck, isSleeper]
  );

  const renderSeatButton = (seatId, wide = false) => {
    const isBooked = bus.bookedSeats.includes(seatId);
    const isSelected = selectedSeats.includes(seatId);
    const sizeClass = wide ? 'h-12 w-14 sm:w-16' : 'h-10 w-10 sm:h-11 sm:w-11';

    let styleClass =
      'border-navy-200 bg-white text-navy-800 hover:border-gold-500 hover:bg-gold-50 cursor-pointer';
    if (isBooked) {
      styleClass =
        'border-navy-200 bg-navy-200/75 text-navy-400 cursor-not-allowed line-through';
    } else if (isSelected) {
      styleClass =
        'border-gold-500 bg-gold-400 text-navy-950 font-bold shadow-gold-glow scale-[1.03] cursor-pointer';
    }

    return (
      <button
        key={seatId}
        type="button"
        disabled={isBooked || bookingMode === 'charter'}
        onClick={() => onToggleSeat(seatId)}
        title={
          isBooked
            ? `${seatId} — Already Booked`
            : isSelected
              ? `${seatId} — Selected`
              : `${seatId} — Available`
        }
        aria-label={`Seat ${seatId} ${
          isBooked ? 'booked' : isSelected ? 'selected' : 'available'
        }`}
        className={`flex flex-col items-center justify-center rounded-lg border text-[11px] font-semibold transition-all duration-200 ${sizeClass} ${styleClass} ${
          bookingMode === 'charter' && !isBooked ? 'opacity-65' : ''
        }`}
      >
        <Armchair className="h-3.5 w-3.5 opacity-80" />
        <span className="mt-0.5 leading-none">{seatId}</span>
      </button>
    );
  };

  return (
    <Card hoverable={false} className="p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-navy-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <Badge variant="gold" className="mb-2">
            Interactive Seat Selection
          </Badge>
          <h3 className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
            {bus.name}
          </h3>
          <p className="mt-1 text-xs text-navy-600">
            Capacity: {bus.capacity} {isSleeper ? 'Berths' : 'Seats'} •{' '}
            {bus.capacity - bus.bookedSeats.length} Available
          </p>
        </div>

        <div className="inline-flex rounded-full border border-navy-200 bg-ivory-100 p-1">
          <button
            type="button"
            onClick={() => onChangeBookingMode('seats')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              bookingMode === 'seats'
                ? 'bg-navy-900 text-gold-300'
                : 'text-navy-600 hover:text-navy-900'
            }`}
          >
            Select Seats
          </button>
          <button
            type="button"
            onClick={() => onChangeBookingMode('charter')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              bookingMode === 'charter'
                ? 'bg-navy-900 text-gold-300'
                : 'text-navy-600 hover:text-navy-900'
            }`}
          >
            Full Bus Charter
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-navy-700">
          <span className="inline-flex items-center gap-2">
            <span className="h-4 w-4 rounded border border-navy-300 bg-white" />
            Available
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-4 w-4 rounded border border-gold-500 bg-gold-400" />
            Selected
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-4 w-4 rounded border border-navy-200 bg-navy-200/80" />
            Booked
          </span>
        </div>

        {bookingMode === 'seats' && selectedSeats.length > 0 && (
          <button
            type="button"
            onClick={onClearSeats}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-600 hover:text-navy-950"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Selection ({selectedSeats.length})
          </button>
        )}
      </div>

      {bookingMode === 'charter' && (
        <div className="mt-4 rounded-xl border border-gold-300/60 bg-gold-50 px-4 py-3 text-xs font-medium text-navy-800">
          Full Coach Charter mode active: All available seats are reserved
          exclusively for your group, billed on estimated route distance (
          {`₹${bus.pricePerKm}/km`}).
        </div>
      )}

      {isSleeper && (
        <div className="mt-5 flex gap-2">
          {[
            { key: 'lower', label: 'Lower Deck (L1 – L15)' },
            { key: 'upper', label: 'Upper Deck (U1 – U15)' },
          ].map((deck) => (
            <button
              key={deck.key}
              type="button"
              onClick={() => setActiveDeck(deck.key)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                activeDeck === deck.key
                  ? 'bg-navy-900 text-gold-300'
                  : 'border border-navy-200 bg-ivory-100 text-navy-700 hover:border-gold-400'
              }`}
            >
              {deck.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-navy-200 bg-ivory-100 p-4 sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-dashed border-navy-200 pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-navy-400">
          <span className="rounded-md bg-navy-100 px-2.5 py-1 text-[10px] text-navy-600">
            Entry Door
          </span>
          <span className="inline-flex items-center gap-1.5 text-navy-600">
            <Disc className="h-4 w-4 text-navy-700" />
            Driver Cabin
          </span>
        </div>

        <div className="mx-auto max-w-md space-y-2.5">
          {isSleeper
            ? sleeperRows.map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex gap-2">
                    {row.left.map((s) => renderSeatButton(s, true))}
                  </div>
                  <div className="h-px flex-1 border-b border-dashed border-navy-200" />
                  <div className="flex gap-2">
                    {row.right.map((s) => renderSeatButton(s, true))}
                  </div>
                </div>
              ))
            : seaterRows.map((row, idx) =>
                row.isBackRow ? (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-center gap-2 border-t border-dashed border-navy-200 pt-3"
                  >
                    {row.left.map((s) => renderSeatButton(s, false))}
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex gap-2">
                      {row.left.map((s) => renderSeatButton(s, false))}
                    </div>
                    <div className="flex-1 text-center text-[10px] font-medium uppercase tracking-widest text-navy-300">
                      Aisle
                    </div>
                    <div className="flex gap-2">
                      {row.right.map((s) => renderSeatButton(s, false))}
                    </div>
                  </div>
                )
              )}
        </div>
      </div>

      {bookingMode === 'seats' && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-navy-600">
            Selected Seats:
          </span>
          {selectedSeats.length === 0 ? (
            <span className="text-xs text-navy-400">
              Tap any available seat above to select.
            </span>
          ) : (
            selectedSeats.map((s) => (
              <span
                key={s}
                className="rounded-full border border-gold-400 bg-gold-100 px-3 py-0.5 text-xs font-bold text-navy-900"
              >
                {s}
              </span>
            ))
          )}
        </div>
      )}
    </Card>
  );
};
