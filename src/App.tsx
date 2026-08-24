import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Movie/Dashboard";
import Movies from "./pages/Movie/Movies"
import AddMovie from "./pages/Movie/AddMovie";
import MovieDetails from "./pages/Movie/MovieDetails";
import EditMovie from "./pages/Movie/EditMovie";
import Shows from "./pages/show/Shows";
import Bookings from "./pages/booking/Bookings";

import Theatres from "./pages/theatre/Theatres";
import AddTheatre from "./pages/theatre/AddTheatre";
import EditTheatre from "./pages/theatre/EditTheatre";

import AddShow from "./pages/show/AddShow";
import EditShow from "./pages/show/EditShow";
import BookTicket from "./pages/booking/BookTicket";
import BookingDetails from "./pages/booking/BookingDetails";
import EditBooking from "./pages/booking/EditBooking";




function App() {
  return (
    <div>
      <Routes>

          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movies/add" element={<AddMovie />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
            <Route path="/movies/:id/edit" element={<EditMovie />} />
            <Route path="/theatres" element={<Theatres />}/>
            <Route path="/theatres/add" element={<AddTheatre />}/>
            <Route path="/theatres/:id/edit" element={<EditTheatre />}/>

            <Route path="/shows" element={<Shows />} />
            <Route path="/shows/add" element={<AddShow />}/>
            <Route path="/shows/:id/edit" element={<EditShow />}/>
            <Route path="/shows/:id/book" element={<BookTicket />}/>
            <Route path="/bookings" element={<Bookings />} /> 
            <Route path="/bookings/:id" element={<BookingDetails />}/>
            <Route path="/bookings/:id/edit" element={<EditBooking />}/>
          </Route>

      </Routes>
    </div>
  )
}

export default App
