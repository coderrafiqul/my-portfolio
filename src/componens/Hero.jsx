import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-20 pb-16 bg-linear-to-r from-dark-100 "
    >
      <div className="container px-6 flex flex-col md:flex-row mx-auto items-center justify-between">
        <div className="w-full md:w-1/2 mb-10 md:mb-0 ">
          <h1 className="text-2xl md:text-6xl font-bold mb-4 rafiq">
            Hello, I'm <span className="text-purple">Rafiqul Islam</span>
          </h1>
          <h2 className="text-1xl text-amber-300 md:text-4xl font-semibold mb-6 full">
            Full Stack Developer
          </h2>
          <p className="text-white/60 mb-8">
            I'm a passionate Full Stack Developer, specializing in building
            scalable, secure and user-friendly web applications.
          </p>
          <div className="flex gap-5">
            <a
              className="px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 "
              href="#"
            >
              view work
            </a>
            <a
              className="px-6 py-3 border border-purple/ rounded-lg font-medium hover:bg-purple/20 transition decoration-purple-300"
              href="#"
            >
              Contact My
            </a>
          </div>
          {/* right side img */}
        </div>
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <div className="relative  w-70 h-70 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-linear-to-r from-purple to-pink animate-plues-slow opacity-70   ">
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                className="absolute rounded-full object-cover z-10 animate-float w-70 h-70 md:w-80 md:h-80"
                src="./a.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Hero;
