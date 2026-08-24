export interface Show {
  id: string;
  movieId: string;
  theatreId: string;
  screen: string;
  date: string;
  showTime: string;
  ticketPrice: number;
  availableSeats: number;
  bookedSeats: string[];
}