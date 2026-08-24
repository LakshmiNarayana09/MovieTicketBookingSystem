export type BookingStatus =
  | "Confirmed"
  | "Cancelled";

export interface Booking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  showId: string;
  movieId: string;
  theatreId: string;
  date: string;
  showTime: string;
  seats: string[];
  numberOfTickets: number;
  totalAmount: number;
  status: BookingStatus;
}