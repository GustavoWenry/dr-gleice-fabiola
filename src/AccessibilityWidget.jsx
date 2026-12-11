import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Type, Contrast, X, Eye } from 'lucide-react';

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(0); // 0 = normal, 1 = large
  const [highContrast, setHighContrast] = useState(false);

  // Apply font size class to html element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('a11y-font-normal', 'a11y-font-large', 'a11y-font-xlarge');
    if (fontSize === 1) root.classList.add('a11y-font-large');
  }, [fontSize]);

  // Apply high contrast class to html element
  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) {
      root.classList.add('a11y-high-contrast');
    } else {
      root.classList.remove('a11y-high-contrast');
    }
  }, [highContrast]);

  const toggleFontSize = () => {
    setFontSize((prev) => (prev === 0 ? 1 : 0));
  };

  const fontSizeLabels = ['Normal', 'Grande'];

  return (
    <div className="a11y-widget" role="region" aria-label="Ferramentas de acessibilidade">
      {/* Toggle Button */}
      <motion.button
        className="a11y-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Abrir ferramentas de acessibilidade"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Eye size={28} />
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="a11y-panel"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Opções de acessibilidade"
          >
            <div className="a11y-panel-header">
              <h4>Acessibilidade</h4>
              <button
                onClick={() => setOpen(false)}
                aria-label="Fechar painel de acessibilidade"
                className="a11y-close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="a11y-panel-body">
              {/* Font Size Control */}
              <div className="a11y-option">
                <label className="a11y-option-label">
                  <Type size={18} />
                  Tamanho da Fonte
                </label>
                <button
                  className="a11y-btn"
                  onClick={toggleFontSize}
                  aria-label={`Tamanho da fonte: ${fontSizeLabels[fontSize]}. Clique para alterar.`}
                >
                  <span className="a11y-btn-text">{fontSizeLabels[fontSize]}</span>
                  <span className="a11y-btn-indicator">
                    {fontSize === 0 ? 'A' : 'A+'}
                  </span>
                </button>
              </div>

              {/* High Contrast Toggle */}
              <div className="a11y-option">
                <label className="a11y-option-label">
                  <Contrast size={18} />
                  Alto Contraste
                </label>
                <button
                  className={`a11y-btn ${highContrast ? 'active' : ''}`}
                  onClick={() => setHighContrast(!highContrast)}
                  aria-pressed={highContrast}
                  aria-label={`Alto contraste: ${highContrast ? 'ativado' : 'desativado'}`}
                >
                  <span className="a11y-btn-text">
                    {highContrast ? 'Ativado' : 'Desativado'}
                  </span>
                  <span className={`a11y-toggle-track ${highContrast ? 'on' : ''}`}>
                    <span className="a11y-toggle-thumb" />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}