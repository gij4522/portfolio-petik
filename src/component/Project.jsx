export default function Project() {
    return (
        <div>
            <div class="bg-slate-900 text-white py-24 flex justify-center" id="project">
                <div class="max-w-5xl w-full px-6">
                    <h2 class="text-4xl font-bold mb-10 border-b border-gray-600 pb-2">
                        PROJECT
                    </h2>

                    <div class="grid md:grid-cols-2 gap-8">
                        <div class="bg-slate-800 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-lg transition">
                            <img src="/src/assets/KAI.png"
                                class="w-full h-48 object-cover" />

                            <div class="p-6">
                                <h3 class="text-xl font-semibold mb-2">TrainBooking</h3>
                                <p class="text-gray-400 mb-4">
                                    This website provides train ticket booking services, allowing users to easily search
                                    schedules, choose routes, and purchase tickets online quickly and conveniently.
                                </p>
                            </div>
                        </div>

                        <div class="bg-slate-800 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-lg transition">
                            <img src="/src/assets/ResepKu.png"
                                class="w-full h-48 object-cover" />

                            <div class="p-6">
                                <h3 class="text-xl font-semibold mb-2">ResepKu</h3>
                                <p class="text-gray-400 mb-4">
                                    This website features a collection of food and drink recipes from around the world that are
                                    easy to follow and can be made at home.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}