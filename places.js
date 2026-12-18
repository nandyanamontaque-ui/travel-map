// Your places. Edit this file to add, remove or change a pin.
//
// Each place needs: name, country, cc (the country's 3-digit code, used to
// color it on the map), lat, lon, when (what shows on the card) and
// month (YYYY-MM, used for ordering and the replay).
// Optional: note (one line on the card) and region.
//
// Find lat/lon by right-clicking a spot in Google Maps.
// Country codes: https://en.wikipedia.org/wiki/ISO_3166-1_numeric

window.SITE = {
  name: "Dyana",
  title: "Everywhere I've been",
  intro: "A pin for every place I've landed, and the trips that are coming next. Tap any pin.",
  home: { name: "Home base", country: "South Florida", lat: 26.0, lon: -80.25 }
};

window.BEEN = [
  { name: "Nashville", country: "United States", cc: "840", lat: 36.16, lon: -86.78, month: "2026-01", when: "College years, and on and off all of 2026", note: "Vanderbilt days." },
  { name: "Turks and Caicos", country: "Turks and Caicos", cc: "796", lat: 21.77, lon: -72.27, month: "2026-01", when: "January 2026", note: "Started the year on the beach with a friend." },
  { name: "Roatán", country: "Honduras", cc: "340", lat: 16.32, lon: -86.53, month: "2026-03", when: "March 2026", note: "Island time in the Bay Islands." },
  { name: "Seoul", country: "South Korea", cc: "410", lat: 37.57, lon: 126.98, month: "2026-05", when: "May and September 2026", note: "First stop in Asia, and good enough to come back to." },
  { name: "Hanoi", country: "Vietnam", cc: "704", lat: 21.03, lon: 105.85, month: "2026-05", when: "May and September 2026", note: "The way into Vietnam, twice." },
  { name: "Da Nang", country: "Vietnam", cc: "704", lat: 16.05, lon: 108.22, month: "2026-05", when: "Home base from May 2026", note: "Beach, coffee and the place I kept coming back to." },
  { name: "Ha Giang", country: "Vietnam", cc: "704", lat: 22.82, lon: 104.98, month: "2026-06", when: "Late May into June 2026", note: "Motorbike country in the far north." },
  { name: "Ninh Binh", country: "Vietnam", cc: "704", lat: 20.25, lon: 105.97, month: "2026-06", when: "June and September 2026", note: "Limestone valleys, then the train back down to Da Nang." },
  { name: "Ly Son Island", country: "Vietnam", cc: "704", lat: 15.38, lon: 109.12, month: "2026-06", when: "June 2026", note: "A wedding on the island." },
  { name: "Tokyo", country: "Japan", cc: "392", lat: 35.71, lon: 139.80, month: "2026-06", when: "June 2026", note: "Stayed in Asakusa." },
  { name: "Kyoto", country: "Japan", cc: "392", lat: 35.01, lon: 135.77, month: "2026-06", when: "June 2026", note: "Temples and slow mornings." },
  { name: "Osaka", country: "Japan", cc: "392", lat: 34.69, lon: 135.50, month: "2026-06", when: "June 2026", note: "Eating my way through the city." },
  { name: "Okinawa", country: "Japan", cc: "392", lat: 26.21, lon: 127.68, month: "2026-06", when: "June 2026", note: "Japan, but make it tropical." },
  { name: "Hong Kong", country: "Hong Kong", cc: "344", lat: 22.32, lon: 114.17, month: "2026-06", when: "June 2026", note: "Skyline and dim sum." },
  { name: "Bali", country: "Indonesia", cc: "360", lat: -8.65, lon: 115.22, month: "2026-07", when: "July 29 to August 1, 2026", note: "A few island days before heading home." },
  { name: "Taipei", country: "Taiwan", cc: "158", lat: 25.03, lon: 121.56, month: "2026-08", when: "August 2026", note: "Night markets, and the hop back to Da Nang." },
  { name: "Seattle", country: "United States", cc: "840", lat: 47.61, lon: -122.33, month: "2026-08", when: "August 2026", note: "Turned a long layover into a city day." },
  { name: "Houston", country: "United States", cc: "840", lat: 29.76, lon: -95.37, month: "2026-08", when: "August 2026", note: "Olivia Dean live with my best friend." },
  { name: "New York", country: "United States", cc: "840", lat: 40.71, lon: -74.0, month: "2026-08", when: "August and November 2026", note: "Work in August, a birthday weekend in November." },
  { name: "Chiang Mai", country: "Thailand", cc: "764", lat: 18.79, lon: 98.99, month: "2026-10", when: "October 2026", note: "Thailand with friends." },
  { name: "Pai", country: "Thailand", cc: "764", lat: 19.36, lon: 98.44, month: "2026-10", when: "October 2026", note: "Up the mountain road from Chiang Mai." },
  { name: "Bangkok", country: "Thailand", cc: "764", lat: 13.76, lon: 100.50, month: "2026-10", when: "October 2026", note: "The way out to LA." },
  { name: "Los Angeles", country: "United States", cc: "840", lat: 34.05, lon: -118.24, month: "2026-10", when: "October 2026", note: "Straight from Asia to the West Coast." },
  { name: "Las Vegas", country: "United States", cc: "840", lat: 36.17, lon: -115.14, month: "2026-10", when: "Late October 2026", note: "A Vegas weekend." },
  { name: "Buenos Aires", country: "Argentina", cc: "032", lat: -34.60, lon: -58.38, month: "2026-11", when: "Late November 2026", note: "First taste of South America." },
  { name: "Mar del Plata", country: "Argentina", cc: "032", lat: -38.00, lon: -57.56, month: "2026-12", when: "December 2026", note: "Summer by the Atlantic." },
  { name: "Córdoba", country: "Argentina", cc: "032", lat: -31.42, lon: -64.18, month: "2026-12", when: "December 2026", note: "The hills of central Argentina." }
];

// Coming up. date is YYYY-MM-DD for a countdown, or YYYY-MM when only the
// month is set. Each trip can drop one or more pins.
window.NEXT = [
  { trip: "Back to Mar del Plata", date: "2027-01-08", when: "January 8, 2027", note: "Back to the coast for the summer.",
    pins: [{ name: "Mar del Plata", country: "Argentina", cc: "032", lat: -38.00, lon: -57.56 }] },
  { trip: "Argentina's lakes district", date: "2027-03", when: "March to April 2027", note: "Hosting a Someplace group trip.",
    pins: [
      { name: "Bariloche", country: "Argentina", cc: "032", lat: -41.13, lon: -71.31 },
      { name: "San Martín de los Andes", country: "Argentina", cc: "032", lat: -40.16, lon: -71.35 }
    ] },
  { trip: "Peru", date: "2027-05-11", when: "May 11 to 19, 2027", note: "Hosting a Someplace group trip to the Sacred Valley and Machu Picchu.",
    pins: [
      { name: "Lima", country: "Peru", cc: "604", lat: -12.05, lon: -77.04 },
      { name: "Sacred Valley", country: "Peru", cc: "604", lat: -13.33, lon: -72.08 },
      { name: "Machu Picchu", country: "Peru", cc: "604", lat: -13.16, lon: -72.55 }
    ] },
  { trip: "Brazil", date: "2027-06", when: "June 2027", note: "Hosting a Someplace group trip.",
    pins: [{ name: "Rio de Janeiro", country: "Brazil", cc: "076", lat: -22.91, lon: -43.17 }] },
  { trip: "Colombia", date: "2027-06", when: "June 2027", note: "Hosting a Someplace group trip.",
    pins: [{ name: "Cartagena", country: "Colombia", cc: "170", lat: 10.39, lon: -75.48 }] }
];
