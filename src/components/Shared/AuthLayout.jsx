import React from 'react';
import { ShieldCheck } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle, bgGradient }) => {
    return (
        <div className="auth-container" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: bgGradient || 'linear-gradient(135deg, var(--slate-50) 0%, var(--slate-100) 100%)',
            padding: 'var(--spacing-4)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Decorations */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '40vw',
                height: '40vw',
                background: 'rgba(37, 99, 235, 0.05)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                zIndex: 0
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-5%',
                width: '30vw',
                height: '30vw',
                background: 'rgba(5, 150, 105, 0.05)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                zIndex: 0
            }}></div>

            <div className="card" style={{
                width: '100%',
                maxWidth: '440px',
                padding: 'var(--spacing-10) var(--spacing-8)',
                zIndex: 1,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    background: 'var(--primary)',
                    borderRadius: 'var(--radius-2xl)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto var(--spacing-6)',
                    color: 'white',
                    boxShadow: 'var(--shadow-blue)'
                }}>
                    <ShieldCheck size={32} />
                </div>

                <h1 className="text-3xl font-extrabold" style={{ color: 'var(--slate-800)', marginBottom: 'var(--spacing-2)' }}>
                    {title}
                </h1>
                <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem', marginBottom: 'var(--spacing-8)' }}>
                    {subtitle}
                </p>

                {children}
            </div>
        </div>
    );
};

export default AuthLayout;
