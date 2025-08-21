import React from 'react'
import 'bootstrap-icons/font/bootstrap-icons.css';

const Home = () => {
  return (
    <section id="home" className="h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/82/cf/db/82cfdb751feb1f38f60722d82fb52576.jpg')" }}>
      <div className="bg-black/60 absolute inset-0"></div>

      <div className="text-center px-6 relative z-10 text-white">
        <h1 className="text-5xl font-bold mb-4">สวัสดีครับ ผม Ball Weerayut</h1>
        <h2 className="text-2xl mb-4">Frontend Developer | React | UI/UX Enthusiast</h2>
        <p className="text-lg mb-6">ผมชอบสร้างเว็บไซต์ที่สวยงาม ใช้งานง่าย และมีประสิทธิภาพ</p>
        <a href="#projects" className="px-6 py-3 bg-pink-400 text-white rounded-lg shadow hover:bg-pink-500 transition">ดูโปรเจกต์ของฉัน</a>
      </div>
    </section>
  )
}

export default Home
