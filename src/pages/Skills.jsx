import React from 'react'

const Skills = () => {
    return (
        <section id="skills" className="bg-white py-16 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
                    ทักษะของฉัน
                </h2>
                <p className="text-center text-gray-600 mb-12">
                    ฉันมีทักษะใน HTML, CSS, JavaScript, React และอื่นๆ ต่อไปนี้คือทักษะหลักของฉัน:
                </p>
                <div className="flex flex-wrap justify-center gap-12">
                    <div className="flex flex-col items-center transition-transform duration-300 hover:scale-110">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" className="w-28 h-28 mb-2" />
                        <span className="font-semibold mt-2 text-lg">HTML</span>
                    </div>
                    <div className="flex flex-col items-center transition-transform duration-300 hover:scale-110">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" className="w-28 h-28 mb-2" />
                        <span className="font-semibold mt-2 text-lg">CSS</span>
                    </div>
                    <div className="flex flex-col items-center transition-transform duration-300 hover:scale-110">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-28 h-28 mb-2" />
                        <span className="font-semibold mt-2 text-lg">JavaScript</span>
                    </div>
                    <div className="flex flex-col items-center transition-transform duration-300 hover:scale-110">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-28 h-28 mb-2" />
                        <span className="font-semibold mt-2 text-lg">React</span>
                    </div>
                    <div className="flex flex-col items-center transition-transform duration-300 hover:scale-110">
                        <img src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" alt="TailwindCSS" className="w-28 h-28 mb-2" />
                        <span className="font-semibold mt-2 text-lg">TailwindCSS</span>
                    </div>
                    <div className="flex flex-col items-center transition-transform duration-300 hover:scale-110">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-28 h-28 mb-2" />
                        <span className="font-semibold mt-2 text-lg">Node.js</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills