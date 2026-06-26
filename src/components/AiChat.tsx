import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AiChat() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [messages, setMessages] = React.useState<Message[]>([
    {
      role: 'model',
      text: '¡Hola comandante! Soy Athena, tu asistente táctica de Overwatch. ¿En qué puedo ayudarte hoy? Pídeme sugerencias de composiciones, counters o sinergias de héroes.',
    },
  ]);
  const [loading, setLoading] = React.useState(false);
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  // Scroll to bottom
  React.useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    if (!textToSend) {
      setInput('');
    }

    const newMessages: Message[] = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessages((prev) => [...prev, { role: 'model', text: data.text }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            text: `Lo siento, encontré un problema táctico: ${data.error || 'error desconocido'}.`,
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: 'Error de conexión con la base de datos de Athena. Asegúrate de tener configurado tu GEMINI_API_KEY.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    'Sugerir una composición meta',
    'Counters para D.Va',
    'Sinergias para Kiriko',
    'Consejos para jugar Reinhardt',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-80 sm:w-96 h-[500px] bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-ow-orange/30 shadow-2xl flex flex-col overflow-hidden mb-4 mr-2"
            style={{
              boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.3), 0 0 15px rgba(249, 158, 26, 0.15)'
            }}
          >
            {/* Header */}
            <div className="bg-zinc-900 dark:bg-zinc-950 p-4 border-b border-gray-200/20 dark:border-zinc-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-ow-orange flex items-center justify-center animate-pulse shadow-[0_0_10px_rgba(249,158,26,0.5)]">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-black text-white uppercase tracking-wider flex items-center gap-1">
                    Athena AI <span className="text-[9px] bg-ow-orange/20 text-ow-orange px-1.5 py-0.5 rounded-full font-sans lowercase font-normal">beta</span>
                  </h3>
                  <p className="text-[10px] text-gray-400">Asistente táctica de Overwatch</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-zinc-800 text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role !== 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-ow-orange border border-ow-orange/20 flex items-center justify-center shrink-0 text-xs font-display font-black text-white">
                      A
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-ow-orange text-white rounded-tr-none'
                        : 'bg-gray-100 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 rounded-tl-none border border-gray-200/50 dark:border-zinc-800/60'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-2.5 justify-start">
                  <div className="w-7 h-7 rounded-lg bg-ow-orange border border-ow-orange/20 flex items-center justify-center shrink-0 text-xs font-display font-black text-white">
                    A
                  </div>
                  <div className="bg-gray-100 dark:bg-zinc-900 rounded-2xl rounded-tl-none border border-gray-200/50 dark:border-zinc-800/60 px-3 py-2 text-xs text-gray-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-ow-orange rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-ow-orange rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-ow-orange rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions buttons */}
            {messages.length === 1 && (
              <div className="px-4 py-2 border-t border-gray-200/20 dark:border-zinc-900 space-y-1">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">Prueba sugiriendo:</p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s)}
                      className="text-[10px] bg-gray-50 dark:bg-zinc-900 hover:bg-ow-orange/10 dark:hover:bg-ow-orange/20 text-gray-600 dark:text-zinc-300 hover:text-ow-orange dark:hover:text-ow-orange border border-gray-200 dark:border-zinc-800/80 hover:border-ow-orange/40 rounded-full px-2.5 py-1 font-medium transition-all text-left cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-gray-200/20 dark:border-zinc-900 bg-gray-50/50 dark:bg-zinc-950/50 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pregunta a Athena..."
                className="flex-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800/80 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-ow-orange dark:focus:border-ow-orange text-gray-800 dark:text-zinc-200 transition-colors"
                disabled={loading}
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-xl bg-ow-orange hover:bg-ow-orange/90 text-white flex items-center justify-center transition-all cursor-pointer shadow-md disabled:opacity-50"
                disabled={!input.trim() || loading}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle floating button (FAB) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-ow-orange text-white flex items-center justify-center shadow-lg hover:shadow-ow-orange/50 transition-all cursor-pointer relative group overflow-hidden border border-white/20"
        id="ai-chat-fab"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-ow-orange via-amber-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Pulsing glow ring */}
        <div className="absolute inset-0 rounded-full border-2 border-ow-orange/50 animate-ping opacity-70 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-center">
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Sparkles className="w-6 h-6 animate-pulse" />
          )}
        </div>
      </motion.button>
    </div>
  );
}
