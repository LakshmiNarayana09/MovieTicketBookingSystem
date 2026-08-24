import type { MouseEvent } from "react";

interface SeatLayoutProps {
  bookedSeats: string[];
  selectedSeats: string[];
  onSeatSelect: (seat: string) => void;
}

const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];

const seatsPerRow = 10;

function SeatLayout({
  bookedSeats,
  selectedSeats,
  onSeatSelect,
}: SeatLayoutProps) {
  const handleSeatClick = (
    event: MouseEvent<HTMLButtonElement>,
    seat: string
  ) => {
    event.preventDefault();

    if (bookedSeats.includes(seat)) {
      return;
    }

    onSeatSelect(seat);
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">

      <div className="mb-8">
        <div className="mx-auto max-w-xl rounded-full bg-slate-800 py-2 text-center text-sm font-medium text-white">
          SCREEN
        </div>
      </div>

      <div className="space-y-3">

        {rows.map((row) => (
          <div
            key={row}
            className="flex items-center justify-center gap-2"
          >
            <span className="w-5 text-center text-sm font-medium text-slate-500">
              {row}
            </span>

            <div className="flex gap-2">
              {Array.from(
                { length: seatsPerRow },
                (_, index) => {
                  const seat = `${row}${index + 1}`;

                  const isBooked =
                    bookedSeats.includes(seat);

                  const isSelected =
                    selectedSeats.includes(seat);

                  return (
                    <button
                      key={seat}
                      type="button"
                      disabled={isBooked}
                      onClick={(event) =>
                        handleSeatClick(
                          event,
                          seat
                        )
                      }
                      className={`
                        flex h-9 w-9 items-center justify-center
                        rounded-md text-xs font-medium
                        transition
                        ${
                          isBooked
                            ? "cursor-not-allowed bg-slate-400 text-white"
                            : isSelected
                            ? "bg-blue-600 text-white"
                            : "bg-green-100 text-green-700 hover:bg-green-200"
                        }
                      `}
                    >
                      {index + 1}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        ))}

      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-6">

        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-green-100" />
          <span className="text-sm text-slate-600">
            Available
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-blue-600" />
          <span className="text-sm text-slate-600">
            Selected
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-slate-400" />
          <span className="text-sm text-slate-600">
            Booked
          </span>
        </div>

      </div>
    </div>
  );
}

export default SeatLayout;