function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      <div className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold">
          TravelAI
        </h1>

        <div className="flex gap-8 text-gray-400">
          <p>Home</p>
          <p>Trips</p>
          <p>Bookings</p>
          <p>Profile</p>
        </div>
      </div>

      <div className="px-10 mt-20">

        <div className="border-l-4 border-orange-500 pl-6">
          <h1 className="text-7xl font-bold">
            PLAN YOUR
            <br />
            NEXT TRIP
          </h1>
        </div>

        <input
          type="text"
          placeholder="Where do you want to go?"
          className="
            mt-10
            w-full
            p-5
            rounded-2xl
            bg-zinc-900
            outline-none
          "
        />
        <div className="grid grid-cols-3 gap-6 mt-10">

  <div className="bg-zinc-900 rounded-3xl overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1537996194471-e657df975ab4"
      alt="Bali"
      className="w-full h-60 object-cover"
    />

    <div className="p-4">
      <h3 className="text-xl font-semibold">
        Bali
      </h3>

      <p className="text-gray-400">
        Indonesia
      </p>
    </div>
  </div>

  <div className="bg-zinc-900 rounded-3xl p-6">
    <h2 className="text-2xl font-bold mb-4">
      AI Agents
    </h2>

    <div className="space-y-4">
      <p>🧠 Planner Agent</p>
      <p>🌦 Weather Agent</p>
      <p>🏨 Hotel Agent</p>
      <p>💰 Budget Agent</p>
      <p>🚗 Transport Agent</p>
    </div>
  </div>

  <div className="bg-zinc-900 rounded-3xl p-6">
    <h2 className="text-2xl font-bold mb-4">
      Trip Summary
    </h2>

    <p>Destination : Bali</p>
    <p>Days : 6</p>
    <p>Budget : ₹50,000</p>

    <button
      className="
      mt-6
      bg-orange-500
      px-5
      py-3
      rounded-xl
      "
    >
      Generate Plan
    </button>
  </div>

</div>

      </div>

    </div>
  )
}

export default App