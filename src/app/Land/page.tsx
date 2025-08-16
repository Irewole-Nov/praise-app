"use client";
import Image from "next/image";
import Link from "next/link";
import { eventNames } from "process";
import { useState } from "react";

export default function Home() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState("");

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) {
      alert("Only numbers allowed")
      return};

    let bmiValue = parseFloat((w / (h * h)).toFixed(2));
    setBmi(bmiValue);

    let cat = "";
    if (bmiValue < 18.5) cat = "Underweight";
    else if (bmiValue < 24.9) cat = "Normal weight";
    else if (bmiValue < 29.9) cat = "Overweight";
    else cat = "Obesity";

    setCategory(cat);
  };

  return (
    <div>
        <nav className="bg-fuchsia-50 sticky top-0 left-0 z-30" >
            <div className = "py-5 px-21 flex justify-between items-center"> 
                <Image src="/brand-icon.png" alt=""  width={72} height={40} />
                <div className="space-x-10 text-blue-950">
                    <Link href = "#">Home</Link>
                    <Link href = "#">About</Link>
                    <Link href = "#">Sermon</Link>
                    <Link href = "#">Event</Link>
                    <Link href = "#">Give</Link>
                    <Link href = "#" className=" underline">Menu</Link>
                </div>
            </div>
        </nav>
        <div className="h-screen relative">
            <Image src="/praise.png" alt="" fill />
        </div>
        <section className="bg-white py-16 px-6 md:px-12 lg:px-20">
      
      <div className="max-w-5xl mx-auto text-center md:text-left">
        <h3 className="text-sm uppercase text-gray-500 tracking-wide mb-2">
          About us
        </h3>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
          Outpouring faith is a church that believes in Jesus, a church that loves God and people.
        </h2>
        <p className="mt-6 text-gray-600 leading-relaxed max-w-3xl">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
          Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, 
          when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p>
      </div>
      
     <div className="relative w-[600px] md:w-[800px] h-[120px] flex justify-center md:justify-start mt-10 pl-6 md:pl-12">
      <Image
        src="/Frame 55.png"
        alt="Our Vision"
        fill
        className="object-contain"
      />
    </div>
      </section>
    </div>
  );
}
