'use client';
import { useEffect, useRef, useState } from 'react';
import { services, faqs, ask, WA, CALL } from '@/lib/data';
import { address, hours } from '@/lib/info';

const answer = (q) => {
  const t = q.toLowerCase();
  const s = services.find((x) => t.includes(x.name.toLowerCase().split(' ')[0]) || t.includes(x.slug.split('-').pop().slice(0, -1)));
  if (/price|cost|how much|quot/.test(t)) return ['Prices depend on the size, surface and design. Ask us on WhatsApp.', ask(s ? s.name : 'your services')];
  if (s) return [`${s.text} It can include: ${s.includes.join(', ')}.`, ask(s.name)];
  if (/where|location|address/.test(t)) return [`You can find us at ${address}.`];
  if (/hour|open|time/.test(t)) return [hours.map((h) => h.join(': ')).join('. ')];
  if (/colou?r/.test(t)) return [faqs.find((f) => f[0].includes('colours'))[1]];
  if (/service/.test(t)) return [`We offer: ${services.map((x) => x.name).join(', ')}.`];
  if (/call|phone|contact|number/.test(t)) return ['Call or WhatsApp us on 0788 944 815.', WA];
  if (/^(hi|hello|hey)\b/.test(t)) return ['Hello. How can I help with your space?'];
  return ['I am not sure about that. The business owner can help you on WhatsApp.', WA];
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([{ text: 'Hello, I am the BrightCoat virtual assistant. Ask me about our services, prices, location or opening hours.' }]);
  const [q, setQ] = useState('');
  const [typing, setTyping] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [log, open, typing]);
  const send = (text) => {
    if (!text.trim() || typing) return;
    const [reply, link] = answer(text);
    setLog((l) => [...l, { text, me: true }]);
    setTyping(true);
    setTimeout(() => { setLog((l) => [...l, { text: reply, link }]); setTyping(false); }, 900);
    setQ('');
  };
  return (
    <div className="bot">
      {open && (
        <div className="panel" role="dialog" aria-label="Virtual assistant">
          <div className="top"><b>BrightCoat assistant</b><a href={CALL}>Call us</a></div>
          <div className="log" aria-live="polite">
            {log.map((m, i) => <p key={i} className={m.me ? 'me' : ''}>{m.text}{m.link && <a href={m.link} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>}</p>)}
            {typing && <p className="dotsin" aria-label="Typing"><i /><i /><i /></p>}
            <div ref={end} />
          </div>
          <div className="chips">{['Services', 'Prices', 'Location', 'Opening hours'].map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>
          <div className="ask">
            <input aria-label="Your question" placeholder="Type your question" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send(q)} />
            <button className="btn" onClick={() => send(q)}>Send</button>
          </div>
        </div>
      )}
      <button className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}><span className="face" aria-hidden="true"><i /><i /></span>{open ? 'Close chat' : 'Chat with us'}</button>
    </div>
  );
}
