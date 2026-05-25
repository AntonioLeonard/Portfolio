import AboutImage from '../assets/about.png';


export default function About() {
    const config = {
        li1:'Passionate BCA student focused on web development, cybersecurity, and cloud computing, building real world projects to enhance technical skills.',
        li2:'Motivated to pursue innovative tech and defense careers, strengthening coding, problem solving, and discipline to achieve impactful professional success.',
        li3:'Dedicated learner with strong adaptability, teamwork, and communication skills, committed to continuous improvement, innovation, and delivering efficient technology solutions.'
    }
    return <section id='about' className='flex flex-col md:flex-row bg-secondary px-5'>
        <div className='py-5 md:w-1/2'>
            <img src={AboutImage} alt="About" />
        </div>
        
        <div className='py-30 md:w-1/2 flex justify-center'>
            <div className='flex flex-col justify-center text-white'>
                <h1 className='text-4xl text-white border-b-4 border-primary mb-5 w-[170px] font-bold'>About Me</h1>
                <p className='pb-5'>{config.li1}</p>
                <p className='pb-5'>{config.li2}</p>
                <p className='pb-5'>{config.li3}</p>
            </div>
            
        </div>
            
    </section>
}
