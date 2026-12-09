import img from '../assets/images/profile.png.png'
import RotatingText from './RotatingText'

function Hero() {
  return (
    <div className="flex h-screen w-full items-center overflow-auto px-4 py-8 sm:px-6 sm:py-10 lg:px-20 lg:py-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-6 text-center md:gap-8 lg:flex-row lg:justify-between lg:text-left">
        <div className="flex w-full justify-center font-mono lg:w-[58%] lg:justify-start">
          <div className="w-full max-w-2xl rounded-lg p-2 shadow-md transition-shadow hover:shadow-lg sm:p-4 md:px-6 md:py-5">
            <h1 className="text-3xl font-bold font-serif sm:text-5xl lg:text-6xl">Hariprasath M</h1>
            <p className="mt-3 break-words text-sm leading-relaxed sm:text-base md:text-lg">
              <span className="font-bold">Full Stack Developer &amp; AI-Integrated Engineer</span>
              <br />
              Full Stack &amp; AI Engineer crafting high-performance MERN &amp; Python web applications,
              intelligent automation, and scalable real-time systems.
            </p>
            <div className="mt-4 flex justify-center lg:justify-start">
              <RotatingText
                texts={['React', 'Bits', 'Is', 'Cool!']}
                effect="slide"
                direction="up"
                highlight
                highlightColor="#a855f7"
                staggerFrom="last"
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
                rotationInterval={2000}
                splitBy="characters"
                blur={0}
                auto
                loop
                pauseOnHover={false}
              />
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center lg:w-[42%]">
          <img
            className="h-auto max-h-[42svh] w-auto max-w-[78rem] rounded-2xl object-contain sm:max-h-[48svh] sm:max-w-[24rem] lg:max-h-[calc(100svh-9rem)] lg:max-w-[32rem]"
            src={img}
            alt="Hariprasath M"
          />
        </div>
      </div>
    </div>
  )
}

export default Hero