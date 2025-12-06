"use client"; // <-- Add this at the very top

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Reham Gamal",
    text: "المكان جميل جداً بجد والديزرت تحفه والدرينكس تحفه التحفه ♥️♥️♥️✨ والاجواء بيرفيكت حقيقي ♥️ وشكراً يا مروان علي استقبالك الجميل الخفيف ✨✨✨♥️"
  },
  {
    name: "Youssef Shoieb",
    text: "The place just pulls you in from the outside, very cozy and vintage. Service is great, food is amazing and we had one of the best cheesecakes in a long time. 10/10."
  },
  {
    name: "風清雲淡",
    text: "The atmosphere and service at this café are absolutely top-tier—they’ve set the bar for what a great café experience should be!"
  },
  {
    name: "Eno Mohamed",
    text: "كل حاجة تحفة بجد المكان والأجواء الكوالتى والاصطف تحفة حقيقى ♥♥ مش اخر مرة بجد"
  },
  {
    name: "maud cober",
    text: "We had a wonderful experience here. The service was warm and attentive, and the staff gave just that little bit of extra attention that made it feel truly welcoming. The atmosphere was great, with a fun and thoughtfully designed interior."
  },
];

export default function ReviewSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000); // change review every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-20 px-10 bg-[#4a0000] text-[#2b2b3b]">
      <h2 className="text-4xl font-bold text-center mb-10  text-[#faf8f6]">Customer Reviews</h2>

      <div className="max-w-4xl mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="p-6 bg-white rounded-xl shadow-md text-center"
          >
            <p className="mb-4">{reviews[current].text}</p>
            <span className="font-bold block">{reviews[current].name}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
