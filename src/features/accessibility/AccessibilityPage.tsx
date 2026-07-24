import { Accessibility, Eye, Heart, Smile, UserCheck, UserPlus } from 'lucide-react'

interface AccessibilityPageProps {
  onNavigate: (page: string) => void
  largeText: boolean
  highContrast: boolean
  voiceGuide: boolean
  onToggleLargeText: () => void
  onToggleHighContrast: () => void
  onToggleVoiceGuide: () => void
}

const seniorProfiles = [
  { name: 'Rosa', emoji: '👵', color: '#1052C7' },
  { name: 'Don Miguel', emoji: '👴', color: '#15803D' },
  { name: 'Doña Elena', emoji: '👩‍🦳', color: '#9333EA' },
]

export default function AccessibilityPage({
  onNavigate,
  largeText,
  highContrast,
  voiceGuide,
  onToggleLargeText,
  onToggleHighContrast,
  onToggleVoiceGuide,
}: AccessibilityPageProps) {
  return (
    <div className={`page-shell accessibility-page ${highContrast ? 'high-contrast' : ''}`}>
      <div className="accessibility-intro card">
        <div>
          <div className="section-label" style={{ marginBottom: 8 }}>Módulo de accesibilidad</div>
          <h1 style={{ fontSize: 30, margin: 0, lineHeight: 1.15 }}>Diseñado para que los adultos mayores se sientan cómodos.</h1>
          <p style={{ marginTop: 12, maxWidth: 560, color: 'var(--muted-foreground)', fontSize: 16, lineHeight: 1.7 }}>
            Aquí puedes activar opciones de texto grande, alto contraste y guía de voz. También hay sugerencias visuales con personas mayores para que todo se vea familiar.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 22 }}>
            <button
              className="btn-primary"
              onClick={onToggleLargeText}
              style={{ minWidth: 190 }}
            >
              <Accessibility size={18} />
              {largeText ? 'Texto normal' : 'Texto grande'}
            </button>
            <button
              className="btn-secondary"
              onClick={onToggleHighContrast}
              style={{ minWidth: 190 }}
            >
              <UserCheck size={18} />
              {highContrast ? 'Contraste normal' : 'Alto contraste'}
            </button>
            <button
              className="btn-ghost"
              onClick={onToggleVoiceGuide}
              style={{ minWidth: 190 }}
            >
              <Heart size={18} />
              {voiceGuide ? 'Guía de voz activada' : 'Activar guía de voz'}
            </button>
          </div>
        </div>

        <div className="accessibility-illustration">
          <div className="accessibility-photo-grid">
            {seniorProfiles.map((person) => (
              <div key={person.name} className="accessibility-avatar-card">
                <span className="accessibility-emoji" aria-hidden="true">{person.emoji}</span>
                <p>{person.name}</p>
              </div>
            ))}
          </div>
          <div className="accessibility-badge">
            <Smile size={18} />
            Bienvenido, Rosa
          </div>
          {voiceGuide && (
            <div className="accessibility-voice-note">
              🔊 Guía de voz activada: las instrucciones estarán más claras y fáciles de seguir.
            </div>
          )}
        </div>
      </div>

      <div className="accessibility-grid">
        <div className="accessibility-card card">
          <div className="accessibility-card-icon">
            <Accessibility size={28} />
          </div>
          <h2>Texto claro y grande</h2>
          <p className={largeText ? 'accessibility-text-large' : ''}>
            Usa tamaños de letra más grandes para leer con facilidad. Puedes aplicarlo en cada mensaje y en los botones del tablero.
          </p>
        </div>

        <div className="accessibility-card card">
          <div className="accessibility-card-icon">
            <Eye size={28} />
          </div>
          <h2>Colores y contraste mejorados</h2>
          <p>
            El modo de alto contraste hace que los botones y textos se noten mejor, con colores más fuertes y menos reflejos en la pantalla.
          </p>
        </div>

        <div className="accessibility-card card">
          <div className="accessibility-card-icon">
            <UserPlus size={28} />
          </div>
          <h2>Instrucciones sencillas</h2>
          <p>
            Se presentan mensajes cortos y fáciles de entender: solo toca el botón, lee el paso y luego sigue a la siguiente pantalla.
          </p>
        </div>
      </div>

      <div className="accessibility-details card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span className="section-label">Consejos útiles</span>
          <span className="badge badge-info">Recomendado para adultos mayores</span>
        </div>
        <ul>
          <li>Elige el modo que más te guste para ver mejor el texto.</li>
          <li>Busca iconos grandes y títulos claros en cada sección.</li>
          <li>Pide ayuda si quieres que alguien te acompañe mientras usas la aplicación.</li>
        </ul>
      </div>
    </div>
  )
}
