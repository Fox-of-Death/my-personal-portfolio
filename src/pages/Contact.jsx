import React from 'react'

const Contact = () => {
    return (
        <section id="contact" className="py-16 px-6">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-6 text-pink-400 drop-shadow">
                    ติดต่อฉัน
                </h2>
                <p className="text-center text-gray-700 mb-12 text-lg">
                    หากคุณมีคำถามหรือข้อเสนอแนะ สามารถติดต่อฉันผ่านช่องทางต่าง ๆ ด้านล่างนี้
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center mb-16">
                    {/* Email */}
                    <div className="flex flex-col items-center bg-white rounded-2xl shadow-xl py-10 px-4 hover:scale-105 transition-transform duration-300">
                        <i className="bi bi-envelope-fill text-6xl mb-4 text-pink-400"></i>
                        <span className="font-semibold text-lg mb-2 text-center break-words">
                            weerayut19082549@gmail.com
                        </span>
                        <span className="text-gray-500">อีเมล</span>
                    </div>
                    {/* Phone */}
                    <div className="flex flex-col items-center bg-white rounded-2xl shadow-xl py-10 px-4 hover:scale-105 transition-transform duration-300">
                        <i className="bi bi-telephone-fill text-6xl mb-4 text-pink-400"></i>
                        <span className="font-semibold text-lg mb-2">+66 098-345-3519</span>
                        <span className="text-gray-500">เบอร์โทร</span>
                    </div>
                    {/* GitHub */}
                    <div className="flex flex-col items-center bg-white rounded-2xl shadow-xl py-10 px-4 hover:scale-105 transition-transform duration-300">
                        <i className="bi bi-github text-6xl mb-4 text-pink-400"></i>
                        <a
                            href="https://github.com/Fox-of-Death"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-lg mb-2 hover:underline break-words text-center"
                        >
                            GitHub Fox-of-Death
                        </a>
                        <button
                            className="flex items-center gap-2 mt-4 px-4 py-2 bg-pink-400 text-white rounded-lg hover:bg-purple-700 transition"
                            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                        >
                            <i className="bi bi-chat-dots"></i>
                            ติดต่อผ่านแบบฟอร์ม
                        </button>
                    </div>
                </div>
                {/* Contact Form */}
                <div className="max-w-xl mx-auto mt-8 bg-white rounded-2xl shadow-xl p-8">
                    <h3 className="text-2xl font-bold mb-6 text-pink-400 text-center">แบบฟอร์มติดต่อ</h3>
                    <form>
                        <div className="mb-4">
                            <label className="block mb-2 text-gray-700 font-semibold">ชื่อของคุณ</label>
                            <input type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" placeholder="ชื่อ" />
                        </div>
                        <div className="mb-4">
                            <label className="block mb-2 text-gray-700 font-semibold">อีเมล</label>
                            <input type="email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" placeholder="อีเมล" />
                        </div>
                        <div className="mb-4">
                            <label className="block mb-2 text-gray-700 font-semibold">ข้อความ</label>
                            <textarea className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" rows="4" placeholder="ข้อความ"></textarea>
                        </div>
                        <button type="submit" className="bg-pink-400 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition w-full font-bold text-lg">
                            ส่งข้อความ
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact