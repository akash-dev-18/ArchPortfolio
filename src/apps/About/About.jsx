import React from 'react';
import { Github, Linkedin, Mail, Globe } from 'lucide-react';

const About = () => {
    return (
        <div style={{ padding: '2rem', color: 'var(--nord4)', height: '100%', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--nord3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                    fontWeight: 'bold',
                    color: 'var(--nord6)'
                }}>
                    ME
                </div>
                <div>
                    <h1 style={{ color: 'var(--nord8)', marginBottom: '0.5rem' }}>Akash</h1>
                    <h3 style={{ color: 'var(--nord9)', fontWeight: 'normal' }}>Full Stack Developer</h3>
                    <p style={{ marginTop: '1rem', lineHeight: '1.6', maxWidth: '600px' }}>
                        I build accessible, pixel-perfect, performant, and web experiences.
                        I love Arch Linux, Vim, and open source software.
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--nord1)', borderRadius: '8px' }}>
                    <h3 style={{ color: 'var(--nord7)', marginBottom: '1rem' }}>Skills</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {['JavaScript', 'React', 'Node.js', 'Linux', 'Docker', 'Git', 'Python', 'Rust'].map(skill => (
                            <span key={skill} style={{
                                padding: '0.25rem 0.75rem',
                                backgroundColor: 'var(--nord3)',
                                borderRadius: '15px',
                                fontSize: '0.9rem'
                            }}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div style={{ padding: '1.5rem', backgroundColor: 'var(--nord1)', borderRadius: '8px' }}>
                    <h3 style={{ color: 'var(--nord7)', marginBottom: '1rem' }}>Connect</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--nord4)', textDecoration: 'none' }}>
                            <Github size={20} /> github.com/akash
                        </a>
                        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--nord4)', textDecoration: 'none' }}>
                            <Linkedin size={20} /> linkedin.com/in/akash
                        </a>
                        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--nord4)', textDecoration: 'none' }}>
                            <Globe size={20} /> akash.dev
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
