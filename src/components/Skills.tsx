import { useRef, useState } from "react";
import { motion } from "motion/react";
import { agentSkills, skillsRepo, type AgentSkill } from "../content";
import { Window } from "./Window";

function Chat({ skill, on, onToggle }: { skill: AgentSkill; on: boolean; onToggle: () => void }) {
  const [pick, setPick] = useState(0);
  const demo = skill.demos[pick];
  const answer = on ? demo.on : demo.off;

  return (
    <>
      <p className="project-blurb">{skill.blurb}</p>
      <div className="chat-top">
        <div className="chat-picks" role="group" aria-label="Pick a question">
          {skill.demos.map((d, i) => (
            <button key={d.label} type="button" className={`bevel ${i === pick ? "is-active" : ""}`} aria-pressed={i === pick} onClick={() => setPick(i)}>
              {d.label}
            </button>
          ))}
        </div>
        <button type="button" role="switch" aria-checked={on} aria-label={`Use ${skill.name}`} className="skill-switch" onClick={onToggle}>
          skill <span className="track" aria-hidden><i /></span> <b aria-hidden>{on ? "ON" : "OFF"}</b>
        </button>
      </div>

      <div className="chat-log bevel-in" aria-live="polite">
        <p><b className="from-you">you:</b> {demo.question}</p>
        <motion.div key={`${pick}-${on}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <b className="from-ai">{on ? skill.name : "regular AI"}:</b>
          {answer.text.map((t) => <p key={t}>{t}</p>)}
          <small>shortened here. the full answer is {answer.words} words{skill.note && `. ${skill.note}`}</small>
        </motion.div>
      </div>

      <div className="project-links">
        <a className="bevel" href={`${skillsRepo}/tree/main/skills/${skill.name}`} target="_blank" rel="noreferrer">get {skill.name} ↗</a>
      </div>
    </>
  );
}

export function Skills() {
  const bounds = useRef<HTMLElement>(null);
  const [name, setName] = useState(agentSkills[0].name);
  const [on, setOn] = useState(true);
  const skill = agentSkills.find((s) => s.name === name)!;

  return (
    <section className="agent-skills" id="skills" ref={bounds}>
      <h2 className="display">
        AGENT <span className="outline">SKILLS</span>
      </h2>
      <p className="hint pixel">↳ things i teach AI to do my way. pick one, then flip the switch!</p>
      <div className="skills-desk">
        <Window title="Buddy List" bounds={bounds} rotate={1.5}>
          <p className="buddy-group pixel">▾ Skills ({agentSkills.length})</p>
          <ul className="buddies bevel-in">
            {agentSkills.map((s) => (
              <li key={s.name}>
                <button type="button" aria-pressed={s.name === name} onClick={() => setName(s.name)}>
                  <span aria-hidden>{s.icon}</span> {s.name}
                </button>
              </li>
            ))}
          </ul>
        </Window>

        <Window title={`${skill.name}.exe - Instant Message`} className="chat-window" bounds={bounds} rotate={-0.8}>
          <Chat key={skill.name} skill={skill} on={on} onToggle={() => setOn((v) => !v)} />
        </Window>
      </div>
    </section>
  );
}
