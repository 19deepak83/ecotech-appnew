import { useState } from "react";

const COLORS = {
  primary:       "#C0392B",   // ECO-Tech brand red
  primaryDark:   "#962d22",
  dark:          "#0D1B2A",   // deep navy (website header)
  surface:       "#F4F6F8",   // off-white page bg
  surfaceCard:   "#FFFFFF",
  border:        "#DCE3EB",
  textPrimary:   "#0D1B2A",
  textSecondary: "#52697F",
  success:       "#1E7E4E",
  warning:       "#D68910",
  danger:        "#C0392B",
  accent:        "#8A9BB0",
  navy2:         "#162236",
  navy3:         "#1E2F42",
  silver:        "#CDD5DE",
  muted:         "#8A9BB0",
};

const LOGO_SRC = "data:image/png;base64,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";

const FORMS = [
  { id: "jsa", name: "Job Safety Analysis", icon: "🛡️", category: "Safety", color: "#C0392B", pages: 2 },
  { id: "cse-permit", name: "Confined Space Entry Permit", icon: "⚠️", category: "Permits", color: "#8B0000", pages: 2 },
  { id: "hot-work", name: "Hot Work Permit", icon: "🔥", category: "Permits", color: "#D68910", pages: 1 },
  { id: "incident", name: "Incident Report", icon: "📋", category: "Reporting", color: "#0D1B2A", pages: 1 },
  { id: "inspection", name: "Equipment Inspection", icon: "🔧", category: "Inspection", color: "#1E7E4E", pages: 1 },
  { id: "hazmat", name: "Hazmat Transport", icon: "☣️", category: "Safety", color: "#C0392B", pages: 2 },
  { id: "excavation", name: "Excavation / Trenching Permit", icon: "⛏️", category: "Permits", color: "#8B0000", pages: 1 },
  { id: "loto", name: "Lockout / Tagout Permit", icon: "🔒", category: "Permits", color: "#0D1B2A", pages: 1 },
  { id: "daily-safety", name: "Daily Safety Observation", icon: "👁️", category: "Safety", color: "#1E7E4E", pages: 1 },
  { id: "spill", name: "Spill Response Report", icon: "💧", category: "Reporting", color: "#0D1B2A", pages: 1 },
  { id: "vehicle", name: "Vehicle Pre-Trip Inspection", icon: "🚛", category: "Inspection", color: "#1E7E4E", pages: 1 },
  { id: "ppe", name: "PPE Compliance Check", icon: "🦺", category: "Safety", color: "#C0392B", pages: 1 },
  { id: "environmental", name: "Environmental Compliance", icon: "🌿", category: "Reporting", color: "#1E7E4E", pages: 2 },
  { id: "training", name: "Safety Training Record", icon: "📚", category: "HR", color: "#D68910", pages: 1 },
  { id: "timelog", name: "Work Hours & Time Log", icon: "⏱️", category: "HR", color: "#0D1B2A", pages: 1 },
];

const CATEGORIES = ["All", "Safety", "Permits", "Reporting", "Inspection", "HR"];

// ── Screens ──────────────────────────────────────────────────────────────────

function SplashScreen({ onLogin }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: COLORS.dark, position: "relative", overflow: "hidden" }}>
      {/* bg texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%, #C0392B22 0%, transparent 50%), radial-gradient(circle at 80% 20%, #FFB70311 0%, transparent 50%)" }} />
      <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", border: "1px solid #C0392B33" }} />
      <div style={{ position: "absolute", bottom: -40, left: -40, width: 160, height: 160, borderRadius: "50%", border: "1px solid #C0392B22" }} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, position: "relative" }}
>
        <div style={{ background: "#162236", borderRadius: 16, padding: "16px 24px", marginBottom: 20, border: "1px solid #1E2F42" }}>
          <img src={LOGO_SRC} alt="ECO-Tech USA" style={{ width: 190, display: "block", objectFit: "contain" }} />
        </div>
        <div style={{ fontFamily: "monospace", fontSize: 11, color: COLORS.accent, letterSpacing: 3, marginTop: 4, textTransform: "uppercase" }}>Field Operations Portal</div>
        <div style={{ color: "#8A9BB0", fontSize: 13, marginTop: 12, textAlign: "center", lineHeight: 1.6 }}>Digital Safety & Compliance Forms</div>
        <div style={{ width: 40, height: 3, background: COLORS.primary, borderRadius: 2, marginTop: 18 }} />
      </div>

      <div style={{ padding: "32px 24px 48px", position: "relative" }}>
        <input placeholder="Employee ID or Email" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #333", background: "#162236", color: "#FFF", fontSize: 15, marginBottom: 12, boxSizing: "border-box", outline: "none" }} />
        <input type="password" placeholder="Password" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #333", background: "#162236", color: "#FFF", fontSize: 15, marginBottom: 20, boxSizing: "border-box", outline: "none" }} />
        <button onClick={onLogin} style={{ width: "100%", padding: "16px", borderRadius: 12, border: "none", background: COLORS.primary, color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5, boxShadow: "0 4px 20px #C0392B55" }}>
          Sign In
        </button>
        <div style={{ textAlign: "center", marginTop: 16, color: "#52697F", fontSize: 13 }}>ECO-Tech USA LLC · Internal Use Only</div>
      </div>
    </div>
  );
}

function HomeScreen({ user, onSelectForm, onGoTo }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = FORMS.filter(f =>
    (activeCategory === "All" || f.category === activeCategory) &&
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const recent = FORMS.slice(0, 3);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: COLORS.surface }}>
      {/* Header */}
      <div style={{ background: COLORS.dark, padding: "44px 20px 16px", position: "relative", overflow: "hidden", borderBottom: `3px solid ${COLORS.primary}` }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", border: "1px solid #C0392B33" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <img src={LOGO_SRC} alt="ECO-Tech USA" style={{ width: 110, display: "block", objectFit: "contain", marginBottom: 8 }} />
            <div style={{ color: "#8A9BB0", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, textTransform: "uppercase" }}>Welcome back</div>
            <div style={{ color: "#FFF", fontSize: 20, fontWeight: 700, marginTop: 2 }}>👷 {user.name}</div>
            <div style={{ color: COLORS.primary, fontSize: 12, marginTop: 2 }}>{user.role} · {user.location}</div>
          </div>
          <div onClick={() => onGoTo("notifications")} style={{ width: 40, height: 40, background: "#162236", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
            🔔
            <div style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, background: COLORS.primary, borderRadius: "50%" }} />
          </div>
        </div>

        {/* Search */}
        <div style={{ marginTop: 16, position: "relative" }}>
          <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</div>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search forms..."
            style={{ width: "100%", padding: "11px 12px 11px 38px", borderRadius: 10, border: "none", background: "#162236", color: "#FFF", fontSize: 14, boxSizing: "border-box", outline: "none" }}
          />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 80px" }}>
        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
          {[{ label: "Submitted", val: "12", icon: "✅" }, { label: "Pending", val: "3", icon: "⏳" }, { label: "Drafts", val: "2", icon: "📝" }].map(s => (
            <div key={s.label} style={{ background: "#FFF", borderRadius: 12, padding: "12px 8px", textAlign: "center", boxShadow: "0 1px 4px #0001" }}>
              <div style={{ fontSize: 18 }}>{s.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.textPrimary, lineHeight: 1.2 }}>{s.val}</div>
              <div style={{ fontSize: 10, color: COLORS.textSecondary, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Recent */}
        {!search && (
          <>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textSecondary, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Recent Forms</div>
            <div style={{ display: "flex", gap: 10, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
              {recent.map(f => (
                <div key={f.id} onClick={() => onSelectForm(f)} style={{ flex: "0 0 120px", background: f.color, borderRadius: 14, padding: "14px 12px", cursor: "pointer", boxShadow: "0 2px 12px #0002" }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{f.icon}</div>
                  <div style={{ color: "#FFF", fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{f.name}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Category filter */}
        <div style={{ display: "flex", gap: 8, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)} style={{ padding: "6px 14px", borderRadius: 20, border: "none", background: activeCategory === c ? COLORS.primary : "#FFF", color: activeCategory === c ? "#FFF" : COLORS.textSecondary, fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 1px 4px #0001" }}>
              {c}
            </button>
          ))}
        </div>

        {/* Forms list */}
        <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textSecondary, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>All Forms</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(f => (
            <div key={f.id} onClick={() => onSelectForm(f)} style={{ background: "#FFF", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", boxShadow: "0 1px 6px #0001", borderLeft: `4px solid ${f.color}` }}>
              <div style={{ width: 42, height: 42, background: f.color + "18", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{f.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
                  <span style={{ fontSize: 11, color: COLORS.textSecondary }}>{f.category}</span>
                  <span style={{ fontSize: 11, color: COLORS.textSecondary }}>· {f.pages}p</span>
                </div>
              </div>
              <div style={{ color: COLORS.textSecondary, fontSize: 18 }}>›</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom nav */}
      <BottomNav active="home" onGoTo={onGoTo} />
    </div>
  );
}

function FormScreen({ form, onBack, user }) {
  const [step, setStep] = useState(0); // 0=intro, 1=form, 2=sign, 3=done
  const [formData, setFormData] = useState({});
  const [signed, setSigned] = useState(false);

  const update = (k, v) => setFormData(p => ({ ...p, [k]: v }));

  const FormFields = () => {
    if (form.id === "jsa") return <JSAFields data={formData} update={update} />;
    if (form.id === "hot-work") return <HotWorkFields data={formData} update={update} />;
    if (form.id === "cse-permit") return <CSEFields data={formData} update={update} />;
    return <GenericFields data={formData} update={update} form={form} />;
  };

  if (step === 3) return <SuccessScreen form={form} onBack={onBack} />;

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: COLORS.surface }}>
      {/* Header */}
      <div style={{ background: form.color, padding: "48px 20px 20px", position: "relative" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%", background: "#FFF1", border: "1px solid #FFF2" }} />
        <div onClick={onBack} style={{ color: "#FFF", fontSize: 22, cursor: "pointer", marginBottom: 12, display: "inline-block" }}>←</div>
        <div style={{ fontSize: 32 }}>{form.icon}</div>
        <div style={{ color: "#FFF", fontSize: 18, fontWeight: 800, marginTop: 6, lineHeight: 1.3 }}>{form.name}</div>
        <div style={{ color: "#FFF9", fontSize: 12, marginTop: 4 }}>{form.category} · {form.pages} page{form.pages > 1 ? "s" : ""}</div>

        {/* Progress */}
        <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
          {["Details", "Fill Form", "Sign", "Done"].map((s, i) => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? "#FFF" : "#FFF4", transition: "background 0.3s" }} />
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px 100px" }}>
        {step === 0 && (
          <div>
            <SectionHeader>Job Details</SectionHeader>
            <FormField label="Job Location" required>
              <TextInput value={formData.location || ""} onChange={v => update("location", v)} placeholder="Site address or location" />
            </FormField>
            <FormField label="Work Order Number">
              <TextInput value={formData.workOrder || ""} onChange={v => update("workOrder", v)} placeholder="WO-XXXXX" />
            </FormField>
            <FormField label="Date" required>
              <TextInput value={formData.date || new Date().toLocaleDateString()} onChange={v => update("date", v)} />
            </FormField>
            <FormField label="Supervisor Name" required>
              <TextInput value={formData.supervisor || ""} onChange={v => update("supervisor", v)} placeholder="Supervisor's full name" />
            </FormField>
            <FormField label="Company Representative">
              <TextInput value={formData.companyRep || ""} onChange={v => update("companyRep", v)} placeholder="Client representative" />
            </FormField>
            <FormField label="Description of Work" required>
              <TextArea value={formData.workDesc || ""} onChange={v => update("workDesc", v)} placeholder="Describe the work to be performed..." />
            </FormField>
          </div>
        )}

        {step === 1 && <FormFields />}

        {step === 2 && (
          <div>
            <SectionHeader>Review & Sign</SectionHeader>
            <div style={{ background: "#FFF", borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: "0 1px 6px #0001" }}>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 }}>Signing as:</div>
              <div style={{ fontWeight: 700, color: COLORS.textPrimary }}>{user.name}</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary }}>{user.role} · {new Date().toLocaleString()}</div>
            </div>

            {/* Signature pad mockup */}
            <div style={{ background: "#FFF", borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: "0 1px 6px #0001" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 10 }}>Your Signature</div>
              <div
                onClick={() => setSigned(true)}
                style={{ height: 100, border: `2px dashed ${signed ? form.color : COLORS.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: signed ? form.color + "08" : "#FAFAFA", transition: "all 0.2s" }}>
                {signed
                  ? <div style={{ color: form.color, fontFamily: "'Georgia', cursive", fontSize: 28, fontStyle: "italic" }}>{user.name}</div>
                  : <div style={{ color: COLORS.textSecondary, fontSize: 13 }}>Tap to sign</div>
                }
              </div>
            </div>

            <div style={{ background: "#FFF8F0", borderRadius: 12, padding: 14, border: `1px solid ${COLORS.primary}33` }}>
              <div style={{ fontSize: 12, color: COLORS.primary, fontWeight: 700, marginBottom: 4 }}>⚠️ Acknowledgement</div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.6 }}>
                By signing, I confirm I have reviewed all information on this form and agree to comply with the safety requirements outlined herein. Stop Work Authority is everyone's right and obligation.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom actions */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#FFF", borderTop: `1px solid ${COLORS.border}`, padding: "12px 16px 28px", display: "flex", gap: 10 }}>
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: 14, borderRadius: 12, border: `1px solid ${COLORS.border}`, background: "#FFF", color: COLORS.textPrimary, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            Back
          </button>
        )}
        <button
          onClick={() => step < 2 ? setStep(s => s + 1) : (signed && setStep(3))}
          disabled={step === 2 && !signed}
          style={{ flex: 2, padding: 14, borderRadius: 12, border: "none", background: (step === 2 && !signed) ? "#CCC" : form.color, color: "#FFF", fontSize: 15, fontWeight: 700, cursor: (step === 2 && !signed) ? "not-allowed" : "pointer", boxShadow: (step === 2 && !signed) ? "none" : `0 4px 16px ${form.color}44` }}
        >
          {step === 0 ? "Continue →" : step === 1 ? "Review & Sign →" : "Submit Form ✓"}
        </button>
      </div>
    </div>
  );
}

function JSAFields({ data, update }) {
  const hazards = ["Chemical", "Biological", "Physical", "Ergonomic", "Electrical", "Fire/Explosion", "H2S", "Noise", "Thermal Stress", "Pinch Point", "Respiratory"];
  const ppe = ["Hard Hat", "Safety Glasses", "Gloves", "FR Clothing", "Atmospheric Monitor", "Foot Protection", "Face Shield", "Hearing Protection", "Fall Protection", "Respiratory Protection"];
  const steps = [
    { step: "Perform Site Observation", hazard: "Observe wind direction, atmospheric hazards, wildlife, slip/trip/falls, line of fire, loud noises, temp hazards", action: "Identify muster point, walk around, identify hazards, PPE" },
    { step: "Complete Confined Space Permit", hazard: "Atmospheric hazards, fires/explosions, unexpected equipment startup", action: "Atmospheric monitoring, emergency response plan, calibrate monitor, fill permits" },
    { step: "Enter Confined Space", hazard: "Slip/trips/falls, wildlife, obstructed visibility, dust/debris, respiratory & atmospheric hazards", action: "Ensure 3-point contact, use proper respiratory protection, constant monitoring" },
  ];

  return (
    <div>
      <SectionHeader>Section A: Hazard Assessment</SectionHeader>
      <div style={{ background: "#FFF", borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: "0 1px 6px #0001" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 12 }}>Identify Applicable Hazards</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {hazards.map(h => (
            <div key={h} onClick={() => { const s = new Set(data.hazards || []); s.has(h) ? s.delete(h) : s.add(h); update("hazards", [...s]); }} style={{ padding: "6px 12px", borderRadius: 20, fontSize: 13, cursor: "pointer", background: (data.hazards || []).includes(h) ? COLORS.primary : COLORS.surface, color: (data.hazards || []).includes(h) ? "#FFF" : COLORS.textSecondary, border: `1px solid ${(data.hazards || []).includes(h) ? COLORS.primary : COLORS.border}`, fontWeight: 600, transition: "all 0.15s" }}>
              {h}
            </div>
          ))}
        </div>
      </div>

      <FormField label="Stop Work Authority - All Employees Familiar?" required>
        <ToggleGroup value={data.swa} onChange={v => update("swa", v)} options={["Yes", "No"]} />
      </FormField>

      <SectionHeader>Section B: Permits Required</SectionHeader>
      {["Hot Work Permit", "Confined Space Permit", "LOTO Permit", "Excavation Permit", "Lift Plan"].map(p => (
        <FormField key={p} label={p}>
          <ToggleGroup value={data["permit_" + p]} onChange={v => update("permit_" + p, v)} options={["Yes", "N/A"]} />
        </FormField>
      ))}

      <SectionHeader>Section C: Job Sequence & Hazards</SectionHeader>
      {steps.map((s, i) => (
        <div key={i} style={{ background: "#FFF", borderRadius: 14, padding: 14, marginBottom: 12, boxShadow: "0 1px 6px #0001", borderLeft: `4px solid ${COLORS.primary}` }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.textPrimary, marginBottom: 6 }}>Step {i + 1}: {s.step}</div>
          <div style={{ fontSize: 12, color: "#8B0000", marginBottom: 4 }}>⚠️ {s.hazard}</div>
          <div style={{ fontSize: 12, color: COLORS.success }}>✅ {s.action}</div>
        </div>
      ))}

      <SectionHeader>PPE Required On Site</SectionHeader>
      <div style={{ background: "#FFF", borderRadius: 14, padding: 16, boxShadow: "0 1px 6px #0001", marginBottom: 16 }}>
        {ppe.map(p => (
          <div key={p} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 14, color: COLORS.textPrimary }}>{p}</div>
            <ToggleGroup value={data["ppe_" + p]} onChange={v => update("ppe_" + p, v)} options={["Yes", "N/A"]} small />
          </div>
        ))}
      </div>

      <SectionHeader>Crew Members</SectionHeader>
      {["Pusher", "Crew Member 1", "Crew Member 2", "SSE"].map(r => (
        <FormField key={r} label={r}>
          <TextInput value={data["crew_" + r] || ""} onChange={v => update("crew_" + r, v)} placeholder="Full name" />
        </FormField>
      ))}
    </div>
  );
}

function HotWorkFields({ data, update }) {
  const inspectionItems = [
    "Proposed work reviewed with operator in charge",
    "Qualified fire watch designated and on site",
    "Equipment and piping depressurized and vented",
    "Equipment drained, purged, cleaned, and cooled",
    "Equipment properly blinded/blanked/disconnected",
    "Equipment properly locked out and tagged",
    "Precautions against gas/oil release in area",
    "Oil spills & combustibles within 35ft removed/protected",
    "Drain openings protected",
    "Openings/cracks protected from sparks",
    "Ducts/piping isolated from sparks",
    "Ventilation requirements reviewed/provided",
    "Welding machine safely located and grounded",
    "Proper means of access or egress available",
    "Special warning/caution signs posted",
  ];
  const requiredPPE = ["Eye Protection", "Face Shield", "Gloves", "Boots", "Protective Clothing", "Fire Retardant Clothing", "Safety Harness/Lifelines", "Respiratory Protection", "Hearing Protection", "Hard Hat"];

  return (
    <div>
      <SectionHeader>Vapor Tests — Flammable Vapors</SectionHeader>
      <div style={{ background: "#FFF8F0", borderRadius: 14, padding: 14, marginBottom: 14, border: `1px solid ${COLORS.accent}55` }}>
        <div style={{ fontSize: 12, color: COLORS.primary, fontWeight: 700, marginBottom: 8 }}>⚠️ Action Level: Any deflection from 0% LEL. Permit not issued if &gt; 10% LEL.</div>
      </div>
      {[1, 2, 3].map(i => (
        <div key={i} style={{ background: "#FFF", borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: "0 1px 6px #0001" }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.textPrimary, marginBottom: 10 }}>Test Reading #{i}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <FormField label="Time"><TextInput value={data[`vtest_time_${i}`] || ""} onChange={v => update(`vtest_time_${i}`, v)} placeholder="HH:MM" /></FormField>
            <FormField label="% LEL"><TextInput value={data[`vtest_lel_${i}`] || ""} onChange={v => update(`vtest_lel_${i}`, v)} placeholder="0%" /></FormField>
          </div>
          <FormField label="Tester Initials"><TextInput value={data[`vtest_init_${i}`] || ""} onChange={v => update(`vtest_init_${i}`, v)} placeholder="Initials" /></FormField>
        </div>
      ))}

      <FormField label="Repeat Tests Every">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <TextInput value={data.testRepeatHr || ""} onChange={v => update("testRepeatHr", v)} placeholder="Hours" />
          <TextInput value={data.testRepeatMin || ""} onChange={v => update("testRepeatMin", v)} placeholder="Minutes" />
        </div>
      </FormField>

      <SectionHeader>Inspection Items</SectionHeader>
      <div style={{ background: "#FFF", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 6px #0001", marginBottom: 16 }}>
        {inspectionItems.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px", borderBottom: i < inspectionItems.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
            <div style={{ flex: 1, fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.4, paddingTop: 2 }}>{item}</div>
            <ToggleGroup value={data["insp_" + i]} onChange={v => update("insp_" + i, v)} options={["✓", "N/A"]} small />
          </div>
        ))}
      </div>

      <SectionHeader>Required PPE</SectionHeader>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {requiredPPE.map(p => (
          <div key={p} onClick={() => { const s = new Set(data.selectedPPE || []); s.has(p) ? s.delete(p) : s.add(p); update("selectedPPE", [...s]); }} style={{ padding: "6px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer", background: (data.selectedPPE || []).includes(p) ? COLORS.warning : "#FFF", color: (data.selectedPPE || []).includes(p) ? "#FFF" : COLORS.textSecondary, border: `1px solid ${(data.selectedPPE || []).includes(p) ? COLORS.warning : COLORS.border}`, fontWeight: 600, transition: "all 0.15s" }}>
            {p}
          </div>
        ))}
      </div>

      <SectionHeader>Fire Protection Equipment</SectionHeader>
      <FormField label="Type of Fire Extinguisher(s)">
        <TextInput value={data.extType || ""} onChange={v => update("extType", v)} placeholder="e.g. ABC Dry Chemical" />
      </FormField>
      <FormField label="Number of Fire Extinguishers">
        <TextInput value={data.extCount || ""} onChange={v => update("extCount", v)} placeholder="e.g. 2" />
      </FormField>
      <FormField label="Additional Precautions">
        <TextArea value={data.addPrecautions || ""} onChange={v => update("addPrecautions", v)} placeholder="Describe any additional precautions..." />
      </FormField>
      <FormField label="Special Instructions">
        <TextArea value={data.specialInstr || ""} onChange={v => update("specialInstr", v)} placeholder="Any special instructions for this hot work..." />
      </FormField>
    </div>
  );
}

function CSEFields({ data, update }) {
  const prepItems = [
    "Equipment Content Reviewed",
    "Energy Sources Blinded, Disconnected and Locked Out/Tagged Out",
    "Confined Space Inerted, Purged, Steamed, and/or Ventilated",
    "Confined Space Cleaned and/or Washed",
    "Ignition Sources Controlled or Eliminated",
    "Warning Signs Posted",
    "Barricades/Barricade Tape/Cones in Place",
    "Ventilation (Air Movers, Fans or Blowers)",
    "Electrical Equipment (Explosion Proof/GFCI)",
    "Ladder(s) Available",
    "Communication Equipment Ready",
    "Retrieval System Set Up",
    "Hot Work Permit Required",
  ];
  const gases = ["Oxygen %", "Flammable %LEL", "H2S PPM", "CO PPM", "NORM uR/hr"];

  return (
    <div>
      <FormField label="Space Type" required>
        <ToggleGroup value={data.spaceType} onChange={v => update("spaceType", v)} options={["Regulated", "Non-Regulated"]} />
      </FormField>

      <FormField label="List Potential Hazards">
        <TextArea value={data.potentialHazards || ""} onChange={v => update("potentialHazards", v)} placeholder="Describe all potential hazards of this confined space..." rows={3} />
      </FormField>

      <SectionHeader>Preparation Checklist</SectionHeader>
      <div style={{ background: "#FFF", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 6px #0001", marginBottom: 16 }}>
        {prepItems.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "11px 14px", borderBottom: i < prepItems.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
            <div style={{ flex: 1, fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.4 }}>{item}</div>
            <div onClick={() => update("prep_" + i, !(data["prep_" + i]))} style={{ width: 24, height: 24, borderRadius: 6, border: `2px solid ${data["prep_" + i] ? COLORS.success : COLORS.border}`, background: data["prep_" + i] ? COLORS.success : "transparent", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", fontSize: 14, transition: "all 0.15s", marginTop: 1 }}>
              {data["prep_" + i] ? "✓" : ""}
            </div>
          </div>
        ))}
      </div>

      <SectionHeader>Atmospheric Testing</SectionHeader>
      <div style={{ background: "#FFF", borderRadius: 14, padding: 14, marginBottom: 16, boxShadow: "0 1px 6px #0001" }}>
        <FormField label="Instrument / Monitor">
          <TextInput value={data.instrument || ""} onChange={v => update("instrument", v)} placeholder="Monitor make/model" />
        </FormField>
        <FormField label="Calibration Date">
          <TextInput value={data.calibDate || ""} onChange={v => update("calibDate", v)} placeholder="MM/DD/YYYY" />
        </FormField>
        <div style={{ marginTop: 4 }}>
          {["Operational Check", "Continuous Monitoring"].map(opt => (
            <div key={opt} onClick={() => { const s = new Set(data.monOptions || []); s.has(opt) ? s.delete(opt) : s.add(opt); update("monOptions", [...s]); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", cursor: "pointer" }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${(data.monOptions || []).includes(opt) ? COLORS.danger : COLORS.border}`, background: (data.monOptions || []).includes(opt) ? COLORS.danger : "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", fontSize: 12 }}>
                {(data.monOptions || []).includes(opt) ? "✓" : ""}
              </div>
              <span style={{ fontSize: 14, color: COLORS.textPrimary }}>{opt}</span>
            </div>
          ))}
        </div>
      </div>

      {[1, 2, 3].map(i => (
        <div key={i} style={{ background: "#FFF", borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: "0 1px 6px #0001" }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.textPrimary, marginBottom: 10 }}>Test #{i} — Time: <TextInput inline value={data[`at_time_${i}`] || ""} onChange={v => update(`at_time_${i}`, v)} placeholder="HH:MM" /></div>
          {gases.map(g => (
            <div key={g} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 13, color: COLORS.textPrimary }}>{g}</div>
              <TextInput inline value={data[`at_${i}_${g}`] || ""} onChange={v => update(`at_${i}_${g}`, v)} placeholder="—" />
            </div>
          ))}
        </div>
      ))}

      <SectionHeader>Emergency Services</SectionHeader>
      <FormField label="Emergency Services to Notify">
        <TextInput value={data.emergServices || ""} onChange={v => update("emergServices", v)} placeholder="e.g. 911, Site ERT" />
      </FormField>
      <FormField label="Emergency Phone Number(s)">
        <TextInput value={data.emergPhone || ""} onChange={v => update("emergPhone", v)} placeholder="+1 (xxx) xxx-xxxx" />
      </FormField>
      <FormField label="Location of Phone/Radio">
        <TextInput value={data.radioLocation || ""} onChange={v => update("radioLocation", v)} placeholder="Location description" />
      </FormField>
    </div>
  );
}

function GenericFields({ data, update, form }) {
  return (
    <div>
      <SectionHeader>Form Details</SectionHeader>
      <FormField label="Description of Task" required>
        <TextArea value={data.desc || ""} onChange={v => update("desc", v)} placeholder="Describe the specific task..." />
      </FormField>
      <FormField label="Hazards Identified">
        <TextArea value={data.hazards || ""} onChange={v => update("hazards", v)} placeholder="List all identified hazards..." />
      </FormField>
      <FormField label="Control Measures">
        <TextArea value={data.controls || ""} onChange={v => update("controls", v)} placeholder="Describe control measures taken..." />
      </FormField>
      <FormField label="Additional Notes">
        <TextArea value={data.notes || ""} onChange={v => update("notes", v)} placeholder="Any additional observations or notes..." />
      </FormField>
    </div>
  );
}

function SuccessScreen({ form, onBack }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: COLORS.surface, padding: 32, textAlign: "center" }}>
      <div style={{ width: 80, height: 80, background: COLORS.success, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 20, boxShadow: "0 8px 32px #2D6A4F44" }}>✓</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 8 }}>Form Submitted!</div>
      <div style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.6, marginBottom: 8 }}>{form.name}</div>
      <div style={{ background: "#FFF", borderRadius: 12, padding: "12px 20px", marginBottom: 24, boxShadow: "0 1px 6px #0001" }}>
        <div style={{ fontSize: 12, color: COLORS.textSecondary }}>Reference ID</div>
        <div style={{ fontFamily: "monospace", fontWeight: 700, color: COLORS.textPrimary, fontSize: 16 }}>ECO-{Math.random().toString(36).substr(2, 8).toUpperCase()}</div>
      </div>
      <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 32, lineHeight: 1.6 }}>Your manager and admin have been notified. A copy has been saved to your records.</div>
      <img src={LOGO_SRC} alt="ECO-Tech USA" style={{ width: 130, display: "block", objectFit: "contain", margin: "0 auto 20px", opacity: 0.75 }} />
      <button onClick={onBack} style={{ padding: "14px 32px", borderRadius: 12, border: "none", background: COLORS.primary, color: "#FFF", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
        Back to Forms
      </button>
    </div>
  );
}

function SubmissionsScreen({ onGoTo }) {
  const submissions = [
    { form: "Job Safety Analysis", date: "Mar 20, 2026 · 9:14 AM", status: "approved", id: "ECO-4A8F2B" },
    { form: "Hot Work Permit", date: "Mar 19, 2026 · 2:31 PM", status: "pending", id: "ECO-7C1D9E" },
    { form: "Confined Space Entry Permit", date: "Mar 18, 2026 · 8:05 AM", status: "approved", id: "ECO-2E5A7F" },
    { form: "Equipment Inspection", date: "Mar 17, 2026 · 11:22 AM", status: "needs_review", id: "ECO-9B3C4D" },
  ];
  const statusConfig = { approved: { color: COLORS.success, label: "Approved", icon: "✓" }, pending: { color: COLORS.accent, label: "Pending", icon: "⏳" }, needs_review: { color: COLORS.danger, label: "Needs Review", icon: "!" } };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: COLORS.surface }}>
      <div style={{ background: COLORS.dark, padding: "44px 20px 16px", borderBottom: `3px solid ${COLORS.primary}` }}>
        <img src={LOGO_SRC} alt="ECO-Tech USA" style={{ width: 110, display: "block", objectFit: "contain", marginBottom: 8 }} />
        <div style={{ color: "#FFF", fontSize: 20, fontWeight: 800 }}>My Submissions</div>
        <div style={{ color: "#8A9BB0", fontSize: 13, marginTop: 2 }}>View and track your submitted forms</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 80px" }}>
        {submissions.map((s, i) => {
          const sc = statusConfig[s.status];
          return (
            <div key={i} style={{ background: "#FFF", borderRadius: 14, padding: 16, marginBottom: 12, boxShadow: "0 1px 6px #0001" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.textPrimary }}>{s.form}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 2 }}>{s.date}</div>
                  <div style={{ fontFamily: "monospace", fontSize: 11, color: COLORS.textSecondary, marginTop: 2 }}>{s.id}</div>
                </div>
                <div style={{ background: sc.color + "18", border: `1px solid ${sc.color}44`, borderRadius: 8, padding: "4px 10px", display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ color: sc.color, fontSize: 12, fontWeight: 700 }}>{sc.icon} {sc.label}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button style={{ flex: 1, padding: "8px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#FFF", color: COLORS.textSecondary, fontSize: 13, cursor: "pointer" }}>View</button>
                {s.status !== "approved" && <button style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: COLORS.primary, color: "#FFF", fontSize: 13, cursor: "pointer" }}>Edit</button>}
              </div>
            </div>
          );
        })}
      </div>
      <BottomNav active="submissions" onGoTo={onGoTo} />
    </div>
  );
}

function ProfileScreen({ user, onGoTo, onLogout }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: COLORS.surface }}>
      <div style={{ background: COLORS.dark, padding: "48px 20px 32px", textAlign: "center" }}>
        <img src={LOGO_SRC} alt="ECO-Tech USA" style={{ width: 120, display: "block", objectFit: "contain", margin: "0 auto 14px" }} />
        <div style={{ width: 70, height: 70, background: COLORS.primary, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 12px", boxShadow: "0 4px 20px #C0392B44" }}>👷</div>
        <div style={{ color: "#FFF", fontSize: 18, fontWeight: 800 }}>{user.name}</div>
        <div style={{ color: COLORS.primary, fontSize: 13, marginTop: 2 }}>{user.role}</div>
        <div style={{ color: "#8A9BB0", fontSize: 12, marginTop: 2 }}>{user.location}</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px 80px" }}>
        {[
          { icon: "📋", label: "My Submitted Forms", sub: "12 total" },
          { icon: "📝", label: "Saved Drafts", sub: "2 drafts" },
          { icon: "🔔", label: "Notifications", sub: "3 unread" },
          { icon: "🔐", label: "Change Password", sub: "" },
          { icon: "📞", label: "Emergency Contacts", sub: "ECO-Tech 24/7: 1-800-890-7888" },
          { icon: "ℹ️", label: "App Version", sub: "v1.0.0 · ECO-Tech Field Ops" },
        ].map((item, i) => (
          <div key={i} style={{ background: "#FFF", borderRadius: 14, padding: "14px 16px", marginBottom: 10, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", boxShadow: "0 1px 6px #0001" }}>
            <div style={{ fontSize: 22, width: 36 }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.textPrimary }}>{item.label}</div>
              {item.sub && <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 1 }}>{item.sub}</div>}
            </div>
            <div style={{ color: COLORS.textSecondary }}>›</div>
          </div>
        ))}
        <button onClick={onLogout} style={{ width: "100%", padding: 14, borderRadius: 12, border: `1px solid ${COLORS.danger}44`, background: "#FFF0F0", color: COLORS.danger, fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>
          Sign Out
        </button>
      </div>
      <BottomNav active="profile" onGoTo={onGoTo} />
    </div>
  );
}

// ── Shared UI Components ──────────────────────────────────────────────────────

function SectionHeader({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 800, color: COLORS.textSecondary, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10, marginTop: 4 }}>{children}</div>;
}

function FormField({ label, required, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 6 }}>{label}{required && <span style={{ color: COLORS.danger }}> *</span>}</div>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, inline }) {
  const style = inline
    ? { border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "3px 8px", fontSize: 13, color: COLORS.textPrimary, width: 80, outline: "none", background: COLORS.surface }
    : { width: "100%", padding: "11px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, color: COLORS.textPrimary, background: "#FFF", boxSizing: "border-box", outline: "none" };
  return <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={style} />;
}

function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, color: COLORS.textPrimary, background: "#FFF", boxSizing: "border-box", outline: "none", resize: "none", lineHeight: 1.5, fontFamily: "inherit" }} />;
}

function ToggleGroup({ value, onChange, options, small }) {
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)} style={{ flex: 1, padding: small ? "5px 8px" : "9px 12px", borderRadius: 8, border: `1px solid ${value === o ? COLORS.primary : COLORS.border}`, background: value === o ? COLORS.primary : "#FFF", color: value === o ? "#FFF" : COLORS.textSecondary, fontSize: small ? 12 : 14, fontWeight: 700, cursor: "pointer", transition: "all 0.15s" }}>
          {o}
        </button>
      ))}
    </div>
  );
}

function BottomNav({ active, onGoTo }) {
  const items = [
    { id: "home", icon: "🏠", label: "Forms" },
    { id: "submissions", icon: "📋", label: "History" },
    { id: "notifications", icon: "🔔", label: "Alerts" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#FFF", borderTop: `1px solid ${COLORS.border}`, display: "flex", paddingBottom: 8 }}>
      {items.map(item => (
        <div key={item.id} onClick={() => onGoTo(item.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 4px 8px", cursor: "pointer", borderTop: active === item.id ? `3px solid ${COLORS.primary}` : "3px solid transparent" }}>
          <div style={{ fontSize: 22 }}>{item.icon}</div>
          <div style={{ fontSize: 10, fontWeight: 700, marginTop: 2, color: active === item.id ? COLORS.primary : COLORS.textSecondary, letterSpacing: 0.3, textTransform: "uppercase" }}>{item.label}</div>
          
        </div>
      ))}
    </div>
  );
}

// ── Root App ──────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [selectedForm, setSelectedForm] = useState(null);
  const [user] = useState({ name: "Mike Johnson", role: "Field Employee", location: "London, KY" });

  const goTo = (s) => setScreen(s);

  const renderScreen = () => {
    if (screen === "splash") return <SplashScreen onLogin={() => setScreen("home")} />;
    if (screen === "home") return <HomeScreen user={user} onSelectForm={f => { setSelectedForm(f); setScreen("form"); }} onGoTo={goTo} />;
    if (screen === "form") return <FormScreen form={selectedForm} user={user} onBack={() => setScreen("home")} />;
    if (screen === "submissions") return <SubmissionsScreen onGoTo={goTo} />;
    if (screen === "profile") return <ProfileScreen user={user} onGoTo={goTo} onLogout={() => setScreen("splash")} />;
    if (screen === "notifications") return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", background: COLORS.surface }}>
        <div style={{ background: COLORS.dark, padding: "44px 20px 16px", borderBottom: `3px solid ${COLORS.primary}` }}>
          <div onClick={() => setScreen("home")} style={{ color: COLORS.primary, fontSize: 14, marginBottom: 8, cursor: "pointer" }}>← Back</div>
          <div style={{ color: "#FFF", fontSize: 20, fontWeight: 800 }}>Notifications</div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 80px" }}>
          {[
            { msg: "Your Hot Work Permit (ECO-7C1D9E) is pending manager review", time: "2h ago", icon: "🔥" },
            { msg: "Equipment Inspection form requires revision — see manager comments", time: "1d ago", icon: "🔧" },
            { msg: "Reminder: Daily Safety Observation due today", time: "Today", icon: "👁️" },
          ].map((n, i) => (
            <div key={i} style={{ background: "#FFF", borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: "0 1px 6px #0001", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ fontSize: 22 }}>{n.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.5 }}>{n.msg}</div>
                <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 4 }}>{n.time}</div>
              </div>
            </div>
          ))}
        </div>
        <BottomNav active="notifications" onGoTo={goTo} />
      </div>
    );
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#B8C4CE", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      <div style={{ width: 390, height: 844, background: "#FFF", borderRadius: 48, overflow: "hidden", boxShadow: "0 30px 80px #0006, 0 0 0 12px #0D1B2A, 0 0 0 14px #1E2F42", position: "relative", display: "flex", flexDirection: "column" }}>
        {/* Notch */}
        <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", width: 120, height: 34, background: "#0D1B2A", borderRadius: 20, zIndex: 99 }} />
        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
