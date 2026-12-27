const lineup = {
  home: 'spider-man', about: 'loki', skills: 'iron-man', projects: 'doctor-strange',
  experience: 'captain-america', achievements: 'thor', certifications: 'vision',
  education: 'hulk', coding: 'black-panther', gallery: 'thanos', contact: 'deadpool', theme: 'thanos'
}

export default function ScrollRunner({slot}){
  const name = lineup[slot]
  const facesLeft = name === 'loki' || name === 'spider-man'
  return <span className="scroll-runner" data-slot={slot} data-runner={name}
    style={{'--pose-direction': facesLeft ? -1 : 1, backgroundImage:'url(/assets/walk/'+name+'.png)'}}/>
}
