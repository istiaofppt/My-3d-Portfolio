// eslint-disable-next-line no-unused-vars
import React from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../constants'
import { arrow } from '../assets/icons'
import { CTA } from '../components'

const Projects = () => {

  return (
    <section className="max-container">
      <h1 className="head-text">My <span className="blue-gradient_text font-semibold drop-shadow">Projects</span></h1>

      <div className="mt-5 flex flex-col gap-3 text-lg text-slate-500 dark:text-slate-900">
        <p>
          Here are some of the projects I've worked on, showcasing my skills in web development and design.
          Each project demonstrates my ability to create dynamic and user-friendly applications that meet the needs of users and businesses alike.
        </p>
      </div>
      <div className="flex flex-wrap gap-16 my-20">
        {projects.map((project) => (
          <div className="lg:w-[400px] w-full" key={project.name}>
            <div className={'block-container w-12 h-12'}>
              <div className={`btn-back rounded-xl ${project.theme}`}/>
              <div className="btn-front rounded-xl flex items-center justify-center">
                  <img src={project.iconUrl} 
                  alt="Project Icon"
                  className="w-1/2 h-1/2 rounded-full object-cover" 
                  />
              </div>
            </div>
            <div className="mt-5 flex flex-col">
              <h4 className="font-poppins font-semibold text-2xl">{project.name}</h4>
              <p className="mt-2 text-slate-500 dark:text-slate-900">{project.description}</p>
              <div className="mt-5 flex items-center gap-2">
                <Link to={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold hover:underline">
                  Live Link
                </Link>
                <img src={arrow} alt="Arrow" className="w-4 h-4 object-contain" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-slate-200" />

      <CTA />
    </section>
    
  )
}

export default Projects