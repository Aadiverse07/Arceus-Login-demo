import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { createAvatar, type AvatarHandle } from "@bible-strong/avatar-react";
import arceusAvatarData from "./arceus.avatar.json";
import { moodFromText, type AvatarMood } from "./avatarMoods";

const ArceusAvatar = createAvatar(arceusAvatarData);

// Deterministic ultra-fine dust field for the hero scene.
const dustParticles = Array.from({ length: 110 }, (_, i) => {
  const seed = (value: number) => {
    const x = Math.sin(i * 127.1 + value * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const size = 1 + seed(3) * 2.2;
  return {
    left: `${(seed(1) * 100).toFixed(2)}%`,
    top: `${(seed(2) * 100).toFixed(2)}%`,
    size,
    opacity: 0.18 + seed(4) * 0.55,
    duration: `${7 + seed(5) * 9}s`,
    delay: `${-seed(6) * 12}s`,
    driftX: `${(seed(7) - 0.5) * 36}px`,
    driftY: `${-8 - seed(8) * 26}px`,
  };
});

type FieldName = "name" | "email" | "password";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = { name: "", email: "", password: "" };

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 6l4 4-4 4" />
    </svg>
  );
}

function EyeIcon({ hidden }: { hidden: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {hidden ? (
        <>
          <path d="m3 3 18 18M10.6 10.7a2 2 0 0 0 2.7 2.7" />
          <path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c5.5 0 9 5.2 9 5.2a15.7 15.7 0 0 1-2.2 2.8M6.2 5.7C4 7 3 9.2 3 9.2S6.5 14.4 12 14.4c1.2 0 2.3-.2 3.3-.7" />
        </>
      ) : (
        <>
          <path d="M3 9.2S6.5 4 12 4s9 5.2 9 5.2-3.5 5.2-9 5.2S3 9.2 3 9.2Z" />
          <circle cx="12" cy="9.2" r="2.2" />
        </>
      )}
    </svg>
  );
}

function MarkIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3.5a12.5 12.5 0 1 0 0 25 12.5 12.5 0 0 0 0-25Z" />
      <path d="M11 17.2c1.4 2.8 3.1 4.2 5 4.2s3.6-1.4 5-4.2M11.5 11.5h.01M20.5 11.5h.01" />
    </svg>
  );
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }
  return errors;
}

function moodFromValues(values: FormValues, preferredField: FieldName): AvatarMood | null {
  const preferredMood = moodFromText(values[preferredField]);
  if (preferredMood) return preferredMood;
  for (const field of Object.keys(values) as FieldName[]) {
    if (field === preferredField) continue;
    const mood = moodFromText(values[field]);
    if (mood) return mood;
  }
  return null;
}

function getAvatarState(
  activeField: FieldName | null,
  values: FormValues,
  isTyping: boolean,
  submitted: boolean,
) {
  if (submitted) return "celebrate";
  if (isTyping) {
    if (activeField === "password") return "working";
    const text = activeField ? values[activeField].toLowerCase() : "";
    if (/!/.test(text)) return "excited";
    if (/\?/.test(text)) return "curious";
    return "listening";
  }
  if (!activeField) {
    if (values.password.length >= 8) return "proud";
    if (values.name || values.email) return "happy";
    return "idle";
  }
  if (activeField === "name") return values.name.trim() ? "happy" : "curious";
  if (activeField === "email") {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return "approving";
    return values.email ? "thinking" : "curious";
  }
  return values.password.length >= 8 ? "proud" : values.password ? "working" : "listening";
}

function App() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [activeField, setActiveField] = useState<FieldName | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedMood, setSelectedMood] = useState<AvatarMood | null>(null);
  const avatarRef = useRef<AvatarHandle>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const passwordStrength = Math.min(
    4,
    [values.password.length >= 8, /[A-Z]/.test(values.password), /\d/.test(values.password), /[^A-Za-z0-9]/.test(values.password)].filter(Boolean).length,
  );

  const ActiveAvatar = selectedMood?.component ?? ArceusAvatar;
  const avatarState = submitted
    ? "celebrate"
    : selectedMood?.state ?? getAvatarState(activeField, values, isTyping, false);
  const avatarFace = submitted
    ? "happy"
    : selectedMood?.face ?? (activeField === "password" && !showPassword ? "sleepy" : undefined);
  const statusText = submitted
    ? "You’re all set"
    : selectedMood
      ? `${selectedMood.label} · ${selectedMood.shape}`
      : isTyping
        ? "Listening…"
        : activeField === "password" && !showPassword
          ? "Keeping your secret"
          : activeField === "email" && values.email
            ? "Checking the address"
            : activeField && values[activeField]
              ? "Looking good"
              : "Here to meet you";
  const avatarTheme = {
    "--avatar-color": selectedMood?.color ?? "#5b7fe5",
    "--avatar-rgb": selectedMood?.rgb ?? "91 127 229",
  } as CSSProperties;

  useEffect(() => {
    return () => {
      if (typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, []);

  function handleChange(field: FieldName, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setSelectedMood(moodFromValues(nextValues, field));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
    setIsTyping(true);
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setIsTyping(false), 650);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
      formRef.current?.querySelector<HTMLInputElement>(`#${firstInvalid}`)?.focus();
      return;
    }
    setSubmitted(true);
    setActiveField(null);
    setIsTyping(false);
    avatarRef.current?.poke("bounce");
  }

  return (
    <div className="page-shell">
      <a className="skip-link" href="#signup">Skip to sign up</a>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Arceus home">
          <span className="brand-mark"><MarkIcon /></span>
          <span>Arceus<span className="brand-dot">.</span></span>
        </a>
      </header>

      <main className="signup-layout">
        <section
          className="avatar-hero"
          aria-label="Arceus avatar"
          data-enter
          data-mood={selectedMood?.id ?? "neutral"}
          data-shape={selectedMood?.shape ?? "circle"}
          style={avatarTheme}
        >
          <div className="hero-scene" aria-hidden="true">
            <div className="scene-wash" />
            <div className="scene-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            {dustParticles.map((particle, index) => (
              <span
                key={index}
                className="dust-particle"
                style={
                  {
                    left: particle.left,
                    top: particle.top,
                    width: particle.size,
                    height: particle.size,
                    opacity: particle.opacity,
                    animationDuration: particle.duration,
                    animationDelay: particle.delay,
                    "--drift-x": particle.driftX,
                    "--drift-y": particle.driftY,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div className={`avatar-stage ${submitted ? "is-celebrating" : ""}`} data-avatar-state={avatarState}>
            <div className="avatar-aura" aria-hidden="true" />
            <div className="avatar-floor" aria-hidden="true" />
            <div className="avatar-character" key={selectedMood?.id ?? "neutral"}>
              <ActiveAvatar
                ref={avatarRef}
                state={avatarState}
                face={avatarFace}
                followPointer
                size="100%"
                className={`arceus-avatar mood-${selectedMood?.shape ?? "circle"}`}
                ariaLabel={`Arceus, your avatar. ${statusText}`}
              />
            </div>
            <div className="avatar-status" aria-live="polite">
              <span className={`status-light ${isTyping ? "is-active" : ""}`} />
              {statusText}
            </div>
          </div>

          <p className="hero-footnote">Try happy, sad, calm, excited, love, curious, angry, scared, dreamy or playful.</p>
        </section>

        <section className="signup-panel" aria-labelledby="signup-title" id="signup">
          <div className="form-wrap">
            <div className="form-heading">
              <h1 id="signup-title">Create your account</h1>
            </div>

            {submitted ? (
              <div className="success-message" role="status">
                <span className="success-icon" aria-hidden="true">✓</span>
                <h2>Nice to meet you, {values.name.trim().split(" ")[0]}.</h2>
                <p>Your details passed the demo checks. No account was created or data sent.</p>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    setValues(initialValues);
                    setSelectedMood(null);
                    setSubmitted(false);
                    setErrors({});
                  }}
                >
                  Start again
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className={`field ${errors.name ? "has-error" : ""}`}>
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Alex Morgan"
                    value={values.name}
                    onChange={(event) => handleChange("name", event.target.value)}
                    onFocus={() => setActiveField("name")}
                    onBlur={() => setActiveField(null)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
                </div>

                <div className={`field ${errors.email ? "has-error" : ""}`}>
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(event) => handleChange("email", event.target.value)}
                    onFocus={() => setActiveField("email")}
                    onBlur={() => setActiveField(null)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
                </div>

                <div className={`field ${errors.password ? "has-error" : ""}`}>
                  <label htmlFor="password">Password</label>
                  <div className="password-control">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      value={values.password}
                      onChange={(event) => handleChange("password", event.target.value)}
                      onFocus={() => setActiveField("password")}
                      onBlur={() => setActiveField(null)}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? "password-error" : "password-hint"}
                    />
                    <button
                      className="password-toggle"
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                    >
                      <EyeIcon hidden={!showPassword} />
                    </button>
                  </div>
                  {errors.password ? (
                    <p className="field-error" id="password-error">{errors.password}</p>
                  ) : (
                    <div className="password-meta" id="password-hint">
                      <div className={`strength-bars strength-${passwordStrength}`} aria-hidden="true">
                        <span /><span /><span /><span />
                      </div>
                      <span>{values.password ? (passwordStrength >= 3 ? "Strong password" : "Keep going") : "8 characters minimum"}</span>
                    </div>
                  )}
                </div>

                <button className="submit-button" type="submit">
                  <span>Create account</span>
                  <ArrowIcon />
                </button>
                <p className="form-terms">By continuing, you agree to the terms and privacy policy.</p>
              </form>
            )}
          </div>
          <p className="panel-footer">Your details stay in this browser demo.</p>
        </section>
      </main>
    </div>
  );
}

export default App;
