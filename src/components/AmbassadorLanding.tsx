import React, { useState } from 'react';

interface AmbassadorLandingProps {
  onClose: () => void;
}

export const AmbassadorLanding: React.FC<AmbassadorLandingProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ 
    name: '', email: '', platform: '', niche: '', followers: '', 
    territory: '', linkedin: '', experience: '', taxId: '', notes: '' 
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: '600px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
        <div style={{ marginBottom: '2rem' }}>
          <div className="modal-title">Programa de Embaixadores Vendifree</div>
          <p style={{ color: 'rgba(248,250,252,0.5)', fontSize: '0.9rem' }}>
            Junte-se à rede global de parceiros da plataforma líder em classificados premium.
          </p>
        </div>

        {step === 1 ? (
          <div style={{ textAlign: 'left' }}>
            <div className="why-us-section" style={{ padding: '1rem', background: 'rgba(201,168,76,0.05)', borderRadius: '8px', border: '1px solid rgba(201,168,76,0.1)', marginBottom: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: 'var(--gold)' }}>Rendimentos Progressivos: 25% a 30% de Comissão</strong>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(248,250,252,0.7)', lineHeight: 1.6 }}>
                — Comissões sobre destaques, marketing internacional e consultoria.<br/>
                — Ganho recorrente de 25% sobre subscrições de Planos Premium.<br/>
                — Acesso antecipado a ativos exclusivos ("Off-Market") para compradores VIP.<br/>
                — Ferramentas de tracking de campanhas e marketing global incluídas.
              </div>
            </div>
            <button className="btn-luxury" style={{ width: '100%' }} onClick={() => setStep(2)}>Candidatar-me ao Programa</button>
          </div>
        ) : step === 2 ? (
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Nome Completo</label>
                <input type="text" className="booking-input" placeholder="Seu nome" onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>E-mail Profissional</label>
                <input type="email" className="booking-input" placeholder="seu@email.com" onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Território de Atuação</label>
                <input type="text" className="booking-input" placeholder="Ex: Portugal, Angola, Brasil" onChange={e => setForm({...form, territory: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>LinkedIn / Website</label>
                <input type="text" className="booking-input" placeholder="linkedin.com/in/..." onChange={e => setForm({...form, linkedin: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>NIF / Tax ID</label>
                <input type="text" className="booking-input" placeholder="Número de Identificação Fiscal" onChange={e => setForm({...form, taxId: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Anos de Experiência</label>
                <input type="number" className="booking-input" placeholder="Ex: 5" onChange={e => setForm({...form, experience: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Plataforma Social</label>
                <select className="booking-input" style={{ background: '#0a1f3d' }} onChange={e => setForm({...form, platform: e.target.value})}>
                  <option value="">Selecionar...</option>
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                  <option value="other">Outra / Web</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Seguidores (K)</label>
                <input type="number" className="booking-input" placeholder="Ex: 25" onChange={e => setForm({...form, followers: e.target.value})} />
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label style={{ fontSize: '0.65rem', color: 'rgba(248,250,252,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Notas Relevantes / Portefólio</label>
              <textarea 
                className="booking-input" 
                style={{ background: '#0a1f3d', minHeight: '80px', paddingTop: '0.75rem' }} 
                placeholder="Diga-nos porque deve ser o próximo embaixador Vendifree..."
                onChange={e => setForm({...form, notes: e.target.value})}
              />
            </div>
            <button 
              className="btn-luxury" 
              style={{ width: '100%', marginTop: '1.5rem' }} 
              onClick={() => setStep(3)}
              disabled={!form.name || !form.email || !form.taxId || !form.territory}
            >
              Submeter Candidatura de Elite
            </button>
          </div>
        ) : (
          <div style={{ padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '0.5rem' }}>Candidatura Recebida!</div>
            <p style={{ color: 'rgba(248,250,252,0.6)', fontSize: '0.9rem' }}>
              A nossa equipa de Luxury Recruitment analisará o seu perfil. Entraremos em contacto nos próximos 2-3 dias úteis.
            </p>
            <button className="btn-luxury" style={{ marginTop: '1.5rem' }} onClick={onClose}>Fechar</button>
          </div>
        )}
      </div>
    </div>
  );
};
