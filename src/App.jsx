import ColorBends from '@/components/ui/ColorBends'
import ConciergeCTA from './components/ui/ConciergeCTA'

export default function App() {
  return (
    <div className="w-screen bg-black h-screen relative">
      <ColorBends
        colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
        rotation={30}
        speed={0.3}
        scale={1.2}
        frequency={1.4}
        warpStrength={1.2}
        mouseInfluence={0.8}
        parallax={0.6}
        noise={0.08}
        transparent
      />

      {/* Content on top */}
 <div className="absolute inset-0 z-10 grid place-items-center text-white text-3xl font-bold pointer-events-none">

  
<ConciergeCTA />



 
</div>

    </div>
  )
}
