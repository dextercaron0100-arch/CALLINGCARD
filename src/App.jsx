import { useEffect } from 'react'
import './App.css'
import portfolioMarkup from './portfolio.html?raw'

function App() {
  useEffect(() => {
    const cursor = document.getElementById('cursor')
    const ring = document.getElementById('cursorRing')
    const reveals = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 }
    )

    reveals.forEach((el) => observer.observe(el))

    if (!cursor || !ring || window.matchMedia('(pointer: coarse)').matches) {
      return () => observer.disconnect()
    }

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0

    const onMouseMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
      cursor.style.left = `${mouseX}px`
      cursor.style.top = `${mouseY}px`
    }

    const onEnter = () => {
      cursor.style.width = '6px'
      cursor.style.height = '6px'
      ring.style.width = '48px'
      ring.style.height = '48px'
    }

    const onLeave = () => {
      cursor.style.width = '10px'
      cursor.style.height = '10px'
      ring.style.width = '32px'
      ring.style.height = '32px'
    }

    document.addEventListener('mousemove', onMouseMove)

    const interactiveElements = document.querySelectorAll('a, button')
    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', onEnter)
      element.addEventListener('mouseleave', onLeave)
    })

    let animationFrameId = 0
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.left = `${ringX}px`
      ring.style.top = `${ringY}px`
      animationFrameId = window.requestAnimationFrame(animateRing)
    }
    animationFrameId = window.requestAnimationFrame(animateRing)

    return () => {
      observer.disconnect()
      document.removeEventListener('mousemove', onMouseMove)
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', onEnter)
        element.removeEventListener('mouseleave', onLeave)
      })
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />
}

export default App
