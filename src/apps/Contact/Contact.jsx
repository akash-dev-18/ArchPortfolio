import React, { useState } from 'react';
import { Send, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { checkRateLimit, recordSubmission } from './rateLimit';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', msg: '' });

    // Initialize EmailJS
    React.useEffect(() => {
        emailjs.init('O5cDpjIePxslTL1eJ');
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const rateCheck = checkRateLimit();
        if (!rateCheck.allowed) {
            setStatus({ type: 'error', msg: rateCheck.error });
            return;
        }

        // Validate fields
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ type: 'error', msg: 'All fields are required.' });
            return;
        }

        // Show loading state
        setStatus({ type: 'loading', msg: 'Sending message...' });

        try {
            // Get current time for the template
            const currentTime = new Date().toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });

            // Send email using EmailJS with template variables matching user's template
            const result = await emailjs.send(
                'service_555jdeg',
                'template_ll81oip',
                {
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    time: currentTime
                }
            );

            console.log('EmailJS Success:', result);

            // Success!
            recordSubmission();
            setStatus({ type: 'success', msg: 'Message sent successfully! Check your email.' });
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('EmailJS Error:', error);
            setStatus({ type: 'error', msg: `Failed to send: ${error.text || error.message}` });
        }
    };

    return (
        <div style={{
            height: '100%',
            padding: '2rem',
            color: 'var(--nord4)',
            fontFamily: 'var(--font-mono)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            overflowY: 'auto'
        }}>
            <div>
                <h2 style={{ color: 'var(--nord8)', marginBottom: '0.5rem' }}>root@archlinux:~/contact</h2>
                <p style={{ color: 'var(--nord3)' }}>Send a transmission through the network.</p>
            </div>

            {status.type === 'success' && (
                <div style={{
                    padding: '1rem',
                    backgroundColor: 'rgba(0, 255, 0, 0.1)',
                    border: '1px solid var(--nord14)',
                    borderRadius: '4px',
                    color: 'var(--nord14)'
                }}>
                    &gt; {status.msg}
                </div>
            )}

            {status.type === 'error' && (
                <div style={{
                    padding: '1rem',
                    backgroundColor: 'rgba(255, 0, 0, 0.1)',
                    border: '1px solid var(--nord11)',
                    borderRadius: '4px',
                    color: 'var(--nord11)'
                }}>
                    &gt; {status.msg}
                </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: 'var(--nord9)' }}>$ set_variable NAME</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="_"
                        style={{
                            background: 'rgba(0,0,0,0.3)',
                            border: '1px solid var(--nord3)',
                            padding: '0.8rem',
                            color: 'var(--nord4)',
                            fontFamily: 'inherit',
                            outline: 'none',
                            borderRadius: '4px'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: 'var(--nord9)' }}>$ set_variable EMAIL</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="_"
                        style={{
                            background: 'rgba(0,0,0,0.3)',
                            border: '1px solid var(--nord3)',
                            padding: '0.8rem',
                            color: 'var(--nord4)',
                            fontFamily: 'inherit',
                            outline: 'none',
                            borderRadius: '4px'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: 'var(--nord9)' }}>$ set_variable MESSAGE</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="_"
                        style={{
                            background: 'rgba(0,0,0,0.3)',
                            border: '1px solid var(--nord3)',
                            padding: '0.8rem',
                            color: 'var(--nord4)',
                            fontFamily: 'inherit',
                            outline: 'none',
                            borderRadius: '4px',
                            resize: 'none'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button
                        type="submit"
                        disabled={status.type === 'loading'}
                        style={{
                            background: 'var(--nord8)',
                            color: 'var(--nord0)',
                            border: 'none',
                            padding: '0.8rem 2rem',
                            fontFamily: 'inherit',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            opacity: status.type === 'loading' ? 0.7 : 1
                        }}
                    >
                        {status.type === 'loading' ? <Loader size={16} className="spin" /> : <Send size={16} />}
                        {status.type === 'loading' ? 'TRANSMITTING...' : 'EXECUTE'}
                    </button>

                    <a
                        href="mailto:akash1.dev2.ak@gmail.com"
                        style={{
                            background: 'transparent',
                            color: 'var(--nord8)',
                            border: '1px solid var(--nord8)',
                            padding: '0.8rem 2rem',
                            fontFamily: 'inherit',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        DIRECT_LINK
                    </a>
                </div>
            </form>
        </div>
    );
};

export default Contact;
