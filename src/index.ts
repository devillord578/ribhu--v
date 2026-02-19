import { ReactElement } from 'react';
import { FaInstagram, FaYoutube, FaFacebook } from 'react-icons/fa';

export default function Home(): ReactElement {
  return (
    React.createElement('div', {
      style: {
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(to bottom right, #111827, #4c1d95, #000000)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        position: 'relative',
        overflow: 'hidden'
      }
    },
      // Background Glow Effects
      React.createElement('div', {
        style: {
          position: 'absolute',
          top: '80px',
          left: '80px',
          width: '288px',
          height: '288px',
          backgroundColor: '#a855f7',
          borderRadius: '50%',
          filter: 'blur(100px)',
          opacity: 0.2,
          animation: 'pulse 2s infinite'
        }
      }),
      React.createElement('div', {
        style: {
          position: 'absolute',
          bottom: '80px',
          right: '80px',
          width: '288px',
          height: '288px',
          backgroundColor: '#ec4899',
          borderRadius: '50%',
          filter: 'blur(100px)',
          opacity: 0.2,
          animation: 'pulse 2s infinite'
        }
      }),

      // Main Container
      React.createElement('div', {
        style: {
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          maxWidth: '448px'
        },
        
        // Profile Picture Circle with Neon Glow
        children: [
          React.createElement('div', {
            style: { position: 'relative', marginBottom: '24px' },
            children: [
              React.createElement('div', {
                style: {
                  position: 'absolute',
                  top: '-4px',
                  left: '-4px',
                  right: '-4px',
                  bottom: '-4px',
                  background: 'linear-gradient(to right, #f472b6, #9333ea)',
                  borderRadius: '50%',
                  filter: 'blur(10px)',
                  opacity: 0.5,
                  transition: 'all 0.3s'
                }
              }),
              React.createElement('img', {
                src: 'https://cdn.discordapp.com/attachments/1473712920071246008/1473976579657830440/IMG_20260219_150553.jpg?ex=69982b29&is=6996d9a9&hm=8119550b1fb88c1ea7ef86a8fad54189d7c23bd6ada243b33f45a1ba27090ee9',
                alt: 'Dipro Pal',
                style: {
                  position: 'relative',
                  width: '144px',
                  height: '144px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '4px solid #111827',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }
              })
            ]
          }),

          // Name: DIPRO PAL
          React.createElement('h1', {
            style: {
              fontSize: '2.25rem',
              fontWeight: '800',
              color: 'white',
              marginBottom: '8px',
              letterSpacing: '0.025em',
              textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
            }
          }, 'DIPRO PAL'),
          
          React.createElement('p', {
            style: {
              color: '#d1d5db',
              marginBottom: '32px',
              fontWeight: '300',
              letterSpacing: '0.05em'
            }
          }, 'Welcome to my World'),

          // Social Media Buttons Container
          React.createElement('div', {
            style: { width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' },
            children: [
              
              // Instagram Button
              React.createElement('a', {
                href: 'https://www.instagram.com/dipro_official_2.0?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
                target: '_blank',
                rel: 'noopener noreferrer',
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  padding: '16px 24px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(17, 24, 39, 0.8)',
                  border: '1px solid #ec4899',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  textDecoration: 'none',
                  backdropFilter: 'blur(4px)',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 0 0 transparent'
                },
                onMouseEnter: function(e: any) {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(236, 72, 153, 0.6)';
                  e.currentTarget.style.border = 'transparent';
                },
                onMouseLeave: function(e: any) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 0 0 transparent';
                  e.currentTarget.style.border = '1px solid #ec4899';
                }
              }, 
                React.createElement('FaInstagram', { style: { marginRight: '12px', color: '#ec4899', fontSize: '1.25rem' } }),
                React.createElement('span', {
                  style: { background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                }, 'Instagram')
              ),

              // YouTube Button
              React.createElement('a', {
                href: 'https://www.youtube.com',
                target: '_blank',
                rel: 'noopener noreferrer',
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  padding: '16px 24px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(17, 24, 39, 0.8)',
                  border: '1px solid #dc2626',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  textDecoration: 'none',
                  backdropFilter: 'blur(4px)',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 0 0 transparent'
                },
                onMouseEnter: function(e: any) {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(220, 38, 38, 0.6)';
                  e.currentTarget.style.border = 'transparent';
                },
                onMouseLeave: function(e: any) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 0 0 transparent';
                  e.currentTarget.style.border = '1px solid #dc2626';
                }
              },
                React.createElement('FaYoutube', { style: { marginRight: '12px', color: '#dc2626', fontSize: '1.25rem' } }),
                React.createElement('span', {
                  style: { background: 'linear-gradient(to right, #dc2626, #f87171)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                }, 'YouTube')
              ),

              // Facebook Button
              React.createElement('a', {
                href: 'https://www.facebook.com',
                target: '_blank',
                rel: 'noopener noreferrer',
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  padding: '16px 24px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(17, 24, 39, 0.8)',
                  border: '1px solid #2563eb',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  textDecoration: 'none',
                  backdropFilter: 'blur(4px)',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 0 0 transparent'
                },
                onMouseEnter: function(e: any) {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(37, 99, 235, 0.6)';
                  e.currentTarget.style.border = 'transparent';
                },
                onMouseLeave: function(e: any) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 0 0 transparent';
                  e.currentTarget.style.border = '1px solid #2563eb';
                }
              },
                React.createElement('FaFacebook', { style: { marginRight: '12px', color: '#2563eb', fontSize: '1.25rem' } }),
                React.createElement('span', {
                  style: { background: 'linear-gradient(to right, #2563eb, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                }, 'Facebook')
              ),

            ]
          })
        ]
      }),

      // Footer: Developed by Ribhu
      React.createElement('div', {
        style: {
          position: 'absolute',
          bottom: '32px',
          width: '100%',
          textAlign: 'center'
        },
        children: React.createElement('p', {
          style: {
            fontSize: '0.75rem',
            color: '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            cursor: 'default'
          }
        }, 'Developed by Ribhu')
      }),

      // CSS for animation
      React.createElement('style', null, `
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
      `)
    )
  );
}