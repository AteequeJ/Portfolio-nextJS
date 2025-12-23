'use client'

import { useEffect, useRef, useState } from 'react'
import { Howl } from 'howler'

export function useAudioReactive(audioUrl: string) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [isLoaded, setIsLoaded] = useState(false)
    const soundRef = useRef<Howl | null>(null)
    const scrollVelocityRef = useRef(0)
    const lastScrollRef = useRef(0)

    useEffect(() => {
        // Check if audio file exists before creating Howl instance
        const checkAudio = async () => {
            try {
                const response = await fetch(audioUrl, { method: 'HEAD' })
                if (response.ok) {
                    soundRef.current = new Howl({
                        src: [audioUrl],
                        loop: true,
                        volume: 0.3,
                        onload: () => setIsLoaded(true),
                        onloaderror: () => setIsLoaded(false),
                    })
                }
            } catch (error) {
                console.log('Audio file not found, music feature disabled')
                setIsLoaded(false)
            }
        }

        checkAudio()

        return () => {
            soundRef.current?.unload()
        }
    }, [audioUrl])

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY
            const velocity = Math.abs(currentScroll - lastScrollRef.current)
            scrollVelocityRef.current = velocity
            lastScrollRef.current = currentScroll

            // Adjust volume based on scroll velocity
            if (soundRef.current && isPlaying) {
                const dynamicVolume = Math.min(0.6, 0.2 + velocity * 0.001)
                soundRef.current.volume(dynamicVolume)
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [isPlaying])

    const togglePlay = () => {
        if (!soundRef.current || !isLoaded) return

        if (isPlaying) {
            soundRef.current.pause()
        } else {
            soundRef.current.play()
        }
        setIsPlaying(!isPlaying)
    }

    return { isPlaying, togglePlay, isLoaded }
}
