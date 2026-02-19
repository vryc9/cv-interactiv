import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FiMail,
  FiPhoneCall,
} from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import {
  SiAngular,
  SiCss3,
  SiHtml5,
  SiJavascript,
  // SiJava,
  SiPhp,
  SiReact,
  SiSpring,
  SiTypescript,
  SiNgrx,
} from 'react-icons/si';

import photoUrl from './assets/photo.jpg';

type SectionId =
  | 'header'
  | 'photo'
  | 'recherche'
  | 'softskills'
  | 'diplomes'
  | 'langue'
  | 'technologies'
  | 'experiences'
  | 'exp-2024'
  | 'exp-2023-numih'
  | 'exp-2023-labox'
  | 'exp-2022-windows';

const SHEET_W = 768;
const SHEET_H = 1090;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function App() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef(new Map<SectionId, HTMLElement>());

  const [selected, setSelected] = useState<SectionId | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [scale, setScale] = useState(1);

  const register = (id: SectionId) => (el: HTMLElement | null) => {
    if (!el) return;
    sectionRefs.current.set(id, el);
  };

  const computeFit = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const s = Math.min(rect.width / SHEET_W, rect.height / SHEET_H) * 0.95;
    const nx = (rect.width - SHEET_W * s) / 2;
    const ny = (rect.height - SHEET_H * s) / 2;

    setScale(s);
    setX(nx);
    setY(ny);
  };

  useEffect(() => {
    computeFit();
    const onResize = () => {
      // si un zoom est actif, on le conserve autant que possible
      if (!selected) computeFit();
      else zoomTo(selected);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const zoomTo = (id: SectionId) => {
    const wrapper = wrapperRef.current;
    const sheet = sheetRef.current;
    const target = sectionRefs.current.get(id);
    if (!wrapper || !sheet || !target) return;

    const w = wrapper.getBoundingClientRect();
    const sheetRect = sheet.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    const currentScale = scale;

    // coordonnées du bloc cible dans le repère "feuille" (avant transform)
    const sx = (targetRect.left - sheetRect.left) / currentScale;
    const sy = (targetRect.top - sheetRect.top) / currentScale;
    const sw = targetRect.width / currentScale;
    const sh = targetRect.height / currentScale;

    const desiredScale = clamp(
      Math.min(w.width / sw, w.height / sh) * 0.92,
      0.25,
      6,
    );

    const cx = sx + sw / 2;
    const cy = sy + sh / 2;

    const nx = w.width / 2 - cx * desiredScale;
    const ny = w.height / 2 - cy * desiredScale;

    setScale(desiredScale);
    setX(nx);
    setY(ny);
  };

  const onClickSection = (id: SectionId) => {
    setSelected(id);
    requestAnimationFrame(() => zoomTo(id));
  };

  const onReset = () => {
    setSelected(null);
    computeFit();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onReset();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="app">
      <div
        className="stage"
        ref={wrapperRef}
        onClick={() => {
          if (selected) onReset();
        }}
      >
        <motion.div
          className="sheet"
          ref={sheetRef}
          style={{ width: SHEET_W, height: SHEET_H }}
          animate={{ x, y, scale }}
          transition={{ type: 'spring', stiffness: 180, damping: 26 }}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          {/* HEADER */}
          <div className="header" ref={register('header')} onClick={() => onClickSection('header')}>
            <div className="headerLeft">
              <div className="name">Volpato</div>
              <div className="surname">Enzo</div>
              <div className="school"><em>ESIEA - Agen</em></div>
              <div className="degree"><strong>Numih France - Fullstack Developer</strong></div>
            </div>

            <div className="headerRight">
              <div className="contactRow">
                <div className="contactIcon">
                  <FiMail />
                </div>
                <div className="contactText"><strong>enzo47volpato@gmail.com</strong></div>
              </div>
              <div className="contactRow">
                <div className="contactIcon">
                  <FaLinkedinIn />
                </div>
                <div className="contactText"><strong>Enzo Volpato</strong></div>
              </div>
              <div className="contactRow">
                <div className="contactIcon">
                  <FaGithub />
                </div>
                <div className="contactText"><strong>vryc9</strong></div>
              </div>
            </div>
          </div>

          {/* HERO */}
          <div className="hero">
            <div
              className="heroPhoto"
              ref={register('photo')}
              onClick={() => onClickSection('photo')}
            >
              <img src={photoUrl} alt="Photo" />
            </div>
            <div
              className="heroRecherche"
              ref={register('recherche')}
              onClick={() => onClickSection('recherche')}
            >
              <div className="heroTitle">Ce que je recherche</div>
              <div className="heroQuote">
                “Ayant acquis de bonnes compétences en programmation au cours de mes études, je suis maintenant déterminé à poursuivre mes objectifs en me spécialisant dans le développement web. Je suis particulièrement intéressé par le développement backend, mais j'ai également une bonne compréhension du frontend. Actuellement, je suis à la recherche d'une d'alternance dans le développement web pour approfondir mes connaissances et valider ma 3e année de Bachelor. Je suis motivé pour travailler dur et relever des défis, et je suis convaincu que cette expérience professionnelle me permettra d'acquérir des compétences clés pour réussir dans ma carrière future.”
              </div>
            </div>
          </div>

          {/* Container */}
          <div className='container' >
            <div className="left">
              <div
                className="block "
                ref={register('softskills')}
                onClick={() => onClickSection('softskills')}
              >
                <div className="blockTitle">Softs Skills</div>
                <div className="blockLine" />
                <div className="list">
                  <div>Travail en équipe</div>
                  <div>Communication</div>
                  <div>Methode agile</div>
                </div>
              </div>
              <div
                className="block techBlock"
                ref={register('technologies')}
                onClick={() => onClickSection('technologies')}
              >
                <div className="blockTitle">Technologies</div>
                <div className="blockLine" />
                <div className="techGrid techList">
                  <div className="tech"><SiHtml5 /></div>
                  <div className="tech"><SiCss3 /></div>
                  <div className="tech"><SiJavascript /></div>
                  <div className="tech"><SiPhp /></div>
                  <div className="tech"><SiSpring /></div>
                  <div className="tech"><SiNgrx /></div>
                  <div className="tech"><SiReact /></div>
                  <div className="tech"><SiAngular /></div>
                  <div className="tech"><SiJavascript /></div>
                  <div className="tech"><SiTypescript /></div>
                </div>
              </div>
            </div>
            <div className="right">
              <div
              className="rightCol"
              ref={register('experiences')}
              onClick={() => onClickSection('experiences')}
            >
              <div className="expHeader">
                <div className="expTitle">Expériences</div>
                <div className="expLine" />
              </div>

              {/* <div className="timeline">
                <div className="timelineLine" />

                <Experience
                  id="exp-2024"
                  register={register}
                  onClickSection={onClickSection}
                  year="2024 - 2025"
                  title="Développement Application Web"
                  stack={['A', 'TS', 'J', 'N']}
                  company="Numih France - Toulouse"
                  bullets={[
                    "Développement sur la refonte d’une application historique de l’entreprise, permettant le suivi du parcours patient au sein d’un CHU",
                    "Mise en place de tests automatisés, unitaires et E2E",
                    "Utilisation d’une architecture en microservice",
                  ]}
                />

                <Experience
                  id="exp-2023-numih"
                  register={register}
                  onClickSection={onClickSection}
                  year="2023"
                  title="Développement Application Web"
                  stack={['A', 'TS', 'J', 'S']}
                  company="Numih France - Toulouse"
                  bullets={[
                    "Développpement d’un outil permettant le suivi automatisé de script SQL sur une application interne en y intégrant des tests unitaires",
                    "Utilisation des webhooks Gitlab permettant l’automatisation de la récupération des scripts",
                  ]}
                />

                <Experience
                  id="exp-2023-labox"
                  register={register}
                  onClickSection={onClickSection}
                  year="2023"
                  title="Développement Application Web"
                  stack={['A', 'TS', 'J', 'S']}
                  company="Olivier Burban | La box à rôtir - Sables D'Olonne"
                  bullets={["Conception d’une application Web pour faire un suivi de dossiers clients."]}
                />

                <Experience
                  id="exp-2022-windows"
                  register={register}
                  onClickSection={onClickSection}
                  year="2022"
                  title="Développement Application Windows"
                  stack={['C', 'WPF']}
                  company="Lycée Professionnel Norman Foster - Lomagne"
                  bullets={["Élaboration d’une application Windows pour faire la gestion des compétences des élèves d’un lycée professionnel."]}
                />
              </div> */}
            </div>
            </div>
          </div>


          {/* MAIN */}
          {/* <div className="main">
            <div className="leftCol">
              <div
                className="block "
                ref={register('softskills')}
                onClick={() => onClickSection('softskills')}
              >
                <div className="blockTitle">Softs Skills</div>
                <div className="blockLine" />
                <div className="list">
                  <div>Travail en équipe</div>
                  <div>Communication</div>
                  <div>Methode agile</div>
                </div>
              </div>

              <div
                className="block"
                ref={register('diplomes')}
                onClick={() => onClickSection('diplomes')}
              >
                <div className="blockTitle">Diplômes</div>
                <div className="blockLine" />
                <div className="diplomeRow">
                  <div className="capIcon">🎓</div>
                  <div>
                    <div className="diplomeTitle">
                      <strong>Baccalauréat Général</strong> <span className="year">2021</span>
                    </div>
                    <div className="diplomeSub">Lycée Jean Baptiste De Baudre | Agen</div>
                    <div className="diplomeSub">Spécialités : Numérique et Sciences de l'informatique</div>
                    <div className="diplomeSub">Sciences de l'ingénieur</div>
                  </div>
                </div>
              </div>

              <div
                className="block"
                ref={register('langue')}
                onClick={() => onClickSection('langue')}
              >
                <div className="blockTitle">Langue</div>
                <div className="blockLine" />
                <div className="langRow">
                  <div className="flag" aria-hidden>
                    🇬🇧
                  </div>
                  <div className="langText"><strong>Anglais</strong></div>
                </div>
              </div>

              <div
                className="block techBlock"
                ref={register('technologies')}
                onClick={() => onClickSection('technologies')}
              >
                <div className="blockTitle">Technologies</div>
                <div className="blockLine" />
                <div className="techGrid techList">
                  <div className="tech"><SiHtml5 /></div>
                  <div className="tech"><SiCss3 /></div>
                  <div className="tech"><SiJavascript /></div>
                  <div className="tech"><SiPhp /></div>
                  <div className="tech"><SiSpring /></div>
                  <div className="tech"><SiNgrx /></div>
                  <div className="tech"><SiReact /></div>
                  <div className="tech"><SiAngular /></div>
                  <div className="tech"><SiJavascript /></div>
                  <div className="tech"><SiTypescript /></div>
                </div>
              </div>
            </div>

            <div
              className="rightCol"
              ref={register('experiences')}
              onClick={() => onClickSection('experiences')}
            >
              <div className="expHeader">
                <div className="expTitle">Expériences</div>
                <div className="expLine" />
              </div>

              <div className="timeline">
                <div className="timelineLine" />

                <Experience
                  id="exp-2024"
                  register={register}
                  onClickSection={onClickSection}
                  year="2024 - 2025"
                  title="Développement Application Web"
                  stack={['A', 'TS', 'J', 'N']}
                  company="Numih France - Toulouse"
                  bullets={[
                    "Développement sur la refonte d’une application historique de l’entreprise, permettant le suivi du parcours patient au sein d’un CHU",
                    "Mise en place de tests automatisés, unitaires et E2E",
                    "Utilisation d’une architecture en microservice",
                  ]}
                />

                <Experience
                  id="exp-2023-numih"
                  register={register}
                  onClickSection={onClickSection}
                  year="2023"
                  title="Développement Application Web"
                  stack={['A', 'TS', 'J', 'S']}
                  company="Numih France - Toulouse"
                  bullets={[
                    "Développpement d’un outil permettant le suivi automatisé de script SQL sur une application interne en y intégrant des tests unitaires",
                    "Utilisation des webhooks Gitlab permettant l’automatisation de la récupération des scripts",
                  ]}
                />

                <Experience
                  id="exp-2023-labox"
                  register={register}
                  onClickSection={onClickSection}
                  year="2023"
                  title="Développement Application Web"
                  stack={['A', 'TS', 'J', 'S']}
                  company="Olivier Burban | La box à rôtir - Sables D'Olonne"
                  bullets={["Conception d’une application Web pour faire un suivi de dossiers clients."]}
                />

                <Experience
                  id="exp-2022-windows"
                  register={register}
                  onClickSection={onClickSection}
                  year="2022"
                  title="Développement Application Windows"
                  stack={['C', 'WPF']}
                  company="Lycée Professionnel Norman Foster - Lomagne"
                  bullets={["Élaboration d’une application Windows pour faire la gestion des compétences des élèves d’un lycée professionnel."]}
                />
              </div>
            </div>
          </div> */}
        </motion.div>

        <AnimatePresence>
          {selected && (
            <motion.div
              className="hint"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <span>Zoom actif : </span>
              <strong>{selected}</strong>
              <span> — Échap pour revenir</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

function Experience(props: {
  id: Extract<SectionId, `exp-${string}`>;
  register: (id: SectionId) => (el: HTMLElement | null) => void;
  onClickSection: (id: SectionId) => void;
  year: string;
  title: string;
  company: string;
  bullets: string[];
  stack: string[];
}) {
  return (
    <div
      className="expItem"
      ref={props.register(props.id)}
      onClick={(e) => {
        e.stopPropagation();
        props.onClickSection(props.id);
      }}
    >
      <div className="expDot" />
      <div className="expBody">
        <div className="expTop">
          <div>
            <div className="expHeading">
              <strong>{props.title}</strong> <span className="expYear">{props.year}</span>
            </div>
            <div className="expCompany"><em>{props.company}</em></div>
          </div>
          <div className="expBadges" aria-hidden>
            {props.stack.map((s) => (
              <span key={s} className="badge">{s}</span>
            ))}
          </div>
        </div>
        <ul className="expList">
          {props.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
