import React, { useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Typography, Button } from 'antd'
import { toPng } from 'html-to-image'
import { COMPANIES } from '../companies'

const { Title, Text } = Typography

const BASE_URL = import.meta.env.VITE_APP_URL || window.location.origin

export default function QRDisplay() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14 text-center">
          <Text style={{ fontFamily: "'DM Mono', monospace", color: '#555', letterSpacing: '0.2em', fontSize: 11, textTransform: 'uppercase' }}>
            Career Fair
          </Text>
          <Title level={2} style={{ color: '#f0f0f0', fontFamily: "'Sora', sans-serif", fontWeight: 700, marginTop: 8, marginBottom: 0, letterSpacing: '-0.02em' }}>
            Booth & Entry QR Codes
          </Title>
        </div>

        <div className="mb-12">
          <SectionLabel label="Registration Desk" accent="#e8ff57" />
          <div className="flex justify-center mt-4">
            <QRCard
              label="Career Fair Entry"
              url={`${BASE_URL}/entry`}
              accent="#e8ff57"
              subtitle="Main Entrance"
            />
          </div>
        </div>

        {/* Company QRs */}
        <div>
          <SectionLabel label="Exhibitor Booths" accent="#57c8ff" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
            {COMPANIES.map((company) => (
               <QRCard
                 key={company.id}
                 label={company.name}
                 url={`${BASE_URL}/company/${company.id}`}
                 accent="#57c8ff"
                 subtitle="Exhibitor Booth"
                 small
               />
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <Text style={{ color: '#333', fontFamily: "'DM Mono', monospace", fontSize: 11 }}>
            {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </Text>
        </div>
      </div>
    </div>
  )
}

function SectionLabel({ label, accent }) {
  return (
    <div className="flex items-center gap-3">
      <div style={{ width: 3, height: 20, background: accent, borderRadius: 2 }} />
      <Text style={{ fontFamily: "'DM Mono', monospace", color: accent, letterSpacing: '0.15em', fontSize: 11, textTransform: 'uppercase' }}>
        {label}
      </Text>
    </div>
  )
}

function QRCard({ label, url, accent, subtitle, small }) {
  const qrSize = small ? 160 : 220;
  const cardRef = useRef(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { 
        cacheBust: true, 
        backgroundColor: '#ffffff', 
        pixelRatio: 2,
        style: { margin: '0', transform: 'none' } 
      });
      const link = document.createElement('a');
      link.download = `${label.replace(/[^a-zA-Z0-9]/g, '_')}_QR.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate image", err);
    }
  };

  return (
    <div className="flex flex-col items-center w-full" style={{ width: '100%', maxWidth: small ? '280px' : '360px', margin: '0 auto' }}>
      <div
        ref={cardRef}
        className="flex flex-col items-center bg-white p-5 relative"
        style={{
          border: '1px solid #eaeaea',
          width: '100%',
          margin: 0,
        }}
      >
        <div className="w-full flex items-center justify-center relative mb-1 min-h-[24px]">
          <Text style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, color: '#000', fontSize: small ? 13 : 18, textAlign: 'center', lineHeight: 1.2, padding: '0 8px', width: '100%' }}>
            {label}
          </Text>
        </div>

        <Text style={{ fontFamily: "'Sora', sans-serif", fontSize: 11, color: '#333', textAlign: 'center', marginBottom: 12 }}>
          {subtitle}
        </Text>

        <div className="w-full border-t border-black mb-3"></div>

        <Text style={{ fontFamily: "'Sora', sans-serif", fontSize: 10, color: '#000', textAlign: 'center', marginBottom: 20, lineHeight: 1.4, padding: '0 8px' }}>
          Please post this QR code in front of your booth so candidates can scan it and check in at your booth before speaking to you.
        </Text>

        <div className="mb-8 flex justify-center w-full">
          <QRCodeSVG value={url} size={qrSize} bgColor="#ffffff" fgColor="#000000" level="M" style={{ margin: '0 auto' }} />
        </div>

        <div className="mt-auto w-full flex items-center justify-center gap-2 pt-2 border-t border-gray-100">
          <Text style={{ fontFamily: "'DM Mono', monospace", color: '#666', fontSize: 9 }}>
            Powered by
          </Text>
          <div className="flex items-center gap-1">
            <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176ff' }}>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <Text style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, color: '#000', fontSize: 10, letterSpacing: '0.05em' }}>
              CAREER FAIR
            </Text>
          </div>
        </div>
      </div>

      <Button
        type="link"
        onClick={handleDownload}
        style={{ marginTop: 8, color: '#57c8ff', fontFamily: "'Sora', sans-serif", fontSize: 12 }}
      >
        Download Image
      </Button>
    </div>
  )
}
