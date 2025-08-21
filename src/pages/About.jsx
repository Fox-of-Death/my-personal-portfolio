import React from 'react'

const About = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center bg-white py-16 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6 text-gray-800">เกี่ยวกับฉัน</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    สวัสดีครับ ผมชื่อ <span className="font-semibold">Ball Weerayut</span> 👋
                    ผมเป็น <span className="font-semibold">Frontend Developer</span> ที่ชื่นชอบการสร้างเว็บไซต์
                    ที่สวยงามและใช้งานง่าย
                    มีความสนใจในด้าน <span className="text-blue-500">React</span>, UI/UX และการออกแบบระบบที่ช่วยให้ผู้ใช้ประทับใจ
                </p>

                <div className="flex justify-center mb-6">
                    <img src="https://cdn.discordapp.com/attachments/910569249074970724/1408124584179531966/Profile.jpg?ex=68a899b6&is=68a74836&hm=936cbc0381f1d242c84524d7fb8bf6fb175ffd4da2396ed0dfe039fce500a42d&" alt="Ball Weerayut" className="w-40 h-40 object-cover rounded-full shadow-lg" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-md transition">
                        <h3 className="font-bold text-xl mb-2">🎨 UI/UX</h3>
                        <p className="text-gray-600 text-sm">ชอบออกแบบประสบการณ์ผู้ใช้ที่เรียบง่ายและใช้งานสะดวก</p>
                    </div>

                    <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-md transition">
                        <h3 className="font-bold text-xl mb-2">⚛️ React</h3>
                        <p className="text-gray-600 text-sm">ถนัดการพัฒนาเว็บด้วย React และเครื่องมือ ecosystem ที่เกี่ยวข้อง</p>
                    </div>

                    <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-md transition">
                        <h3 className="font-bold text-xl mb-2">🚀 เป้าหมาย</h3>
                        <p className="text-gray-600 text-sm">มุ่งมั่นที่จะพัฒนาทักษะใหม่ๆ และสร้างโปรเจกต์ที่มีคุณค่า</p>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default About