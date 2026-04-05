export default function Contact() {
    return (
        <div>
            <div class="bg-slate-900 text-white py-24 flex justify-center">
                <div class="max-w-5xl w-full px-6">
                    <h2 class="text-4xl font-bold mb-10 border-b border-gray-600 pb-2">
                        CONTACT
                    </h2>

                    <form class="space-y-6">
                        <input type="text" placeholder="Nama"
                            class="w-full p-3 rounded-lg bg-slate-800 border border-gray-600 focus:outline-none" />

                        <input type="email" placeholder="Email"
                            class="w-full p-3 rounded-lg bg-slate-800 border border-gray-600 focus:outline-none" />

                        <textarea rows="5" placeholder="Pesan"
                            class="w-full p-3 rounded-lg bg-slate-800 border border-gray-600 focus:outline-none"></textarea>

                        <button class="bg-white text-slate-900 px-6 py-3 rounded-full hover:bg-gray-300 transition">
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </div>
        </div >
    )
}