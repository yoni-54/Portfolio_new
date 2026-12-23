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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 mt-10 px-4">
        {projects.map(({ id, title, des, img, iconLists, link }) => (
            <div key={id} className="flex items-center justify-center sm:h-[41rem] h-[32rem]">
                        <PinContainer title={link} href={link}>
                        <div className='relative flex items-center justify-center sm:w-[500px] w-[80vw] lg:w-[475px] overflow-hidden sm:h-[40vh] h-[30vh] mb-10'>                                <div className="relative w-full h-full overflow-hidden lg:rounded-3xl bg-[#13162d]">
                                    <img src="/bg.png" alt="bg-img"/>
                                </div>
                                <img
                                src={img}
                                alt={title}                                
                                className="z-10 absolute bottom-0"
                                />
                            </div>
                            <h1 className="text-white font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                                {title}
                            </h1>

                            <p className="text-white lg:text-xl lg:font-normal font-light text-sm line-clamp-2">
                                {des}
                            </p>
                            <div className="flex items-center justify-between mt-7 mb-3">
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
                        </PinContainer>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecentProjects