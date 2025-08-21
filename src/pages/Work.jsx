import React from 'react'

const Work = () => {
  return (
    <section id="work" className="w-full bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
          ประสบการณ์ทำงาน
        </h2>
        <p className="text-center text-gray-600 mb-12">
          ขณะนี้ยังไม่มีประสบการณ์ทำงานอย่างเป็นทางการ แต่มีความตั้งใจที่จะเรียนรู้และพัฒนาตนเองในสายงานที่เกี่ยวข้องกับเทคโนโลยีสารสนเทศ
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ตัวอย่างงานหรือโปรเจกต์ */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2 text-gray-800">โปรเจกต์ส่วนตัว</h3>
            <p className="text-gray-600">
              สร้างเว็บไซต์ Portfolio ด้วย React เพื่อแสดงข้อมูลส่วนตัวและผลงาน
            </p>
          </div>
          {/* ทักษะที่เกี่ยวข้อง */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2 text-gray-800">ทักษะที่เกี่ยวข้อง</h3>
            <p className="text-gray-600">
              มีความรู้พื้นฐานด้านการพัฒนาเว็บไซต์ การใช้งานโปรแกรมคอมพิวเตอร์ และการแก้ไขปัญหาเบื้องต้น
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Work