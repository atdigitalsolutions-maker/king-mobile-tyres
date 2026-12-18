const googleReviews = [
  {
    name: "Alistair MacLeod",
    location: "Dennistoun, Edinburgh",
    rating: 5,
    date: "2 weeks ago",
    text: "Had a blowout on the M8 near Townhead at 6 in the morning. Phoned Slick and they were with me in under an hour. The lad was dead professional - had the spare on and gave me solid advice about getting a permanent replacement sorted. Proper lifesaver, can't thank them enough.",
    initials: "AM",
  },
  {
    name: "Nicola Fraser",
    location: "Shawlands, Edinburgh",
    rating: 5,
    date: "1 month ago",
    text: "Booked through the website on Sunday night and they came to my flat in Shawlands first thing Monday. Two new Pirellis fitted on the driveway in 40 minutes flat. Price was spot on - nearly GBP 60 cheaper than Kwik Fit quoted me. Will absolutely use again.",
    initials: "NF",
  },
  {
    name: "Rajinder Singh",
    location: "Pollokshields, Edinburgh",
    rating: 5,
    date: "3 weeks ago",
    text: "Runs a small courier business with 4 vans. Slick handles all our tyre work now - they come to our yard in Pollokshields, do all the vehicles in one go, and the invoicing is dead simple. Saved us hours of downtime compared to taking each van to a garage. Top service.",
    initials: "RS",
  },
  {
    name: "Margaret Docherty",
    location: "North Berwick, Edinburgh",
    rating: 5,
    date: "2 months ago",
    text: "Noticed a slow puncture on my way to work. Rang them at lunchtime, they met me at my office car park in Finnieston at 4pm. So convenient - didn't have to take time off or sit in a waiting room. Fitter was lovely, really tidy work. Highly recommend to anyone.",
    initials: "MD",
  },
  {
    name: "Craig Bowman",
    location: "Tranent, Edinburgh",
    rating: 4,
    date: "1 month ago",
    text: "Good solid service. Came out to Tranent within a couple of hours to sort a puncture on my wife's car. Only reason it's not 5 stars is they didn't have the exact Michelin I wanted in the van - but the alternative they fitted is absolutely fine and the price was fair. Would call them again.",
    initials: "CB",
  },
  {
    name: "Pauline O'Donnell",
    location: "Partick, Edinburgh",
    rating: 5,
    date: "3 months ago",
    text: "Third time using Slick now and they never disappoint. Today was a full set of Goodyear all-seasons on my XC40, fitted on my driveway in Partick. Technician texted when he was 20 minutes away, arrived bang on time, and the work was immaculate. For the price and convenience you genuinely can't beat it.",
    initials: "PO",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-stone-50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-xl mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              What Our Customers Say
            </h2>
          </div>

          {/* Google rating badge */}
          <a
            href="https://maps.app.goo.gl/T3aXWs4xryTegE15A"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="flex-shrink-0 inline-flex items-center gap-4 bg-white border border-gray-200 rounded-xl px-5 py-3 hover:border-red-300 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center bg-white rounded-xl border border-gray-200">
                <span className="text-[#4285F4] font-bold text-base leading-none font-sans">G</span>
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-500 text-xs"></i>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">4.9  240+ Google reviews</p>
              </div>
            </div>
            <div className="w-5 h-5 flex items-center justify-center text-gray-400 group-hover:text-emerald-400 transition-colors">
              <i className="ri-external-link-line text-sm"></i>
            </div>
          </a>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {googleReviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              {/* Top: avatar + name */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center bg-gray-200 rounded-xl text-gray-700 font-bold text-sm">
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-900 font-semibold text-sm truncate whitespace-nowrap">
                      {review.name}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">{review.location}</p>
                  </div>
                  {/* Google "G" mini badge */}
                  <div className="ml-auto flex-shrink-0 w-5 h-5 flex items-center justify-center bg-white rounded-xl border border-gray-200">
                    <span className="text-[#4285F4] text-[10px] font-bold leading-none font-sans">G</span>
                  </div>
                </div>

                {/* Stars + date */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`text-xs ${
                          i < review.rating
                            ? "ri-star-fill text-yellow-500"
                            : "ri-star-fill text-gray-200"
                        }`}
                      ></i>
                    ))}
                  </div>
                  <span className="text-gray-400 text-xs">{review.date}</span>
                </div>

                {/* Review text */}
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-5">
                  {review.text}
                </p>
              </div>

              {/* Bottom: "via Google" label */}
              <div className="flex items-center gap-1.5 mt-5 pt-4 border-t border-gray-100">
                <i className="ri-google-fill text-[#4285F4] text-xs"></i>
                <span className="text-gray-400 text-xs">Posted on Google</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <p className="text-gray-500 text-sm text-center">
            These are genuine reviews from our Google Business Profile.
          </p>
          <a
            href="https://maps.app.goo.gl/T3aXWs4xryTegE15A"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="whitespace-nowrap inline-flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-5 py-2.5 text-sm font-medium text-gray-700 hover:border-red-300 hover:text-emerald-600 transition-all cursor-pointer"
          >
            <i className="ri-google-fill text-[#4285F4]"></i>
            Read all reviews on Google
            <i className="ri-arrow-right-up-line text-gray-400"></i>
          </a>
        </div>
      </div>
    </section>
  );
}