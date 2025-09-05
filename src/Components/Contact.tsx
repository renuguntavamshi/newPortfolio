import {
  Send,
  Github,
  Linkedin,
} from "lucide-react";
import { useState, useRef,useEffect } from "react";
import emailjs from "@emailjs/browser";
import { motion, useInView } from "motion/react";
import { log } from "console";

const formVariant = {
  initial: { x: "-100vw", opacity: 0 },
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 1, staggerChildren: 0.1 },
  },
};

export default function Contact() {
  const form = useRef<HTMLFormElement | null>(null);
  const [btnMove, setBtnMove] = useState(false);

  const toggleBtn = () => setBtnMove(!btnMove);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

      emailjs
      .sendForm(//service_id, template_id,public_key
        "service_0uko15f",
        "template_ewqkdfd", // <-- Updated Template ID
        form.current,
        "HsG9bD4YxeNWQnM_6"
      )
      .then(
        () => {
          toggleBtn();
          alert("Message sent successfully!");
          form.current?.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          alert("Something went wrong. Please try again.");
        }
      );
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50px",//Start early or late(positive advances it & negative delays it),negative makes it shrink to so and so %
    once:true //run only once
, amount:0.5 //how much of element should be visible
  });
console.log("COntacts")
    return (
    <>
      <motion.div ref={ref} id="contact" className="flex px-5 md:px-20 font-bold text-green-600">
        <motion.h2
          variants={formVariant}
          initial="initial"
          animate={isInView && "animate"}
          className="text-green text-2xl font-medium"
        >
          Contact
        </motion.h2>
      </motion.div>

      <motion.div
        initial="initial"
        animate={isInView && "animate"}
        className="w-full grid gap-y-12 lg:grid-cols-2 px-4 md:px-12"
      >
        <motion.div variants={formVariant} className="lg:grid-cols-1">
          <div className="py-6 px-3 md:p-8">
            <form ref={form} onSubmit={sendEmail}>
              <motion.div variants={formVariant} className="mb-4">
                <label htmlFor="name" className="block mb-2 text-lg font-semibold">
                  Name :
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Full Name"
                  name="name"
                  className="w-full md:w-[100%] p-2 border border-[#1f2129af] bg-slate-black outline-none text-base rounded-md focus:border-[#457c14]"
                  required
                />
              </motion.div>

              <motion.div variants={formVariant} className="mb-4">
                <label htmlFor="email" className="block mb-2 text-lg font-semibold">
                  Email :
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="name@domain.com"
                  name="email"
                  className="w-full md:w-[100%] p-2 border border-[#1f2129af] bg-slate-black outline-none text-base rounded-md focus:border-[#457c14]"
                  required
                />
              </motion.div>

              <motion.div variants={formVariant} className="mb-4">
                <label htmlFor="message" className="block mb-2 text-lg font-semibold">
                  Message :
                </label>
                <textarea
                  cols={30}
                  rows={4}
                  placeholder="Write something..."
                  name="message"
                  className="w-full md:w-[100%] p-2 border border-[#1f2129af] bg-slate-black outline-none text-base rounded-md focus:border-[#457c14]"
                  required
                />
              </motion.div>

              <button
                type="submit"
                className="cursor-pointer relative h-10 w-24 overflow-hidden text-green text-lg font-medium rounded-3xl bg-green-500 transition-all duration-300 hover:bg-green-700 hover:text-white"
              >
                <p
                  className={
                    btnMove
                      ? `absolute top-[50%] -right-[85%] -translate-x-[50%] -translate-y-[50%]`
                      : `absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%]`
                  }
                >
                  Send
                </p>
                <div
                  className={
                    btnMove
                      ? `absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] transition-all duration-300`
                      : `absolute top-[50%] -left-[50%] -translate-x-[50%] -translate-y-[50%] transition-all duration-300`
                  }
                >
                  <Send size={25} />
                </div>
              </button>
            </form>
          </div>
        </motion.div>

        <motion.div variants={formVariant} className="flex justify-center items-center flex-col gap-5">
          <motion.div variants={formVariant} className="flex items-center justify-center">
            <img
              src="Mask group.png"
              alt="Profile Picture"
              width={150}
              height={150}
              className="rounded-full opacity-100 transition-all duration-300 hover:opacity-50"
            />
          </motion.div>

          <motion.h4 variants={formVariant} className="text-shade-green text-2xl font-semibold">
            Connect with me
          </motion.h4>

          <motion.div variants={formVariant} className="flex gap-8 items-center">
            <a href="https://github.com/renuguntavamshi" target="_blank">
              <Github size={45} className="bg-black text-white rounded-full cursor-pointer transition-all duration-300 hover:scale-[1.1]" />
            </a>
            <a href="https://www.linkedin.com/in/vamshi-krishna-76b64a238/" target="_blank">
              <Linkedin size={40} className="bg-white text-linkedin-color rounded-md cursor-pointer transition-all duration-300 hover:scale-[1.1]" />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}
