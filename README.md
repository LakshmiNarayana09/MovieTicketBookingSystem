
Movie Ticket Booking System :-

A responsive Movie Ticket Booking System bulit using React JS, TypeScript, Tailwind CSS, Axios, React Router and JSON Server. The application allows users to browse movies, view movie details, select shows and seats, and manage their bookings through a user friendly interface.

Features:

=> Movie Management:

. Display Movie posters and information
. Movie title
. Genre
. Language
. Duration
. Release date
. Rating
. Movie status
. Movie details page

=> Show Management:

. Add new shows
. View available shows
. Edit show details
. Delete shows
. Manage show date and time
. Manage screen and theater information
. Manage ticket price

=> Seat Management:

. Display available seats
. Display selected seats
. Display already booked seats
. Prevent selection of unavailable seats
. Calculate total ticket price based on selected seats

=> Response Design:

    The application is designed to work across:

    . Desktop
    . Laptop
    . Tablet
    . Mobile devices

=> Technologies Used:

    Technology                    Purpose

  . React                         Buliding UI Components

  . TypeScript                    Type safety

  . React Router                  Application routing

  . Tailwind CSS                  Styling and responsive design

  . Axios                         API communication

  . JSON Server                   Mock REST API

  . Vite                          Development and bulid tool


=> Application Flow :

    Dashboard
        |
    Movie Listing
        |
    Select Movie
        |
    View Movie Details
        |
    Select Show
        |
    Select Seats
        |
    Review Booking
        |
    Confirm Booking
        |
    Booking History


=> API :

    The application uses JSON Server as a mock REST API

    Example resources:

    /movies
    /shows
    /theatres
    /bookings


    Example API configuration:

    const axiosInstance = axios.create({
      baseURL: "https://json-server-api-oxsu.onrender.com",

    });

    