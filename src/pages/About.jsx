/* eslint-disable no-unused-vars */
import React from 'react'
import { skills, certifications } from '../constants';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { CTA } from '../components';

const About = () => {

  return (
    <section className="max-container">
      <h1 className="head-text">Hello, I'm <span className="blue-gradient_text font-semibold drop-shadow">IDris CHtaibi</span></h1>

      <div className="mt-5 flex flex-col gap-3 text-lg text-slate-500 dark:text-slate-900">
        <p>
          I'm a passionate web developer with a strong focus on creating dynamic and user-friendly web applications.
           With a solid foundation in front-end and back-end technologies, I strive to deliver seamless digital experiences that meet the needs of users and businesses alike.
            My journey in web development has been driven by curiosity, creativity, and a commitment to continuous learning.
        </p>
      </div>

      <div className="py-10 flex flex-col ">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap justify-center gap-12">
          {skills.map((skill) => (
            <div key={skill.name} className="block-container w-20 h-20 ">
              <div className='btn-back rounded-xl '/>
              <div className="btn-front rounded-xl w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-800 shadow-md">
                <img src={skill.imageUrl} alt={skill.name} className="w-1/2 h-1/2 object-contain" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-16">
        <h3 className="subhead-text">My Certifications</h3>
        <div className="mt-5 flex flex-col gap-3 text-lg text-slate-500 dark:text-slate-900">
        <p>
          I have earned several certifications that validate my skills and knowledge in web development.
           These certifications demonstrate my commitment to staying updated with the latest technologies and best practices in the industry.
        </p>
      </div>

      <div className="mt-12 flex">
        <VerticalTimeline>
          {certifications.map((certification) => (
            <VerticalTimelineElement
              key={certification.title}
              date={certification.date}
              icon={<div>
                <img src={certification.icon} alt={certification.company_name} className="w-[60%] h-[60%] object-contain" />
              </div>}
              iconStyle={{ background: '#00BFFF', color: '#fff' }}
              className="vertical-timeline-element--work"
              contentArrowStyle={{ borderRight: '7px solid  #00BFFF' }}
              contentStyle={{
                 borderBottom:'8px',
                 borderStyle:'solid',
                 borderBottomColor:'#00BFFF',
                 boxShadow:'none',
              }}
              >
              <div>
                <h3 className="text-black text-xl font-poppins font-semibold">{certification.title}</h3>
                <p className="text-black-500 font-medium font-base">{certification.company_name}</p>
                <p className="text-black-500/50 font-normal pl-1 text-sm tracking-wide">
                  {certification.date}
                </p>
                <ul className="my-5 list-disc ml-5 space-y-4 ">
                  {certification.points.map((point, index) => (
                    <li key={index} className="text-black-500/50 font-normal pl-1 text-sm tracking-wide">
                      {point}
                    </li>
                  ))}
                </ul>
                {certification.contentPdf ? (
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => window.open(certification.contentPdf, '_blank')}
                      className="px-5 py-2 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 hover:scale-[1.15] transition-transform duration-300"
                    >
                      View Certificate
                    </button>
                  </div>
                ) : (
                  <p className="mt-4 text-red-500 text-sm">PDF not found for: {certification.title}</p>
                )}
              </div>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
      </div>

      <hr className=" border-slate-200"/>

      <CTA />

    </section>
  )
}

export default About