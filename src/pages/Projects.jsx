import React from 'react'

const Projects = () => {
    return (
        <section id="projects" className="bg-gray-100 py-16 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
                    โปรเจกต์ของฉัน
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Portfolio Website</h3>
                        <p className="text-gray-600">
                            เว็บไซต์แสดงข้อมูลส่วนตัวและผลงาน สร้างด้วย React
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">โปรเจกต์ถังขยะแยกขยะเปียกและแห้ง</h3>
                        <p className="text-gray-600">
                            ระบบถังขยะอัจฉริยะสำหรับแยกขยะเปียกและขยะแห้ง ช่วยให้การจัดการขยะมีประสิทธิภาพมากขึ้น
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects