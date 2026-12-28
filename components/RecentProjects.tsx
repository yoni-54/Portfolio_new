import { projects } from '@/data'
import React from 'react'
import { PinContainer } from './ui/3d-pin'
import { FaLocationArrow } from 'react-icons/fa6'

const RecentProjects = () => {
    return (
        <div className= "py-20" id="projects">
            <h1 className="heading">
                A small selection of {' '}
                <span className="heading-accent">recent projects</span>
            </h1>
            <div className="grid grid-cols-1 items-stretch gap-x-16 gap-y-12 mt-10 px-4 lg:grid-cols-2">
        {projects.map(({ id, title, des, img, iconLists, link }) => (
            <div key={id} className="flex items-center justify-center h-[32rem] sm:h-[41rem]">
                        <PinContainer title={link} href={link}>
                        <div className="flex h-[28rem] w-[80vw] max-w-[31rem] flex-col">
                            <div className="relative mb-5 h-56 w-full shrink-0 overflow-hidden rounded-3xl bg-[#13162d]">
                                <img src="/bg.png" alt="" className="h-full w-full object-cover"/>
                                <img
                                    src={img}
                                    alt={title}
                                    className={`pointer-events-none absolute inset-0 z-10 h-full w-full object-cover ${
                                        id === 1 ? "object-left" : "object-center"
                                    }`}
                                />
                            </div>
                            <h2 className="line-clamp-1 text-base font-bold text-white md:text-xl lg:text-2xl">
                                {title}
                            </h2>

                            <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm font-light text-white lg:text-base">
                                {des}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-4 pb-3">
                                <div className="flex items-center">
                                    {iconLists.map((icon, index) => (
                                        <div key={icon} className='border border-white/[0.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center'
                                        style={{
                                            transform: `translateX(-${5 * index * 2}px)`
                                        }}> 
                                            <img src={icon} alt={icon} className="p-2"/>
                                        </div>
                                    ))} 
                                </div>

                                <div className="flex justify-center items-center">
                                    <p className="flex lg:text-xl md:text-xs text-sm text-purple">Check Live Site</p>
                                    <FaLocationArrow className="ms-3" color="#CBACF9"/>
                                </div>
                            </div>
                        </div>
                        </PinContainer>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecentProjects