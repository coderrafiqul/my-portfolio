import { FaLightbulb, FaPaintBrush, FaCode } from "react-icons/fa";
import { motion } from "framer-motion";
function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6 ">
        {/* heading */}
        <h2 className="text-3xl font-bold text-center mb-4">
          About
          <span className="text-purple">me</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
          beatae eveniet exercitationem consectetur accusamus cum nesciunt
          veritatis obcaecati repellendus soluta?
        </p>
        {/* img + my journey */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* img */}
          <div className="md:w-1/2 rounded-2xl overflow-hidden">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-full h-full object-cover"
              src="./b.jpg"
              alt="img"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6 ">my journey</h3>
              <p className="text-gray-300 mb-6 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
                blanditiis modi quos soluta. Cumque repudiandae debitis corporis
                voluptatibus voluptatum dignissimos quod, veritatis iusto
                obcaecati qui.
              </p>
              <p className="text-gray-300 mb-12 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
                blanditiis modi quos soluta. Cumque repudiandae debitis corporis
                voluptatibus voluptatum dignissimos quod, veritatis iusto
                obcaecati qui.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
                <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer ">
                  <div>
                    <div className="text-purple text-4xl mb-4">
                      <FaLightbulb />
                    </div>

                    <h3 className="text-xi font-semibold mb-3">Innovative</h3>
                    <p className="text-gray-400">
                      I love creating unique solutions to complex problems with
                      cutting-edge technologies.
                    </p>
                  </div>
                </div>

                <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer ">
                  <div>
                    <div className="text-purple text-4xl mb-4">
                      <FaPaintBrush />
                    </div>

                    <h3 className="text-xi font-semibold mb-3">
                      Design Oriented
                    </h3>
                    <p className="text-gray-400">
                      Beautiful design and user experience are at the heart of
                      everything I create.
                    </p>
                  </div>
                </div>

                <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer ">
                  <div>
                    <div className="text-purple text-4xl mb-4">
                      <FaCode />
                    </div>

                    <h3 className="text-xi font-semibold mb-3">Clean Code</h3>
                    <p className="text-gray-400">
                      I write maintainable, efficient code following best
                      practices and modern patterns.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
