import webimg1 from '../assets/ecommerce-websites.jpg'
import webimg2 from '../assets/food-ecommerce.jpg'
import webimg3 from '../assets/website-blog.jpg'

export default function Projects() {
    return <section id='projects'className="flex flex-col py-20 px-5 justify-center bg-primary text-white">
        <div className='w-full'>  
            <div className="flex flex-col px-10 py-5">
                <h1 className='text-4xl border-b-4 border-secondary mb-5 w-[135px] font-bold'>Projects</h1>
                <p>Developed scalable full stack applications using React, Node.js, Angular, Next.js, and MongoDB, focusing performance, security, and user experience.</p>
            </div> 
        </div>
        <div className='realtive'>    
            <div className='flex flex-col md:flex-row px-10 gap-5 '>
                <div className='relative'>
                    <img className='h-[200px] w-[500px]' src={webimg1} alt="Ecommerce Websites" />
                    <div className='project-desc'>
                        <p className='text-center px-5 py-5'>A Ecommerce Website. Built with React and Node.js.</p>
                        <div className='flex justify-center'>
                            <a className='dwn-btn' href='v'>View Project</a>
                        </div>
                    </div>
                </div>
                <div className='relative '>
                    <img className='h-[200px] w-[500px]' src={webimg2} alt="Food Ecommerce" />
                    <div className='project-desc'>
                        <p className='text-center px-5 py-5'>Food Ecommerce Website. Built with Angular.</p>
                        <div className='flex justify-center'>
                            <a className='dwn-btn' href='v'>View Project</a>
                        </div>
                    </div>
                </div>
                <div className='relative'>
                    <img className='h-[200px] w-[500px]' src={webimg3} alt="Website Blog" />
                    <div className='project-desc'>
                        <p className='text-center px-5 py-5'>Basic Blog website. Built with Next.js and MongoDB.</p>
                        <div className='flex justify-center'>
                            <a className='dwn-btn' href='v'>View Project</a>
                        </div>
                    </div>
                </div>
                
                
                
            </div>   
        </div>
    </section>
}