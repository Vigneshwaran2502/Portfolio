import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FaJava, FaJs, FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaGithub
} from 'react-icons/fa';
import { SiMongodb, SiPostgresql, SiMysql, SiTailwindcss, SiExpress, SiPostman, SiIntellijidea } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FiCode, FiMonitor, FiTool, FiServer, FiDatabase, FiLayers, FiRepeat, FiLink, FiKey } from 'react-icons/fi';
import BorderGlow from './BorderGlow';

const skillCategories = [
  {
    title: 'API & Integration', icon: <FiLink/> ,
    skills: [
      { name: 'API integration', icon: <FiLink/>, color: 'var(--accent)', glowColorHsl: '26 80 60' },
      { name: 'MuleSoft', icon: <FiLink />, color: '#39b9fa', glowColorHsl: '200 90 60' },
      { name: 'Anypoint Platform', icon: <FiLayers />, color: '#58c9ff', glowColorHsl: '200 90 65' },
      { name: 'DataWeave', icon: <FiRepeat />, color: '#59dace', glowColorHsl: '175 64 60' },
    ]
  },
  {
    title: 'Languages', icon: <FiCode/> ,
    skills: [
      { name: 'Java', icon: <FaJava />, color: '#f89820', glowColorHsl: '33 93 55' },
      { name: 'SQL', icon: <FiDatabase />, color: 'var(--accent)', glowColorHsl: '26 80 60' },
      { name: 'JavaScript', icon: <FaJs />, color: '#f7df1e', glowColorHsl: '53 93 54' },
    ]
  },
  {
    title: 'Frontend', icon: <FiMonitor/> ,
    skills: [
      { name: 'React', icon: <FaReact />, color: '#61dafb', glowColorHsl: '193 95 68' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#38bdf8', glowColorHsl: '198 93 60' },
      { name: 'HTML5', icon: <FaHtml5 />, color: '#e34c26', glowColorHsl: '12 79 52' },
      { name: 'CSS3', icon: <FaCss3Alt />, color: '#264de4', glowColorHsl: '228 79 52' },
    ]
  },
  {
    title: 'Backend', icon: <FiServer/> ,
    skills: [
      { name: 'Node.js', icon: <FaNodeJs />, color: '#339933', glowColorHsl: '120 50 40' },
      { name: 'Express.js', icon: <SiExpress />, color: '#ffffff', glowColorHsl: '0 0 100' },
      { name: 'REST APIs', icon: <FiServer />, color: 'var(--accent)', glowColorHsl: '152 100 50' },
      { name: 'JWT', icon: <FiKey />, color: 'var(--accent)', glowColorHsl: '26 80 60' },
    ]
  },
  {
    title: 'Databases', icon: <FiDatabase/> ,
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47a248', glowColorHsl: '121 39 46' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791', glowColorHsl: '207 48 38' },
      { name: 'MySQL', icon: <SiMysql />, color: '#00758F', glowColorHsl: '191 100 28' },
    ]
  },
  {
    title: 'Tools & Technologies', icon: <FiTool/> ,
    skills: [
      { name: 'Git', icon: <FaGitAlt />, color: '#f05032', glowColorHsl: '9 86 57' },
      { name: 'GitHub', icon: <FaGithub />, color: '#ffffff', glowColorHsl: '0 0 100' },
      { name: 'VS Code', icon: <VscVscode />, color: '#007acc', glowColorHsl: '204 100 40' },
      { name: 'IntelliJ IDEA', icon: <SiIntellijidea />, color: 'var(--accent)', glowColorHsl: '26 80 60' },
      { name: 'Postman', icon: <SiPostman />, color: 'var(--accent)', glowColorHsl: '26 80 60' },
    ]
  }
];

const SkillPill = ({ skill, index }) => (
  <Motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.05 + 0.2 }}
    whileHover={{ y: -3, scale: 1.05 }}
    className="w-full h-full"
  >
    <BorderGlow
      edgeSensitivity={30}
      glowColor={skill.glowColorHsl}
      backgroundColor="rgba(255,255,255,0.03)"
      borderRadius={10}
      glowRadius={30}
      glowIntensity={1.2}
      coneSpread={25}
      animated={false}
      colors={[skill.color, skill.color, skill.color]}
      className="w-full h-[46px] transition-all duration-300 cursor-target !border-0"
      style={{ boxShadow: `0 4px 20px ${skill.color}15` }}
    >
      <div className="w-full h-full px-2 flex flex-row items-center justify-center gap-2.5">
        <span
          aria-hidden="true" className="text-xl transition-transform duration-300 flex-shrink-0"
          style={{ color: skill.color, filter: `drop-shadow(0 0 8px ${skill.color}80)` }}
        >
          {skill.icon}
        </span>
        <span className="text-xs sm:text-sm font-bold text-[var(--ink)] tracking-wide text-center leading-tight break-words min-w-0">
          {skill.name}
        </span>
      </div>
    </BorderGlow>
  </Motion.div>
);

const CategoryCard = ({ category, index }) => (
  <Motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="p-5 rounded-2xl border"
    style={{
      background: 'var(--panel)',
      borderColor: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
    }}
  >
    <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-6 tracking-wide flex items-center gap-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
      {category.icon} {category.title}
    </h3>
    <div className="tech-pills">
      {category.skills.map((skill, i) => (
        <SkillPill key={skill.name} skill={skill} index={i} />
      ))}
    </div>
  </Motion.div>
);

const Skills = () => {
  const [group,setGroup] = React.useState(()=>window.matchMedia('(max-width:767px)').matches?'API & Integration':'All')
  const [paused,setPaused] = React.useState(false)
  return (
    <>
      {/* Dark gradient overlay to improve readability and prevent Galaxy clash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'var(--haze)',
          zIndex: -1,
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs font-mono font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: 'var(--accent)' }}
          >
            Tech Stack
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-[var(--ink)]"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Skills &{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, var(--accent), var(--highlight))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Technologies
            </span>
          </h2>
          <p className="mt-4 text-sm max-w-lg mx-auto" style={{ color: 'var(--muted)' }}>
            From React dashboards and Node.js APIs to integration flows in MuleSoft.
          </p>
        </Motion.div>

        <div className="skill-filter">
          {['All',...skillCategories.map(category=>category.title)].map(title=>
            <button key={title} aria-pressed={group===title} onClick={()=>setGroup(title)}>{title}</button>)}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.filter(category=>group==='All'||group===category.title).map((category, i) => (
            <CategoryCard key={category.title} category={category} index={i} />
          ))}
        </div>
        <div className={'logo-strip '+(paused?'paused':'')} aria-hidden="true">
          {[0,1].map(copy=><div key={copy}>{skillCategories.flatMap(c=>c.skills).map(skill=><span key={skill.name} style={{color:'var(--item-ink, '+skill.color+')'}}>{skill.icon}</span>)}</div>)}
        </div>
        <button className="loop-control" onClick={()=>setPaused(!paused)}>{paused?'Play':'Pause'} logo loop</button>
      </div>
    </>
  );
};

export default Skills;
