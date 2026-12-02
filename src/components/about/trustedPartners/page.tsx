import { GiCrystalBall } from "react-icons/gi";
import { FiArrowUpRight } from "react-icons/fi";
import detailCrystal from "../../../../public/about/Inkstone_detailed_crystal.png"
import crystalMaterialImg from "../../../../public/about/Engraved Crystal Heart Portrait.png"
import crystalCraftImg from "../../../../public/inkstone_service_2.png"
import crystalMemoryImg from "../../../../public/inkstone_service_3.png"
import crystalShowcaseImg from "../../../../public/about/Valentine's Day Gifts for Her.jpeg"
import Image from "next/image";
import Link from "next/link";

const TrustedPartners = () => {
    return(
        <div className="w-full">
            <section className="w-full">
                <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-10 md:pt-24">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
                        <div>
                            <div>
                                <span className="font-medium text-xs sm:text-sm px-3.5 py-1.5 tracking-tight rounded-md bg-[#e8e8e8] flex gap-2 items-center justify-center max-w-[250px]"><GiCrystalBall/> THE INKSTONE STANDARD</span>
                            </div>
                            <div className="mt-2 sm:mt-3">
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight sm:tracking-[-2px] md:tracking-[-3px] leading-tight text-gray-900">
                                    Made with care 
                                    <span className="block">Chosen with purpose.</span>
                                </h2>
                            </div>
                        </div>
                        <div className="w-full md:max-w-[400px]">
                            <p className="text-left md:text-right text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                                A closer look at the materials, people and attention to detail that shape our work.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12">
                        {/* Left column */}
                        <div className="w-full h-auto lg:h-[520px] flex flex-col gap-3 sm:gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:h-[300px]">
                                {/* Card 1: Premium Crystal Materials */}
                                <div className="group h-[320px] sm:min-h-0 sm:h-full w-full bg-amber-50 rounded-3xl border border-amber-100/60 shadow-sm flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                                    <div className="relative h-[200px] sm:h-[138px] w-full rounded-2xl overflow-hidden bg-neutral-900 shrink-0">
                                        <Image
                                            src={crystalMaterialImg}
                                            alt="Optical K9 Crystal clarity"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute top-2 left-2 rounded-full bg-black/65 backdrop-blur-xs px-2 py-0.5 text-[10px] font-medium tracking-wider text-amber-100">
                                            01
                                        </span>
                                    </div>
                                    <div className="pt-3 flex p-3.5 flex-col justify-end flex-1">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-900/60">
                                            Materials
                                        </span>
                                        <h3 className="text-sm sm:text-[15px] font-medium tracking-tight text-gray-900 leading-snug mt-0.5">
                                            Optical K9 Crystal
                                        </h3>
                                        <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed mt-1 line-clamp-3">
                                            Pure, lead-free crystal chosen for brilliant light refraction.
                                        </p>
                                    </div>
                                </div>

                                {/* Card 2: Precision Craftsmanship */}
                                <div className="group h-[320px] sm:min-h-0 sm:h-full w-full bg-amber-50 rounded-3xl border border-amber-100/60 shadow-sm flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                                    <div className="relative h-[200px] sm:h-[138px] w-full rounded-2xl overflow-hidden bg-neutral-900 shrink-0">
                                        <Image
                                            src={crystalCraftImg}
                                            alt="Precision 3D laser crystal engraving"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute top-2 left-2 rounded-full bg-black/65 backdrop-blur-xs px-2 py-0.5 text-[10px] font-medium tracking-wider text-amber-100">
                                            02
                                        </span>
                                    </div>
                                    <div className="pt-3 flex p-3.5 flex-col justify-end flex-1">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-900/60">
                                            Craftsmanship
                                        </span>
                                        <h3 className="text-sm sm:text-[15px] font-medium tracking-tight text-gray-900 leading-snug mt-0.5">
                                            Precision Etching
                                        </h3>
                                        <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed mt-1 line-clamp-3">
                                            Sub-surface laser detailing carved with microscopic care.
                                        </p>
                                    </div>
                                </div>

                                {/* Card 3: Personalised Memories */}
                                <div className="group h-[320px] sm:min-h-0 sm:h-full w-full bg-amber-50 rounded-3xl border border-amber-100/60 shadow-sm flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                                    <div className="relative h-[200px] sm:h-[138px] w-full rounded-2xl overflow-hidden bg-neutral-900 shrink-0">
                                        <Image
                                            src={crystalMemoryImg}
                                            alt="Personalised crystal keepsake portrait"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute top-2 left-2 rounded-full bg-black/65 backdrop-blur-xs px-2 py-0.5 text-[10px] font-medium tracking-wider text-amber-100">
                                            03
                                        </span>
                                    </div>
                                    <div className="pt-3 p-3.5 flex flex-col justify-end flex-1">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-900/60">
                                            Keepsakes
                                        </span>
                                        <h3 className="text-sm sm:text-[15px] font-medium tracking-tight text-gray-900 leading-snug mt-0.5">
                                            Personalised Stories
                                        </h3>
                                        <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed mt-1 line-clamp-3">
                                            Cherished portraits preserved forever in luminous form.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Showcase Banner */}
                            <div className="group relative w-full bg-[#000] min-h-[180px] sm:min-h-[190px] lg:flex-1 rounded-3xl overflow-hidden p-5 sm:p-6 flex items-center justify-between gap-4 border border-black/10">
                                <div className="pointer-events-none absolute -left-10 -bottom-12 h-40 w-40 rounded-full bg-amber-100/10 blur-3xl" />
                                <div className="relative z-10 flex flex-col justify-between h-full max-w-[64%] sm:max-w-[62%]">
                                    <div>
                                        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#ffea00]" />
                                            InkStone Collection
                                        </span>
                                        <h4 className="text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-white leading-snug mt-2">
                                            Light &amp; memory, <span className="text-neutral-400">sculpted to endure.</span>
                                        </h4>
                                    </div>
                                    <div className="mt-4 flex items-center gap-3">
                                        <Link
                                            href="/product"
                                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition-colors duration-200 hover:bg-[#ffea00]"
                                        >
                                            Explore Crystals
                                            <FiArrowUpRight className="text-sm" />
                                        </Link>
                                        <span className="hidden sm:inline text-[11px] text-neutral-500">
                                            Custom &amp; Ready-to-Ship
                                        </span>
                                    </div>
                                </div>
                                <div className="relative z-10 w-28 sm:w-36 md:w-44 h-36 sm:h-40 lg:h-full rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-neutral-900">
                                    <Image
                                        src={crystalShowcaseImg}
                                        alt="InkStone crystal collection showcase"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/30" />
                                </div>
                            </div>
                        </div>

                        {/* Right column */}
                        <div className="w-full bg-[#e3e3e2] rounded-3xl flex flex-col sm:flex-row gap-4 sm:gap-6 pr-0 sm:pr-4 lg:pr-4 min-h-[440px] lg:h-[520px]">
                            <div className="w-full sm:w-1/2 h-56 sm:h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-amber-200 shrink-0">
                                <Image src={detailCrystal} alt="" className="w-full h-full object-cover"/>
                            </div>
                            <div className="w-full sm:w-1/2 flex flex-col justify-between py-2 sm:py-4 px-1 sm:px-2">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-gray-900">The Art of Every Detail</h3>
                                    <span className="text-[#565656] text-xs sm:text-sm block mt-1">Beauty is found in the finest details.</span>
                                </div>
                                <div className="pt-6 sm:pt-10">
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                        At InkStone, we appreciate the beauty of thoughtful design and fine craftsmanship. Every crystal piece brings its own character through its form, clarity and finish. Our focus is on presenting creations that add a distinctive touch of elegance to everyday spaces and meaningful occasions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default TrustedPartners