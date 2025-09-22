'use client'
import { assets } from '@/assets/assets'
import React from 'react'

const Hero = () => {

    return (
        <div className="relative mx-6">
            <video
                className="w-full h-[500px] object-cover rounded-xl"
                autoPlay
                loop
                muted
                playsInline
            >
                <source src="video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

        </div>
    )
}

export default Hero
