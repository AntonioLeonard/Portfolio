import HeroImg from '../assets/Profile.jpg';
import { AiOutlineGithub, AiOutlineLinkedin, AiOutlineInstagram } from "react-icons/ai";

export default function Hero() {
    
    const config ={
        line1: 'Im a Full Stack Developer'
    }
    return <section className='flex flex-col md:flex-row px-5 py-32 bg-primary justify-center'>
        <div className='md:w-1/2 flex flex-col'>
            <h1 className=' text-white text-6xl font-hero-font'>Hi, <br /> Im <span className='text-black'>VF </span> Tony Leonard 
            <p className='text-4xl'>{config.line1}</p>
            </h1>
            <div className='flex py-10'>
                <a href='https://github.com/AntonioLeonard' target='_blank' rel='noopener noreferrer' className='pr-5 hover:text-white'><AiOutlineGithub size={40} /></a>
                <a href='https://www.linkedin.com/in/tony-leonard-437a4a317/' target='_blank' rel='noopener noreferrer' className='pr-5 hover:text-white'><AiOutlineLinkedin size={40} /></a>
                <a href='https://www.instagram.com/ynot2_006/' target='_blank' rel='noopener noreferrer' className='pr-5 hover:text-white'><AiOutlineInstagram size={40} /></a> 
            </div>
        </div>
        
        <img className='md:w-1/3 w-64 h-70 object-cover rounded-full 'src={HeroImg} alt="Hero" />
    </section>
}