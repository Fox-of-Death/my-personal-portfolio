import React from 'react'

const Education = () => {
    return (
        <section id="education" className=" bg-gray-100 py-16 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
                    การศึกษา
                </h2>
                <p className="text-center text-gray-600 mb-12">
                    ฉันจบการศึกษาจากมหาวิทยาลัยเชียงใหม่ ภาควิชาวิทยาการคอมพิวเตอร์
                    คณะวิทยาศาสตร์ สาขาวิชาเทคโนโลยีสารสนเทศ รุ่นที่ 25
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* ประวัติส่วนตัว */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">ประวัติส่วนตัว</h3>
                        <p className="text-gray-600">
                            ฉันเกิดที่จังหวัดเชียงใหม่ เติบโตมากับครอบครัวที่สนับสนุนด้านการศึกษา
                            มีความสนใจในเทคโนโลยีและการออกแบบตั้งแต่เด็ก
                        </p>
                    </div>

                    {/* ความสามารถ */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">ความสามารถ</h3>
                        <p className="text-gray-600">
                            ฉันมีทักษะในการเขียนโปรแกรมด้วยภาษา Python, JavaScript, React และ Node.js
                            รวมถึงการออกแบบเว็บไซต์และการวิเคราะห์ข้อมูล
                        </p>
                    </div>

                    {/* เป้าหมายในอาชีพ */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">เป้าหมายในอาชีพ</h3>
                        <p className="text-gray-600">
                            เป้าหมายของฉันคือการเป็นนักพัฒนา Full Stack ที่สามารถสร้างแอปพลิเคชันที่มีประสิทธิภาพ
                            และช่วยแก้ปัญหาให้กับผู้ใช้งานอย่างสร้างสรรค์
                        </p>
                    </div>

                    {/* สิ่งที่ฉันชื่นชอบ */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">สิ่งที่ฉันชื่นชอบ</h3>
                        <p className="text-gray-600">
                            ฉันชอบอ่านหนังสือเกี่ยวกับเทคโนโลยี เล่นดนตรี และออกกำลังกาย
                            รวมถึงการเดินทางท่องเที่ยวเพื่อเปิดประสบการณ์ใหม่ ๆ
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Education