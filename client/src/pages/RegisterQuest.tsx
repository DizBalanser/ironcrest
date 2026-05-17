import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { publicApi, questEntryApi, authApi } from '../api/endpoints';

export default function RegisterQuest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: questData } = useQuery({ queryKey: ['quest', id], queryFn: () => publicApi.getQuest(Number(id)) });
  const { data: profileData } = useQuery({ queryKey: ['knight-profile'], queryFn: () => authApi.knightProfile() });
  const quest = questData?.data?.data;
  const profile = profileData?.data;
  const [step, setStep] = useState(1);
  const [partyRole, setPartyRole] = useState('');
  const [error, setError] = useState('');

  const ranks = ['squire', 'knight', 'elite', 'champion'];
  const isParty = quest?.type === 'party';
  const rankOk = profile ? ranks.indexOf(profile.rank) >= ranks.indexOf(quest?.min_rank || 'squire') : false;

  // Dynamic step count
  const totalSteps = isParty ? (rankOk ? 3 : 4) : (rankOk ? 2 : 3);

  const register = useMutation({
    mutationFn: () => questEntryApi.create({ quest_id: Number(id), ...(partyRole && { party_role: partyRole }) }),
    onSuccess: () => navigate('/my-quests'),
    onError: (err: any) => setError(err.response?.data?.message || 'Registration failed'),
  });

  if (!quest) return <div className="page-container"><span className="loading loading-spinner loading-lg text-gold"></span></div>;

  return (
    <div className="page-container" style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>📝 Quest Registration</h1>
      <p style={{ color: 'var(--color-grey)', marginBottom: '2rem' }}>Multi-step registration for: <strong style={{ color: 'var(--color-gold)' }}>{quest.title}</strong></p>

      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
        {Array.from({ length: totalSteps }, (_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < totalSteps - 1 ? 1 : 'none' }}>
            <div className={`stepper-dot ${step > i + 1 ? 'done' : step === i + 1 ? 'active' : ''}`}>{step > i + 1 ? '✓' : i + 1}</div>
            {i < totalSteps - 1 && <div className={`stepper-line ${step > i + 1 ? 'done' : ''}`} />}
          </div>
        ))}
      </div>

      <div className="card-dark">
        {/* Step 1: Quest Info */}
        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Step 1: Quest Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div><span style={{ color: 'var(--color-grey)' }}>Type:</span> <span className="badge badge-outline">{quest.type === 'party' ? '🛡️ Party' : '⚔️ Solo'}</span></div>
              <div><span style={{ color: 'var(--color-grey)' }}>Difficulty:</span> <span className={`diff-${quest.difficulty}`} style={{ fontWeight: 700 }}>{quest.difficulty}</span></div>
              <div><span style={{ color: 'var(--color-grey)' }}>Min Rank:</span> <span className={`badge badge-sm rank-${quest.min_rank}`} style={{ padding: '0.15rem 0.4rem', borderRadius: 4 }}>{quest.min_rank}</span></div>
              <div><span style={{ color: 'var(--color-grey)' }}>Reward:</span> 🪙 {quest.reward_gold} · ⭐ {quest.reward_xp} XP</div>
              {quest.type === 'party' && <div><span style={{ color: 'var(--color-grey)' }}>Max Party:</span> {quest.max_party}</div>}
            </div>
            <p style={{ color: 'var(--color-grey)', fontSize: '0.85rem', marginTop: '1rem' }}>{quest.description}</p>
          </div>
        )}

        {/* Step 2 (party): Party Role */}
        {step === 2 && isParty && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Step 2: Party Configuration</h3>
            <p style={{ color: 'var(--color-grey)', fontSize: '0.9rem', marginBottom: '1rem' }}>This is a party quest. Select your role:</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['tank', 'dps', 'support'].map(role => (
                <button key={role} className={partyRole === role ? 'btn-gold' : 'btn-crimson'} style={{ flex: 1, minWidth: 100, padding: '1rem', fontSize: '0.9rem', textTransform: 'capitalize' }} onClick={() => setPartyRole(role)}>
                  {role === 'tank' ? '🛡️' : role === 'dps' ? '⚔️' : '💚'} {role}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Rank Check step */}
        {((isParty && step === 3 && !rankOk) || (!isParty && step === 2 && !rankOk)) && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>⚠️ Rank Check</h3>
            <div className="alert alert-warning" style={{ marginBottom: '1rem' }}>
              <span>This quest requires <strong>{quest.min_rank}</strong> rank. Your current rank is <strong>{profile?.rank || 'squire'}</strong>.</span>
            </div>
            <p style={{ color: 'var(--color-grey)', fontSize: '0.9rem' }}>You need to complete more quests to rank up before registering for this quest.</p>
          </div>
        )}

        {/* Confirm step */}
        {step === totalSteps && rankOk && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>✅ Confirm Registration</h3>
            <div style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>
              <div><span style={{ color: 'var(--color-grey)' }}>Quest:</span> {quest.title}</div>
              <div><span style={{ color: 'var(--color-grey)' }}>Type:</span> {quest.type}</div>
              <div><span style={{ color: 'var(--color-grey)' }}>Difficulty:</span> <span className={`diff-${quest.difficulty}`}>{quest.difficulty}</span></div>
              {partyRole && <div><span style={{ color: 'var(--color-grey)' }}>Role:</span> {partyRole}</div>}
              <div><span style={{ color: 'var(--color-grey)' }}>Reward:</span> 🪙 {quest.reward_gold} gold · ⭐ {quest.reward_xp} XP</div>
            </div>
            {error && <div className="alert alert-error" style={{ marginTop: '1rem', fontSize: '0.85rem' }}>{error}</div>}
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
          {step > 1 ? <button className="btn-crimson" onClick={() => setStep(s => s - 1)}>← Back</button> : <div />}
          {step < totalSteps ? (
            <button className="btn-gold" onClick={() => setStep(s => s + 1)} disabled={isParty && step === 2 && !partyRole}>Next →</button>
          ) : rankOk ? (
            <button className="btn-gold" onClick={() => register.mutate()} disabled={register.isPending}>
              {register.isPending ? <span className="loading loading-spinner loading-sm"></span> : '⚔️ Register for Quest'}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
