import { useState } from 'react';
import './App.css';
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git'];
const projects = [
  { id: 1, title: 'E-Commerce Store', tech: 'Express, EJS, MongoDB', desc: 'Shopping cart, payment flow and seller panel.' },
  { id: 2, title: 'Snake and Ladder', tech: 'HTML, CSS, JavaScript', desc: 'Two-player board game with dice and moves.' },
  { id: 3, title: 'To-Do Manager', tech: 'JavaScript', desc: 'Task list with reorder, delete and completion.' }
];
function Navbar() { return <nav className="navbar"><span className="logo">Vaibhav Mishra</span><div className="links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div></nav>; }
function Hero() { return <header className="hero"><h1>Hi, I am <span>Vaibhav Mishra</span></h1><p>MCA Student | Full Stack Developer</p><a className="btn" href="#projects">View My Work</a></header>; }
function About() { return <section id="about" className="section"><h2>About Me</h2><p>I am an MCA student who enjoys building responsive web applications with the MERN stack.</p></section>; }
function Skills() { return <section id="skills" className="section alt"><h2>Skills</h2><div className="skill-list">{skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div></section>; }
function Projects() { return <section id="projects" className="section"><h2>Projects</h2><div className="project-grid">{projects.map(p => <article className="project-card" key={p.id}><h3>{p.title}</h3><small>{p.tech}</small><p>{p.desc}</p></article>)}</div></section>; }
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); setForm({ name: '', email: '', message: '' }); };
  return <section id="contact" className="section alt"><h2>Contact Me</h2><form className="contact-form" onSubmit={submit}><input name="name" placeholder="Your name" value={form.name} onChange={change} required /><input name="email" type="email" placeholder="Your email" value={form.email} onChange={change} required /><textarea name="message" rows="4" placeholder="Message" value={form.message} onChange={change} required /><button className="btn" type="submit">Send Message</button>{sent && <p className="ok">Thank you! Your message has been sent.</p>}</form></section>;
}
export default function App() { return <><Navbar /><Hero /><About /><Skills /><Projects /><Contact /><footer className="footer">&copy; 2026 Vaibhav Mishra. Built with React.</footer></>; }