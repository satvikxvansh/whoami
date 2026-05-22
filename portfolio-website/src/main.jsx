import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Component inspired by github.com/zavalit/bayer-dithering-webgl-demo

import PixelBlast from './components/PixelBlast';
import Aurora from './components/Aurora';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='w-screen h-screen fixed'>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <PixelBlast
          variant="circle"
          pixelSize={5}
          color="#797979"
          patternScale={4}
          patternDensity={1.2}
          pixelSizeJitter={1.5}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          // liquid
          transparent

        />
      {/* <Aurora
        colorStops={["#fea5d6", "#830fa3", "#440473"]}
        blend={1}
        amplitude={1.0}
        speed={0.5}
      /> */}
      </div>
    </div>
    <div className='z-10'>
      <App />
    </div>
  </StrictMode>,
)
