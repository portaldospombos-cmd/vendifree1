import React, { useState } from 'react';
import { AmbassadorTab } from '../types';
import { useAuth } from './AuthContext';
import { AMBASSADORS, BOOKINGS } from '../data';

const VENDIFREE_RATES = {
  ads: { avgValue: 30, commission: 0.30 }, // Médias de destaques semanais/quinzenais
  urgent: { avgValue: 39, commission: 0.40 }, // Bónus para planos urgentes
  subscriptions: { avgValue: 199, commission: 0.25 }, // Médias de planos empresa (recorrente)
};

import { AssetUpload } from './AssetUpload';
import { PROPERTIES } from '../data';

export const AmbassadorPanel: React.FC = () => {
  const { currentUser } = useAuth();
  const [tab, setTab] = useState<AmbassadorTab>('amb-dashboard');
  const [showUpload, setShowUpload] = useState(false);

  const myEarnings = 12500;
  
  const handleUploadSuccess = (newAsset: any) => {
    alert(`Sucesso! O embaixador carregou "${newAsset.title}". O ativo será revisto pela Vendifree.`);
    setTab('amb-listings');
    setShowUpload(false);
  };

  const [properties, setProperties] = useState(PROPERTIES);

  const activateHighlight = (id: string) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, featured: true } : p));
    alert('Destaque ativado com sucesso!');
  };

  const ambassador = AMBASSADORS.find(a => a.id === currentUser?.ambassadorId);
  const myProperties = properties.filter(p => p.ambassadorId === currentUser?.ambassadorId);
  const myReferrals = BOOKINGS.filter(b => b.ambassadorId === currentUser?.ambassadorId);

  // Calc state - we use these generic states for the simulation sliders
  const [villas, setVillas] = useState(2);        // Used for "Destaques" slider
  const [hotelBookings, setHotelBookings] = useState(3); // Used for "Urgentes" slider
  const [carRentals, setCarRentals] = useState(5);    // Used for "Empresa" slider

  const usviMonthly =
    villas * VENDIFREE_RATES.ads.avgValue * VENDIFREE_RATES.ads.commission +
    hotelBookings * VENDIFREE_RATES.urgent.avgValue * VENDIFREE_RATES.urgent.commission +
    carRentals * VENDIFREE_RATES.subscriptions.avgValue * VENDIFREE_RATES.subscriptions.commission;

  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <div className="admin-sidebar-title">Embaixador</div>
        {[
          { key: 'amb-dashboard', label: 'Dashboard' },
          { key: 'amb-earnings', label: 'Calculadora' },
          { key: 'amb-listings', label: 'Meus Ativos' },
          { key: 'amb-services', label: 'Serviços Premium' },
          { key: 'amb-highlights', label: 'Destaques' },
          { key: 'amb-profile', label: 'Perfil' },
        ].map(item => (
          <button
            key={item.key}
            className={`admin-nav-item ${tab === item.key ? 'active' : ''}`}
            onClick={() => setTab(item.key as AmbassadorTab)}
          >
            <span>{item.label}</span>
          </button>
        ))}

        {ambassador && (
          <>
            <div className="sidebar-divider" />
            <div className="admin-sidebar-title">Resumo</div>
            <div className="sidebar-stats">
              <div className="sidebar-stat-item">
                <div className="sidebar-stat-label">Ganhos/Mês</div>
                <div className="sidebar-stat-value">€{ambassador.monthlyEarnings?.toLocaleString() || '0'}</div>
              </div>
              <div className="sidebar-stat-item">
                <div className="sidebar-stat-label">Score</div>
                <div className="sidebar-stat-value">{ambassador.fitScore}</div>
              </div>
              <div className="sidebar-stat-item">
                <div className="sidebar-stat-label">Referências</div>
                <div className="sidebar-stat-value">{myReferrals.length}</div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="admin-content">
        {/* DASHBOARD */}
        {tab === 'amb-dashboard' && (
          <div>
            <div className="admin-page-title">Bem-vindo, {currentUser?.name}</div>
            <div className="admin-page-sub">O seu painel pessoal Vendifree</div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">Ganhos Mensais</div>
                <div className="stat-value">€{ambassador?.monthlyEarnings?.toLocaleString() || '0'}</div>
                <div className="stat-sub">Comissão até 30%</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Referências</div>
                <div className="stat-value">{myReferrals.length}</div>
                <div className="stat-sub">Volume total</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Performance</div>
                <div className="stat-value">{ambassador?.fitScore || '—'} / 10</div>
                <div className="stat-sub">Score de rede</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Território</div>
                <div className="stat-value" style={{ fontSize: '1rem' }}>{ambassador?.territory || '—'}</div>
                <div className="stat-sub">{ambassador?.niche}</div>
              </div>
            </div>

            {/* My Referrals */}
            <div className="dash-card" style={{ marginTop: '1.5rem' }}>
              <div className="dash-card-title">Atividade Recente</div>
              {myReferrals.length === 0 ? (
                <div style={{ color: 'rgba(248,250,252,0.4)', fontSize: '0.85rem', padding: '1rem 0' }}>
                  Ainda não tem referências ativas. Partilhe o seu link para começar a ganhar.
                </div>
              ) : (
                myReferrals.map(booking => (
                  <div key={booking.id} className="booking-item">
                    <div>
                      <div className="booking-guest">{booking.guestName}</div>
                      <div className="booking-prop">{booking.propertyTitle} · {booking.checkIn}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="booking-amount">
                        €{(booking.totalPrice * 0.30).toLocaleString()}
                        <span style={{ fontSize: '0.6rem', color: 'rgba(248,250,252,0.4)' }}> comissão</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* EARNINGS CALCULATOR */}
        {tab === 'amb-earnings' && (
          <div>
            <div className="admin-page-title">Calculadora Vendifree</div>
            <div className="admin-page-sub">Simule os seus ganhos mensais com a venda de publicidade premium</div>

            <div className="calc-section">
              <div className="calc-card">
                <div className="calc-title">Volume Mensal Estimado</div>
                {[
                  { label: 'Anúncios com Destaque', value: villas, set: setVillas, max: 100, hint: `30% comissão` },
                  { label: 'Anúncios Urgentes', value: hotelBookings, set: setHotelBookings, max: 50, hint: `40% comissão` },
                  { label: 'Subscrições Empresa', value: carRentals, set: setCarRentals, max: 20, hint: `25% recorrente` },
                ].map(s => (
                  <div key={s.label} className="calc-slider-row">
                    <div className="calc-slider-label">
                      <span>{s.label}</span>
                      <span className="calc-slider-value">{s.value} <span style={{ fontSize: '0.7rem', color: 'rgba(248,250,252,0.4)', fontWeight: 400 }}>{s.hint}</span></span>
                    </div>
                    <input type="range" className="calc-slider" min={0} max={s.max} value={s.value} onChange={e => s.set(Number(e.target.value))} />
                  </div>
                ))}
              </div>

              <div className="calc-card">
                <div className="calc-title">Projeção de Rendimentos</div>
                <div className="calc-result-grid">
                  <div className="calc-result-item">
                    <div className="calc-result-value">
                      €{usviMonthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                    <div className="calc-result-label">Mensal Estimado</div>
                  </div>
                  <div className="calc-result-item">
                    <div className="calc-result-value">
                      €{(usviMonthly * 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                    <div className="calc-result-label">Anual Estimado</div>
                  </div>
                </div>
                <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: '4px', fontSize: '0.72rem', color: 'rgba(248,250,252,0.5)', lineHeight: 1.5 }}>
                  A Vendifree garante um modelo sustentável: retemos a margem necessária para custos de infraestrutura e marketing global, entregando margens de lucro elevadas aos parceiros de rede.
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'amb-services' && (
          <div>
            <div className="admin-page-title">Serviços Premium para Ativos</div>
            <div className="admin-page-sub">Impulsione os seus ativos listados com o poder de marketing da Vendifree</div>

            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
              {[
                { label: 'Saldo de Marketing', value: '€1.250', sub: 'Créditos disponíveis' },
                { label: 'Campanhas Ativas', value: '3', sub: 'Redes Sociais + Portais' },
                { label: 'Destaques Restantes', value: '5', sub: 'Válidos por 7 dias' },
                { label: 'Acesso Antecipado', value: 'Ativo', sub: 'Early Access a leads' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-sub">Vendas globais</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
               <button className="login-submit-btn" style={{ maxWidth: '300px' }} onClick={() => setTab('amb-listings')}>
                 ✦ Publicar Novo Ativo
               </button>
            </div>
            <div className="dash-card">
              <div className="dash-card-title">Solicitar Novos Serviços</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
                {[
                  { title: 'Destaque de Ativo', price: '19€ / semana', desc: 'O seu imóvel no topo absoluto das buscas globais.' },
                  { title: 'Marketing Internacional', price: 'Desde 199€', desc: 'Campanhas pagas em Facebook, Instagram e portais parceiros.' },
                  { title: 'Consultoria de Vendas', price: 'Sob consulta', desc: 'Apoio jurídico e negocial especializado para fechar o negócio.' },
                  { title: 'Tour Virtual 3D', price: '99€', desc: 'Sessão profissional para criação de tour Matterport 360°.' },
                ].map(s => (
                  <div key={s.title} style={{ padding: '1.25rem', background: 'rgba(248,250,252,0.03)', border: '1px solid rgba(248,250,252,0.08)', borderRadius: '8px' }}>
                    <div style={{ fontWeight: 700, color: 'var(--white-pearl)', marginBottom: '0.4rem' }}>{s.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gold)', marginBottom: '0.6rem' }}>{s.price}</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(248,250,252,0.5)', lineHeight: 1.5, marginBottom: '1.25rem' }}>{s.desc}</div>
                    <button className="btn-luxury" style={{ width: '100%', fontSize: '0.7rem' }}>Ativar Agora</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === 'amb-highlights' && (
          <div>
            <div className="admin-page-title">Gestão de Destaques Vendifree</div>
            <div className="admin-page-sub">Aumente a visibilidade e o potencial de comissão dos seus ativos</div>

            <div className="dash-card">
              <div className="dash-card-title">Ativos com Potencial de Boost</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                {myProperties.length > 0 ? myProperties.map(prop => (
                  <div key={prop.id} style={{ padding: '1rem', background: 'rgba(248,250,252,0.03)', border: '1px solid rgba(248,250,252,0.08)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: prop.featured ? '3px solid var(--gold)' : '1px solid rgba(248,250,252,0.08)' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--white-pearl)', fontSize: '0.85rem' }}>{prop.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'rgba(248,250,252,0.4)' }}>{prop.location}</div>
                      {prop.featured && <div style={{ fontSize: '0.6rem', color: 'var(--gold)', marginTop: '0.2rem' }}>✦ ATIVO</div>}
                    </div>
                    <button 
                      className="btn-luxury" 
                      style={{ fontSize: '0.65rem', padding: '0.4rem 0.8rem', opacity: prop.featured ? 0.5 : 1 }}
                      disabled={prop.featured}
                      onClick={() => activateHighlight(prop.id)}
                    >
                      {prop.featured ? 'Destacado' : 'Ativar Destaque'}
                    </button>
                  </div>
                )) : (
                  <div style={{ color: 'rgba(248,250,252,0.4)', fontSize: '0.8rem' }}>Ainda não tem ativos associados para destacar.</div>
                )}
              </div>
            </div>

            <div className="dash-card" style={{ marginTop: '1.5rem', background: 'rgba(201,168,76,0.03)' }}>
              <div className="dash-card-title">Impacto Estimado (MTD)</div>
              <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="stat-card">
                  <div className="stat-label">Views Adicionais</div>
                  <div className="stat-value">+85%</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Comissão Estimada</div>
                  <div className="stat-value">€3.400</div>
                </div>
              </div>
            </div>
          </div>
        )}
        {tab === 'amb-profile' && (
          <div>
            <div className="admin-page-title">O Meu Perfil</div>
            <div className="admin-page-sub">Informações da sua conta de embaixador</div>

            <div className="dash-card" style={{ maxWidth: '500px' }}>
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                {[
                  { label: 'Nome', value: currentUser?.name },
                  { label: 'E-mail', value: currentUser?.email },
                  { label: 'Território', value: ambassador?.territory },
                  { label: 'Nicho', value: ambassador?.niche },
                  { label: 'Seguidores', value: ambassador?.followers?.toLocaleString() },
                ].map(field => (
                  <div key={field.label}>
                    <div style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(248,250,252,0.35)', marginBottom: '0.3rem' }}>{field.label}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--white-pearl)' }}>{field.value || '—'}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* LISTINGS / UPLOAD */}
        {tab === 'amb-listings' && (
          <div>
            <div className="admin-page-title">Gerir Ativos & Media</div>
            <div className="admin-page-sub">Carregue fotos e detalhes de novos ativos para a rede Vendifree</div>
            
            <div style={{ marginTop: '2rem' }}>
              <AssetUpload role="ambassador" onCancel={() => setTab('amb-dashboard')} onSuccess={handleUploadSuccess} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
