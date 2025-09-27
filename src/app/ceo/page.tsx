"use client"

import Image from "next/image"

export default function CeoPage() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-14 px-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00c7f1]">ABOUT US</h1>
          <p className="mt-3 text-[#00c7f1]">代表取締役　山下浩弥</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 md:gap-10 items-start">
          <div className="flex md:block justify-center">
            <div className="relative w-40 h-40 md:w-52 md:h-52 overflow-hidden rounded-full ring-2 ring-[#00c7f1]/30 shadow-md">
              <Image
                src="/ceo.jpg"
                alt="代表アバター"
                fill
                sizes="(max-width: 768px) 160px, 208px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-6 text-slate-800 leading-relaxed">
            <p>
              私は自ら実店舗の運営も行っております。その経験から、Web制作においては「ただサイトを作ること」ではなく、その先にある集客や売上拡大、ブランド価値の向上といった目的を達成することを一番に考えています。Webサイトはゴールではなく、お客様の目標を実現するための手段です。
            </p>
            <p>
              また、システム開発においては「業務効率化」や「利益率向上」といった経営に直結する成果を重視しています。業務フローを最適化し、日々の作業を省力化することで、利益を最大化する仕組みづくりをサポートいたします。
            </p>
            <p>
              Web制作とシステム開発、その両方の視点から、お客様のビジネスをより強く成長させるパートナーでありたいと考えています。
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-12 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-2 bg-[#e0f7fa] text-[#00bcd4] px-3 py-1 rounded-full">集客・売上支援</span>
          <span className="inline-flex items-center gap-2 bg-[#f3e8ff] text-[#8e24aa] px-3 py-1 rounded-full">ブランド価値向上</span>
          <span className="inline-flex items-center gap-2 bg-[#e8f5e9] text-[#43a047] px-3 py-1 rounded-full">業務効率化</span>
          <span className="inline-flex items-center gap-2 bg-[#fff3e0] text-[#fb8c00] px-3 py-1 rounded-full">利益最大化</span>
        </div>
      </div>
    </section>
  )
}
