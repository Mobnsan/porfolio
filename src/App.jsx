import { Fragment, useEffect, useRef, useState } from 'react'
import a_avatar from './assets/img/avatar.png'
import c_sqlAdv from './assets/certs/sql-advanced.webp'
import c_sqlBasic from './assets/certs/sql-basic.webp'
import c_jsBasic from './assets/certs/javascript-basic.webp'
import c_pyBasic from './assets/certs/python-basic.webp'
import a_beach from './assets/img/beach.jpg'
import a_clapper_board from './assets/3d/clapper_board.webp'
import a_cmc from './assets/img/cmc.png'
import a_css from './assets/3d/css.webp'
import a_cutout from './assets/img/cutout.webp'
import a_eadvisors from './assets/img/eadvisors.png'
import a_figma from './assets/3d/figma.webp'
import a_git from './assets/3d/git.webp'
import a_html from './assets/3d/html.webp'
import a_javascript from './assets/3d/javascript.webp'
import a_jira from './assets/3d/jira.webp'
import a_laravel from './assets/3d/laravel.webp'
import a_mongodb from './assets/3d/mongodb.webp'
import a_mysql from './assets/3d/mysql.webp'
import a_odoo from './assets/3d/odoo.webp'
import a_p_booknest from './assets/3d/p_booknest.webp'
import a_p_cineworld from './assets/3d/p_cineworld.webp'
import a_p_eventia from './assets/3d/p_eventia.webp'
import a_p_momail from './assets/3d/p_momail.webp'
import a_p_tamesnagym from './assets/3d/p_tamesnagym.webp'
import a_php from './assets/3d/php.webp'
import a_python from './assets/3d/python.webp'
import a_react from './assets/3d/react.webp'
import a_soccer_ball from './assets/3d/soccer_ball.webp'
import a_sql from './assets/3d/sql.webp'
import a_supabase from './assets/3d/supabase.webp'
import a_upg from './assets/img/upg.png'
import a_video_game from './assets/3d/video_game.webp'
import a_wordpress from './assets/3d/wordpress.webp'

function renderVals() {
    const IMG = {"html": a_html, "css": a_css, "sql": a_sql, "react": a_react, "js": a_javascript, "python": a_python, "php": a_php, "laravel": a_laravel, "supabase": a_supabase, "odoo": a_odoo, "mysql": a_mysql, "wordpress": a_wordpress, "git": a_git};
    const lang = this.state.lang ?? this.props.lang ?? 'fr';
    const fr = lang === 'fr';
    const T = {
      fr: {
        nav1: 'Projets', nav2: 'Expérience', nav3: 'À propos', nav4: 'Contact', skillsWord: 'compétences',
        badge: 'Développeur Full Stack · Témara, Maroc',
        heroTitle: 'J’aide les équipes à créer des applications web fiables, de la base de données à l’interface.',
        cta1: 'Voir mes projets', cta2: 'Télécharger le CV',
        stat1: 'stages', stat2: 'projets', stat3: 'langues', statNote: 'UPG (États-Unis) et E-Advisors en 2026 · arabe, anglais C1, français B1',
        aboutTitle: 'Salut, je suis Mohamed Ben Yadine. Je conçois des applications web complètes — frontend, backend et bases de données.',
        aboutText: 'Technicien spécialisé en développement digital, je travaille avec React, Laravel, Python, Supabase et Odoo. Rigoureux, méthodique et curieux : j’apprends vite et je m’adapte facilement à de nouveaux contextes techniques.',
        more: 'Me contacter',
        greyTitle: 'Besoin d’un développeur qui maîtrise toute la chaîne ?',
        skTitle: 'Compétences.', skSub: 'Ce avec quoi je travaille au quotidien.', certTitle: 'Certifications', certSub: 'Des compétences vérifiées.', certVerified: 'Vérifié', certSee: 'Voir le certificat', greyText: 'Je conçois l’interface, l’API et la base de données — et je les fais fonctionner ensemble.',
        projTitle: 'Projets récents', projSub: 'Applications web, de l’idée à la mise en ligne.', clickHint: 'Cliquez sur un projet pour le découvrir.', proBadge: 'Expérience', proLine: 'Expérience professionnelle avec Supabase et Odoo', phoneLbl: 'Téléphone', seeGithub: 'Voir mon GitHub', basedLbl: 'Basé à', langsLine: 'Arabe · Anglais C1 · Français B1', details: 'Voir le détail', features: 'Fonctionnalités', code: 'Code source — lien à venir', demo: 'Démo — lien à venir', nextProj: 'Projet suivant', closeLbl: 'Fermer', allProj: 'Voir les 5 projets',
        shot: '[capture d’écran à fournir]',
        expTitle: 'Expérience', expSub: 'Stages et formation.', remote: 'À distance · Atlanta, États-Unis',
        upgRole: 'Stagiaire Développeur Full Stack — STEAM Dreams',
        upgText: 'Backend d’une plateforme éducative (portail Éducation + portail de jeux PLAY) : 30+ tables Supabase, Row Level Security, triggers et journal d’audit. Frontend du site STEAM Dreams PLAY réalisé avec WordPress et du code personnalisé.',
        eaDate: 'Fév — Avr 2026', eaRole: 'Stagiaire Développeur Odoo', eaText: 'Migration de modules Odoo v17 → v19 et personnalisation des rapports PDF internes (QWeb/OWL).',
        cmcRole: 'Technicien Spécialisé en Développement Digital (Full Stack)', cmcText: 'Formation full stack : frontend, backend, bases de données, méthodes Agile.',
        available: 'Disponible pour un poste',
        workTitle: 'Vous cherchez un développeur full stack pour votre équipe ?',
        workText: 'Parlons de votre projet. Je réponds rapidement, en français, en anglais ou en arabe.',
        writeMe: 'M’écrire un e-mail',
        laptopPh: '[photo de vous en train de travailler sur un ordinateur portable — format portrait]',
        bubble1: 'Tu peux nous aider sur un projet Laravel ?', bubble2: 'On a aussi du React', bubble3: 'Avec plaisir !', bubble4: 'Envoie-moi les détails',
        beachAlt: 'Mohamed au bord de la mer', funTitle: 'Fan de foot, de films et de jeux vidéo.', funSub: 'Et passionné par le code.',
        funText: 'En dehors du développement : nouvelles technologies, design graphique, science-fiction et football.',
        alsoSkills: 'Aussi : Elementor, Scrum/Kanban, API REST, bases DevOps.',
        credits: 'Objets 3D : Microsoft Fluent Emoji (licence MIT) et rendus personnalisés.', footTag: 'Développeur full stack — React, Laravel, Supabase, Odoo.', morocco: 'Maroc', siteMap: 'Plan du site'
      },
      en: {
        nav1: 'Projects', nav2: 'Experience', nav3: 'About', nav4: 'Contact', skillsWord: 'skills',
        badge: 'Full Stack Developer · Témara, Morocco',
        heroTitle: 'I help teams build reliable web applications, from the database to the interface.',
        cta1: 'See my projects', cta2: 'Download my CV',
        stat1: 'internships', stat2: 'projects', stat3: 'languages', statNote: 'UPG (USA) and E-Advisors in 2026 · Arabic, English C1, French B1',
        aboutTitle: 'Hi, I’m Mohamed Ben Yadine. I build complete web applications — frontend, backend and databases.',
        aboutText: 'Trained as a specialised digital development technician, I work with React, Laravel, Python, Supabase and Odoo. Rigorous, methodical and curious: I learn fast and adapt easily to new technical contexts.',
        more: 'Get in touch',
        greyTitle: 'Need a developer who handles the whole stack?',
        skTitle: 'Skills.', skSub: 'What I work with every day.', certTitle: 'Certifications', certSub: 'Verified skills.', certVerified: 'Verified', certSee: 'View certificate', greyText: 'I design the interface, the API and the database — and make them work together.',
        projTitle: 'Recent projects', projSub: 'Web applications, from idea to launch.', clickHint: 'Click a project to learn more.', proBadge: 'Experience', proLine: 'Professional experience with Supabase and Odoo', phoneLbl: 'Phone', seeGithub: 'See my GitHub', basedLbl: 'Based in', langsLine: 'Arabic · English C1 · French B1', details: 'View details', features: 'Features', code: 'Source code — link coming', demo: 'Demo — link coming', nextProj: 'Next project', closeLbl: 'Close', allProj: 'See all 5 projects',
        shot: '[screenshot to provide]',
        expTitle: 'Experience', expSub: 'Internships and training.', remote: 'Remote · Atlanta, USA',
        upgRole: 'Full Stack Developer Intern — STEAM Dreams',
        upgText: 'Backend of an educational platform (Education portal + PLAY games portal): 30+ Supabase tables, Row Level Security, triggers and audit log. Built the front-end of the STEAM Dreams PLAY site with WordPress and custom code.',
        eaDate: 'Feb — Apr 2026', eaRole: 'Odoo Developer Intern', eaText: 'Migrated Odoo modules from v17 to v19 and customised internal PDF reports (QWeb/OWL).',
        cmcRole: 'Specialised Technician in Digital Development (Full Stack)', cmcText: 'Full stack training: frontend, backend, databases, Agile methods.',
        available: 'Open to work',
        workTitle: 'Looking for a full stack developer for your team?',
        workText: 'Let’s talk about your project. I reply quickly, in English, French or Arabic.',
        writeMe: 'Send me an email',
        laptopPh: '[photo of you working on a laptop — portrait format]',
        bubble1: 'Can you help us on a Laravel project?', bubble2: 'We also have some React', bubble3: 'Sure, happy to!', bubble4: 'Send me the details',
        beachAlt: 'Mohamed by the sea', funTitle: 'Into football, films and video games.', funSub: 'And passionate about code.',
        funText: 'Outside of development: new technologies, graphic design, science fiction and football.',
        alsoSkills: 'Also: Elementor, Scrum/Kanban, REST APIs, DevOps basics.',
        credits: '3D objects: Microsoft Fluent Emoji (MIT licence) and custom renders.', footTag: 'Full stack developer — React, Laravel, Supabase, Odoo.', morocco: 'Morocco', siteMap: 'Sitemap'
      }
    };
    const t = T[fr ? 'fr' : 'en'];
    const skills = fr
      ? [{k:'Frontend',v:'HTML, CSS, JavaScript, React.js, WordPress/Elementor'},{k:'Backend',v:'PHP, Laravel, Python (POO), Supabase'},{k:'Bases de données',v:'MySQL (procédures, triggers, curseurs), MongoDB'},{k:'ERP',v:'Odoo — modules, migration, QWeb, OWL'},{k:'Outils',v:'Git, Figma, Jira, Scrum/Kanban, API REST'}]
      : [{k:'Frontend',v:'HTML, CSS, JavaScript, React.js, WordPress/Elementor'},{k:'Backend',v:'PHP, Laravel, Python (OOP), Supabase'},{k:'Databases',v:'MySQL (procedures, triggers, cursors), MongoDB'},{k:'ERP',v:'Odoo — modules, migration, QWeb, OWL'},{k:'Tools',v:'Git, Figma, Jira, Scrum/Kanban, REST APIs'}];
    const C = { html: ['#E34F26','#FDEBE4'], css: ['#663399','#F0E8F7'], sql: ['#2F6FB0','#E6EEF8'], react: ['#0A7EA4','#E6F6FB'], js: ['#B39B00','#FEF9D7'], python: ['#3776AB','#E8F0F8'], php: ['#5B5FA6','#EEEFF8'], laravel: ['#E0261B','#FFE9E7'], supabase: ['#16824F','#E3F8EE'], odoo: ['#714B67','#F3ECF1'], mysql: ['#00758F','#E0F1F5'], wordpress: ['#21759B','#E4F0F6'], git: ['#D9431F','#FDEAE6'] };
    const stack = [['Supabase','supabase'],['Odoo','odoo'],['HTML','html'],['CSS','css'],['JavaScript','js'],['React','react'],['PHP','php'],['Laravel','laravel'],['Python','python'],['SQL','sql'],['MySQL','mysql'],['WordPress','wordpress'],['Git','git']].map(([n,k]) => { const pro = k === 'supabase' || k === 'odoo'; return { n, img: IMG[k], pro, hex: C[k][0], tint: C[k][1], border: pro ? C[k][0] : 'transparent' }; });
    const S = Object.fromEntries(stack.map(x => [x.n, x]));
    const D = fr ? {
      Supabase: 'Backend de STEAM Dreams chez UPG : 30+ tables, RLS, triggers.', Odoo: 'Migration v17 → v19 et rapports QWeb/OWL chez E-Advisors.',
      HTML: 'Structure sémantique et accessible.', CSS: 'Mises en page responsives et animations.', JavaScript: 'Logique front, supabase-js, DOM.', React: 'SPA : Eventia, MoMail, Tamesna Gym.', WordPress: 'Front-end de STEAM Dreams PLAY (Elementor).',
      PHP: 'CineWorld et BookNest.', Laravel: 'API REST d’Eventia et de Tamesna Gym.', Python: 'Programmation orientée objet.',
      SQL: 'Procédures stockées, triggers, curseurs.', MySQL: 'Bases d’Eventia, MoMail, CineWorld, BookNest.', Git: 'Versionnement et travail en équipe.',
    } : {
      Supabase: 'STEAM Dreams backend at UPG: 30+ tables, RLS, triggers.', Odoo: 'v17 → v19 migration and QWeb/OWL reports at E-Advisors.',
      HTML: 'Semantic, accessible markup.', CSS: 'Responsive layouts and animations.', JavaScript: 'Front-end logic, supabase-js, DOM.', React: 'SPAs: Eventia, MoMail, Tamesna Gym.', WordPress: 'Front-end of STEAM Dreams PLAY (Elementor).',
      PHP: 'CineWorld and BookNest.', Laravel: 'REST APIs for Eventia and Tamesna Gym.', Python: 'Object-oriented programming.',
      SQL: 'Stored procedures, triggers, cursors.', MySQL: 'Databases for Eventia, MoMail, CineWorld, BookNest.', Git: 'Version control and teamwork.',
    };
    const it = (names) => names.map(n => ({ ...S[n], d: D[n] }));
    const skillGroups = [
      { k: fr ? 'Expérience' : 'Experience', items: it(['Supabase','Odoo']) },
      { k: 'Frontend', items: it(['HTML','CSS','JavaScript','React','WordPress']) },
      { k: 'Backend', items: it(['PHP','Laravel','Python']) },
      { k: fr ? 'Données' : 'Data', items: [...it(['SQL','MySQL']), { n: 'MongoDB', img: a_mongodb, d: fr ? 'Notions : documents et requêtes.' : 'Basics: documents and queries.' }] },
      { k: fr ? 'Outils' : 'Tools', items: [...it(['Git']), { n: 'Figma', img: a_figma, d: fr ? 'Maquettes transformées en modèle de données.' : 'Mock-ups turned into data models.' }, { n: 'Jira', img: a_jira, d: fr ? 'Tickets et sprints Scrum/Kanban.' : 'Tickets and Scrum/Kanban sprints.' }] },
    ];
    const certs = [
      { name: 'SQL (Advanced)', date: fr ? '6 décembre 2026' : 'December 6, 2026', img: c_sqlAdv, url: 'https://www.hackerrank.com/certificates/a7b24da26804', hex: '#2F6FB0', lvl: fr ? 'Avancé' : 'Advanced' },
      { name: 'SQL (Basic)', date: fr ? '6 décembre 2026' : 'December 6, 2026', img: c_sqlBasic, url: 'https://www.hackerrank.com/certificates/dd0bdf161578', hex: '#2F6FB0', lvl: fr ? 'Fondamentaux' : 'Basic' },
      { name: 'JavaScript (Basic)', date: fr ? '5 décembre 2026' : 'December 5, 2026', img: c_jsBasic, url: 'https://www.hackerrank.com/certificates/28117e210faf', hex: '#8A7500', lvl: fr ? 'Fondamentaux' : 'Basic' },
      { name: 'Python (Basic)', date: fr ? '8 décembre 2026' : 'December 8, 2026', img: c_pyBasic, url: 'https://www.hackerrank.com/certificates/b222fe315fbc', hex: '#3776AB', lvl: fr ? 'Fondamentaux' : 'Basic' },
    ];
    const P = [
      { name: 'Eventia', img: a_p_eventia, bg: '#EEF0FB', ink: '#2A3A8C', kind: fr ? 'Projet académique' : 'Academic project', stack: ['React 18','Laravel 10','MySQL','API REST'],
        title: fr ? 'Plateforme intelligente de gestion d’événements académiques' : 'Smart platform for managing academic events',
        desc: fr ? 'Application complète pour organiser des événements académiques : création, inscriptions et suivi, avec un espace administrateur et un espace utilisateur. Les règles métier sont appliquées directement dans la base de données.' : 'A complete application for running academic events: creation, registration and follow-up, with separate admin and user areas. Business rules are enforced directly in the database.',
        feats: fr ? ['Rôles administrateur et utilisateur','Triggers MySQL pour les places, les doublons et la capacité en temps réel','Procédures stockées et curseurs MySQL','Journal d’audit des actions','API REST Laravel consommée par une interface React 18'] : ['Admin and user roles','MySQL triggers for seats, duplicates and real-time capacity','MySQL stored procedures and cursors','Audit log of actions','Laravel REST API consumed by a React 18 interface'] },
      { name: 'MoMail', img: a_p_momail, bg: '#FBEFF3', ink: '#8C2A4B', kind: fr ? 'Projet académique' : 'Academic project', stack: ['React (SPA)','MySQL','API SendGrid'],
        title: fr ? 'Plateforme de gestion de campagnes e-mail' : 'Email campaign management platform',
        desc: fr ? 'Outil de création et de pilotage de campagnes e-mail. L’architecture sépare la gestion des campagnes de l’envoi, confié à SendGrid, et le tout est conçu pour être déployé sur les serveurs du client.' : 'A tool for creating and running email campaigns. The architecture separates campaign management from sending, which is handled by SendGrid, and is designed to be deployed on the client’s own servers.',
        feats: fr ? ['Architecture découplée : gestion des campagnes ≠ envoi','Envoi via l’API SendGrid','Déploiement on-premise','Données clients hébergées localement','Application monopage (SPA) en React'] : ['Decoupled architecture: campaign management separate from sending','Sending through the SendGrid API','On-premise deployment','Client data hosted locally','Single-page application (SPA) in React'] },
      { name: 'Tamesna Gym', img: a_p_tamesnagym, bg: '#FFF4DC', ink: '#7A5200', kind: 'Freelance', stack: ['React','Laravel'],
        title: fr ? 'Système de gestion de salle de sport pour un client' : 'Gym management system for a client',
        desc: fr ? 'Projet freelance réalisé pour une salle de sport : un système complet pour gérer les adhérents, les abonnements et les opérations du quotidien.' : 'A freelance project for a gym: a complete system to manage members, subscriptions and day-to-day operations.',
        feats: fr ? ['Gestion des adhérents','Gestion des abonnements','Opérations quotidiennes de la salle','Frontend React, backend Laravel','Livré à un vrai client'] : ['Member management','Subscription management','Day-to-day gym operations','React frontend, Laravel backend','Delivered to a real client'] },
      { name: 'CineWorld', img: a_p_cineworld, bg: '#EAF6F0', ink: '#1E6B47', kind: fr ? 'Projet académique' : 'Academic project', stack: ['PHP','MySQL','API TMDB'],
        title: fr ? 'Site de découverte et de notation de films' : 'Film discovery and rating site',
        desc: fr ? 'Site dynamique pour découvrir et noter des films. Les informations (distribution, affiches, synopsis) sont récupérées en direct depuis l’API TMDB.' : 'A dynamic site for discovering and rating films. Details such as cast, posters and synopses are pulled live from the TMDB API.',
        feats: fr ? ['Notation des films','Distribution, affiches et synopsis en direct via l’API TMDB','Backend PHP et base MySQL'] : ['Film ratings','Live cast, posters and synopses from the TMDB API','PHP backend and MySQL database'] },
      { name: 'BookNest', img: a_p_booknest, bg: '#F3EEE7', ink: '#5A3E22', kind: fr ? 'Projet académique' : 'Academic project', stack: ['PHP','MySQL','API Project Gutenberg'],
        title: fr ? 'Site de découverte de livres' : 'Book discovery site',
        desc: fr ? 'Catalogue de plus de 72 000 titres issus de Project Gutenberg, avec recherche et classement des livres les plus lus.' : 'A catalogue of more than 72,000 titles from Project Gutenberg, with search and a ranking of the most-read books.',
        feats: fr ? ['Catalogue de 72 000+ titres','Recherche par titre, auteur et catégorie','Classement des plus lus','Données via l’API Project Gutenberg'] : ['Catalogue of 72,000+ titles','Search by title, author and category','Most-read ranking','Data from the Project Gutenberg API'] }
    ];
    const projects = P.map((p, i) => ({ ...p, initial: p.name[0], meta: p.stack.join(' · '), open: () => this.setState({ open: i }) }));
    const openIdx = this.state.open ?? -1;
    const cur = openIdx >= 0 ? P[openIdx] : P[0];
    return {
      t, stack, certs, skillGroups, projects, cur, band: [...stack, ...stack], mx: this.state.mx, my: this.state.my, onHero: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ mx: (((e.clientX - r.left) / r.width) - .5).toFixed(3), my: (((e.clientY - r.top) / r.height) - .5).toFixed(3) }); }, offHero: () => this.setState({ mx: 0, my: 0 }), hasOpen: openIdx >= 0, close: () => this.setState({ open: -1 }), next: () => this.setState({ open: (openIdx + 1) % P.length }), isFr: fr, isEn: !fr,
      frBg: fr ? '#000000' : 'transparent', frFg: fr ? '#FFFFFF' : '#535661',
      enBg: fr ? 'transparent' : '#000000', enFg: fr ? '#535661' : '#FFFFFF',
      setFr: () => this.setState({ lang: 'fr' }), setEn: () => this.setState({ lang: 'en' })
    };
}

const initialLang = () => {
  try { const s = localStorage.getItem('lang'); if (s === 'fr' || s === 'en') return s } catch { /* ignore */ }
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'fr'
}

export default function App() {
  const [state, setS] = useState(() => ({ lang: initialLang(), open: -1, mx: 0, my: 0 }))
  const self = { state, props: { lang: 'fr' }, setState: (o) => setS((s) => ({ ...s, ...o })) }
  const v = renderVals.call(self)
  const { t, certs, skillGroups, projects, cur, band, mx, my, onHero, offHero, hasOpen, close, next, isFr, isEn, frBg, frFg, enBg, enFg, setFr, setEn } = v

  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const heroRef = useRef(null)

  // Mobile menu: Escape closes it, and it closes when the screen gets wide again.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    const mq = window.matchMedia('(min-width: 861px)')
    const onMq = () => mq.matches && setMenuOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey); mq.addEventListener('change', onMq)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq) }
  }, [menuOpen])

  // Sections rise and fade in as they enter the screen.
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Hero parallax: the photo and each 3D logo move at their own speed while scrolling.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => { raf = 0; hero.style.setProperty('--sy', String(Math.min(window.scrollY, 1200))) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    document.documentElement.lang = state.lang
    try { localStorage.setItem('lang', state.lang) } catch { /* ignore */ }
  }, [state.lang])

  useEffect(() => {
    if (state.open < 0) return
    const onKey = (e) => { if (e.key === 'Escape') setS((s) => ({ ...s, open: -1 })) }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [state.open])

  return (
<div style={{background: '#FFFFFF', color: '#535661', fontFamily: '"Inter Variable", Inter, system-ui, sans-serif', fontSize: '18px', lineHeight: '1.55', overflowX: 'clip'}}>

<header className="site-header">
<a href="#top" className="brand" onClick={closeMenu}>Mohamed Ben Yadine</a>
<nav aria-label="Menu" className="desk-nav">
<a className="nl" href="#projets">{t.nav1}</a><a className="nl" href="#experience">{t.nav2}</a><a className="nl" href="#apropos">{t.nav3}</a><a className="nl" href="#contact">{t.nav4}</a>
</nav>
<div className="head-right">
<div role="group" aria-label="Langue / Language" className="lang-switch">
<button type="button" className="lb" onClick={setFr} aria-pressed={isFr} style={{background: frBg, color: frFg}}>FR</button>
<button type="button" className="lb" onClick={setEn} aria-pressed={isEn} style={{background: enBg, color: enFg}}>EN</button>
</div>
<button type="button" className={`burger${menuOpen ? ' is-open' : ''}`} aria-label={menuOpen ? t.closeLbl : 'Menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((o) => !o)}><span></span><span></span></button>
<img className="avatar" src={a_avatar} alt="" />
</div>
</header>
<div id="mobile-menu" className={`mmenu${menuOpen ? ' is-open' : ''}`} hidden={!menuOpen}>
<nav aria-label="Menu mobile">
<a href="#projets" onClick={closeMenu}>{t.nav1}</a><a href="#experience" onClick={closeMenu}>{t.nav2}</a><a href="#apropos" onClick={closeMenu}>{t.nav3}</a><a href="#contact" onClick={closeMenu}>{t.nav4}</a>
</nav>
<div role="group" aria-label="Langue / Language" className="lang-switch">
<button type="button" className="lb" onClick={setFr} aria-pressed={isFr} style={{background: frBg, color: frFg}}>FR</button>
<button type="button" className="lb" onClick={setEn} aria-pressed={isEn} style={{background: enBg, color: enFg}}>EN</button>
</div>
</div>

<section id="top" style={{maxWidth: '1280px', margin: '0 auto', padding: '40px 40px 80px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px'}}>
<div style={{flex: '1 1 min(460px, 100%)', display: 'flex', flexDirection: 'column', gap: '36px'}}>
<span style={{alignSelf: 'flex-start', padding: '6px 14px', borderRadius: '999px', background: '#F5F5F5', fontSize: '14px', color: '#000000'}}>{t.badge}</span>
<h1 style={{margin: '0', fontSize: 'clamp(36px, 4.2vw, 56px)', lineHeight: '1.15', fontWeight: '500', color: '#000000', letterSpacing: '-.5px'}}>{t.heroTitle}</h1>
<div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '14px'}}>
<a href="#projets" className="pill" style={{padding: '18px 34px', borderRadius: '999px', background: '#000000', color: '#FFFFFF', fontSize: '17px', fontWeight: '500'}}>{t.cta1}</a>
<a href="/cv-mohamed-ben-yadine.pdf" download className="pill pill-o" style={{padding: '18px 34px', borderRadius: '999px', border: '1px solid #E5E5E5', color: '#000000', fontSize: '17px', fontWeight: '500'}}>{t.cta2}</a>
</div>
<p style={{margin: '0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px'}}><span style={{width: '8px', height: '8px', borderRadius: '50%', background: '#22A559', flex: '0 0 8px'}}></span>{t.proLine}</p>
</div>
<div className="hv" ref={heroRef} onMouseMove={onHero} onMouseLeave={offHero} style={{'--mx': mx, '--my': my, flex: '1 1 min(460px, 100%)', position: 'relative', height: '680px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}>
<span className="hc" aria-hidden="true" style={{position: 'absolute', left: '50%', bottom: '40px', width: '480px', height: '480px', marginLeft: '-240px', borderRadius: '50%', background: '#F3EEE7'}}></span>
<img src={a_cutout} className="hp" alt="Mohamed Ben Yadine" style={{position: 'relative', height: '660px', width: 'auto', display: 'block'}} />
<img className="float hl" src={a_supabase} alt="Supabase" style={{position: 'absolute', '--d': '34px', top: '40px', left: '0', width: '120px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float2 hl hl-wide" src={a_odoo} alt="Odoo" style={{position: 'absolute', '--d': '22px', top: '170px', right: '0', width: '170px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float2 hl" src={a_react} alt="React" style={{position: 'absolute', '--d': '40px', top: '360px', left: '0', width: '110px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float hl" src={a_laravel} alt="Laravel" style={{position: 'absolute', '--d': '28px', bottom: '150px', right: '4%', width: '105px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float hl" src={a_python} alt="Python" style={{position: 'absolute', '--d': '46px', top: '0', right: '0', width: '84px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float hl" src={a_javascript} alt="JavaScript" style={{position: 'absolute', '--d': '30px', bottom: '60px', left: '6%', width: '84px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float2 hl" src={a_mysql} alt="MySQL" style={{position: 'absolute', '--d': '26px', top: '210px', left: '0', width: '96px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
<img className="float2 hl" src={a_php} alt="PHP" style={{position: 'absolute', '--d': '38px', bottom: '260px', right: '0', width: '96px', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.14))'}} />
</div>
</section>
<div className="mqwrap" aria-hidden="true" style={{overflow: 'hidden', borderTop: '1px solid #EDEDED', borderBottom: '1px solid #EDEDED', padding: '26px 0', background: '#FFFFFF'}}>
<div className="marquee">
{(band).map((b, b_i) => <Fragment key={b_i}><span className="mqi" style={{display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: '500', letterSpacing: '-1px', whiteSpace: 'nowrap', color: '#C4C4C4'}}><img src={b.img} alt="" style={{width: '1.1em', height: '1.1em', objectFit: 'contain'}} />{b.n}<span style={{color: '#E0E0E0'}}>✦</span></span></Fragment>)}
</div>
</div>

<section className="rv" id="apropos" style={{maxWidth: '1280px', margin: '0 auto', padding: '80px 40px', display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'flex-start'}}>
<div style={{flex: '1 1 min(320px, 100%)', display: 'flex', flexDirection: 'column', gap: '10px'}}>
<div style={{aspectRatio: '16 / 9', borderRadius: '12px', overflow: 'hidden', background: '#F5F5F5', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'}}>
<div className="stat" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderRight: '1px solid #E5E5E5'}}><span style={{fontSize: '40px', fontWeight: '500', color: '#000000'}}>2</span><span style={{fontSize: '13px'}}>{t.stat1}</span></div>
<div className="stat" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderRight: '1px solid #E5E5E5'}}><span style={{fontSize: '40px', fontWeight: '500', color: '#000000'}}>5</span><span style={{fontSize: '13px'}}>{t.stat2}</span></div>
<div className="stat" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}><span style={{fontSize: '40px', fontWeight: '500', color: '#000000'}}>3</span><span style={{fontSize: '13px'}}>{t.stat3}</span></div>
</div>
<span style={{fontSize: '14px'}}>{t.statNote}</span>
</div>
<div style={{flex: '2 1 min(520px, 100%)', display: 'flex', flexDirection: 'column', gap: '24px'}}>
<h2 style={{margin: '0', fontSize: 'clamp(28px, 2.6vw, 36px)', lineHeight: '1.3', fontWeight: '500', color: '#000000'}}>{t.aboutTitle}</h2>
<p style={{margin: '0', fontSize: '22px', lineHeight: '1.5'}}>{t.aboutText}</p>
<a href="#contact" className="more" style={{alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '16px', fontSize: '17px', fontWeight: '500', color: '#000000'}}>{t.more}<span className="arrow" style={{width: '48px', height: '48px', borderRadius: '50%', border: '1px solid #E5E5E5', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>→</span></a>
</div>
</section>

<section className="rv" id="competences" style={{maxWidth: '1280px', margin: '0 auto', padding: '100px 40px 0'}}>
<div style={{textAlign: 'center', marginBottom: '24px'}}><h2 style={{margin: '0', fontSize: '34px', fontWeight: '500', color: '#000000'}}>{t.skTitle}</h2><p style={{margin: '6px 0 0', fontSize: '17px', fontStyle: 'italic', color: '#A3A3A3'}}>{t.skSub}</p></div>
{(skillGroups).map((g, g_i) => <Fragment key={g_i}>
<div className="skg">
<h3 className="sktitle">{g.k}</h3>
<div className="skgrid">
{(g.items).map((i, i_i) => <Fragment key={i_i}>
<div className="skrow"><img className="sklogo" src={i.img} alt="" /><span style={{display: 'flex', flexDirection: 'column', gap: '3px', minWidth: '0'}}><span className="skname">{i.n}{(i.pro) && <><span style={{marginLeft: '8px', padding: '2px 8px', borderRadius: '999px', background: i.hex, color: '#FFFFFF', fontSize: '11px', fontWeight: '700', verticalAlign: '2px'}}>★ {t.proBadge}</span></>}</span><span className="skdesc">{i.d}</span></span></div>
</Fragment>)}
</div>
</div>
</Fragment>)}
</section>

<section className="rv" id="certifications" style={{maxWidth: '1280px', margin: '0 auto', padding: '100px 40px 0'}}>
<div style={{marginBottom: '40px'}}><h2 style={{margin: '0', fontSize: '32px', fontWeight: '500', color: '#000000'}}>{t.certTitle}</h2><p style={{margin: '0', fontSize: 'clamp(22px, 3vw, 32px)', lineHeight: '1.3', color: '#A3A3A3'}}>{t.certSub}</p></div>
<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '16px'}}>
{(certs).map((c, c_i) => <Fragment key={c_i}>
<a className="tile cert" href={c.url} target="_blank" rel="noopener" aria-label={`${c.name} — ${t.certSee}`} style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: '8px', padding: '14px 14px 22px', borderRadius: '20px', background: '#FAFAFA', border: '1px solid #EDEDED', color: '#000000', textDecoration: 'none'}}>
<span className="cimg"><img src={c.img} alt={`HackerRank ${c.name}`} loading="lazy" width="960" height="720" /></span>
<span style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', padding: '10px 8px 0'}}><span style={{fontSize: '13px', fontWeight: '600', color: c.hex}}>HackerRank · {c.lvl}</span><span style={{display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 9px', borderRadius: '999px', background: '#E3F8EE', color: '#16824F', fontSize: '12px', fontWeight: '700'}}>✓ {t.certVerified}</span></span>
<h3 style={{margin: '0', padding: '0 8px', fontSize: '20px', lineHeight: '1.3', fontWeight: '600', color: '#000000'}}>{c.name}</h3>
<span style={{padding: '0 8px', fontSize: '14px', color: '#737373'}}>{c.date}</span>
<span className="more" style={{padding: '10px 8px 0', display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '15px', fontWeight: '600', color: '#000000'}}>{t.certSee} <span className="arrow" style={{display: 'inline-flex', width: '30px', height: '30px', borderRadius: '999px', alignItems: 'center', justifyContent: 'center', border: '1px solid #D4D4D4', transition: 'background .25s, color .25s, transform .35s cubic-bezier(.34,1.56,.64,1)'}}>↗</span></span>
</a>
</Fragment>)}
</div>
</section>

<section className="rv" id="projets" style={{maxWidth: '1280px', margin: '0 auto', padding: '100px 40px'}}>
<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', marginBottom: '48px'}}>
<div><h2 style={{margin: '0', fontSize: '32px', fontWeight: '500', color: '#000000'}}>{t.projTitle}</h2><p style={{margin: '0', fontSize: 'clamp(22px, 3vw, 32px)', lineHeight: '1.3'}}>{t.projSub}</p></div>
<span style={{fontSize: '16px'}}>{t.clickHint}</span>
</div>
<div className="dimwrap" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(360px, 100%), 1fr))', gap: '16px'}}>
{(projects).map((p, p_i) => <Fragment key={p_i}>
<button type="button" className="pcard dimc" onClick={p.open} style={{all: 'unset', cursor: 'pointer', boxSizing: 'border-box', display: 'flex', alignItems: 'flex-start', gap: '18px', padding: '24px', border: '1px solid #E5E5E5', borderRadius: '16px', background: '#FFFFFF', fontFamily: '"Inter Variable", Inter, system-ui, sans-serif'}}>
<span aria-hidden="true" style={{flex: '0 0 96px', height: '96px', borderRadius: '20px', background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><img className="pobj" src={p.img} alt="" style={{width: '84px', height: '84px', objectFit: 'contain', filter: 'drop-shadow(0 10px 12px rgba(0,0,0,.18))'}} /></span>
<span style={{flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px'}}>
<span style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px'}}><span style={{fontSize: '19px', fontWeight: '600', color: '#000000'}}>{p.name}</span><span style={{fontSize: '12px', fontWeight: '500', padding: '2px 8px', borderRadius: '999px', background: p.bg, color: p.ink}}>{p.kind}</span></span>
<span style={{fontSize: '15px', lineHeight: '1.45', color: '#535661'}}>{p.title}</span>
<span style={{display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px'}}>{(p.stack).map((x, x_i) => <Fragment key={x_i}><span style={{fontSize: '12px', padding: '3px 9px', borderRadius: '6px', background: '#F5F5F5', color: '#3A3A3A'}}>{x}</span></Fragment>)}</span>
</span>
<span className="arrow" aria-hidden="true" style={{fontSize: '18px', color: '#000000', transition: 'transform .2s'}}>↗</span>
</button>
</Fragment>)}
</div>
</section>

{(hasOpen) && <>
<div className="mback" style={{position: 'fixed', inset: '0', zIndex: '50', background: 'rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', boxSizing: 'border-box'}}>
<div className="mpanel" role="dialog" aria-modal="true" aria-label={cur.name} style={{width: '100%', maxWidth: '780px', maxHeight: '90vh', overflow: 'auto', background: '#FFFFFF', borderRadius: '16px', boxShadow: '0 30px 80px rgba(0,0,0,.25)'}}>
<div className="mpad" style={{background: cur.bg, padding: '40px 48px 36px', display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative'}}>
<button type="button" onClick={close} aria-label={t.closeLbl} style={{position: 'absolute', top: '20px', right: '20px', width: '44px', height: '44px', borderRadius: '50%', border: '0', background: '#FFFFFF', cursor: 'pointer', font: '500 20px "Inter Variable", Inter, sans-serif', color: '#000000'}}>×</button>
<img src={cur.img} alt="" style={{width: '120px', height: '120px', objectFit: 'contain', filter: 'drop-shadow(0 14px 18px rgba(0,0,0,.18))'}} />
<span style={{alignSelf: 'flex-start', padding: '5px 12px', borderRadius: '999px', background: '#FFFFFF', fontSize: '13px', fontWeight: '600', color: cur.ink}}>{cur.kind}</span>
<h3 style={{margin: '0', fontSize: 'clamp(32px, 7vw, 48px)', lineHeight: '1.05', fontWeight: '600', letterSpacing: '-1px', color: cur.ink}}>{cur.name}</h3>
<p style={{margin: '0', fontSize: '20px', color: '#000000'}}>{cur.title}</p>
</div>
<div className="mpad" style={{padding: '36px 48px 44px', display: 'flex', flexDirection: 'column', gap: '28px'}}>
<div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>{(cur.stack).map((x, x_i) => <Fragment key={x_i}><span style={{padding: '6px 14px', borderRadius: '999px', background: '#F5F5F5', fontSize: '14px', fontWeight: '500', color: '#000000'}}>{x}</span></Fragment>)}</div>
<p style={{margin: '0', fontSize: '18px', lineHeight: '1.6'}}>{cur.desc}</p>
<div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}><span style={{fontSize: '14px', fontWeight: '600', letterSpacing: '.5px', textTransform: 'uppercase', color: '#000000'}}>{t.features}</span>
<ul style={{margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '17px'}}>{(cur.feats).map((f, f_i) => <Fragment key={f_i}><li>{f}</li></Fragment>)}</ul></div>
<div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '24px', borderTop: '1px solid #E5E5E5'}}>
<button type="button" onClick={next} style={{marginLeft: 'auto', marginRight: '-24px', padding: '14px 24px', borderRadius: '999px', border: '0', background: 'transparent', cursor: 'pointer', font: '600 15px "Inter Variable", Inter, sans-serif', color: '#000000'}}>{t.nextProj} →</button>
</div>
</div>
</div>
</div>
</>}

<section className="rv dimwrap" id="experience" style={{maxWidth: '1280px', margin: '0 auto', padding: '40px 40px 100px'}}>
<div style={{marginBottom: '48px'}}><h2 style={{margin: '0', fontSize: '32px', fontWeight: '500', color: '#000000'}}>{t.expTitle}</h2><p style={{margin: '0', fontSize: 'clamp(22px, 3vw, 32px)', lineHeight: '1.3'}}>{t.expSub}</p></div>
<div className="grid-bg xc dimc" style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px', padding: '48px', borderRadius: '16px', backgroundColor: '#FAFAFA', marginBottom: '24px'}}>
<div style={{flex: '1 1 min(380px, 100%)', display: 'flex', flexDirection: 'column', gap: '12px'}}><img src={a_upg} alt="Universal Phoenix Group" style={{width: '240px', height: 'auto', display: 'block', marginBottom: '16px'}} /><span style={{fontSize: '14px', fontWeight: '600', color: '#F05340'}}>2026 · {t.remote}</span><h3 style={{margin: '0', fontSize: '32px', fontWeight: '500', color: '#000000'}}>Universal Phoenix Group</h3><span style={{fontSize: '18px', color: '#000000'}}>{t.upgRole}</span><p style={{margin: '0', fontSize: '17px'}}>{t.upgText}</p></div>
<div style={{flex: '1 1 220px', maxWidth: '300px', aspectRatio: '1', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><img className="float" src={a_supabase} alt="Supabase" style={{width: '62%', height: 'auto', filter: 'drop-shadow(0 24px 28px rgba(0,0,0,.16))'}} /><img className="float2" src={a_wordpress} alt="WordPress" style={{position: 'absolute', left: '0', top: '4%', width: '38%', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.16))'}} /><img className="float2" src={a_video_game} alt="" style={{position: 'absolute', right: '0', bottom: '6%', width: '42%', height: 'auto', filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.16))'}} /></div>
</div>
<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '24px'}}>
<div className="grid-bg xc dimc" style={{display: 'flex', flexDirection: 'column', gap: '12px', padding: '40px', borderRadius: '16px', backgroundColor: '#FAFAFA'}}><span style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '20px', minHeight: '90px', maxWidth: '100%'}}><img src={a_eadvisors} alt="E-Advisors" style={{width: 'min(230px, 62%)', height: 'auto', display: 'block', minWidth: '0'}} /><img className="float" src={a_odoo} alt="Odoo" style={{width: 'min(110px, 30%)', height: 'auto', filter: 'drop-shadow(0 16px 20px rgba(0,0,0,.14))'}} /></span><span style={{fontSize: '14px', fontWeight: '600', color: '#714B67'}}>{t.eaDate}</span><h3 style={{margin: '0', fontSize: '26px', fontWeight: '500', color: '#000000'}}>E-Advisors</h3><span style={{fontSize: '17px', color: '#000000'}}>{t.eaRole}</span><p style={{margin: '0', fontSize: '16px'}}>{t.eaText}</p></div>
<div className="grid-bg xc dimc" style={{display: 'flex', flexDirection: 'column', gap: '12px', padding: '40px', borderRadius: '16px', backgroundColor: '#FAFAFA'}}><img src={a_cmc} alt="CMC — Cités des Métiers et des Compétences" style={{width: '140px', height: '110px', objectFit: 'contain', objectPosition: 'left', marginBottom: '20px'}} /><span style={{fontSize: '14px', fontWeight: '600', color: '#1F6FEB'}}>2024 — 2026</span><h3 style={{margin: '0', fontSize: '26px', fontWeight: '500', color: '#000000'}}>CMC Tamesna</h3><span style={{fontSize: '17px', color: '#000000'}}>{t.cmcRole}</span><p style={{margin: '0', fontSize: '16px'}}>{t.cmcText}</p></div>
</div>
</section>

<section className="rv" id="contact" style={{maxWidth: '1280px', margin: '0 auto', padding: '60px 40px 100px', display: 'flex', flexDirection: 'column', gap: '40px'}}>
<div style={{display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px'}}>
<span style={{fontSize: '13px', fontWeight: '600', letterSpacing: '1.6px', textTransform: 'uppercase', color: '#8A8A8A'}}>{t.nav4}</span>
<h2 style={{margin: '0', fontSize: 'clamp(30px, 3.4vw, 44px)', lineHeight: '1.2', fontWeight: '500', color: '#000000', letterSpacing: '-.5px'}}>{t.workTitle}</h2>
<p style={{margin: '0', fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: '1.5'}}>{t.workText}</p>
</div>
<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '16px'}}>
<a href="mailto:benyadineemohamed@gmail.com" className="ccard cc-black" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '40px', padding: '28px', borderRadius: '20px', background: '#000000', color: '#FFFFFF', minHeight: '200px', boxSizing: 'border-box'}}>
<span style={{fontSize: '14px', color: '#BDBDBD'}}>E-mail</span>
<span style={{display: 'flex', flexDirection: 'column', gap: '14px'}}><span style={{fontSize: '17px', fontWeight: '500', overflowWrap: 'anywhere'}}>benyadineemohamed@gmail.com</span><span style={{fontSize: '15px', fontWeight: '600'}}>{t.writeMe} →</span></span></a>
<a href="https://wa.me/212781032132" target="_blank" rel="noopener" className="ccard cc-grey" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '40px', padding: '28px', borderRadius: '20px', background: '#F5F5F5', color: '#000000', minHeight: '200px', boxSizing: 'border-box'}}>
<span style={{fontSize: '14px', color: '#535661'}}>{t.phoneLbl}</span>
<span style={{display: 'flex', flexDirection: 'column', gap: '14px'}}><span style={{fontSize: '20px', fontWeight: '500'}}>+212 781-032132</span><span style={{fontSize: '15px', fontWeight: '600'}}>WhatsApp →</span></span></a>
<a href="https://github.com/Mobnsan" target="_blank" rel="noopener" className="ccard cc-grey" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '40px', padding: '28px', borderRadius: '20px', background: '#F5F5F5', color: '#000000', minHeight: '200px', boxSizing: 'border-box'}}>
<span style={{fontSize: '14px', color: '#535661'}}>GitHub</span>
<span style={{display: 'flex', flexDirection: 'column', gap: '14px'}}><span style={{fontSize: '20px', fontWeight: '500'}}>@Mobnsan</span><span style={{fontSize: '15px', fontWeight: '600'}}>{t.seeGithub} ↗</span></span></a>
<div className="ccard cc-yellow" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '40px', padding: '28px', borderRadius: '20px', background: '#FFF4DC', color: '#000000', minHeight: '200px', boxSizing: 'border-box'}}>
<span style={{fontSize: '14px', color: '#6B5300'}}>{t.basedLbl}</span>
<span style={{display: 'flex', flexDirection: 'column', gap: '6px'}}><span style={{fontSize: '20px', fontWeight: '500'}}>Témara, {t.morocco}</span><span style={{fontSize: '15px', color: '#4A3B00'}}>{t.langsLine}</span></span></div>
</div>
</section>

<section className="rv" style={{maxWidth: '1280px', margin: '0 auto', padding: '60px 40px 120px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '64px'}}>
<div className="zoomwrap" style={{flex: '1 1 min(420px, 100%)', maxWidth: '560px', minWidth: '0'}}><img src={a_beach} alt={t.beachAlt} style={{width: '100%', aspectRatio: '3 / 4', objectFit: 'cover', display: 'block'}} /></div>
<div style={{flex: '1 1 min(420px, 100%)', display: 'flex', flexDirection: 'column', gap: '24px'}}>
<div style={{display: 'flex', alignItems: 'flex-end', gap: '16px'}}><span className="spin" style={{display: 'inline-block'}}><img className="float" src={a_soccer_ball} alt="" style={{width: '130px', height: 'auto', filter: 'drop-shadow(0 18px 20px rgba(0,0,0,.16))'}} /></span><span className="spin" style={{display: 'inline-block'}}><img className="float2" src={a_clapper_board} alt="" style={{width: '92px', height: 'auto', filter: 'drop-shadow(0 14px 16px rgba(0,0,0,.16))'}} /></span><span className="spin" style={{display: 'inline-block'}}><img className="float" src={a_video_game} alt="" style={{width: '100px', height: 'auto', filter: 'drop-shadow(0 14px 16px rgba(0,0,0,.16))'}} /></span></div>
<h2 style={{margin: '0', fontSize: 'clamp(30px, 2.8vw, 38px)', lineHeight: '1.25', fontWeight: '500', color: '#000000'}}>{t.funTitle}</h2>
<p style={{margin: '0', fontSize: 'clamp(22px, 3vw, 30px)', lineHeight: '1.3'}}>{t.funSub}</p>
<p style={{margin: '0', fontSize: '17px', maxWidth: '460px'}}>{t.funText}</p>
</div>
</section>

<footer style={{borderTop: '1px solid #E5E5E5'}}>
<div style={{maxWidth: '1280px', margin: '0 auto', padding: '72px 40px 48px', display: 'flex', flexWrap: 'wrap', gap: '48px'}}>
<div style={{flex: '2 1 320px', display: 'flex', flexDirection: 'column', gap: '14px'}}>
<span style={{fontSize: '20px', fontWeight: '500', color: '#000000'}}>Mohamed Ben Yadine</span>
<p style={{margin: '0', fontSize: '18px', maxWidth: '320px'}}>{t.footTag}</p>
<div className="fl" style={{display: 'flex', gap: '20px', fontSize: '16px', color: '#000000'}}><a href="https://github.com/Mobnsan" target="_blank" rel="noopener">GitHub</a><a href="mailto:benyadineemohamed@gmail.com">E-mail</a></div>
</div>
<div className="fl" style={{flex: '1 1 180px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px', fontSize: '16px'}}><span style={{fontWeight: '600', color: '#000000'}}>Contact</span><a href="mailto:benyadineemohamed@gmail.com" style={{overflowWrap: 'anywhere'}}>benyadineemohamed@gmail.com</a><a href="tel:+212781032132">+212 781-032132</a><span>Témara, {t.morocco}</span></div>
<div className="fl" style={{flex: '1 1 160px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px', fontSize: '16px'}}><span style={{fontWeight: '600', color: '#000000'}}>{t.siteMap}</span><a href="#projets">{t.nav1}</a><a href="#experience">{t.nav2}</a><a href="#apropos">{t.nav3}</a><a href="/cv-mohamed-ben-yadine.pdf" download>CV (PDF)</a></div>
</div>
<p style={{maxWidth: '1280px', margin: '0 auto', padding: '0 40px 40px', fontSize: '14px'}}>© 2026 Mohamed Ben Yadine · <span style={{color: '#A3A3A3'}}>{t.credits}</span></p>
</footer>
</div>
  )
}
