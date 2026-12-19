import { styles} from '../style';
import {ComputersCanvas} from './canvas'
import {Abc} from '../components'
import {siteInfo, profileInfo} from '../constants'



const Home = () => {
  return (
    <section
    className={`relative w-full h-screen mx-auto`}>
      <div className={`absolute inset-0 top-[120px]  max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className=" w-5 h-5 rounded-full bg-[#915eff]"/>
          <div className=" w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div >
          <h1 className={`${styles.heroHeadText} text-white`} >{profileInfo.heroGreeting} <span className=" text-[#915eff]"> {siteInfo.name}</span></h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100 max-w-lg`}>{profileInfo.heroTagline}</p>
        </div>
      
      </div>
    {/* <ComputersCanvas /> */}
    <Abc/>
      <div className='  sm:hidden  absolute xs:top-10    h-96  top-1  w-full flex justify-center items-center'>
        
      </div>
      
    </section>
  )
}

export default Home