import React, { useEffect, useRef, useState } from 'react';
import { FiMessageCircle, FiX, FiSend, FiArrowRight } from 'react-icons/fi';
import './chatAssistant.css';

const faqs = [
  { question: 'What services do you offer?', match: /\b(services?|construction|remodel\w*|renovat\w*|kitchen|bathroom|commercial|addition\w*|adu\w*)\b/i,
    answer: 'We offer new construction, remodeling, additions and ADUs, and commercial construction. Tell us about your project so our team can discuss the details.' },
  { question: 'What areas do you serve?', match: /\b(area\w*|location|serve|where|county|pasadena|glendale|burbank|hollywood|valley|los angeles|santa monica)\b/i,
    answer: 'We serve Greater Los Angeles, including the San Fernando Valley, Hollywood, Glendale, Burbank, Pasadena, Santa Monica and surrounding communities.' },
  { question: 'How can I request a quote?', match: /\b(quote|estimate|cost|price|pricing|budget|how much|payment)\b/i,
    answer: 'Pricing depends on your project and its scope. Use our contact form to share the details and request a quote.' },
  { question: 'How long does a project take?', match: /\b(how long|timeline|duration|schedule|weeks|months|start|finish)\b/i,
    answer: 'Timelines vary by project scope, planning and site conditions. Our team can discuss an appropriate schedule during your consultation.' },
  { question: 'How can I contact your team?', match: /\b(contact|phone|call|email|appointment|consultation|human|person|office|hours)\b/i,
    answer: 'Call (818) 238-7558, email axiumgc@gmail.com, or send a message through our contact form.' },
];
const fallback = 'I can help with general information, but our team is best placed to answer your specific question. Please contact us to discuss your project.';
export function getAnswer(question) {
  const exact = faqs.find(item => item.question.toLowerCase() === question.toLowerCase());
  if (exact) return exact.answer;
  if (/^(hi|hello|hey|good morning|good evening)[!. ]*$/i.test(question)) return 'Hello! How can I help with your construction project?';
  if (/^(thanks|thank you)[!. ]*$/i.test(question)) return 'You’re welcome! Our team is here if you need further assistance.';
  return [faqs[2], faqs[3], faqs[1], faqs[4], faqs[0]].find(item => item.match.test(question))?.answer || fallback;
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([]);
  const launcher = useRef(null);
  const closeButton = useRef(null);
  const history = useRef(null);
  useEffect(() => { if (open) closeButton.current?.focus(); }, [open]);
  useEffect(() => { if (open && history.current) history.current.scrollTop = history.current.scrollHeight; }, [open, messages]);
  function close() { setOpen(false); launcher.current?.focus(); }
  function ask(value) {
    const question = value.trim();
    if (!question) return;
    setMessages(previous => [...previous, { question, answer: getAnswer(question) }]);
    setDraft('');
  }
  return (
    <aside className="axium-chat" aria-label="AXIUM virtual assistant" onKeyDown={e => { if (e.key === 'Escape' && open) close(); }}>
      {open && <div className="axium-chat-panel" id="axium-chat-panel" role="region" aria-label="Chat with AXIUM">
        <div className="axium-chat-head">
          <div><strong>AXIUM Assistant</strong><small>Automated virtual assistant</small></div>
          <button ref={closeButton} type="button" onClick={close} aria-label="Close chat"><FiX /></button>
        </div>
        <div className="axium-chat-history" ref={history} role="log" aria-live="polite">
          <p className="axium-chat-reply">Welcome to AXIUM General Contracting! How can we help you today?</p>
          {!messages.length && <div className="axium-chat-questions">{faqs.map(item => <button type="button" key={item.question} onClick={() => ask(item.question)}>{item.question}</button>)}</div>}
          {messages.map((message, i) => <React.Fragment key={i}>
            <p className="axium-chat-user">{message.question}</p>
            <p className="axium-chat-reply">{message.answer}</p>
          </React.Fragment>)}
        </div>
        <form className="axium-chat-form" onSubmit={e => { e.preventDefault(); ask(draft); }}>
          <input aria-label="Your question" placeholder="Ask a question..." value={draft} maxLength={300} onChange={e => setDraft(e.target.value)} />
          <button type="submit" disabled={!draft.trim()} aria-label="Send question"><FiSend /></button>
        </form>
        <a className="axium-chat-contact" href="#contact" onClick={() => setOpen(false)}>Contact our team <FiArrowRight /></a>
      </div>}
      <button ref={launcher} type="button" className="axium-chat-launcher" aria-label={open ? 'Close AXIUM assistant' : 'Open AXIUM assistant'} aria-expanded={open} aria-controls={open ? 'axium-chat-panel' : undefined} onClick={() => open ? close() : setOpen(true)}>
        {open ? <FiX /> : <FiMessageCircle />}
      </button>
    </aside>
  );
}
