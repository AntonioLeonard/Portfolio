import ResumeImg from '../assets/resume.jpg';


export default function Resume() {
    return <section id='resume' className='flex flex-col md:flex-row bg-secondary px-5'>
        <div className='py-5 md:w-1/2 flex justify-center md:justify-end'>
            <img className='w-[300px] h-auto' src={ResumeImg} alt="Resume" />
        </div>
        
        <div className='py-30 md:w-1/2 flex justify-center'>
            <div className='flex flex-col justify-center text-white'>
                <h1 className='text-4xl text-white border-b-4 border-primary mb-5 w-[134px] font-bold'>Resume</h1>
                <p className='pb-5'>You can view my resume <a className='dwn-btn' href='d'> Download </a></p>
            </div>
        </div>
            
    </section>
}
