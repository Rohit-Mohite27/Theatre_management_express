const bookings = [
    { id: 1, customer: "John Doe", show: "Romeo & Juliet", seats: 2, status: "Confirmed" },
    { id: 2, customer: "Ayesha Khan", show: "Hamlet", seats: 4, status: "Pending" },
    { id: 3, customer: "Rahul Sharma", show: "Othello", seats: 1, status: "Confirmed" },
    { id: 4, customer: "Maria Lee", show: "Macbeth", seats: 3, status: "Cancelled" },
  ];
  
  export default function BookingsTable() {
    return (
      <div className="rounded-2xl border border-gray-800/40 bg-[#16181E] p-6 shadow-lg h-full">
        <h3 className="text-base font-bold tracking-wide text-white mb-5">
          Recent Bookings
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800/60 text-xs font-bold uppercase tracking-wider text-gray-500">
                <th className="pb-3">Customer</th>
                <th className="pb-3">Show</th>
                <th className="pb-3 text-center">Seats</th>
                <th className="pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/30 text-gray-300 font-medium">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-[#1C1E24]/30 transition-colors">
                  <td className="py-3.5 font-semibold text-white">{booking.customer}</td>
                  <td className="py-3.5 text-gray-400">{booking.show}</td>
                  <td className="py-3.5 text-center">{booking.seats}</td>
                  <td className="py-3.5 text-right">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        booking.status === "Confirmed"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : booking.status === "Pending"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }