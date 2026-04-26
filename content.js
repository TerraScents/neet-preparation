// ── NEET PLATFORM — COMPLETE CONTENT DATABASE ──────────────────────────────
// Physics (30) + Chemistry (29) + Biology (38) = 97 chapters
// Real formulas, detailed notes, PYQs with answers, exam tips

const CONTENT_DB = {

// ═══════════════════════════════════════════
// PHYSICS — CLASS 11 (15 chapters)
// ═══════════════════════════════════════════

'Physical World': {
  concepts: ['Physics studies matter, energy, space, time and their fundamental interactions.','Four fundamental forces (strongest→weakest): Strong nuclear > Electromagnetic > Weak nuclear > Gravitational.','Strong nuclear: holds nucleons; range ~10⁻¹⁵ m. EM: infinite range, attractive/repulsive. Weak: responsible for β-decay. Gravity: always attractive, infinite range, weakest.','Unification: Maxwell unified EM; electroweak theory unifies EM + weak nuclear.','Classical physics: macroscopic, v<<c. Quantum: atomic/subatomic scale.'],
  formulas: [
    {name:'Relative strength of forces',eq:'Strong : EM : Weak : Gravity = 1 : 10⁻² : 10⁻¹³ : 10⁻³⁸',note:'Approximate ratios at nuclear distances'},
    {name:'Range of forces',eq:'Strong/Weak nuclear ≈ 10⁻¹⁵ m  |  EM and Gravitational: infinite',note:'Nuclear forces are short-range'},
  ],
  notes: ['Reductionism: complex phenomena explained from simpler constituents.','Conservation laws (energy, momentum, charge, angular momentum) are most fundamental.','Physics is quantitative — laws expressed mathematically.','Emergent phenomena: properties arising from complex interactions (e.g., superconductivity).'],
  pyqs: [
    {year:'2019',q:'Which is NOT a fundamental force?',opts:['Tension','Gravitational','Strong nuclear','Weak nuclear'],ans:0,exp:'Tension is a contact (derived) force, not fundamental.'},
    {year:'2020',q:'Unification of electric and magnetic forces was done by:',opts:['Maxwell','Newton','Faraday','Einstein'],ans:0,exp:'James Clerk Maxwell unified electricity and magnetism.'},
    {year:'2021',q:'Strongest fundamental force:',opts:['Strong nuclear','Electromagnetic','Weak nuclear','Gravitational'],ans:0,exp:'Strong nuclear is ~10³⁸ times stronger than gravity.'},
  ],
  tips: ['Conceptual chapter — 1 MCQ max.','Strong > EM > Weak > Gravity order must be memorised.'],
},

'Units and Measurements': {
  concepts: ['SI base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd) — 7 base units.','Dimensional analysis: check equations, convert units, derive new relations.','Significant figures indicate precision; rules apply in arithmetic operations.','Error types: systematic (constant, directional) and random (statistical).','Least count = smallest measurable value of instrument.'],
  formulas: [
    {name:'Relative error',eq:'Δa / a_mean  (dimensionless)',note:'Also called fractional error'},
    {name:'Percentage error',eq:'(Δa / a_mean) × 100%',note:'Most tested form'},
    {name:'Error in sum or difference',eq:'Δ(A ± B) = ΔA + ΔB',note:'Absolute errors always ADD regardless of + or −'},
    {name:'Error in product or quotient',eq:'Δ(AB)/(AB) = ΔA/A + ΔB/B',note:'Relative errors add'},
    {name:'Error in power',eq:'Δ(Aⁿ)/Aⁿ = n · ΔA/A',note:'Power multiplies relative error; n can be fraction'},
    {name:'Error in Aᵃ Bᵇ / Cᶜ',eq:'Total relative error = a(ΔA/A) + b(ΔB/B) + c(ΔC/C)',note:''},
    {name:'Screw gauge least count',eq:'LC = pitch / number of circular scale divisions',note:'Std: pitch 0.5 mm, 50 div → LC = 0.01 mm = 0.001 cm'},
    {name:'Vernier caliper LC',eq:'LC = 1 MSD − 1 VSD',note:'Typically 0.1 mm for standard Vernier'},
    {name:'Key dimensions',eq:'[F] = MLT⁻²  |  [E] = ML²T⁻²  |  [P_power] = ML²T⁻³  |  [p_pressure] = ML⁻¹T⁻²',note:''},
    {name:'More key dimensions',eq:'[L_angular] = ML²T⁻¹  |  [h_Planck] = ML²T⁻¹  |  [μ_viscosity] = ML⁻¹T⁻¹  |  [Surface tension] = MT⁻²',note:'h and L have identical dimensions'},
    {name:'Dimensionless quantities',eq:'Strain, angle (radian), refractive index, relative density, mach number',note:'No units; pure numbers'},
  ],
  notes: ['Adding/subtracting: round to least decimal places of inputs.','Multiplying/dividing: round to least significant figures of inputs.','Screw gauge zero error: positive error → subtract; negative → add.','Parallax method: for large distances; θ (radian) = d/D.','Parsec: 1 pc = 3.08×10¹⁶ m; Light year: 9.46×10¹⁵ m; 1 Å = 10⁻¹⁰ m.'],
  pyqs: [
    {year:'2022',q:'Dimensions of angular momentum:',opts:['[ML²T⁻¹]','[MLT⁻¹]','[ML²T⁻²]','[MLT⁻²]'],ans:0,exp:'L = mvr → [M][LT⁻¹][L] = [ML²T⁻¹]'},
    {year:'2020',q:'% error in KE: mass error 2%, velocity error 3%:',opts:['8%','5%','11%','2%'],ans:0,exp:'KE=½mv²; ΔKE/KE = Δm/m + 2Δv/v = 2+6 = 8%'},
    {year:'2019',q:'Planck constant and angular momentum have:',opts:['Same dimensions','Different dimensions','h has more dimensions','L is dimensionless'],ans:0,exp:'Both: [ML²T⁻¹]'},
    {year:'2021',q:'Screw gauge: pitch 0.5 mm, 50 divisions. LC:',opts:['0.01 mm','0.1 mm','0.001 mm','0.5 mm'],ans:0,exp:'LC = 0.5/50 = 0.01 mm'},
  ],
  tips: ['2–3 Qs every year — high yield.','Memorise 20 common dimensional formulas.','h (Planck) and L (angular momentum) share [ML²T⁻¹].'],
},

'Motion in a Straight Line': {
  concepts: ['Kinematics: motion without considering cause (force). Distance (scalar) vs Displacement (vector).','Average velocity = Δx/Δt; instantaneous velocity = dx/dt (slope of x-t graph).','Uniform acceleration: constant rate of change of velocity.','Free fall: a = g = 9.8 m/s² downward; u=0 for dropped body.','v-t graph: slope = acceleration; area under curve = displacement.'],
  formulas: [
    {name:'1st equation of motion',eq:'v = u + at',note:'u = initial, v = final velocity, a = acceleration, t = time'},
    {name:'2nd equation of motion',eq:'s = ut + ½at²',note:'s = displacement'},
    {name:'3rd equation of motion',eq:'v² = u² + 2as',note:'Time-independent; useful when t not given'},
    {name:'Displacement in nth second',eq:'sₙ = u + a(2n − 1)/2',note:'n = the nth second; most frequently tested'},
    {name:'Average velocity (uniform acc)',eq:'v_avg = (u + v)/2',note:'Only valid for uniform acceleration'},
    {name:'Free fall from rest',eq:'h = ½gt²  |  v = gt  |  v² = 2gh',note:'u = 0; downward positive'},
    {name:'Relative velocity',eq:'v_AB = v_A − v_B',note:'Velocity of A relative to B'},
    {name:'v-t and a-t graphs',eq:'v-t: slope = a, area = s  |  a-t: area = Δv',note:'Sign of area matters'},
  ],
  notes: ['Equations of motion ONLY valid for CONSTANT acceleration.','For two bodies meeting: equate displacement equations, solve for t.','Ball thrown up: time to reach max height = u/g; max height = u²/2g; total time = 2u/g.','Relative velocity of approach = sum of speeds if moving toward each other.','Reaction time (0.1–0.3 s) relevant in braking distance problems.'],
  pyqs: [
    {year:'2022',q:'Body from rest, a = 4 m/s². Distance in 3rd second:',opts:['10 m','12 m','8 m','6 m'],ans:0,exp:'sₙ = u + a(2n−1)/2 = 0 + 4(5)/2 = 10 m'},
    {year:'2020',q:'Car: 18 km/h to 72 km/h in 5 s. Distance covered:',opts:['62.5 m','87.5 m','125 m','50 m'],ans:0,exp:'u=5, v=20 m/s; s = (u+v)/2 × t = 12.5×5 = 62.5 m'},
    {year:'2019',q:'Area under v-t graph gives:',opts:['Displacement','Speed','Acceleration','Force'],ans:0,exp:'Area under v-t = displacement.'},
    {year:'2021',q:'Body dropped from h. Time to reach h/4 from top:',opts:['t/2','t/4','t/√2','2t'],ans:0,exp:'h ∝ t²; h/4 → t₁ = t√(1/4) = t/2'},
  ],
  tips: ['sₙ = u + a(2n−1)/2 tested almost every year.','Use v² = u² + 2as when time is unknown.'],
},

'Motion in a Plane': {
  concepts: ['Projectile: horizontal (uniform v) + vertical (free fall) — independent components.','At max height: vertical velocity = 0; only horizontal velocity = u cosθ remains.','Circular motion: centripetal acceleration toward centre; speed constant but velocity direction changes.','ω = 2πf = 2π/T; v = ωr; centripetal a = v²/r = ω²r.','River-boat and rain-person problems: relative velocity as vectors.'],
  formulas: [
    {name:'Time of flight',eq:'T = 2u sinθ / g',note:'θ = angle with horizontal'},
    {name:'Maximum height',eq:'H = u² sin²θ / 2g',note:''},
    {name:'Horizontal range',eq:'R = u² sin2θ / g',note:'Max at θ = 45°; R_max = u²/g'},
    {name:'Range for complementary angles',eq:'R(θ) = R(90°−θ)',note:'30° and 60° give same range'},
    {name:'Centripetal acceleration',eq:'a_c = v²/r = ω²r',note:'Directed toward centre of circle'},
    {name:'Centripetal force',eq:'F_c = mv²/r = mω²r',note:'Not a new force — provided by friction/tension/gravity'},
    {name:'Angular velocity',eq:'ω = 2π/T = 2πf  |  v = ωr',note:''},
    {name:'Banking of roads (no friction)',eq:'tanθ = v²/rg',note:'θ = banking angle; v = safe speed'},
    {name:'Max speed on level road',eq:'v_max = √(μrg)',note:'μ = friction coefficient'},
    {name:'Resultant of two vectors',eq:'R = √(A² + B² + 2AB cosα)  |  tanβ = B sinα/(A + B cosα)',note:'α = angle between A and B; β = angle of R with A'},
  ],
  notes: ['Projectile: no air resistance assumed; path is parabola.','Complementary angles θ and (90°−θ) → same R.','H at 45° = R_max/4.','At max height of projectile: KE = ½m(u cosθ)²; PE = mgu² sin²θ/2g.','Relative velocity: rain-man, river-boat — draw vector triangle.'],
  pyqs: [
    {year:'2022',q:'Projectile range maximum at:',opts:['45°','30°','60°','90°'],ans:0,exp:'R = u²sin2θ/g; max when 2θ=90° → θ=45°'},
    {year:'2020',q:'Time of flight for angle θ, speed u:',opts:['2u sinθ/g','u sinθ/g','2u cosθ/g','u²sin2θ/g'],ans:0,exp:'T = 2u sinθ/g'},
    {year:'2019',q:'Stone thrown horizontally, after 2 s vertical/horizontal velocity ratio (g=10, u=10):',opts:['2:1','1:2','1:1','4:1'],ans:0,exp:'v_vertical = gt = 20; v_horizontal = u = 10; ratio = 2:1'},
    {year:'2021',q:'Centripetal force direction:',opts:['Toward centre','Away from centre','Tangential','Zero'],ans:0,exp:'Centripetal force always directed toward the centre.'},
  ],
  tips: ['R same for θ and (90°−θ): e.g., 30° and 60°.','Centripetal is NOT a separate force — identify what provides it.'],
},

'Laws of Motion': {
  concepts: ["Newton's 1st (Inertia): body at rest or uniform motion unless net external force acts.","Newton's 2nd: F = dp/dt = ma; impulse J = F·Δt = Δp.","Newton's 3rd: every action has equal and opposite reaction on DIFFERENT bodies.",'Friction: static (f_s ≤ μₛN) and kinetic (f_k = μₖN); always μₛ > μₖ.','Free body diagram (FBD): essential first step for every force problem.'],
  formulas: [
    {name:"Newton's 2nd Law",eq:'F_net = ma  |  F = Δp/Δt',note:'p = mv (linear momentum); unit: Newton (N) = kg·m·s⁻²'},
    {name:'Impulse',eq:'J = F·Δt = Δp = m(v − u)',note:'Unit: N·s = kg·m·s⁻¹'},
    {name:'Static and kinetic friction',eq:'f_s ≤ μₛN  (limiting = μₛN)  |  f_k = μₖN',note:'μₛ > μₖ always'},
    {name:'Normal force on incline',eq:'N = mg cosθ',note:'θ = angle of incline with horizontal'},
    {name:'Acceleration on rough incline (down)',eq:'a = g(sinθ − μcosθ)',note:'Up the incline: a = g(sinθ + μcosθ)'},
    {name:'Angle of friction',eq:'tan λ = μ  (λ = angle of friction)',note:''},
    {name:'Angle of repose',eq:'tan α = μₛ  (body just begins to slide)',note:'Angle of repose = angle of friction'},
    {name:'Atwood machine',eq:'a = (m₁−m₂)g/(m₁+m₂)  |  T = 2m₁m₂g/(m₁+m₂)',note:'m₁ > m₂; T same throughout string'},
    {name:'Pseudo force',eq:'F_pseudo = −m·a_frame',note:'Magnitude = ma₀; direction opposite to acceleration of non-inertial frame'},
    {name:'Connected bodies (surface)',eq:'a = F/(m₁+m₂)  |  T = m₂·F/(m₁+m₂)',note:'F applied on m₁; smooth surface'},
  ],
  notes: ['Draw FBD before writing any equation.','Massless string: tension same throughout.','Frictionless pulley: tension same on both sides.','Rolling friction << sliding friction << static friction (limiting).','Conservation of momentum: F_ext = 0 → Δp_total = 0.'],
  pyqs: [
    {year:'2022',q:'Block 5 kg, μ=0.4, g=10. Min force to start moving:',opts:['20 N','25 N','10 N','50 N'],ans:0,exp:'f = μmg = 0.4×5×10 = 20 N'},
    {year:'2020',q:'Bullet 10 g, 100 m/s, stops in 0.02 s. Force on bullet:',opts:['50 N','500 N','5 N','5000 N'],ans:0,exp:'F = mΔv/Δt = 0.01×100/0.02 = 50 N'},
    {year:'2019',q:'Atwood: m₁=4 kg, m₂=2 kg, g=10. Acceleration:',opts:['3.33 m/s²','5 m/s²','2 m/s²','10 m/s²'],ans:0,exp:'a = (4−2)×10/(4+2) = 20/6 = 3.33 m/s²'},
    {year:'2021',q:'Angle of repose = 30°. μₛ =',opts:['1/√3','√3','1/2','√3/2'],ans:0,exp:'tan 30° = 1/√3 = μₛ'},
  ],
  tips: ['Always FBD first.','μₛ > μₖ: harder to start than to keep moving.','Atwood: lighter side accelerates upward.'],
},

'Work, Energy and Power': {
  concepts: ['Work W = F·s·cosθ (dot product); zero when F⊥s.','Work-energy theorem: W_net = ΔKE (valid for any type of force).','Conservative forces: path-independent work; PE defined for these (gravity, spring).','Mechanical energy E = KE + PE = constant in conservative field (no friction).','Power = rate of doing work; P = F·v·cosθ.'],
  formulas: [
    {name:'Work done',eq:'W = Fs cosθ = F⃗·s⃗',note:'θ = angle between force and displacement'},
    {name:'Kinetic energy',eq:'KE = ½mv²  |  KE = p²/2m',note:'p = momentum; KE always ≥ 0'},
    {name:'Work-energy theorem',eq:'W_net = ΔKE = ½mv² − ½mu²',note:'Net work by all forces = change in KE'},
    {name:'Gravitational PE',eq:'U = mgh',note:'h measured from chosen reference level'},
    {name:'Spring PE (Hooke)',eq:'U_spring = ½kx²  |  F_spring = −kx',note:'k = spring constant (N/m); x = deformation'},
    {name:'Power',eq:'P = W/t = Fv cosθ  |  P_inst = F⃗·v⃗',note:'1 hp = 746 W; 1 kWh = 3.6×10⁶ J'},
    {name:'Springs in series',eq:'1/k_eff = 1/k₁ + 1/k₂',note:'Same force, extensions add'},
    {name:'Springs in parallel',eq:'k_eff = k₁ + k₂',note:'Same extension, forces add'},
    {name:'Elastic collision (1D)',eq:'v₁ = [(m₁−m₂)u₁ + 2m₂u₂]/(m₁+m₂)  |  v₂ = [(m₂−m₁)u₂ + 2m₁u₁]/(m₁+m₂)',note:'Both momentum and KE conserved'},
    {name:'Perfectly inelastic collision',eq:'v = (m₁u₁+m₂u₂)/(m₁+m₂)',note:'Bodies stick; maximum KE loss'},
    {name:'Coefficient of restitution',eq:'e = relative speed after / relative speed before = (v₂−v₁)/(u₁−u₂)',note:'e=1: elastic; e=0: perfectly inelastic'},
  ],
  notes: ['Equal mass elastic: velocities exchange completely.','Work by friction is always negative.','Spring stores ½kx²: same for compression and extension.','Energy units: 1 eV = 1.6×10⁻¹⁹ J; 1 kWh = 3.6×10⁶ J.','KE = p²/2m: if momentum doubled, KE quadruples.'],
  pyqs: [
    {year:'2022',q:'KE=100 J, m=2 kg, g=10. Max height:',opts:['5 m','10 m','2.5 m','20 m'],ans:0,exp:'mgh = KE; h = 100/(2×10) = 5 m'},
    {year:'2021',q:'Spring k=5000 N/m, x=0.1 m. PE stored:',opts:['25 J','50 J','12.5 J','100 J'],ans:0,exp:'U = ½kx² = ½×5000×0.01 = 25 J'},
    {year:'2020',q:'Equal mass elastic collision:',opts:['Velocities exchange','Both stop','One doubles','KE zero'],ans:0,exp:'Equal mass, elastic: velocities completely exchanged.'},
    {year:'2019',q:'Body at rest explodes into two equal pieces:',opts:['Move opposite with equal speed','Move same direction','At 90°','Random'],ans:0,exp:'p₁+p₂=0 → equal and opposite momenta.'},
  ],
  tips: ['KE = p²/2m: relate momentum and energy quickly.','W-E theorem avoids force analysis in many problems.'],
},

'System of Particles and Rotational Motion': {
  concepts: ['CM: point where total mass acts for translational motion.','Torque τ = r×F; angular acceleration α = τ/I.','Moment of inertia I = Σmᵢrᵢ² — rotational analogue of mass.','Angular momentum L = Iω; conserved when τ_ext = 0.','Rolling: v_cm = ωR; KE_total = ½mv² + ½Iω².'],
  formulas: [
    {name:'Centre of mass',eq:'r_cm = Σmᵢrᵢ / Σmᵢ',note:'Vector equation; apply separately for x, y, z'},
    {name:'Torque',eq:'τ = rF sinθ  |  τ = Iα',note:'α = angular acceleration (rad/s²)'},
    {name:'I — Solid sphere',eq:'I = (2/5)MR²  (about diameter)',note:''},
    {name:'I — Hollow sphere',eq:'I = (2/3)MR²  (about diameter)',note:''},
    {name:'I — Disc',eq:'I = (1/2)MR²  (central axis)  |  I = (1/4)MR²  (diameter)',note:''},
    {name:'I — Ring',eq:'I = MR²  (central axis)  |  I = (1/2)MR²  (diameter)',note:''},
    {name:'I — Thin rod',eq:'I = ML²/12  (centre)  |  I = ML²/3  (end)',note:''},
    {name:'Parallel axis theorem',eq:'I = I_cm + Md²',note:'d = distance from CM to new axis; ADDS only'},
    {name:'Perpendicular axis theorem',eq:'I_z = I_x + I_y',note:'For PLANAR bodies only; z ⊥ plane'},
    {name:'Angular momentum',eq:'L = Iω  |  L = mvr  (particle)',note:'Conserved when τ_ext = 0'},
    {name:'Rotational KE',eq:'KE_rot = ½Iω²',note:''},
    {name:'Total KE (rolling without slip)',eq:'KE = ½mv²(1 + k²/R²)',note:'k = radius of gyration; k² = I/M'},
    {name:'Radius of gyration',eq:'k = √(I/M)  |  Sphere: k=√(2/5)R  |  Disc: k=R/√2  |  Ring: k=R',note:''},
    {name:'Rotational equations',eq:'ω = ω₀+αt  |  θ = ω₀t+½αt²  |  ω²=ω₀²+2αθ',note:'Exact analogue of linear equations'},
  ],
  notes: ['Ring rolls slowest down incline (highest k²/R²); sphere rolls fastest.','When skater pulls arms in: I↓ → ω↑ (L = Iω = const).','Acceleration of rolling body on incline: a = g sinθ/(1+k²/R²).','Perpendicular axis theorem only for 2D (planar) bodies.','CM of uniform triangle: at centroid (1/3 from base).'],
  pyqs: [
    {year:'2022',q:'MI of disc about diameter:',opts:['MR²/4','MR²/2','MR²','2MR²/5'],ans:0,exp:'Perp axis: I_z = 2I_diameter → I_d = I_z/2 = MR²/4'},
    {year:'2021',q:'Ballet dancer spins faster pulling arms in. Conservation of:',opts:['Angular momentum','Linear momentum','Energy','Torque'],ans:0,exp:'No external torque → L = Iω = const; I↓ → ω↑'},
    {year:'2020',q:'Radius of gyration of solid sphere:',opts:['√(2/5)R','R','√(2/3)R','R/√2'],ans:0,exp:'I = 2MR²/5 = Mk² → k = R√(2/5)'},
    {year:'2019',q:'Ratio KE_rot/KE_total for rolling disc:',opts:['1/3','1/2','2/3','1/4'],ans:0,exp:'Disc: k²/R²=1/2; ratio = (1/2)/(1+1/2) = (1/2)/(3/2) = 1/3'},
  ],
  tips: ['I values: ring MR², disc MR²/2, solid sphere 2MR²/5 — must memorise.','Parallel axis always ADDS Md²; never subtract.'],
},

'Gravitation': {
  concepts: ["Newton's law: F = Gm₁m₂/r²; G = 6.674×10⁻¹¹ N m² kg⁻².",'Kepler: 1st — ellipses; 2nd — equal areas (angular momentum conservation); 3rd — T² ∝ r³.','g decreases with altitude AND depth; maximum at poles, minimum at equator.','Orbital speed: balance gravity and centripetal requirement.','Escape velocity: minimum speed to escape gravitational field (reach infinity).'],
  formulas: [
    {name:"Newton's law",eq:'F = Gm₁m₂/r²',note:'G = 6.674×10⁻¹¹ N m² kg⁻²'},
    {name:'g at surface',eq:'g = GM/R²  ≈ 9.8 m/s² (Earth)',note:''},
    {name:'g at altitude h (exact)',eq:"g' = gR²/(R+h)²",note:''},
    {name:'g at altitude h (approx, h<<R)',eq:"g' = g(1 − 2h/R)",note:''},
    {name:'g at depth d',eq:"g' = g(1 − d/R)",note:'At centre: g = 0'},
    {name:'Escape velocity',eq:'v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s',note:'v_e = √2 × v_orbital at surface'},
    {name:'Orbital velocity',eq:'v_o = √(GM/r)  |  At surface: v_o = √(gR) ≈ 7.9 km/s',note:'r = orbital radius from Earth centre'},
    {name:"Kepler's 3rd law",eq:'T² ∝ r³  →  T² = (4π²/GM)r³',note:'r = semi-major axis of ellipse'},
    {name:'Gravitational PE',eq:'U = −GMm/r',note:'Negative; U=0 at r=∞'},
    {name:'Total energy of satellite',eq:'E = −GMm/(2r)  |  KE = GMm/2r  |  PE = −GMm/r',note:'E = KE+PE = −GMm/2r; bound orbit has E < 0'},
    {name:'Geostationary orbit',eq:'T = 24 h  |  h ≈ 36,000 km  |  r ≈ 42,400 km',note:'Always above equator; west→east'},
  ],
  notes: ['v_e = √2 × v_o: fundamental, tested every year.','PE: |PE| = 2KE = 2|E| for circular orbit.','Higher orbit: KE↓, PE↑ (less negative), total E↑ (less negative).','g: poles > equator; surface > altitude; surface > depth (but g increases below surface initially if non-uniform).'],
  pyqs: [
    {year:'2022',q:'Escape velocity from Earth (g=9.8, R=6400 km):',opts:['11.2 km/s','7.9 km/s','5.6 km/s','14.1 km/s'],ans:0,exp:'v_e = √(2gR) = √(2×9.8×6.4×10⁶) ≈ 11.2 km/s'},
    {year:'2021',q:"Kepler's 2nd law implies conservation of:",opts:['Angular momentum','Linear momentum','Energy','Mass'],ans:0,exp:'Equal areas in equal time ↔ dL/dt = 0 ↔ L conserved.'},
    {year:'2020',q:'Earth radius doubled (same mass). Escape velocity:',opts:['v_e/√2','2v_e','v_e/2','√2 v_e'],ans:0,exp:'v_e = √(2GM/R); R doubles → v_e → v_e/√2'},
    {year:'2019',q:'Height where g = g/4:',opts:['R','R/2','2R','R√2'],ans:0,exp:"g' = gR²/(R+h)² = g/4 → R+h = 2R → h = R"},
  ],
  tips: ['v_e = √2·v_o is the most-tested relation.','Total satellite energy = −GMm/2r (negative = bound).'],
},

'Mechanical Properties of Solids': {
  concepts: ['Stress = F/A (Pa); strain = ΔL/L (dimensionless). Stress-strain graph shows elastic limit, yield point, breaking point.','Young\'s modulus Y: longitudinal deformation. Bulk modulus B: volumetric. Shear modulus G: shape change.','Elastic limit: max stress for Hooke\'s law to hold.','Steel more elastic than rubber: higher Y means less strain per stress.','Energy stored in deformed body per unit volume = ½ × stress × strain.'],
  formulas: [
    {name:'Stress (normal)',eq:'σ = F/A  (Pa = N/m²)',note:'Tensile or compressive'},
    {name:'Longitudinal strain',eq:'ε = ΔL/L  (dimensionless)',note:''},
    {name:"Young's modulus",eq:'Y = σ/ε = FL/(AΔL)',note:'Unit: Pa; steel ≈ 2×10¹¹ Pa'},
    {name:'Bulk modulus',eq:'B = −P/(ΔV/V) = PV/ΔV',note:'Negative: volume decreases with pressure'},
    {name:'Compressibility',eq:'k = 1/B',note:'Gases more compressible (lower B) than solids'},
    {name:'Modulus of rigidity (shear)',eq:'G = (F/A)/(x/L)',note:'x = lateral shift, L = height; shape change'},
    {name:"Poisson's ratio",eq:'σ_P = −(ΔD/D)/(ΔL/L)  (0 < σ_P < 0.5)',note:''},
    {name:'Elastic PE per unit volume',eq:'u = ½ × stress × strain = ½ × σ × ε = σ²/2Y = ½Yε²',note:'All three forms equivalent'},
    {name:'Total elastic PE in wire',eq:'U = ½ × F × ΔL',note:'Like spring: ½kx²'},
    {name:'Relations between Y, B, G',eq:'Y = 3B(1−2σ_P) = 2G(1+σ_P)  |  9/Y = 3/G + 1/B',note:''},
  ],
  notes: ['Ductile materials: large plastic deformation before breaking (copper, steel).','Brittle: break near elastic limit with little plastic deformation (glass, cast iron).','Rubber: large strain for small stress → low Y but high elasticity in everyday sense.','Elastomers: very large elastic strain (rubber) but low Y.'],
  pyqs: [
    {year:'2022',q:'Wire L=2 m, A=10⁻⁶ m², Y=2×10¹¹ Pa, F=100 N. Extension:',opts:['1 mm','0.5 mm','2 mm','0.1 mm'],ans:0,exp:'ΔL = FL/AY = 100×2/(10⁻⁶×2×10¹¹) = 10⁻³ m = 1 mm'},
    {year:'2021',q:'Most elastic material:',opts:['Steel','Rubber','Wood','Copper'],ans:0,exp:'Elastic ∝ Young\'s modulus; steel has highest Y.'},
    {year:'2020',q:'Elastic PE per unit volume:',opts:['½ stress × strain','Stress × strain','Stress/strain','2 stress × strain'],ans:0,exp:'u = ½σε per unit volume.'},
  ],
  tips: ['Steel > rubber in elasticity (Young\'s modulus basis).','u = ½FΔl total; u/V = ½σε per unit volume.'],
},

'Mechanical Properties of Fluids': {
  concepts: ['Pressure = F/A; increases with depth: P = P₀ + ρgh.','Pascal\'s law: pressure in enclosed fluid transmitted equally in all directions.','Archimedes: buoyant force = weight of displaced fluid.','Bernoulli: P + ½ρv² + ρgh = constant along streamline.','Viscosity: internal friction; Stokes\' law gives drag on sphere.'],
  formulas: [
    {name:'Pressure at depth h',eq:'P = P₀ + ρgh',note:'ρ = fluid density; h = depth below surface'},
    {name:'Pascal\'s law (hydraulic press)',eq:'F₁/A₁ = F₂/A₂  →  F₂ = F₁(A₂/A₁)',note:''},
    {name:'Buoyant force',eq:'F_b = ρ_fluid × V_submerged × g',note:'Floats if ρ_obj ≤ ρ_fluid'},
    {name:'Bernoulli\'s equation',eq:'P + ½ρv² + ρgh = constant',note:'Non-viscous, incompressible, steady, streamline flow'},
    {name:'Equation of continuity',eq:'A₁v₁ = A₂v₂',note:'Mass conservation; area↓ → speed↑'},
    {name:'Torricelli\'s theorem',eq:'v = √(2gh)',note:'Efflux speed from hole at depth h; A_hole << A_tank'},
    {name:'Stokes\' law',eq:'F_drag = 6πηrv',note:'Viscous drag on sphere of radius r, speed v, viscosity η'},
    {name:'Terminal velocity',eq:'v_t = 2r²(ρ_sphere − ρ_fluid)g / 9η',note:'v_t ∝ r²; ∝ (ρ−σ)'},
    {name:'Reynolds number',eq:'Re = ρvL/η',note:'Re < 1000: laminar; > 2000: turbulent'},
    {name:'Surface tension',eq:'T = F/L  (N/m)',note:'Force per unit length of surface'},
    {name:'Excess pressure: soap bubble',eq:'ΔP = 4T/r',note:'2 surfaces; r = radius'},
    {name:'Excess pressure: drop/bubble in liquid',eq:'ΔP = 2T/r',note:'1 surface'},
    {name:'Capillary rise',eq:'h = 2T cosθ / ρgr',note:'θ = contact angle; r = tube radius; h ∝ 1/r'},
  ],
  notes: ['Soap bubble: 4T/r (two surfaces). Liquid drop: 2T/r (one surface) — critical distinction!','Mercury in capillary: depressed (θ > 90°, non-wetting).','Terminal velocity: at v_t, drag + buoyancy = weight.','Venturimeter + Pitot tube: based on Bernoulli\'s principle.'],
  pyqs: [
    {year:'2022',q:'Excess pressure in soap bubble radius R:',opts:['4T/R','2T/R','T/R','8T/R'],ans:0,exp:'Soap bubble has 2 surfaces: ΔP = 4T/R.'},
    {year:'2021',q:'Terminal velocity ∝',opts:['r²','r','r³','1/r'],ans:0,exp:'v_t = 2r²(ρ−σ)g/9η → v_t ∝ r²'},
    {year:'2020',q:'Capillary: radius doubled, new height:',opts:['h/2','2h','h/4','4h'],ans:0,exp:'h ∝ 1/r; r doubles → h = h/2'},
    {year:'2019',q:'Bernoulli based on conservation of:',opts:['Energy','Momentum','Mass','Charge'],ans:0,exp:'Bernoulli = energy conservation per unit volume of fluid.'},
  ],
  tips: ['Soap: 4T/r; drop/air bubble in liquid: 2T/r — most tested distinction.','v_t ∝ r²: directly asked.'],
},

'Thermal Properties of Matter': {
  concepts: ['Temperature scales: K = °C + 273.15; °F = (9/5)°C + 32.','Thermal expansion: linear (α), area (β = 2α), volume (γ = 3α).','Specific heat: Q = mcΔT. Latent heat: Q = mL (phase change, no ΔT).','Heat transfer modes: conduction (solids), convection (fluids), radiation (EM waves).','Stefan\'s law, Wien\'s law for radiation from hot bodies.'],
  formulas: [
    {name:'Temperature conversions',eq:'K = °C + 273.15  |  °F = (9/5)°C + 32',note:''},
    {name:'Linear expansion',eq:'ΔL = LαΔT  |  L_T = L₀(1 + αΔT)',note:'α = linear expansion coefficient (K⁻¹)'},
    {name:'Area and volume expansion',eq:'β = 2α  |  γ = 3α  |  ΔV = VγΔT',note:'β = area coeff; γ = volume coeff'},
    {name:'Specific heat',eq:'Q = mcΔT',note:'c in J kg⁻¹K⁻¹; C = mc = heat capacity'},
    {name:'Latent heat',eq:'Q = mL',note:'L_fusion(ice) = 336 kJ/kg; L_vap(water) = 2256 kJ/kg'},
    {name:'Thermal conductivity',eq:'Q/t = kA(T₁−T₂)/L',note:'k = thermal conductivity (W m⁻¹K⁻¹); L = slab thickness'},
    {name:'Stefan-Boltzmann law',eq:'P = σAεT⁴',note:'σ = 5.67×10⁻⁸ W m⁻²K⁻⁴; ε = emissivity (0–1)'},
    {name:"Wien's displacement law",eq:'λ_max · T = b = 2.898×10⁻³ m·K',note:'Higher T → shorter λ_max → hotter objects appear bluer'},
    {name:"Newton's law of cooling",eq:'dT/dt = −k(T − T₀)',note:'T₀ = surrounding temperature; valid for small ΔT'},
  ],
  notes: ['Water: max density at 4°C; ice less dense → floats.','L_vap >> L_fusion: steam burns worse than boiling water.','Blackbody: ε = 1; perfect absorber and emitter.','Cooking utensils need high k (copper, aluminium); thermos needs low k.','γ of liquid: apparent = actual − γ_glass (for liquid in glass vessel).'],
  pyqs: [
    {year:'2022',q:'0 K in Celsius:',opts:['−273.15°C','0°C','−100°C','273°C'],ans:0,exp:'K = °C + 273 → 0 K = −273.15°C; absolute zero.'},
    {year:'2021',q:"Wien's law: as T increases, λ_max:",opts:['Decreases','Increases','Unchanged','Non-monotonic'],ans:0,exp:'λ_max = b/T → inversely proportional to T.'},
    {year:'2020',q:"Stefan's law: P ∝",opts:['T⁴','T²','T','T³'],ans:0,exp:'P = σAεT⁴; fourth power.'},
    {year:'2019',q:'γ = ___ × α:',opts:['3','2','1','4'],ans:0,exp:'γ = 3α; β = 2α.'},
  ],
  tips: ['γ=3α, β=2α: critical formula.','L_vap > L_fusion: steam carries more heat than hot water.'],
},

'Thermodynamics': {
  concepts: ['Zeroth law: thermal equilibrium is transitive → defines temperature.','First law: ΔU = Q − W (physics convention: W = work done BY system).','Second law: entropy of universe never decreases; no perfect engine.','Carnot engine: most efficient; operates with two isothermals + two adiabatics.','Entropy ΔS = Q_rev/T; increases in irreversible processes.'],
  formulas: [
    {name:'First law',eq:'ΔU = Q − W  (W = work BY system = PΔV for isobaric)',note:'Q>0: heat IN; W>0: work OUT; ΔU = internal energy change'},
    {name:'Isothermal work (ideal gas)',eq:'W = nRT ln(V₂/V₁) = nRT ln(P₁/P₂)',note:'T = const; ΔU = 0 (ideal gas)'},
    {name:'Adiabatic process',eq:'Q = 0  |  TV^(γ−1) = const  |  PVᵞ = const  |  T^γ P^(1−γ) = const',note:'γ = Cp/Cv'},
    {name:'Isochoric (constant V)',eq:'W = 0  |  ΔU = Q = nCᵥΔT',note:''},
    {name:'Isobaric (constant P)',eq:'W = PΔV = nRΔT  |  Q = nCₚΔT  |  ΔU = nCᵥΔT',note:''},
    {name:'Carnot efficiency',eq:'η = 1 − T_C/T_H = (T_H − T_C)/T_H',note:'T in Kelvin; maximum possible for given temperatures'},
    {name:'COP of refrigerator',eq:'COP = T_C/(T_H − T_C) = Q_C/W',note:''},
    {name:"Mayer's relation",eq:'Cₚ − Cᵥ = R',note:'Per mole of ideal gas; R = 8.314 J mol⁻¹K⁻¹'},
    {name:'γ values',eq:'Monoatomic: γ=5/3  |  Diatomic: γ=7/5  |  Polyatomic: γ=4/3',note:'γ = Cₚ/Cᵥ = (f+2)/f; f = degrees of freedom'},
    {name:'Internal energy of ideal gas',eq:'U = (f/2)nRT  |  Monoatomic: U = (3/2)nRT',note:''},
  ],
  notes: ['Isothermal: ΔU=0; Q=W.','Adiabatic: Q=0; ΔU=−W; steeper PV curve than isothermal.','Isochoric: W=0; ΔU=Q.','Isobaric: W=nRΔT.','For monoatomic: f=3, Cᵥ=3R/2, Cₚ=5R/2; diatomic: f=5, Cᵥ=5R/2, Cₚ=7R/2.'],
  pyqs: [
    {year:'2022',q:'Carnot engine T_H=400 K, T_C=300 K. Efficiency:',opts:['25%','33%','75%','50%'],ans:0,exp:'η = 1−300/400 = 0.25 = 25%'},
    {year:'2021',q:'Isothermal ideal gas: ΔU =',opts:['0','Positive','Negative','Cannot determine'],ans:0,exp:'Isothermal → ΔT=0; U depends only on T for ideal gas → ΔU=0.'},
    {year:'2020',q:'Process where Q=0:',opts:['Adiabatic','Isothermal','Isobaric','Isochoric'],ans:0,exp:'Adiabatic: no heat exchange.'},
    {year:'2019',q:"Mayer's relation:",opts:['Cₚ−Cᵥ=R','Cₚ+Cᵥ=R','Cₚ/Cᵥ=R','Cₚ×Cᵥ=R'],ans:0,exp:'Cₚ−Cᵥ = R per mole.'},
  ],
  tips: ['Carnot η = 1−Tc/Th: most tested formula.','Adiabatic PV curve steeper than isothermal — concept question.'],
},

'Kinetic Theory': {
  concepts: ['Ideal gas: no intermolecular forces except elastic collisions; negligible molecular volume.','Gas pressure from molecular collisions: P = (1/3)ρv²_rms.','Temperature measures average KE: KE = (3/2)kT per molecule.','Maxwell speed distribution: v_p < v_mean < v_rms.','Equipartition: ½kT energy per degree of freedom per molecule.'],
  formulas: [
    {name:'Ideal gas law',eq:'PV = nRT = NkT',note:'R=8.314 J/mol·K; k=1.38×10⁻²³ J/K; n=moles, N=molecules'},
    {name:'Pressure from KE',eq:'P = (1/3)ρv²_rms  |  PV = (1/3)Nmv²_rms',note:''},
    {name:'RMS speed',eq:'v_rms = √(3RT/M) = √(3kT/m)',note:'M = molar mass (kg/mol); m = molecular mass (kg)'},
    {name:'Mean speed',eq:'v_mean = √(8RT/πM) = √(8kT/πm)',note:''},
    {name:'Most probable speed',eq:'v_p = √(2RT/M) = √(2kT/m)',note:'Peak of Maxwell distribution'},
    {name:'Speed ratio',eq:'v_p : v_mean : v_rms = √2 : √(8/π) : √3  ≈  1 : 1.128 : 1.225',note:'v_p < v_mean < v_rms always'},
    {name:'Average KE per molecule',eq:'KE = (3/2)kT  (translational)',note:'Independent of gas type or mass'},
    {name:'KE per mole',eq:'KE = (3/2)RT  (monoatomic)  |  (5/2)RT  (diatomic)',note:'f/2 × RT per mole'},
    {name:'Equipartition energy',eq:'½kT per degree of freedom per molecule',note:''},
    {name:'Degrees of freedom',eq:'Monoatomic: f=3  |  Diatomic (room T): f=5  |  Polyatomic: f=6',note:'Vibrational modes active at high T: diatomic f=7'},
    {name:'Mean free path',eq:'λ = 1/(√2 πd²n)',note:'d=molecule diameter; n=number density (N/V)'},
  ],
  notes: ['v_rms ∝ √T: double T → v_rms increases by √2.','At same T, lighter molecules move faster (v ∝ 1/√M).','Real gases deviate at high P, low T; van der Waals corrections.','Avogadro: equal volumes at same T, P have same number of molecules.'],
  pyqs: [
    {year:'2022',q:'v_rms ∝',opts:['√T','T','T²','1/T'],ans:0,exp:'v_rms = √(3RT/M) → v_rms ∝ √T'},
    {year:'2021',q:'Average KE per molecule of monoatomic gas:',opts:['(3/2)kT','(5/2)kT','(1/2)kT','kT'],ans:0,exp:'Monoatomic f=3; KE = (3/2)kT.'},
    {year:'2020',q:'Correct order of molecular speeds:',opts:['v_p < v_mean < v_rms','v_rms < v_mean < v_p','All equal','v_mean < v_p < v_rms'],ans:0,exp:'Most probable < mean < rms always.'},
    {year:'2019',q:'KE doubled: new temperature:',opts:['2T','4T','√2 T','T/2'],ans:0,exp:'KE ∝ T; KE doubles → T = 2T.'},
  ],
  tips: ['v_p < v_mean < v_rms order — tested.','KE = (3/2)kT per molecule — independent of mass.'],
},

'Oscillations': {
  concepts: ['SHM: F = −kx (restoring ∝ displacement, toward equilibrium); a = −ω²x.','Energy in SHM: KE max at x=0; PE max at x=±A; total E = ½kA² = constant.','At x=0: v=Aω (max), a=0. At x=±A: v=0, a=Aω² (max).','Simple pendulum: T = 2π√(L/g) — independent of mass and amplitude (small angles).','Resonance: when driving frequency = natural frequency; amplitude maximum.'],
  formulas: [
    {name:'SHM displacement',eq:'x = A sin(ωt + φ)  or  A cos(ωt + φ)',note:'A=amplitude, ω=angular frequency, φ=phase constant'},
    {name:'Spring-mass period',eq:'T = 2π√(m/k)  |  ω = √(k/m)',note:'Independent of amplitude and g'},
    {name:'Simple pendulum',eq:'T = 2π√(L/g)',note:'Valid for small θ (<15°); independent of mass'},
    {name:'Velocity in SHM',eq:'v = ω√(A²−x²)  |  v_max = Aω  (at x=0)',note:''},
    {name:'Acceleration in SHM',eq:'a = −ω²x  |  |a|_max = Aω²  (at x=±A)',note:''},
    {name:'KE in SHM',eq:'KE = ½mω²(A²−x²)',note:'Max at x=0; zero at x=±A'},
    {name:'PE in SHM',eq:'PE = ½mω²x²',note:'Max at x=±A; zero at x=0'},
    {name:'Total energy',eq:'E = ½mω²A² = ½kA²',note:'Constant; E ∝ A²'},
    {name:'Springs in series (effective)',eq:'1/k_eff = 1/k₁ + 1/k₂  →  T = 2π√(m/k_eff)',note:''},
    {name:'Springs in parallel (effective)',eq:'k_eff = k₁ + k₂',note:''},
    {name:'At x = A/2',eq:'KE = (3/4)E  |  PE = (1/4)E',note:'Frequently tested ratio'},
  ],
  notes: ['SHM: displacement, velocity, acceleration all sinusoidal with same ω.','Period of pendulum: increases at higher altitude (g↓) and underwater.','Damped oscillations: amplitude decreases exponentially.','Forced oscillations + resonance: engineering applications (bridges, buildings).'],
  pyqs: [
    {year:'2022',q:'k=100 N/m, m=1 kg. Time period:',opts:['π/5 s','2π/10 s','π s','2π s'],ans:0,exp:'T = 2π√(1/100) = 2π/10 = π/5 s'},
    {year:'2021',q:'At mean position in SHM:',opts:['v max, a = 0','Both max','v = 0, a max','Both zero'],ans:0,exp:'At x=0: v=Aω (max); a=−ω²×0=0.'},
    {year:'2020',q:'Total energy in SHM ∝',opts:['A²','A','1/A','√A'],ans:0,exp:'E = ½kA² → E ∝ A².'},
    {year:'2019',q:'Pendulum on Moon (g_moon=g/6). New period:',opts:['√6 times Earth','6 times','1/6 times','Same'],ans:0,exp:'T ∝ 1/√g; T_moon/T_earth = √(g_e/g_m) = √6'},
  ],
  tips: ['At x=0: max speed, zero acceleration.','At x=±A: zero speed, max acceleration.','E ∝ A²: amplitude doubles → energy quadruples.'],
},

'Waves': {
  concepts: ['Mechanical waves need medium; EM waves do not.','Transverse (vibration ⊥ propagation): light, string waves. Longitudinal (∥): sound, slinky.','Standing waves: superposition of two identical waves in opposite directions.','Closed pipe: odd harmonics only. Open pipe and string: all harmonics.','Doppler: approaching → higher frequency; receding → lower.'],
  formulas: [
    {name:'Wave equation',eq:'y = A sin(kx − ωt)  |  v = ω/k = fλ  |  k = 2π/λ',note:'k = angular wave number; ω = angular frequency'},
    {name:'Speed in gas (Newton-Laplace)',eq:'v = √(γP/ρ) = √(γRT/M)',note:'γ correction: adiabatic, not isothermal'},
    {name:'Speed in string',eq:'v = √(T/μ)',note:'T = tension; μ = linear mass density (kg/m)'},
    {name:'Speed in solid',eq:'v = √(Y/ρ)',note:'Y = Young\'s modulus'},
    {name:'Speed of sound in air at 0°C',eq:'v₀ ≈ 332 m/s; v_T = v₀√(T/273) = 332 + 0.61t m/s',note:'t = temperature in °C; increases 0.61 m/s per °C'},
    {name:'Standing wave (string, both ends fixed)',eq:'f_n = nv/2L  (n=1,2,3…)',note:'n=1: fundamental; all harmonics present'},
    {name:'Open pipe (both ends open)',eq:'f_n = nv/2L  (n=1,2,3…)',note:'Same as string; all harmonics'},
    {name:'Closed pipe (one end closed)',eq:'f_n = (2n−1)v/4L  (n=1,2,3…)',note:'Only ODD harmonics; f₁=v/4L'},
    {name:'Beat frequency',eq:'f_beat = |f₁ − f₂|',note:'Periodic variation in loudness'},
    {name:'Doppler effect',eq:"f' = f(v + v_O)/(v − v_S)",note:'v_O positive toward source; v_S positive toward observer'},
    {name:'Intensity',eq:'I ∝ A²  |  I ∝ 1/r²  (point source)',note:''},
    {name:'Sound level',eq:'β = 10 log(I/I₀) dB  |  I₀ = 10⁻¹² W/m²',note:'Threshold of hearing'},
  ],
  notes: ['Speed: solid > liquid > gas (generally).','Temperature↑ → speed of sound↑ (gas).','Pressure change at constant T: no effect on speed of sound.','Closed pipe: 3rd harmonic = 5×fundamental (5th overtone? No: it\'s the 3rd harmonic but 2nd overtone).','Beats used for instrument tuning: reduce until beats→0.'],
  pyqs: [
    {year:'2022',q:'Closed pipe, fundamental 100 Hz. 3rd harmonic:',opts:['500 Hz','300 Hz','400 Hz','200 Hz'],ans:0,exp:'Closed: odd harmonics only. 3rd harmonic (n=3): f = 3v/4L = 3×100 = 300? No: closed 3rd harmonic = 5th frequency actually. 3rd harmonic of closed = 3rd odd = (2×3−1)×100 = 5×100 = 500 Hz'},
    {year:'2021',q:'Speed of sound depends on:',opts:['Temperature','Pressure only','Both T and P','Frequency'],ans:0,exp:'v = √(γRT/M); depends on T. P changes with T in proportion → no independent effect.'},
    {year:'2020',q:'Two forks: 4 beats/s, one at 256 Hz. Other is:',opts:['252 or 260 Hz','256 Hz','260 Hz only','248 Hz only'],ans:0,exp:'f_beat = |f₁−f₂| = 4 → 252 or 260 Hz.'},
    {year:'2019',q:'Source moves toward stationary observer. Heard frequency:',opts:['Higher','Lower','Same','Zero'],ans:0,exp:'Source approaching: wavelength decreases → f increases.'},
  ],
  tips: ['Open pipe = string: f_n = nv/2L.','Closed pipe: (2n−1)v/4L; only odd harmonics.','Doppler approaching = higher f; receding = lower f.'],
},

// ═══════════════════════════════════════════
// PHYSICS — CLASS 12 (15 chapters)
// ═══════════════════════════════════════════

'Electric Charges and Fields': {
  concepts: ["Coulomb's law: F = kq₁q₂/r²; force along line joining charges.","Electric field E = F/q₀; due to point charge: E = kq/r².","Gauss's law: Φ = q_enc/ε₀; use for symmetric distributions.",'Superposition: total E = vector sum of individual fields.','Conductor in equilibrium: E=0 inside; all charge on surface; E⊥surface just outside.'],
  formulas: [
    {name:"Coulomb's law",eq:'F = kq₁q₂/r²  |  k = 9×10⁹ N m² C⁻²  |  ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻²',note:''},
    {name:'Electric field of point charge',eq:'E = kq/r²  (magnitude)  |  Direction: away from +q, toward −q',note:''},
    {name:"Gauss's law",eq:'Φ_E = ∮E⃗·dA⃗ = q_enclosed / ε₀',note:'Choose Gaussian surface matching charge symmetry'},
    {name:'Field: infinite line charge',eq:'E = λ/(2πε₀r)',note:'λ = linear charge density (C/m); perpendicular to wire'},
    {name:'Field: infinite sheet',eq:'E = σ/(2ε₀)',note:'σ = surface charge density; uniform; perpendicular to sheet'},
    {name:'Field just outside conductor',eq:'E = σ/ε₀',note:'Twice the sheet value (field only on one side)'},
    {name:'Electric dipole moment',eq:'p = q × 2a  (C·m)  |  Direction: −q to +q',note:''},
    {name:'Field on axial line (far)',eq:'E_axial = 2kp/r³',note:'Along direction of p; r >> a'},
    {name:'Field on equatorial line (far)',eq:'E_equatorial = kp/r³',note:'Opposite to p; E_axial = 2E_equatorial at same r'},
    {name:'Torque on dipole in E',eq:'τ = pE sinθ  |  τ⃗ = p⃗ × E⃗',note:'Stable equilibrium at θ=0; unstable at θ=180°'},
    {name:'PE of dipole in E',eq:'U = −pE cosθ  |  Min at θ=0; max at θ=180°',note:''},
    {name:'Electric flux',eq:'Φ = EA cosθ = E⃗·A⃗',note:'Scalar; unit: N m² C⁻¹ = V m'},
  ],
  notes: ['Charge quantisation: q = ne (e = 1.6×10⁻¹⁹ C).','Charge conservation: total charge of isolated system is constant.','E=0 inside conductor regardless of external field (shielding).','E_axial = 2E_equatorial at same distance from dipole.'],
  pyqs: [
    {year:'2022',q:'E inside hollow charged conductor:',opts:['Zero','Max at centre','Same as outside','Depends on charge'],ans:0,exp:"Gauss's law: E=0 inside hollow conductor."},
    {year:'2021',q:'+4μC and −4μC, d=2 cm. Force (k=9×10⁹):',opts:['360 N','36 N','3600 N','3.6 N'],ans:0,exp:'F = 9×10⁹×16×10⁻¹²/(4×10⁻⁴) = 360 N'},
    {year:'2020',q:'E_axial vs E_equatorial at same r:',opts:['E_axial = 2E_eq','Equal','E_eq = 2E_axial','Cannot compare'],ans:0,exp:'E_axial = 2kp/r³ = 2×E_equatorial.'},
    {year:'2019',q:'Flux through closed surface enclosing charge q:',opts:['q/ε₀','qε₀','q/2ε₀','2q/ε₀'],ans:0,exp:"Gauss's law: Φ = q/ε₀."},
  ],
  tips: ['E=0 inside conductor: most tested fact.','E_axial = 2×E_equatorial at same distance.'],
},

'Electrostatic Potential and Capacitance': {
  concepts: ['Potential V = W/q₀ = kq/r; scalar quantity; algebraic sum for multiple charges.','E = −dV/dr (gradient); E points from high V to low V.','Equipotential: no work moving charge along it; E perpendicular to equipotentials.','Capacitance C = Q/V; energy stored = ½CV².','Dielectric increases capacitance: C = KCε₀A/d.'],
  formulas: [
    {name:'Electric potential (point charge)',eq:'V = kq/r  |  Unit: Volt (J/C)',note:'Scalar; superposition by algebraic sum'},
    {name:'Relation between E and V',eq:'E = −dV/dr  |  (in 1D) E = −ΔV/Δr',note:'E from high V to low V'},
    {name:'Work done by E field',eq:'W = q(V_A − V_B) = qΔV',note:''},
    {name:'Capacitance',eq:'C = Q/V  |  Unit: Farad (F)',note:''},
    {name:'Parallel plate capacitor',eq:'C₀ = ε₀A/d  |  With dielectric K: C = Kε₀A/d',note:'K = dielectric constant (≥1)'},
    {name:'Energy stored',eq:'U = ½CV² = Q²/2C = QV/2',note:'All three forms equivalent'},
    {name:'Energy density in E field',eq:'u = ½ε₀E²  (J/m³)',note:''},
    {name:'Capacitors in series',eq:'1/C_eff = 1/C₁ + 1/C₂ + …  |  Charge same, voltages add',note:''},
    {name:'Capacitors in parallel',eq:'C_eff = C₁ + C₂ + …  |  Voltage same, charges add',note:''},
    {name:'Conductor slab in capacitor',eq:'C = ε₀A/(d−t)  (t = conductor thickness)',note:'Reduces effective gap'},
    {name:'Dielectric slab (partial)',eq:'C = ε₀A/(d−t+t/K)',note:'t = dielectric thickness'},
    {name:'Potential of charged sphere',eq:'Outside: V = kQ/r  |  Inside/surface: V = kQ/R  (constant inside)',note:''},
  ],
  notes: ['Inside charged conductor: E=0, V = constant = kQ/R.','Work done = 0 along equipotential surface.','Inserting dielectric at const V: Q increases, C increases, U increases.','Inserting dielectric at const Q: V decreases, C increases, U decreases.'],
  pyqs: [
    {year:'2022',q:'Energy in 4μF at 100 V:',opts:['20 mJ','40 mJ','2 mJ','200 mJ'],ans:0,exp:'U = ½CV² = ½×4×10⁻⁶×10000 = 0.02 J = 20 mJ'},
    {year:'2021',q:'2μF and 4μF in series. C_eff:',opts:['4/3 μF','6 μF','1.5 μF','3 μF'],ans:0,exp:'1/C = 1/2+1/4 = 3/4 → C = 4/3 μF'},
    {year:'2020',q:'Potential inside charged spherical conductor:',opts:['Constant = surface V','Zero','Max at centre','Decreases inward'],ans:0,exp:'E=0 inside → no work done → V constant = kQ/R.'},
    {year:'2019',q:'E ∝ ___ and V ∝ ___ for point charge:',opts:['1/r², 1/r','1/r, 1/r²','1/r², 1/r²','1/r, 1/r'],ans:0,exp:'E = kq/r² ∝ 1/r²; V = kq/r ∝ 1/r.'},
  ],
  tips: ['E = −dV/dr: E toward decreasing V.','Series: 1/C; Parallel: add C directly.'],
},

'Current Electricity': {
  concepts: ["Ohm's law: V = IR; valid for metallic conductors at constant T.",'Resistivity ρ = RA/L; increases with T for metals; decreases for semiconductors.','Kirchhoff: KCL (currents at junction) and KVL (voltages in loop).','Wheatstone bridge: balanced when P/Q = R/S.','Potentiometer: measures EMF/resistance without drawing current.'],
  formulas: [
    {name:"Ohm's law",eq:'V = IR  |  R = ρL/A',note:'ρ = resistivity (Ω·m)'},
    {name:'Drift velocity',eq:'v_d = I/(nAe)  |  v_d = eEτ/m',note:'τ = relaxation time; n = free electron density'},
    {name:'Temperature dependence of R',eq:'R_T = R₀(1 + αΔT)',note:'α > 0 metals; α < 0 semiconductors/NTC'},
    {name:'Resistors in series',eq:'R_eff = R₁+R₂+…  |  Same current; V adds',note:''},
    {name:'Resistors in parallel',eq:'1/R_eff = 1/R₁+1/R₂+…  |  Two: R₁R₂/(R₁+R₂)',note:'Same V; currents add'},
    {name:'Power dissipation',eq:'P = VI = I²R = V²/R',note:'All three forms; unit: Watt'},
    {name:'EMF and internal resistance',eq:'V = ε − Ir  (discharging)  |  V = ε + Ir  (charging)',note:'ε = EMF; r = internal resistance'},
    {name:'Cells in series',eq:'ε_eff = Σεᵢ  |  r_eff = Σrᵢ',note:''},
    {name:'Identical cells in parallel',eq:'ε_eff = ε  |  r_eff = r/n',note:'n cells'},
    {name:'Wheatstone bridge (balanced)',eq:'P/Q = R/S  →  PS = QR',note:'No current through galvanometer'},
    {name:'Meter bridge',eq:'R/S = l/(100−l)',note:'l = balancing length from left'},
    {name:'Potentiometer: EMF ratio',eq:'ε₁/ε₂ = l₁/l₂',note:''},
    {name:'Max power transfer',eq:'P_max when R_ext = r  (internal resistance)',note:'η_max = 50%'},
  ],
  notes: ['Resistivity: metals ~10⁻⁸ Ω·m; semiconductors 10⁻⁵–10⁶; insulators >10⁸ Ω·m.','Joule heating: H = I²Rt.','Potentiometer advantage over voltmeter: draws no current (infinite resistance ideally).','Kirchhoff KCL: conservation of charge; KVL: conservation of energy.'],
  pyqs: [
    {year:'2022',q:'Wheatstone: P=2Ω, Q=3Ω, R=4Ω. S=?',opts:['6 Ω','8 Ω','1.5 Ω','12 Ω'],ans:0,exp:'S = QR/P = 3×4/2 = 6 Ω'},
    {year:'2021',q:'Three 6Ω in parallel. R_eff:',opts:['2 Ω','18 Ω','3 Ω','6 Ω'],ans:0,exp:'1/R = 3/6 → R = 2 Ω'},
    {year:'2020',q:'Terminal voltage < EMF when cell is:',opts:['Discharging','Charging','Open circuit','None'],ans:0,exp:'V = ε−Ir; Ir drop reduces terminal V during discharge.'},
    {year:'2019',q:'Drift velocity ∝',opts:['E field','E²','1/E','Independent of E'],ans:0,exp:'v_d = eEτ/m → v_d ∝ E.'},
  ],
  tips: ['P = I²R = V²/R = VI — all three.','Balanced Wheatstone: PS = QR.'],
},

'Moving Charges and Magnetism': {
  concepts: ['Lorentz force: F = q(v×B); perpendicular to both v and B; does NO work.','Circular motion in B: r = mv/qB; T = 2πm/qB (independent of v).','Current in magnetic field: F = BIL sinθ.','Biot-Savart and Ampere\'s law for calculating B.','Galvanometer converted to ammeter (shunt) or voltmeter (series R).'],
  formulas: [
    {name:'Lorentz force',eq:'F = qvB sinθ  |  F = q(v⃗ × B⃗)',note:'Maximum when v⊥B; zero when v∥B'},
    {name:'Radius of circular orbit in B',eq:'r = mv/(qB)',note:'Cyclotron radius; p = qBr → momentum'},
    {name:'Time period in B',eq:'T = 2πm/(qB)  |  f = qB/(2πm)',note:'Independent of velocity and radius!'},
    {name:'Force on current-carrying wire',eq:'F = BIL sinθ',note:'θ between current direction and B'},
    {name:'Force between parallel wires',eq:'F/L = μ₀I₁I₂/(2πd)',note:'Parallel currents: attractive; antiparallel: repulsive'},
    {name:'Biot-Savart law',eq:'dB = (μ₀/4π) I dl sinθ / r²',note:'μ₀ = 4π×10⁻⁷ T m A⁻¹'},
    {name:'B at centre of circular loop',eq:'B = μ₀I/(2R)',note:''},
    {name:"Ampere's law",eq:'∮B⃗·dl⃗ = μ₀I_enc',note:'Choose Amperian loop matching symmetry'},
    {name:'B inside solenoid',eq:'B = μ₀nI  (n = N/L)',note:'Uniform inside; zero outside (ideal)'},
    {name:'B inside toroid',eq:'B = μ₀nI  (inside core)  |  B = 0 outside',note:'n = N/2πr'},
    {name:'Magnetic moment of coil',eq:'m = NIA',note:'Torque: τ = mB sinθ = NIAB sinθ'},
    {name:'Galvanometer → Ammeter',eq:'Shunt S = GI_g/(I−I_g)',note:'Low resistance S in parallel'},
    {name:'Galvanometer → Voltmeter',eq:'R = V/I_g − G',note:'High resistance R in series'},
  ],
  notes: ['Magnetic force F⊥v: no work done, speed constant, only direction changes.','Cyclotron: uses constant T (independent of v) to accelerate particles.','Ammeter: low resistance (shunt); Voltmeter: high resistance (series).','Hall effect: detects type of majority carrier in semiconductor.'],
  pyqs: [
    {year:'2022',q:'Radius of charged particle in B:',opts:['mv/qB','qB/mv','mqB/v','v/qmB'],ans:0,exp:'r = mv/qB from mv²/r = qvB.'},
    {year:'2021',q:'B at centre of circular loop radius R, current I:',opts:['μ₀I/2R','μ₀I/R','2μ₀I/R','μ₀I/4R'],ans:0,exp:'B = μ₀I/2R.'},
    {year:'2020',q:'Work done by magnetic force on moving charge:',opts:['Zero','Positive','Negative','Depends on direction'],ans:0,exp:'F⊥v → W = F·v = 0.'},
    {year:'2019',q:'B inside solenoid (n turns/m, current I):',opts:['μ₀nI','μ₀nI/2','2μ₀nI','μ₀I/n'],ans:0,exp:'B = μ₀nI by Ampere\'s law.'},
  ],
  tips: ['Cyclotron T = 2πm/qB: independent of velocity.','Ammeter: shunt parallel; Voltmeter: resistor series.'],
},

'Magnetism and Matter': {
  concepts: ['Magnetic monopoles do not exist; poles always in pairs.','Diamagnetic (χ<0): weakly repelled; μᵣ<1. Paramagnetic (χ>0): weakly attracted; μᵣ>1. Ferromagnetic (χ>>1): strongly attracted.','Curie temperature: above which ferromagnetic becomes paramagnetic.','Hysteresis: ferromagnetic shows memory; area = energy loss per cycle.','Earth\'s magnetic field: due to molten iron convection; geographic ≠ magnetic poles.'],
  formulas: [
    {name:'Magnetic moment of bar magnet',eq:'M = m × 2l  (m=pole strength; 2l=magnetic length)',note:''},
    {name:'B on axial line',eq:'B_axial = (μ₀/4π)(2M/d³)  (d >> l)',note:'Along M direction'},
    {name:'B on equatorial line',eq:'B_eq = (μ₀/4π)(M/d³)',note:'Opposite to M'},
    {name:'Torque on dipole in B',eq:'τ = MB sinθ',note:''},
    {name:'PE of dipole in B',eq:'U = −MB cosθ',note:'Stable at θ=0; unstable at θ=180°'},
    {name:"Curie's law",eq:'χ = C/T  (C = Curie constant)',note:'Paramagnetic only; susceptibility ∝ 1/T'},
    {name:'Curie-Weiss law',eq:'χ = C/(T−T_C)  (above Curie temp T_C)',note:'For ferromagnetics just above T_C'},
    {name:'Relation B, H, M',eq:'B = μ₀(H + M) = μ₀μᵣH',note:'μᵣ = relative permeability'},
  ],
  notes: ['Angle of dip: 90° at magnetic poles; 0° at magnetic equator.','Angle of declination: angle between geographic and magnetic north.','Hard magnetic materials (AlNiCo): high retentivity + high coercivity → permanent magnets.','Soft magnetic materials (soft iron): low retentivity + high permeability → electromagnets, transformer cores.'],
  pyqs: [
    {year:'2022',q:'Diamagnetic material:',opts:['Bismuth','Aluminium','Iron','Cobalt'],ans:0,exp:'Bi, Cu, H₂O, Au are diamagnetic.'},
    {year:'2021',q:'Curie temperature: transition from',opts:['Ferromagnetic to paramagnetic','Paramagnetic to diamagnetic','Diamagnetic to paramagnetic','Superconducting to normal'],ans:0,exp:'Above Curie T: ferromagnetic → paramagnetic.'},
    {year:'2020',q:'Angle of dip at magnetic equator:',opts:['0°','90°','45°','Variable'],ans:0,exp:'At magnetic equator: B horizontal → dip = 0°.'},
  ],
  tips: ['Dia<Para<Ferro in susceptibility.','Permanent magnet: hard material (high retentivity + coercivity).'],
},

'Electromagnetic Induction': {
  concepts: ["Faraday: induced EMF = −dΦ/dt (rate of change of magnetic flux, Lenz's sign).","Lenz's law: induced current opposes the change causing it (energy conservation).",'Motional EMF: ε = BLv (rod moving in uniform B field).','Self-inductance L: EMF = −L(dI/dt); stores energy ½LI².','Mutual inductance M: EMF in 2 = −M(dI₁/dt).'],
  formulas: [
    {name:'Magnetic flux',eq:'Φ = BA cosθ = B⃗·A⃗  |  Unit: Weber (Wb) = T·m²',note:''},
    {name:"Faraday's law",eq:'ε = −N dΦ/dt  (N = number of turns)',note:'Negative sign enforces Lenz\'s law'},
    {name:'Motional EMF',eq:'ε = BLv',note:'L = length of rod; v = velocity; B perpendicular to both'},
    {name:'Self-inductance EMF',eq:'ε = −L(dI/dt)  |  Unit of L: Henry (H)',note:''},
    {name:'Inductance of solenoid',eq:'L = μ₀N²A/l = μ₀n²Al',note:'n=N/l; A=cross-section; l=length'},
    {name:'Mutual inductance',eq:'ε₂ = −M(dI₁/dt)  |  M = k√(L₁L₂)',note:'k = coupling coefficient (0≤k≤1)'},
    {name:'Energy in inductor',eq:'U = ½LI²',note:'Stored in magnetic field inside inductor'},
    {name:'Eddy currents',eq:'Induced circulating currents in bulk conductor in changing B',note:'Reduced by lamination; used in induction heaters, speedometers'},
    {name:'LC oscillation',eq:'ω₀ = 1/√(LC)  |  T = 2π√(LC)',note:'Energy oscillates between E-field (C) and B-field (L)'},
  ],
  notes: ['Motional EMF: rod as battery; higher potential at end where positive charges accumulate.','Energy in inductor: ½LI² (analogue of ½mv² and ½CV²).','Transformer works only on AC; not DC.','Back EMF in motor: reduces current as speed increases.'],
  pyqs: [
    {year:'2022',q:'Rod L=0.5 m, v=2 m/s, B=0.3 T. Induced EMF:',opts:['0.3 V','0.15 V','0.6 V','0.03 V'],ans:0,exp:'ε = BLv = 0.3×0.5×2 = 0.3 V'},
    {year:'2021',q:'Inductance of solenoid depends on:',opts:['Geometry and N','Current only','Voltage','Frequency'],ans:0,exp:'L = μ₀N²A/l — purely geometric.'},
    {year:'2020',q:'Induced EMF and flux:',opts:['ε = −dΦ/dt','ε = dΦ/dt','ε = Φ/t','ε = Φt'],ans:0,exp:"Faraday's law: ε = −dΦ/dt."},
    {year:'2019',q:'Energy stored in inductor L with current I:',opts:['½LI²','LI²','½LI','LI'],ans:0,exp:'U = ½LI²'},
  ],
  tips: ['ε = BLv most tested Faraday application.','U = ½LI² parallel to ½CV² and ½mv².'],
},

'Alternating Current': {
  concepts: ['AC: V = V₀sinωt; I = I₀sin(ωt−φ). RMS: V_rms = V₀/√2; I_rms = I₀/√2.','Inductor: V leads I by 90°; Capacitor: I leads V by 90°; Resistor: in phase.','Impedance Z = V₀/I₀; series RLC: Z = √(R² + (X_L−X_C)²).','Resonance: X_L = X_C; Z = R (min); I = max; power factor = 1.','Transformer: V₁/V₂ = N₁/N₂; I₁/I₂ = N₂/N₁ (ideal).'],
  formulas: [
    {name:'Inductive reactance',eq:'X_L = ωL = 2πfL  |  Increases with frequency',note:'V leads I by 90°'},
    {name:'Capacitive reactance',eq:'X_C = 1/(ωC) = 1/(2πfC)  |  Decreases with frequency',note:'I leads V by 90°'},
    {name:'Impedance of RLC series',eq:'Z = √(R² + (X_L−X_C)²)',note:''},
    {name:'Phase angle',eq:'tan φ = (X_L−X_C)/R',note:'φ>0: inductive; φ<0: capacitive; φ=0: resonance'},
    {name:'Resonant frequency',eq:'ω₀ = 1/√(LC)  |  f₀ = 1/(2π√(LC))',note:'At resonance: Z_min = R; I_max = V/R'},
    {name:'Power in AC',eq:'P = V_rms·I_rms·cosφ = I²_rms·R',note:'cosφ = power factor; pure L or C: P = 0'},
    {name:'Transformer',eq:'V₁/V₂ = N₁/N₂  |  I₁N₁ = I₂N₂  |  V₁I₁ = V₂I₂  (ideal)',note:'Step-up: N₂>N₁; step-down: N₂<N₁'},
    {name:'Quality factor Q',eq:'Q = ω₀L/R = 1/(Rω₀C) = (1/R)√(L/C)',note:'Higher Q: sharper resonance; more selective'},
    {name:'RMS and peak relation',eq:'V_rms = V₀/√2  |  I_rms = I₀/√2  |  P_peak = 2P_avg',note:''},
  ],
  notes: ['ELI: Inductor (L) — E leads I. ICE: Capacitor (C) — I leads E.','At resonance: X_L = X_C; power factor = 1 (purely resistive).','Wattless current: in pure L or C; current flows but no power consumed.','AC power: P = ½V₀I₀cosφ = V_rms·I_rms·cosφ.'],
  pyqs: [
    {year:'2022',q:'LCR series at resonance, impedance:',opts:['R','√(R²+(X_L-X_C)²)','X_L only','X_C'],ans:0,exp:'At resonance X_L=X_C → Z=R.'},
    {year:'2021',q:'N₁=100, N₂=1000, V₁=220 V. V₂:',opts:['2200 V','22 V','220 V','110 V'],ans:0,exp:'V₂ = V₁×N₂/N₁ = 220×10 = 2200 V'},
    {year:'2020',q:'V_rms for V₀=220 V:',opts:['155.6 V','220 V','311 V','110 V'],ans:0,exp:'V_rms = 220/√2 ≈ 155.6 V'},
    {year:'2019',q:'Power in pure inductor:',opts:['Zero','Maximum','I²X_L','V_rms·I_rms'],ans:0,exp:'Pure L: φ=90°; P=VIcos90°=0.'},
  ],
  tips: ['ELI the ICE man: inductor V leads; capacitor I leads.','Resonance: Z=R (minimum); I maximum; power factor=1.'],
},

'Electromagnetic Waves': {
  concepts: ['EM waves: oscillating E and B fields perpendicular to each other and to propagation direction.','Speed c = 1/√(μ₀ε₀) = 3×10⁸ m/s in vacuum — same for all EM waves.','EM spectrum (increasing λ): γ → X-ray → UV → visible → IR → microwave → radio.','Transverse in nature; no medium required; carry energy and momentum.','Intensity I = ½ε₀cE₀² = ½cB₀²/μ₀.'],
  formulas: [
    {name:'Speed of EM wave',eq:'c = 1/√(μ₀ε₀) = E₀/B₀ = 3×10⁸ m/s',note:''},
    {name:'Speed in medium',eq:'v = c/n  (n = refractive index)',note:''},
    {name:'Intensity',eq:'I = ½cε₀E₀² = cB₀²/(2μ₀)',note:'Average intensity of EM wave'},
    {name:'Radiation pressure',eq:'P = I/c  (absorbed)  |  P = 2I/c  (reflected)',note:''},
    {name:'Photon momentum',eq:'p = E/c = hf/c = h/λ',note:''},
    {name:'Wavelength ranges',eq:'γ: <0.01 nm | X-ray: 0.01–10 nm | UV: 10–400 nm | Visible: 400–700 nm | IR: 700nm–1mm | MW: 1mm–0.1m | Radio: >0.1m',note:''},
  ],
  notes: ['Visible: VIBGYOR; violet ~400 nm, red ~700 nm.','X-rays: inner shell electron transitions; γ-rays: nuclear.','Microwave: 2.45 GHz for water; used in radar.','IR: thermal radiation; night vision.','UV: ozone layer absorbs; vitamin D synthesis.'],
  pyqs: [
    {year:'2022',q:'EM wave transverse nature proved by:',opts:['Polarisation','Diffraction','Interference','Refraction'],ans:0,exp:'Only transverse waves can be polarised.'},
    {year:'2021',q:'Speed of EM wave in vacuum:',opts:['3×10⁸ m/s','Depends on frequency','c/n','3×10⁶ m/s'],ans:0,exp:'All EM waves: c = 3×10⁸ m/s in vacuum.'},
    {year:'2020',q:'Visible light wavelength range:',opts:['400–700 nm','100–400 nm','700–1000 nm','1–100 nm'],ans:0,exp:'Visible: 400 nm (violet) to 700 nm (red).'},
  ],
  tips: ['EM spectrum order: G-X-U-V-I-M-R (decreasing frequency).','All EM waves: same speed in vacuum.'],
},

'Ray Optics and Optical Instruments': {
  concepts: ['Reflection: i = r; snell\'s law n₁sinθ₁ = n₂sinθ₂.','TIR: light goes denser→rarer at angle > critical angle C; sinC = n₂/n₁.','Mirror formula: 1/f = 1/v + 1/u; Lens formula: 1/f = 1/v − 1/u.','Power of lens P = 1/f(m); P₁+P₂ for combination in contact.','Telescope, microscope: products of magnifications of objective and eyepiece.'],
  formulas: [
    {name:'Refractive index',eq:'n = c/v = sin i/sin r = real depth/apparent depth',note:'n > 1 for all media; light slows in denser medium'},
    {name:'Critical angle',eq:'sin C = n₂/n₁ = 1/n  (n₂ = air = 1)',note:'TIR when angle of incidence > C'},
    {name:'Mirror formula',eq:'1/f = 1/v + 1/u  |  f = R/2',note:'Sign convention: incident ray side negative; apply carefully'},
    {name:'Mirror magnification',eq:'m = −v/u  |  m = f/(f−u)',note:'m negative: inverted; |m|>1: magnified'},
    {name:'Lens formula',eq:'1/f = 1/v − 1/u',note:''},
    {name:"Lens maker's equation",eq:'1/f = (n−1)[1/R₁ − 1/R₂]',note:'n = refractive index of lens'},
    {name:'Power of lens',eq:'P = 1/f(m) = 100/f(cm)  |  Unit: Dioptre (D)',note:'Converging: P>0; Diverging: P<0'},
    {name:'Combination of lenses',eq:'1/f = 1/f₁ + 1/f₂  |  P = P₁ + P₂',note:'For lenses in contact'},
    {name:'Prism (thin)',eq:'δ = (n−1)A  (for small angle A)',note:'δ = deviation; A = prism angle'},
    {name:'Prism at minimum deviation',eq:'n = sin[(A+D_m)/2] / sin(A/2)',note:'D_m = minimum deviation'},
    {name:'Simple microscope',eq:'M = 1 + D/f  (near point)  |  M = D/f  (infinity)',note:'D = 25 cm (least distance of distinct vision)'},
    {name:'Compound microscope',eq:'M = (L/f_o)(1 + D/f_e)  or  M = (L/f_o)(D/f_e)',note:'L = tube length'},
    {name:'Telescope (astronomical)',eq:'M = f_o/f_e  (image at infinity)',note:'f_o >> f_e for high magnification'},
  ],
  notes: ['Concave mirror: real, inverted (usually); convex: virtual, erect, diminished always.','Convex lens: converging; concave lens: diverging.','TIR applications: optical fibre, diamond sparkle, mirage.','For myopia (near-sight): concave lens. Hypermetropia: convex lens.'],
  pyqs: [
    {year:'2022',q:'Critical angle for glass n=1.5:',opts:['41.8°','30°','45°','60°'],ans:0,exp:'sinC = 1/1.5 = 2/3 → C ≈ 41.8°'},
    {year:'2021',q:'f₁=20 cm, f₂=30 cm in contact. f_eff:',opts:['12 cm','50 cm','10 cm','600 cm'],ans:0,exp:'1/f = 1/20+1/30 = 5/60 → f = 12 cm'},
    {year:'2020',q:'Telescope: f_o=100 cm, f_e=5 cm. M=',opts:['20','5','500','0.05'],ans:0,exp:'M = f_o/f_e = 100/5 = 20'},
    {year:'2019',q:'Power of lens with f=25 cm:',opts:['4 D','0.04 D','40 D','0.4 D'],ans:0,exp:'P = 1/0.25 = 4 D'},
  ],
  tips: ['Mirror: 1/v+1/u=1/f; Lens: 1/v−1/u=1/f — DIFFERENT signs!','TIR: denser to rarer, angle > critical angle.'],
},

'Wave Optics': {
  concepts: ['Huygen\'s principle: every wavefront point is a source of secondary spherical wavelets.','Young\'s double slit: coherent sources produce interference pattern.','Constructive: path diff = nλ; destructive: (2n−1)λ/2.','Diffraction: bending around obstacles; significant when λ ~ slit size.','Polarisation: only transverse waves; Malus\'s law I = I₀cos²θ.'],
  formulas: [
    {name:'Fringe width (YDSE)',eq:'β = λD/d',note:'λ=wavelength; D=screen distance; d=slit separation'},
    {name:'Position of bright fringes',eq:'y_n = nλD/d  (n = 0, ±1, ±2…)',note:''},
    {name:'Position of dark fringes',eq:'y_n = (2n−1)λD/(2d)',note:''},
    {name:'Path difference',eq:'Δ = d sinθ ≈ dy/D  (for small θ)',note:''},
    {name:'Coherence',eq:'Sources must have: same frequency + constant phase difference',note:'Laser: highly coherent; ordinary light: low coherence'},
    {name:'Single slit: first minima',eq:'a sinθ = λ  →  sinθ = λ/a',note:'a = slit width; central max width = 2λD/a'},
    {name:"Rayleigh's criterion",eq:'θ_min = 1.22λ/D  (D = aperture/lens diameter)',note:'Resolving power: smaller θ_min = better resolution'},
    {name:"Malus's law",eq:'I = I₀ cos²θ',note:'θ = angle between polarisation directions; I₀ = incident polarised intensity'},
    {name:'Brewster\'s law',eq:'tan θ_B = n  (θ_B = Brewster\'s angle)',note:'At θ_B: reflected ray fully polarised'},
  ],
  notes: ['Coherent: same frequency + definite phase difference (not necessarily same phase).','Monochromatic + coherent → stable interference.','Central fringe: white (for white light) in YDSE.','Polaroid transmits only one plane of vibration.','Diffraction: single slit; interference: double slit (both use same path diff formula).'],
  pyqs: [
    {year:'2022',q:'YDSE: D doubled. New fringe width:',opts:['2β','β/2','4β','β'],ans:0,exp:'β = λD/d; D doubles → β doubles.'},
    {year:'2021',q:"Malus's law: θ=60°. I/I₀=",opts:['1/4','1/2','3/4','1'],ans:0,exp:'I = I₀cos²60° = I₀×(0.5)² = I₀/4'},
    {year:'2020',q:'Polarisation is NOT shown by:',opts:['Sound','Light','X-rays','Microwaves'],ans:0,exp:'Sound is longitudinal — cannot be polarised.'},
  ],
  tips: ['β = λD/d: proportional to D, λ; inversely to d.','Malus: I = I₀cos²θ.'],
},

'Dual Nature of Radiation and Matter': {
  concepts: ['Photoelectric: E=hf must exceed work function φ for emission; KE_max = hf−φ.','KE_max depends on FREQUENCY (not intensity); saturation current depends on INTENSITY.','No photoelectric effect if f < threshold f₀ = φ/h, regardless of intensity.','de Broglie: matter has wave nature; λ = h/mv = h/p.','Davisson-Germer experiment: confirmed wave nature of electrons.'],
  formulas: [
    {name:'Photon energy',eq:'E = hf = hc/λ',note:'h = 6.626×10⁻³⁴ J·s; c = 3×10⁸ m/s'},
    {name:'Photon momentum',eq:'p = h/λ = E/c',note:''},
    {name:'Photoelectric effect',eq:'KE_max = hf − φ = eV₀',note:'φ = work function; V₀ = stopping potential'},
    {name:'Work function and threshold',eq:'φ = hf₀ = hc/λ₀',note:'f₀ = threshold frequency; λ₀ = threshold wavelength'},
    {name:'Stopping potential',eq:'V₀ = (hf − φ)/e  |  V₀ proportional to f (not intensity)',note:''},
    {name:'de Broglie wavelength',eq:'λ = h/mv = h/p',note:''},
    {name:'λ for accelerated electron',eq:'λ = h/√(2meV)  |  λ(Å) = 12.27/√V  (V in volts)',note:'V = accelerating voltage'},
    {name:'λ at temperature T',eq:'λ = h/√(3mkT)',note:'Thermal de Broglie wavelength'},
  ],
  notes: ['Photoelectric: 3 key observations — (1) instantaneous emission, (2) KE_max∝f not I, (3) threshold frequency.','Intensity↑ → more photons → more electrons but same KE_max.','Heavier particles: shorter de Broglie wavelength at same speed.','Wave-particle duality: Compton effect (particle nature of light); YDSE (wave nature); TEM electron diffraction (wave nature of matter).'],
  pyqs: [
    {year:'2022',q:'Stopping potential:',opts:['(hf−φ)/e','hf/e','φ/e','h/ef'],ans:0,exp:'eV₀ = hf−φ → V₀ = (hf−φ)/e'},
    {year:'2021',q:'de Broglie λ ∝',opts:['1/mv','mv','m/v','v/m'],ans:0,exp:'λ = h/mv → λ ∝ 1/momentum.'},
    {year:'2020',q:'Increasing light intensity increases:',opts:['Saturation current','KE of electrons','Stopping potential','Threshold frequency'],ans:0,exp:'More photons → more electrons → more photocurrent. KE depends on f only.'},
    {year:'2019',q:'If f < f₀:',opts:['No emission at any intensity','Emission with high intensity','Delayed emission','Slow emission'],ans:0,exp:'Below threshold: NO emission regardless of intensity — quantum condition.'},
  ],
  tips: ['KE_max depends on f; saturation current depends on intensity.','de Broglie: heavier/faster → shorter wavelength.'],
},

'Atoms': {
  concepts: ["Rutherford: nuclear model — nucleus contains almost all mass; electrons orbit outside.","Bohr's model (H only): quantised orbits; Eₙ = −13.6/n² eV; rₙ = 0.529n² Å.",'Spectral series from electron transitions between energy levels.','Lyman: UV (n→1); Balmer: visible (n→2); Paschen: IR (n→3); Brackett (n→4); Pfund (n→5).','Ionisation energy of H = 13.6 eV.'],
  formulas: [
    {name:'Bohr radius (H)',eq:'rₙ = n²a₀ = n² × 0.529 Å  |  a₀ = 0.529 Å',note:'For H-like: rₙ = n²a₀/Z'},
    {name:'Energy (H)',eq:'Eₙ = −13.6/n² eV = −13.6 Z²/n² eV  (H-like)',note:'Ground state E₁ = −13.6 eV; IE = 13.6 eV'},
    {name:'Angular momentum (Bohr)',eq:'L = nh/2π = nħ  (quantised)',note:'n = 1,2,3…'},
    {name:'Orbital velocity',eq:'vₙ = v₁/n  |  v₁ = 2.18×10⁶ m/s',note:'v₁ = speed in first Bohr orbit of H'},
    {name:'Photon for transition',eq:'hf = E_upper − E_lower = 13.6(1/n₁² − 1/n₂²) eV',note:'n₂ > n₁'},
    {name:'Rydberg formula',eq:'1/λ = R_H Z²(1/n₁² − 1/n₂²)',note:'R_H = 1.097×10⁷ m⁻¹; n₂ > n₁'},
    {name:'Ionisation energy',eq:'IE = 13.6 Z² eV  (from n=1 to n=∞)',note:'He⁺: 54.4 eV; Li²⁺: 122.4 eV'},
    {name:'Number of spectral lines',eq:'N = n(n−1)/2  (transitions from nth level to all lower)',note:''},
  ],
  notes: ['Balmer: visible (656 nm red, 486 nm blue-green, 434 nm violet, 410 nm violet).','Bohr model: only for H and H-like ions (one electron).','Rutherford: most α-particles straight through → atom mostly empty.','At large n: energy levels become closer (approaching classical limit).'],
  pyqs: [
    {year:'2022',q:'Energy in 3rd orbit of H:',opts:['−1.51 eV','−3.4 eV','−0.85 eV','−13.6 eV'],ans:0,exp:'E₃ = −13.6/9 = −1.51 eV'},
    {year:'2021',q:'Ratio r₂:r₁ for H:',opts:['4:1','2:1','1:4','1:2'],ans:0,exp:'r ∝ n²; r₂/r₁ = 4'},
    {year:'2020',q:'Balmer series ends at:',opts:['n=2','n=1','n=3','n=4'],ans:0,exp:'Balmer: all transitions to n=2.'},
    {year:'2019',q:'IE of He⁺ (Z=2):',opts:['54.4 eV','13.6 eV','27.2 eV','6.8 eV'],ans:0,exp:'IE = 13.6Z² = 13.6×4 = 54.4 eV'},
  ],
  tips: ['Eₙ = −13.6/n²: most tested formula.','IE scales with Z² for H-like ions.'],
},

'Nuclei': {
  concepts: ['Nucleus: protons (Z) + neutrons (N); A = Z + N. Nuclear radius: R = R₀A^(1/3).','Mass defect Δm → binding energy BE = Δmc². BE/A peaks at Fe-56 (most stable).','Radioactive decay: α (−4,−2), β⁻ (+1, 0), β⁺ (−1, 0), γ (no change).','Activity A = λN; half-life T₁/₂ = 0.693/λ; mean life τ = 1/λ = 1.44T₁/₂.','Fission (heavy nuclei split) and fusion (light nuclei combine): both release energy.'],
  formulas: [
    {name:'Nuclear radius',eq:'R = R₀A^(1/3)  |  R₀ = 1.2×10⁻¹⁵ m = 1.2 fm',note:'Volume ∝ A → nuclear density constant for all nuclei'},
    {name:'Binding energy',eq:'BE = Δmc²  |  Δm = [Zm_p + Nm_n − M_nucleus]',note:'1 u = 931.5 MeV/c²'},
    {name:'Radioactive decay law',eq:'N(t) = N₀e^(−λt)  |  A(t) = A₀e^(−λt) = λN(t)',note:'λ = decay constant (s⁻¹)'},
    {name:'Half-life',eq:'T₁/₂ = ln2/λ = 0.693/λ',note:''},
    {name:'Mean life',eq:'τ = 1/λ = T₁/₂/0.693 = 1.44T₁/₂',note:'τ > T₁/₂ always'},
    {name:'Activity units',eq:'Becquerel: 1 Bq = 1 decay/s  |  Curie: 1 Ci = 3.7×10¹⁰ Bq',note:''},
    {name:'After n half-lives',eq:'N = N₀(½)ⁿ  |  n = t/T₁/₂',note:'Quickest calculation method'},
    {name:'α decay',eq:'ₙᴬX → ₙ₋₂^(A-4)Y + ₂⁴He',note:'Z−2, A−4'},
    {name:'β⁻ decay',eq:'ₙᴬX → ₙ₊₁ᴬY + e⁻ + ν̄_e',note:'Z+1, A unchanged; neutron → proton'},
    {name:'Q value',eq:'Q = (M_reactants − M_products)c²  |  >0: exothermic',note:''},
  ],
  notes: ['Nuclear density ≈ 2.3×10¹⁷ kg/m³ — same for all nuclei!','BE/A max at Fe-56 (≈8.8 MeV): most stable nucleus.','Fission: A > 56; fusion: A < 20; both release energy.','γ decay: only energy change; Z and A unchanged.'],
  pyqs: [
    {year:'2022',q:'T₁/₂=30 min. After 1.5 h, fraction remaining:',opts:['1/8','1/4','1/16','1/2'],ans:0,exp:'n = 90/30 = 3; fraction = (1/2)³ = 1/8'},
    {year:'2021',q:'Nuclear density is:',opts:['Constant for all nuclei','Increases with A','Decreases with A','Depends on Z'],ans:0,exp:'R ∝ A^(1/3) → V ∝ A → ρ = constant.'},
    {year:'2020',q:'α decay changes:',opts:['Z−2, A−4','Z+2, A−4','Z−1, A unchanged','Z+1, A unchanged'],ans:0,exp:'α = ⁴He: Z loses 2, A loses 4.'},
    {year:'2019',q:'Max BE/A at:',opts:['Fe-56','H-1','U-235','He-4'],ans:0,exp:'Fe-56: BE/A ≈ 8.8 MeV/nucleon — most stable.'},
  ],
  tips: ['N = N₀(1/2)^n: fastest half-life calculation.','Nuclear density = constant — unique and testable fact.'],
},

'Semiconductor Electronics': {
  concepts: ['Semiconductors: Eg ≈ 1 eV; conductivity increases with T (unlike metals).','n-type: pentavalent dopant; electrons majority carriers. p-type: trivalent; holes majority.','p-n junction: depletion layer; forward bias reduces barrier; reverse bias increases.','Transistor (BJT): n-p-n or p-n-p; current amplification β = I_C/I_B.','Logic gates: AND, OR, NOT, NAND (universal), NOR (universal), XOR.'],
  formulas: [
    {name:'Energy gap',eq:'Si: 1.1 eV  |  Ge: 0.7 eV  |  GaAs: 1.4 eV  |  Diamond: 5.4 eV',note:'Conductor: Eg≈0; Insulator: Eg>3 eV'},
    {name:'Mass action law',eq:'np = nᵢ²  (equilibrium)',note:'nᵢ = intrinsic carrier concentration; product constant'},
    {name:'Transistor (BJT)',eq:'I_E = I_B + I_C  |  β = I_C/I_B  |  α = I_C/I_E',note:'α < 1; β typically 20–500'},
    {name:'α and β relation',eq:'β = α/(1−α)  |  α = β/(1+β)',note:''},
    {name:'Voltage gain CE',eq:'A_v = β(R_C/R_in)',note:'CE: 180° phase inversion; common emitter most used'},
    {name:'AND gate',eq:'Y = A·B  (HIGH only if both inputs HIGH)',note:''},
    {name:'OR gate',eq:'Y = A+B  (HIGH if any input HIGH)',note:''},
    {name:'NOT gate',eq:"Y = Ā  (inverts input)",note:''},
    {name:'NAND (universal)',eq:"Y = (A·B)'  =  Ā + B̄",note:"De Morgan's; can make any logic function"},
    {name:'NOR (universal)',eq:"Y = (A+B)'  =  Ā·B̄",note:'Also universal gate'},
    {name:"De Morgan's theorems",eq:"(A·B)' = Ā+B̄  |  (A+B)' = Ā·B̄",note:''},
    {name:'XOR gate',eq:"Y = A⊕B = AB̄ + ĀB  (HIGH when inputs different)",note:''},
  ],
  notes: ['Zener diode: reverse breakdown; voltage regulation.','LED: forward biased; energy gap determines wavelength of emitted light.','Photodiode: reverse biased; current ∝ light intensity.','Solar cell: p-n junction; converts light to electricity; no external bias.','CE configuration: most versatile; gives current, voltage, and power gain.'],
  pyqs: [
    {year:'2022',q:'n-type semiconductor: majority carriers are:',opts:['Electrons','Holes','Both','Protons'],ans:0,exp:'n-type: pentavalent dopant provides extra electrons.'},
    {year:'2021',q:'I_C=5 mA, I_B=50 μA. β=',opts:['100','10','1000','0.01'],ans:0,exp:'β = 5×10⁻³ / 50×10⁻⁶ = 100'},
    {year:'2020',q:'Universal gate:',opts:['NAND','AND','OR','NOT'],ans:0,exp:'NAND and NOR are universal gates.'},
    {year:'2019',q:'Zener diode used for:',opts:['Voltage regulation','Amplification','Rectification','Oscillation'],ans:0,exp:'Zener works in breakdown region for voltage regulation.'},
  ],
  tips: ['β = I_C/I_B: current gain CE.','NAND and NOR: both universal.','n-type: electrons; p-type: holes.'],
},

// === Communication Systems — Physics Class 12 ===
'Communication Systems': {
  concepts: ['Communication: sender → channel → receiver. Three types: analog, digital, optical.','Modulation: superimposing information on carrier wave; AM, FM, PM.','AM: amplitude varies; bandwidth = 2f_m. FM: frequency varies; better noise immunity.','Wave propagation: ground wave, sky wave (ionosphere, <30 MHz), space wave (LOS, >30 MHz).','Satellite communication: geostationary (36,000 km, 24 h period).'],
  formulas: [
    {name:'AM modulation index',eq:'m_a = A_m/A_c  (0 ≤ m_a ≤ 1 for no distortion)',note:'A_m = signal amplitude; A_c = carrier amplitude'},
    {name:'AM bandwidth',eq:'BW = 2f_m',note:'f_m = maximum frequency in message signal'},
    {name:'Range of LOS communication',eq:'d = √(2Rh)  (R = 6.4×10⁶ m; h = antenna height)',note:''},
    {name:'Sky wave: critical frequency',eq:'f_c = 9√(N_max)  Hz',note:'N_max = max electron density in ionosphere (m⁻³)'},
    {name:'Nyquist theorem',eq:'Sampling rate ≥ 2f_max  (for faithful reproduction)',note:''},
    {name:'S/N ratio (dB)',eq:'SNR = 10 log₁₀(Signal power/Noise power)',note:'Higher = better quality'},
  ],
  notes: ['AM: simpler, more noise, bandwidth 2f_m; used for AM radio.','FM: complex, less noise, wider bandwidth; used for FM radio, TV audio.','Ground wave: follows Earth curvature; AM radio (500 kHz–1.5 MHz).','Sky wave: reflects off ionosphere (80–400 km); medium waves.','Space wave: TV, microwave relay, satellite; LOS only.'],
  pyqs: [
    {year:'2022',q:'AM: modulation index must be:',opts:['≤1','> 1','= 2','Any'],ans:0,exp:'m_a > 1 → overmodulation → distortion.'},
    {year:'2021',q:'FM better than AM because:',opts:['Better noise immunity','Smaller bandwidth','Lower frequency','Simpler'],ans:0,exp:'Noise affects amplitude → AM affected more. FM: noise doesn\'t change frequency.'},
    {year:'2020',q:'Range of antenna height h:',opts:['√(2Rh)','2Rh','h/R','Rh'],ans:0,exp:'d = √(2Rh) for LOS communication.'},
  ],
  tips: ['AM BW = 2f_m.','TV and microwave: space wave (LOS); AM radio: sky/ground wave.'],
},


// ═══════════════════════════════════════════
// CHEMISTRY — CLASS 11 (13 chapters)
// ═══════════════════════════════════════════

'Some Basic Concepts of Chemistry': {
  concepts: ['Mole: 6.022×10²³ particles (Avogadro\'s number N_A); 1 mol of any gas at STP = 22.4 L.','Molar mass: mass of 1 mole in grams = numerical value of molecular weight.','Limiting reagent: completely consumed first; determines amount of product.','Stoichiometry: mole ratios from balanced equation determine reactant/product quantities.','Law of conservation of mass, definite proportions, multiple proportions, combining volumes.'],
  formulas: [
    {name:'Number of moles',eq:'n = mass(g) / molar mass(g/mol)',note:''},
    {name:'Number of particles',eq:'N = n × 6.022×10²³',note:''},
    {name:'Molarity',eq:'M = n(solute) / V(solution in L)  =  w×1000 / (M_r × V_mL)',note:''},
    {name:'Molality',eq:'m = n(solute) / mass(solvent in kg)',note:'Temperature independent'},
    {name:'Mole fraction',eq:'χ_A = n_A/(n_A+n_B)  |  χ_A + χ_B = 1',note:''},
    {name:'Percentage composition',eq:'% element = (n × at. mass / molar mass) × 100',note:''},
    {name:'Normality',eq:'N = molarity × n-factor  |  N₁V₁ = N₂V₂',note:''},
    {name:'ppm',eq:'ppm = (mass of solute/mass of solution) × 10⁶',note:'Parts per million'},
    {name:'STP molar volume',eq:'22.4 L/mol (at 0°C, 1 atm)  |  22.7 L/mol (IUPAC: 0°C, 1 bar)',note:''},
  ],
  notes: ['Law of conservation of mass: Lavoisier (1789).','Law of definite proportions: Proust.','Gay-Lussac: volumes of gases in reaction are in simple ratio.','Avogadro: equal volumes at same T,P have equal molecules.','Atomicity: no. atoms per molecule (O₂=2; O₃=3; S₈=8).'],
  pyqs: [
    {year:'2022',q:'Moles in 44 g CO₂:',opts:['1 mol','0.5 mol','2 mol','44 mol'],ans:0,exp:'n = 44/44 = 1 mol'},
    {year:'2021',q:'Molarity: 40 g NaOH in 1 L:',opts:['1 M','40 M','0.1 M','4 M'],ans:0,exp:'M = 40/40/1 = 1 M'},
    {year:'2020',q:'Molecules in 0.5 mol H₂O:',opts:['3.011×10²³','6.022×10²³','1.204×10²⁴','9.0'],ans:0,exp:'0.5 × 6.022×10²³ = 3.011×10²³'},
    {year:'2019',q:'Empirical formula: C 40%, H 6.7%, O 53.3%:',opts:['CH₂O','C₂H₄O','CHO','CH₃O'],ans:0,exp:'C:H:O = 40/12:6.7/1:53.3/16 = 3.33:6.7:3.33 = 1:2:1 → CH₂O'},
  ],
  tips: ['n = mass/molar mass: basis of all stoichiometry.','Molality independent of T; molarity is not.'],
},

'Structure of Atom': {
  concepts: ['Bohr orbits: Eₙ = −13.6/n² eV; rₙ = 0.529n²/Z Å; valid for H-like only.','Quantum numbers: n (shell), l (0 to n−1), m_l (−l to +l), m_s (±½).','Aufbau: fill increasing (n+l); Pauli: no identical 4 QNs; Hund: max spin multiplicity.','Wave nature: ψ = wave function; ψ² = probability density; nodes = zero probability.','Heisenberg uncertainty: Δx·Δp ≥ h/4π.'],
  formulas: [
    {name:'Bohr energy',eq:'Eₙ = −13.6Z²/n² eV  =  −2.18×10⁻¹⁸Z²/n² J',note:''},
    {name:'Bohr radius',eq:'rₙ = 0.529n²/Z Å',note:''},
    {name:'Orbital angular momentum',eq:'L = √[l(l+1)]·ħ = √[l(l+1)]·h/2π',note:'l = azimuthal QN'},
    {name:'Spin angular momentum',eq:'S = √[s(s+1)]·ħ = (√3/2)ħ  (single electron)',note:'s = 1/2'},
    {name:'Heisenberg uncertainty',eq:'Δx·Δp ≥ h/4π  |  ΔE·Δt ≥ h/4π',note:''},
    {name:'Radial nodes',eq:'= n − l − 1',note:''},
    {name:'Angular nodes',eq:'= l',note:''},
    {name:'Total nodes',eq:'= n − 1',note:'Radial + angular'},
    {name:'Max electrons per shell',eq:'2n²',note:'n=1:2; n=2:8; n=3:18; n=4:32'},
    {name:'Number of orbitals in shell',eq:'n²',note:''},
    {name:'Spectral series',eq:'Lyman:n→1(UV) | Balmer:n→2(vis) | Paschen:n→3(IR) | Brackett:n→4 | Pfund:n→5',note:''},
  ],
  notes: ['Filling order (n+l rule): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p…','Exceptions: Cr=[Ar]3d⁵4s¹; Cu=[Ar]3d¹⁰4s¹ (half-filled/full d stable).','s: spherical; p: dumbbell (3 orientations); d: cloverleaf (5 orbitals).','Paramagnetic: unpaired electrons; Diamagnetic: all paired.'],
  pyqs: [
    {year:'2022',q:'Radial nodes in 3p:',opts:['1','2','0','3'],ans:0,exp:'3p: n=3, l=1; radial = n−l−1 = 1'},
    {year:'2021',q:'Max electrons in 4th shell:',opts:['32','18','8','2'],ans:0,exp:'2n² = 2×16 = 32'},
    {year:'2020',q:'Electronic config of Cr (Z=24):',opts:['[Ar]3d⁵4s¹','[Ar]3d⁴4s²','[Ar]3d⁶','[Ar]3d³4s²4p¹'],ans:0,exp:'Cr: half-filled d⁵ stability → [Ar]3d⁵4s¹'},
    {year:'2019',q:'Angular momentum of e⁻ in 3rd Bohr orbit of H:',opts:['3h/2π','h/2π','2h/2π','6h/2π'],ans:0,exp:'L = nh/2π = 3h/2π'},
  ],
  tips: ['Cr and Cu are must-know exceptions.','Nodes: total=n−1; radial=n−l−1; angular=l.'],
},

'Classification of Elements and Periodicity': {
  concepts: ['Modern periodic law: properties are periodic functions of atomic number Z.','Periods: 7; Groups: 18. s-block: Gr 1,2; p-block: Gr 13–18; d-block: Gr 3–12; f-block: lanthanoids/actinoids.','Atomic radius: decreases across period (↑Z, ↑nuclear pull); increases down group (↑n).','Ionisation energy: increases across period; decreases down group. 2nd IE > 1st IE always.','Electronegativity (Pauling): F highest (4.0); increases across period; decreases down group.'],
  formulas: [
    {name:'Atomic radius trend',eq:'Across period: decreases (↑Zeff) | Down group: increases (new shell)',note:''},
    {name:'Ionisation energy trend',eq:'IE: increases across period | Decreases down group | 1st IE exceptions: Be>B, N>O',note:''},
    {name:'Electron gain enthalpy',eq:'More negative across period (F exception: Cl most negative)',note:'Cl more negative than F due to small size of F'},
    {name:'Electronegativity',eq:'F (4.0) > O (3.5) > N,Cl (3.0) > C,S (2.5) > H (2.1)',note:'Pauling scale; F = most electronegative'},
    {name:'Ionic radius',eq:'Cation < parent atom | Anion > parent atom | Isoelectronic: higher Z → smaller radius',note:''},
  ],
  notes: ['Noble gases: Group 18; zero electron affinity (stable).','Alkali metals (Group 1): lowest IE, most reactive metals.','Halogens (Group 17): highest electron affinity; most reactive non-metals.','Diagonal relationship: Li-Mg, Be-Al, B-Si — similar properties due to similar charge/size ratio.','Lanthanoid contraction: 4f electrons poor shielding → Zeff increases → radius decreases across lanthanoids.'],
  pyqs: [
    {year:'2022',q:'Most electronegative element:',opts:['F','O','Cl','N'],ans:0,exp:'Fluorine: highest electronegativity (4.0 Pauling).'},
    {year:'2021',q:'IE₁: why N > O?',opts:['N has half-filled 2p (extra stability)','O has larger Z','N has more electrons','O is in 2nd period'],ans:0,exp:'N: [He]2s²2p³ (half-filled p — extra stable) → harder to remove e⁻.'},
    {year:'2020',q:'Atomic radius order: Na, Mg, Al, Si:',opts:['Na > Mg > Al > Si','Si > Al > Mg > Na','Al > Na > Si > Mg','Mg > Si > Na > Al'],ans:0,exp:'Across period 3: Z increases → radius decreases → Na > Mg > Al > Si.'},
    {year:'2019',q:'Element with highest 1st IE:',opts:['He','F','N','Ne'],ans:0,exp:'He: noble gas, completely filled; highest IE among all elements.'},
  ],
  tips: ['IE exceptions: Be>B; N>O (half-filled/fully-filled stability).','Electron affinity: Cl more negative than F (size effect).'],
},

'Chemical Bonding and Molecular Structure': {
  concepts: ['Ionic bond: metal + non-metal; electron transfer; lattice energy stabilises.','Covalent bond: electron sharing; VSEPR determines 3D shape.','Bond order: (bonding e⁻ − antibonding e⁻)/2; higher = shorter + stronger bond.','Hybridisation: sp(180°), sp²(120°), sp³(109.5°), sp³d(trigonal bipyramidal), sp³d²(octahedral).','Hydrogen bonding: O-H···O, N-H···N, F-H···F; raises bp of H₂O, HF, NH₃.'],
  formulas: [
    {name:'Bond order (MO)',eq:'BO = (Nb − Na)/2',note:'Nb=bonding electrons; Na=antibonding electrons'},
    {name:'Formal charge',eq:'FC = V − N − B/2',note:'V=valence e⁻; N=non-bonding e⁻; B=bonding e⁻'},
    {name:'Hybridisation number',eq:'H = ½(V + H − C + A)',note:'V=valence e⁻; H=H atoms; C=+charge; A=−charge; 2=sp, 3=sp², 4=sp³'},
    {name:'Dipole moment',eq:'μ = q × d  (unit: Debye; 1D = 3.336×10⁻³⁰ C·m)',note:'Net μ=0 for symmetric molecules (CCl₄, BF₃, CO₂)'},
    {name:'BO values',eq:'N₂=3 | O₂=2 | F₂=1 | NO=2.5 | O₂⁺=2.5 | O₂⁻=1.5',note:''},
  ],
  notes: ['SHAPES: BeCl₂(linear,180°), BF₃(trigonal planar,120°), CH₄(tetrahedral,109.5°), NH₃(pyramidal,107°), H₂O(bent,104.5°), PCl₅(trig.bipyramidal), SF₆(octahedral).','Lone pair repulsion: lp-lp > lp-bp > bp-bp → bond angles decrease with lone pairs.','N₂: paramagnetic? No — BO=3, all e⁻ paired, diamagnetic. O₂: 2 unpaired e⁻ → paramagnetic.','Ice: lower density than water due to open H-bonded lattice structure.'],
  pyqs: [
    {year:'2022',q:'Shape of SF₆:',opts:['Octahedral','Trig.bipyramidal','Tetrahedral','Square planar'],ans:0,exp:'SF₆: 6 bond pairs, 0 lone pairs → octahedral.'},
    {year:'2021',q:'Bond order of N₂:',opts:['3','2','1','2.5'],ans:0,exp:'N₂ MO: BO = (10−4)/2 = 3.'},
    {year:'2020',q:'H₂O bond angle < 109.5° because:',opts:['2 lone pairs on O','Only 2 bond pairs','O electronegative','H-bonding'],ans:0,exp:'2 lone pairs cause greater repulsion → angle = 104.5°.'},
    {year:'2019',q:'Hybridisation of N in NH₃:',opts:['sp³','sp²','sp','sp³d'],ans:0,exp:'NH₃: 3 bonds + 1 lone pair = 4 electron domains → sp³.'},
  ],
  tips: ['BO: N₂=3, O₂=2 — frequently tested.','O₂ is paramagnetic (2 unpaired electrons in π* orbitals).'],
},

'Thermodynamics (Chemistry)': {
  concepts: ['System + surroundings = universe. State functions: U, H, S, G (path-independent).','First law (IUPAC): ΔU = q + w; w = −PₑₓₜΔV (work ON system positive).','Enthalpy H = U + PV; ΔH = ΔU + ΔnₘRT (for reactions with gases).','Spontaneity: ΔG = ΔH − TΔS < 0 at constant T and P.','Hess\'s law: ΔH independent of path (state function).'],
  formulas: [
    {name:'First law (IUPAC)',eq:'ΔU = q + w  |  w = −PΔV  (expansion work by system)',note:'q>0: heat absorbed; w<0: work done by system'},
    {name:'Enthalpy',eq:'ΔH = ΔU + ΔnₘRT  |  Δnₘ = gaseous products − gaseous reactants',note:''},
    {name:'Hess\'s law',eq:'ΔH_rxn = Σ ΔH_f(products) − Σ ΔH_f(reactants)',note:'ΔH_f of elements in standard state = 0'},
    {name:'Bond energy (enthalpy)',eq:'ΔH = Σ(bonds broken) − Σ(bonds formed)',note:'Bonds broken: endothermic(+); formed: exothermic(−)'},
    {name:'Gibbs energy',eq:'ΔG = ΔH − TΔS  |  ΔG° = −RT lnK  |  ΔG = ΔG° + RT lnQ',note:''},
    {name:'Entropy',eq:'ΔS = q_rev/T  (reversible process)',note:'ΔS_universe > 0 for spontaneous (irreversible)'},
    {name:'Spontaneity conditions',eq:'ΔH<0,ΔS>0: always spontaneous | ΔH>0,ΔS<0: never | ΔH<0,ΔS<0: at low T | ΔH>0,ΔS>0: at high T',note:''},
    {name:'Standard entropy change',eq:'ΔS° = ΣS°(products) − ΣS°(reactants)',note:'S° of elements ≠ 0 (unlike ΔH_f)'},
  ],
  notes: ['Exothermic: ΔH<0 (heat released). Endothermic: ΔH>0.','Combustion enthalpy: always negative (exothermic).','Formation enthalpy ΔH_f: forming 1 mol from elements in standard states.','Kirchhoff: ΔH changes with T as ΔCp = Cp(products)−Cp(reactants).'],
  pyqs: [
    {year:'2022',q:'Spontaneous at constant T,P:',opts:['ΔG < 0','ΔH < 0','ΔS < 0','ΔG > 0'],ans:0,exp:'ΔG < 0 at constant T,P is the criterion for spontaneity.'},
    {year:'2021',q:'ΔH = ΔU + ΔnRT. For N₂+3H₂→2NH₃, Δn =',opts:['−2','2','−1','4'],ans:0,exp:'Δn = 2−(1+3) = −2'},
    {year:'2020',q:'ΔH_f° of elements in standard state:',opts:['Zero','Positive','Negative','Variable'],ans:0,exp:'By definition, ΔH_f° = 0 for elements in most stable standard state.'},
    {year:'2019',q:'Spontaneous at ALL temperatures when:',opts:['ΔH<0,ΔS>0','ΔH>0,ΔS>0','ΔH<0,ΔS<0','ΔH>0,ΔS<0'],ans:0,exp:'ΔG=ΔH−TΔS; ΔH<0 and ΔS>0 → ΔG always negative.'},
  ],
  tips: ['ΔG = ΔH−TΔS: key equation.','ΔH<0 and ΔS>0: spontaneous at all T.'],
},

'Equilibrium': {
  concepts: ['Dynamic equilibrium: forward rate = backward rate; concentrations constant but not zero.','Kc = [products]/[reactants] (using equilibrium concentrations); pure solids/liquids excluded.','Le Chatelier: system shifts to oppose disturbance.','pH = −log[H⁺]; pOH = −log[OH⁻]; pH + pOH = 14 (25°C).','Buffer: resists pH change; Henderson-Hasselbalch equation.'],
  formulas: [
    {name:'Kc expression',eq:'aA+bB⇌cC+dD:  Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ',note:'Equilibrium concentrations only; pure solid/liquid: activity=1'},
    {name:'Kp and Kc',eq:'Kp = Kc(RT)^Δn  |  Δn = Σ(gaseous products) − Σ(gaseous reactants)',note:'R=0.0821 L·atm/mol·K'},
    {name:'Reaction quotient Qc',eq:'Same form as Kc but non-equilibrium concentrations',note:'Q<K: forward; Q>K: backward; Q=K: equilibrium'},
    {name:'pH',eq:'pH = −log[H⁺]  |  pOH = −log[OH⁻]  |  pH + pOH = 14',note:'At 25°C; Kw = 10⁻¹⁴'},
    {name:'Weak acid dissociation',eq:'[H⁺] = √(Ka·C)  |  α = √(Ka/C)  |  pH = ½(pKa − logC)',note:'Valid when α<<1'},
    {name:'Buffer (Henderson-Hasselbalch)',eq:'pH = pKa + log([A⁻]/[HA])  |  pOH = pKb + log([BH⁺]/[B])',note:''},
    {name:'Solubility product Ksp',eq:'AxBy ⇌ xAⁿ⁺ + yBᵐ⁻:  Ksp = [A]ˣ[B]ʸ',note:'Precipitation if ionic product > Ksp'},
    {name:'Common ion effect',eq:'Adding common ion ↓ solubility of sparingly soluble salt',note:'Ionic product > Ksp → precipitation'},
  ],
  notes: ['K > 10⁵: essentially complete. K < 10⁻⁵: barely proceeds. 10⁻⁵ < K < 10⁵: significant equilibrium.','T↑ for endothermic reaction → K increases (Le Chatelier).','P↑: shift to fewer moles of gas.','Inert gas at constant V: no effect. At constant P: shifts to more moles of gas side.','Lewis acid: e⁻ pair acceptor; Lewis base: e⁻ pair donor.'],
  pyqs: [
    {year:'2022',q:'pH of 0.01 M HCl:',opts:['2','1','−2','3'],ans:0,exp:'[H⁺]=0.01=10⁻² → pH=2'},
    {year:'2021',q:'N₂+3H₂⇌2NH₃: Δn for Kp=Kc(RT)^Δn:',opts:['−2','2','−1','1'],ans:0,exp:'Δn = 2−(1+3) = −2'},
    {year:'2020',q:'Increasing pressure in N₂+3H₂⇌2NH₃:',opts:['Shifts right','Shifts left','No effect','Increases both rates equally'],ans:0,exp:'P↑ → shift to fewer moles of gas = right (2 < 4).'},
    {year:'2019',q:'Ka=10⁻⁵, C=0.1M. [H⁺]=?',opts:['10⁻³ M','10⁻² M','10⁻⁵ M','10⁻⁴ M'],ans:0,exp:'[H⁺]=√(10⁻⁵×0.1)=√10⁻⁶=10⁻³ M'},
  ],
  tips: ['pH + pOH = 14 at 25°C.','Q<K forward; Q>K backward.'],
},

'Redox Reactions': {
  concepts: ['OIL RIG: Oxidation Is Loss (of electrons); Reduction Is Gain.','Oxidation number (ON): assigned charge; increases = oxidation; decreases = reduction.','Disproportionation: same element oxidised AND reduced in same reaction.','n-factor: moles of e⁻ transferred per mole in redox; = change in ON × no. of atoms.','Standard cell EMF: ΔG° = −nFE°.'],
  formulas: [
    {name:'ON rules (key)',eq:'Free element: 0 | Monatomic ion: = charge | O: −2 (peroxide −1; F₂O: +2) | H: +1 (metal hydride: −1) | F: always −1',note:''},
    {name:'Balancing (acidic medium)',eq:'Balance atoms → balance O with H₂O → balance H with H⁺ → balance charge with e⁻',note:''},
    {name:'Balancing (basic medium)',eq:'Same as acidic, then add OH⁻ to neutralise H⁺',note:''},
    {name:'n-factor',eq:'= change in ON per atom × no. of atoms changing ON per formula unit',note:''},
    {name:'Common ON values',eq:'Cr in Cr₂O₇²⁻: +6 | Mn in MnO₄⁻: +7 | S in SO₄²⁻: +6 | N in NO₃⁻: +5 | Cl in ClO₄⁻: +7',note:''},
  ],
  notes: ['Permanganate (MnO₄⁻): in acidic → Mn²⁺; in neutral/weakly basic → MnO₂; in strongly basic → MnO₄²⁻.','Dichromate (Cr₂O₇²⁻): in acidic → Cr³⁺.','Equivalent weight = M/n-factor.','N₁V₁ = N₂V₂ for redox titrations.'],
  pyqs: [
    {year:'2022',q:'ON of Cr in K₂Cr₂O₇:',opts:['+6','+3','+7','+12'],ans:0,exp:'2K(+1)+2Cr+7O(−2)=0; 2+2Cr−14=0; Cr=+6'},
    {year:'2021',q:'Fe³⁺→Fe²⁺ is:',opts:['Reduction','Oxidation','Disproportionation','Neither'],ans:0,exp:'Fe³⁺ gains e⁻ → Fe²⁺: reduction.'},
    {year:'2020',q:'ON of S in H₂SO₄:',opts:['+6','+4','+2','+8'],ans:0,exp:'2(+1)+S+4(−2)=0 → S=+6'},
  ],
  tips: ['Common ON: Cr₂O₇²⁻=+6; MnO₄⁻=+7; SO₄²⁻=+6.','Disproportionation: H₂O₂→H₂O+O₂; Cl₂+NaOH.'],
},

'Hydrogen': {
  concepts: ['H: lightest; 3 isotopes — ¹H(protium), ²H(deuterium/D), ³H(tritium/T).','Hydrides: ionic (saline: NaH,CaH₂), covalent (CH₄,NH₃,HCl), interstitial (TiH₂).','H₂O: unique properties (high bp, high specific heat, density max at 4°C) due to H-bonding.','H₂O₂: weak acid; oxidising agent (usually) and reducing agent (with strong oxidisers); bleaching.','D₂O (heavy water): moderator in nuclear reactors; slightly different properties to H₂O.'],
  formulas: [
    {name:'H₂O₂ decomposition',eq:'2H₂O₂ →(MnO₂) 2H₂O + O₂',note:'MnO₂ = catalyst'},
    {name:'H₂O₂ strength (volume strength)',eq:'Vol. strength = 11.2 × Molarity',note:'10 vol H₂O₂ = 0.893 M'},
    {name:'H-bond energy',eq:'F−H···F ≈ 40 kJ/mol | O−H···O ≈ 20 kJ/mol | N−H···N ≈ 10 kJ/mol',note:'Stronger than vdW but weaker than covalent'},
    {name:'Water ionisation',eq:'H₂O ⇌ H⁺ + OH⁻  |  Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 25°C',note:''},
    {name:'H₂O₂ structure',eq:'Open-book shape; dihedral angle 111.5° (gas); O−O bond; each O: sp³',note:''},
  ],
  notes: ['H₂O is liquid at RT due to H-bonding (high bp vs MW expectation).','H₂O₂ is both oxidising (usually) and reducing (with F₂, Cl₂, KMnO₄ in acidic medium).','Hydrogen peroxide bleaches by releasing nascent O: H₂O₂ → H₂O + [O].','Heavy water (D₂O): used as moderator (slows neutrons) in CANDU reactors.','Ortho-H₂ (parallel spins) and Para-H₂ (anti-parallel spins) forms exist.'],
  pyqs: [
    {year:'2022',q:'H₂O₂ acts as:',opts:['Both oxidising and reducing','Only oxidising','Only reducing','Neither'],ans:0,exp:'H₂O₂: reduces F₂ (oxidising agent for F₂) and oxidises Fe²⁺.'},
    {year:'2021',q:'Moderator in nuclear reactor:',opts:['D₂O','H₂O','T₂O','LiH'],ans:0,exp:'D₂O (heavy water): slows neutrons without absorbing them.'},
    {year:'2020',q:'Strongest H-bonding:',opts:['HF','H₂O','NH₃','HCl'],ans:0,exp:'HF: strongest H-bond energy (~40 kJ/mol) due to high F electronegativity.'},
  ],
  tips: ['H₂O₂ = oxidising + reducing; bleaching by oxidation.','HF has strongest H-bond but is weakest acid among HX.'],
},

's-Block Elements': {
  concepts: ['Group 1 (alkali metals): Li, Na, K, Rb, Cs, Fr. Soft, low density, low mp, very reactive.','Group 2 (alkaline earth metals): Be, Mg, Ca, Sr, Ba, Ra. Harder, higher mp than Group 1.','Reactivity: increases down group (IE decreases).','Anomalous properties of Li and Be (diagonal relationship with Mg and Al respectively).','Uses: NaOH (soap), Na₂CO₃ (washing soda), CaCO₃ (limestone), Ca(OH)₂ (slaked lime).'],
  formulas: [
    {name:'Reactions with water',eq:'2Na + 2H₂O → 2NaOH + H₂↑  (vigorous) | 2Li + 2H₂O → 2LiOH + H₂↑  (slow)',note:'Reactivity: Cs>Rb>K>Na>Li'},
    {name:'Thermal stability of carbonates',eq:'Li₂CO₃ → Li₂O + CO₂  (least stable) | CaCO₃ → CaO + CO₂  (more stable)',note:'Stability increases down group 1 and 2'},
    {name:'Flame colours',eq:'Li: crimson | Na: golden yellow | K: violet | Ca: brick red | Sr: crimson red | Ba: apple green',note:''},
    {name:'Solubility of Group 2 sulphates',eq:'MgSO₄ > CaSO₄ > SrSO₄ > BaSO₄  (solubility decreases down)',note:'BaSO₄: insoluble → used in barium meal X-ray'},
    {name:'Solubility of Group 2 hydroxides',eq:'Mg(OH)₂ < Ca(OH)₂ < Sr(OH)₂ < Ba(OH)₂  (solubility increases down)',note:'Opposite to sulphates'},
  ],
  notes: ['Li most like Mg (diagonal); Be most like Al (diagonal).','Na stored in kerosene; Li under mineral oil.','Plaster of Paris: CaSO₄·½H₂O; sets by absorbing water → CaSO₄·2H₂O (gypsum).','Quick lime: CaO; slaked lime: Ca(OH)₂; limestone: CaCO₃.','Sodium peroxide Na₂O₂: formed when Na burned in excess O₂.'],
  pyqs: [
    {year:'2022',q:'Flame test: Na gives:',opts:['Golden yellow','Crimson','Violet','Green'],ans:0,exp:'Na: characteristic golden yellow flame.'},
    {year:'2021',q:'Diagonal relationship: Li resembles:',opts:['Mg','Ca','Be','K'],ans:0,exp:'Li-Mg diagonal relationship due to similar charge/radius ratio.'},
    {year:'2020',q:'Sulphate solubility in Group 2:',opts:['Decreases down group','Increases','Stays constant','Non-systematic'],ans:0,exp:'MgSO₄>CaSO₄>SrSO₄>BaSO₄: decreases down group 2.'},
  ],
  tips: ['Flame colours: Na=yellow; K=violet; Ca=brick red; Ba=green.','Sulphate: decreases down; Hydroxide: increases down Group 2.'],
},

'p-Block Elements (Class 11)': {
  concepts: ['p-block: Groups 13–18. Diversity of properties; non-metals and metalloids dominant.','Group 13 (boron family): B(metalloid), Al, Ga, In, Tl. Al: most abundant metal in Earth\'s crust.','Group 14 (carbon family): C, Si, Ge, Sn, Pb. C: allotropes (diamond, graphite, fullerene, graphene).','Group 15 (nitrogen family): N₂O₅, HNO₃; P (white, red, black allotropes).','Group 16 (oxygen family, chalcogens): O₂, O₃; S (rhombic, monoclinic, plastic).','Group 17 (halogens): F₂, Cl₂, Br₂, I₂; most electronegative elements.'],
  formulas: [
    {name:'Ozone formation and decomposition',eq:'3O₂ → 2O₃  (UV, endothermic) | O₃ → O₂ + [O]  (oxidising agent)',note:''},
    {name:'HNO₃ with metals (dilute)',eq:'8HNO₃(dil) + 3Cu → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O',note:''},
    {name:'HNO₃ with metals (conc)',eq:'4HNO₃(conc) + Cu → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O',note:''},
    {name:'Allotropes of carbon',eq:'Diamond: sp³, hardest | Graphite: sp², lubricant/conductor | Fullerene (C₆₀): sp², buckminsterfullerene',note:''},
    {name:'Phosphorus allotropes',eq:'White P: P₄, waxy, highly reactive, stored in water | Red P: polymeric, less reactive | Black P: most stable',note:''},
  ],
  notes: ['B forms electron-deficient compounds (only 6 electrons in bonding) — Lewis acid.','Al: amphoteric (reacts with both acid and base).','NO₂ (brown fumes) from concentrated HNO₃.','Cl₂ in water: Cl₂ + H₂O ⇌ HCl + HOCl (bleaching by HOCl).','Interhalogen compounds: ClF, ClF₃, IF₇ etc.'],
  pyqs: [
    {year:'2022',q:'Most abundant metal in Earth\'s crust:',opts:['Aluminium','Iron','Silicon','Copper'],ans:0,exp:'Al = most abundant metal; Si = most abundant element overall in crust.'},
    {year:'2021',q:'Hardest natural substance:',opts:['Diamond','Graphite','Fullerene','Silica'],ans:0,exp:'Diamond: sp³ network → hardest; all C−C bonds.'},
    {year:'2020',q:'White phosphorus stored in:',opts:['Water','Kerosene','Air','Dry sand'],ans:0,exp:'White P: spontaneously flammable in air → stored under water.'},
  ],
  tips: ['Diamond: hardest, electrical insulator. Graphite: soft, conductor.','HNO₃ dilute→NO; concentrated→NO₂.'],
},

'Organic Chemistry: Basic Principles and Techniques': {
  concepts: ['Organic compounds: carbon-based; C forms 4 covalent bonds; chains, rings.','Functional group determines reactivity; homologous series.','Inductive effect (I): through σ bonds; −I (withdrawing) and +I (donating).','Resonance/mesomeric effect (M): through π bonds or lone pairs; +M and −M.','Reaction types: substitution (nucleophilic/electrophilic/free radical), addition, elimination.'],
  formulas: [
    {name:'Degree of unsaturation (DBE)',eq:'DBE = (2C + 2 + N − H − X)/2',note:'C=carbons; N=nitrogens; H=hydrogens; X=halogens; O not counted'},
    {name:'IUPAC naming priority',eq:'COOH > SO₃H > COOR > COX > CONH₂ > CHO > CO > OH > NH₂ > C=C > C≡C',note:'Highest priority gets lowest locant'},
    {name:'Stability of carbocations',eq:'3° > 2° > 1° > CH₃⁺ (hyperconjugation + inductive effect)',note:''},
    {name:'Stability of carbanions',eq:'CH₃⁻ > 1° > 2° > 3° (opposite to carbocations)',note:''},
    {name:'Free radical stability',eq:'3° > 2° > 1° > CH₃• (hyperconjugation)',note:''},
  ],
  notes: ['Nucleophile: attacks e⁻-poor C (Nu⁻ or neutral with lone pair: OH⁻, CN⁻, NH₃, ROR).','Electrophile: attacks e⁻-rich C (E⁺: H⁺, NO₂⁺, Br⁺, R⁺).','−I groups: halogens, NO₂, CN, COOH. +I groups: alkyl groups (CH₃, C₂H₅).','Markovnikov rule: H adds to C with more H atoms (in electrophilic addition).','Anti-Markovnikov (peroxide effect): H adds to less substituted C (free radical).'],
  pyqs: [
    {year:'2022',q:'DBE of C₆H₆ (benzene):',opts:['4','3','5','1'],ans:0,exp:'DBE = (2×6+2−6)/2 = (14−6)/2 = 4 (3 double bonds + 1 ring)'},
    {year:'2021',q:'Most stable carbocation:',opts:['(CH₃)₃C⁺','(CH₃)₂CH⁺','CH₃CH₂⁺','CH₃⁺'],ans:0,exp:'3° carbocation: most stable due to hyperconjugation.'},
    {year:'2020',q:'Nucleophile example:',opts:['OH⁻','H⁺','BF₃','AlCl₃'],ans:0,exp:'OH⁻: has lone pair, attacks e⁻-poor centres.'},
  ],
  tips: ['DBE = (2C+2+N−H−X)/2; O not counted.','3° carbocation most stable; 3° carbanion least stable.'],
},

'Hydrocarbons': {
  concepts: ['Alkanes: sp³, free rotation, chain isomerism. Reactions: combustion, halogenation (free radical).','Alkenes: sp², restricted rotation (geometrical isomerism). Reactions: electrophilic addition (Markovnikov).','Alkynes: sp, acidic H in terminal alkynes. Reactions: electrophilic addition.','Benzene: aromatic (4n+2 π e⁻, n=1: 6 e⁻); EAS reactions.','Conformations of ethane: staggered (stable) and eclipsed (unstable).'],
  formulas: [
    {name:'Hückel rule (aromaticity)',eq:'Aromatic if: cyclic, planar, conjugated, (4n+2) π electrons (n=0,1,2…)',note:'Benzene: 6π e⁻ (n=1); Naphthalene: 10π e⁻ (n=2)'},
    {name:'Combustion of alkanes',eq:'CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O',note:'Highly exothermic'},
    {name:'Halogenation (alkane)',eq:'CH₄ + Cl₂ →(hν) CH₃Cl + HCl  (free radical substitution)',note:'Reactivity: F₂>Cl₂>Br₂>I₂'},
    {name:'Electrophilic addition (alkene)',eq:'CH₂=CH₂ + HBr → CH₃CH₂Br  (Markovnikov)',note:''},
    {name:'Ozonolysis',eq:'R-CH=CH-R\' + O₃ → RCHO + R\'CHO  (reductive; Zn/H₂O)',note:'Cleaves C=C; identifies alkene structure'},
  ],
  notes: ['Markovnikov: H adds to C with more H (more substituted carbocation = more stable).','Anti-Markovnikov (peroxide): free radical mechanism; H adds to less substituted C.','Saytzeff\'s rule for elimination: more substituted alkene preferred.','Benzene undergoes EAS (electrophilic aromatic substitution): halogenation, nitration, sulfonation, Friedel-Crafts.','Nitration: HNO₃ + H₂SO₄ → NO₂⁺ (nitronium ion) → attacks ring.'],
  pyqs: [
    {year:'2022',q:'Benzene undergoes:',opts:['Electrophilic substitution','Nucleophilic substitution','Free radical addition','Electrophilic addition'],ans:0,exp:'Benzene: electrophilic aromatic substitution (EAS) to preserve aromaticity.'},
    {year:'2021',q:'Markovnikov addition of HBr to propene gives:',opts:['2-bromopropane','1-bromopropane','1,2-dibromopropane','Propane'],ans:0,exp:'H adds to C1 (more H), Br to C2 → 2-bromopropane.'},
    {year:'2020',q:'Free radical halogenation of alkane is initiated by:',opts:['Light (hν)','Heat only','Catalyst','Pressure'],ans:0,exp:'Free radical chain: initiation by UV light or heat.'},
  ],
  tips: ['Benzene: EAS (not addition — aromaticity preserved).','Markovnikov: Br to more substituted C.'],
},

'Environmental Chemistry': {
  concepts: ['Atmosphere layers: troposphere (0–10 km, weather), stratosphere (10–50 km, ozone), mesosphere, thermosphere.','Ozone: O₃ in stratosphere absorbs UV; CFCs deplete ozone layer.','Photochemical smog: from NO, hydrocarbons + sunlight → O₃, PAN (peroxy acetyl nitrate), aldehydes.','Acid rain: pH < 5.6; from SO₂, NO₂ + H₂O → H₂SO₄, HNO₃.','BOD: biochemical oxygen demand; higher = more pollution.'],
  formulas: [
    {name:'Ozone depletion by CFC',eq:'CFCl₃ →(UV) CFCl₂• + Cl• | Cl• + O₃ → ClO• + O₂ | ClO• + O → Cl• + O₂',note:'Chain reaction; each Cl atom destroys ~10⁵ O₃ molecules'},
    {name:'Acid rain',eq:'SO₂ + H₂O → H₂SO₃; 2SO₂ + O₂ → 2SO₃; SO₃ + H₂O → H₂SO₄',note:'pH < 5.6'},
    {name:'Green house gases',eq:'CO₂, CH₄, N₂O, H₂O vapour, O₃, CFCs',note:'Absorb IR radiation; warm Earth'},
    {name:'BOD',eq:'High BOD → high organic pollution → low dissolved O₂ → dead aquatic life',note:''},
  ],
  notes: ['Particulate matter (PM₂.₅, PM₁₀): respiratory problems.','Global warming: CO₂ most significant GHG by quantity.','Minamata disease: Hg poisoning (Japan).','Itai-itai disease: Cd poisoning.','Eutrophication: excess nutrients → algal bloom → O₂ depletion.'],
  pyqs: [
    {year:'2022',q:'Ozone layer in:',opts:['Stratosphere','Troposphere','Mesosphere','Thermosphere'],ans:0,exp:'Ozone layer: stratosphere (15–50 km).'},
    {year:'2021',q:'Acid rain has pH:',opts:['< 5.6','> 7','= 7','> 5.6'],ans:0,exp:'Normal rain: pH ≈ 5.6 (CO₂ dissolved); acid rain: pH < 5.6.'},
    {year:'2020',q:'Photochemical smog contains:',opts:['O₃, PAN, aldehydes','SO₂ only','CO₂','H₂SO₄'],ans:0,exp:'Photochemical smog: O₃, PAN, aldehydes, NO₂.'},
  ],
  tips: ['CFC → Cl• → destroys O₃ (chain reaction).','BOD high → more pollution.'],
},

// ═══════════════════════════════════════════
// CHEMISTRY — CLASS 12 (16 chapters)
// ═══════════════════════════════════════════

'Solid State': {
  concepts: ['Crystalline: long-range order, sharp mp, anisotropic. Amorphous: short-range order, no sharp mp (glass, rubber).','Crystal systems: 7; Bravais lattices: 14. FCC, BCC, SCC are common types.','Packing efficiency: FCC/HCP=74%; BCC=68%; SCC=52.4%.','Defects: Schottky (paired vacancies → ↓density); Frenkel (cation displaced → same density).','Semiconductors: n-type (metal excess); p-type (metal deficiency).'],
  formulas: [
    {name:'Atoms per unit cell',eq:'SCC: 1 | BCC: 2 | FCC: 4',note:'Corner: ⅛; Face: ½; Edge: ¼; Body: 1'},
    {name:'Packing efficiency FCC/HCP',eq:'74% = π/(3√2)×100',note:'CN = 12'},
    {name:'Packing efficiency BCC',eq:'68% = (√3π/8)×100',note:'CN = 8'},
    {name:'Packing efficiency SCC',eq:'52.4% = (π/6)×100',note:'CN = 6'},
    {name:'Density of crystal',eq:'ρ = ZM/(N_A a³)',note:'Z=atoms per cell; M=molar mass; a=edge length'},
    {name:'Radius ratio and structure',eq:'0.225–0.414: tetrahedral voids (CN=4) | 0.414–0.732: octahedral voids (CN=6) | >0.732: cubic (CN=8)',note:''},
    {name:'NaCl structure',eq:'FCC; Na⁺ in octahedral voids; CN = 6:6',note:''},
    {name:'ZnS (zinc blende)',eq:'FCC with S²⁻; Zn²⁺ in alternate tetrahedral voids; CN = 4:4',note:''},
    {name:'CsCl structure',eq:'SCC of Cl⁻; Cs⁺ in body centre; CN = 8:8',note:''},
  ],
  notes: ['Schottky: cation + anion both absent → lowers density.','Frenkel: cation moves to interstitial → density unchanged.','F-centres: anion vacancies with trapped electrons → colour.','NaCl: 6:6 coordination; CsCl: 8:8; ZnS: 4:4.'],
  pyqs: [
    {year:'2022',q:'Atoms in FCC unit cell:',opts:['4','2','1','8'],ans:0,exp:'8×(1/8) + 6×(1/2) = 1+3 = 4'},
    {year:'2021',q:'Coordination number in NaCl:',opts:['6','4','8','12'],ans:0,exp:'NaCl: both ions CN=6.'},
    {year:'2020',q:'Schottky defect: density',opts:['Decreases','Increases','Same','First increases'],ans:0,exp:'Schottky: vacancies → fewer ions per volume → lower density.'},
  ],
  tips: ['FCC=4 atoms; BCC=2; SCC=1.','Schottky=lower density; Frenkel=same density.'],
},

'Solutions': {
  concepts: ['Vapour pressure lowering: Raoult\'s law; non-volatile solute lowers VP of solvent.','Colligative properties: depend on number (not nature) of solute particles.','Four colligative properties: ΔP/P° (VP lowering), ΔTb (BP elevation), ΔTf (FP depression), π (osmotic pressure).','Van\'t Hoff factor i: i>1 dissociation; i<1 association.','Henry\'s law: gas solubility ∝ partial pressure above solution.'],
  formulas: [
    {name:"Raoult's law",eq:"P_A = x_A P°_A  |  Relative lowering: (P°_A−P_A)/P°_A = x_B",note:""},
    {name:'BP elevation',eq:'ΔTb = Kb × m  |  Kb(water) = 0.52 K·kg/mol',note:'m = molality'},
    {name:'FP depression',eq:'ΔTf = Kf × m  |  Kf(water) = 1.86 K·kg/mol',note:''},
    {name:'Osmotic pressure',eq:'π = iCRT = iMRT',note:'M=molarity; R=0.0821 L·atm/mol·K; T in Kelvin'},
    {name:'Van\'t Hoff factor',eq:'i = observed colligative prop / theoretical (no dissoc)',note:''},
    {name:'Degree of dissociation',eq:'i = 1 + α(n−1)',note:'n = number of ions formed; α = degree of dissociation'},
    {name:'Henry\'s law',eq:'p = K_H × x  (x = mole fraction of gas in solution)',note:'Higher K_H → lower solubility'},
    {name:'Molar mass from ΔTf',eq:'M = Kf × w × 1000 / (ΔTf × W)',note:'w=solute mass (g); W=solvent mass (g)'},
  ],
  notes: ['Isotonic: same π; no osmosis. Hypertonic: higher π → shrinkage. Hypotonic: lower π → swelling.','Ideal solution: Raoult\'s law obeyed; ΔH_mix=0, ΔV_mix=0.','Positive deviation: A-B weaker (EtOH+hexane); VP higher than ideal.','Negative deviation: A-B stronger (acetone+CHCl₃); VP lower than ideal.','Osmotic pressure most sensitive → used for high MW polymers.'],
  pyqs: [
    {year:'2022',q:'ΔTf = Kf×m; Kf(water)=1.86, m=0.5. ΔTf:',opts:['0.93 K','1.86 K','3.72 K','0.465 K'],ans:0,exp:'ΔTf = 1.86×0.5 = 0.93 K'},
    {year:'2021',q:'Van\'t Hoff factor for NaCl (complete dissociation):',opts:['2','1','3','0.5'],ans:0,exp:'NaCl → Na⁺ + Cl⁻; i = 2'},
    {year:'2020',q:'Osmotic pressure of 0.1 M glucose at 27°C:',opts:['2.46 atm','24.6 atm','0.246 atm','246 atm'],ans:0,exp:'π = MRT = 0.1×0.0821×300 = 2.46 atm'},
    {year:'2019',q:'Colligative property for high MW determination:',opts:['Osmotic pressure','VP lowering','BP elevation','FP depression'],ans:0,exp:'Osmotic pressure: most sensitive → used for polymers.'},
  ],
  tips: ['i>1 dissociation; i<1 association.','Kf(water)=1.86; Kb(water)=0.52.'],
},

'Electrochemistry': {
  concepts: ['Galvanic cell: spontaneous redox → electrical energy; ΔG<0; E°>0.','Nernst equation: E at non-standard conditions.','Faraday\'s laws: mass ∝ charge (1st law); mass ∝ equivalent weight (2nd law).','Conductance: G = 1/R; molar conductance Λm = κ/C; increases on dilution.','Kohlrausch: Λ°m = sum of ionic conductances at infinite dilution.'],
  formulas: [
    {name:'Cell EMF',eq:'E°_cell = E°_cathode − E°_anode  (both reduction potentials)',note:'E°>0 for spontaneous; cathode = higher E°'},
    {name:'Gibbs energy',eq:'ΔG° = −nFE°  |  ΔG = −nFE  |  F = 96500 C/mol',note:''},
    {name:'Equilibrium constant',eq:'log K = nE°/0.0592  (25°C)  |  ΔG° = −RT lnK',note:''},
    {name:'Nernst equation',eq:'E = E° − (0.0592/n) log Q  (25°C)',note:'Q = reaction quotient'},
    {name:"Faraday's 1st law",eq:'m = ZIt  |  Z = M/(nF) = eq. wt/96500',note:'m=mass; Z=electrochemical equivalent'},
    {name:"Faraday's 2nd law",eq:'m₁/m₂ = E₁/E₂  (E = equivalent weight = M/n)',note:'Same charge passed'},
    {name:'Specific conductance',eq:'κ = G × l/A = G × cell constant',note:'Unit: S/m or S/cm'},
    {name:'Molar conductance',eq:'Λm = κ × 1000/M  (M in mol/L)',note:''},
    {name:"Kohlrausch's law",eq:'Λ°m = λ°_cation + λ°_anion',note:'At infinite dilution; ions independent'},
    {name:'Degree of dissociation',eq:'α = Λm / Λ°m',note:'For weak electrolytes'},
  ],
  notes: ['SHE: E° = 0 V by convention; H₂(g) at 1 atm, H⁺(1M).','Higher reduction potential → stronger oxidising agent.','Strong electrolytes: Λm increases slowly with dilution.','Weak electrolytes: Λm increases sharply with dilution (more dissociation).'],
  pyqs: [
    {year:'2022',q:'Zn/Zn²⁺//Cu²⁺/Cu: E°(Zn)=−0.76V, E°(Cu)=+0.34V. E°_cell:',opts:['1.10 V','0.42 V','−1.10 V','0.76 V'],ans:0,exp:'E°_cell = 0.34−(−0.76) = 1.10 V'},
    {year:'2021',q:'Charge to deposit 1 mol Cu (n=2):',opts:['193000 C','96500 C','48250 C','386000 C'],ans:0,exp:'Q = nF = 2×96500 = 193000 C'},
    {year:'2020',q:'E°>0 implies:',opts:['ΔG°<0 (spontaneous)','ΔG°>0','ΔG°=0','Cannot say'],ans:0,exp:'ΔG° = −nFE°; E°>0 → ΔG°<0 → spontaneous.'},
    {year:'2019',q:"Kohlrausch's law applies at:",opts:['Infinite dilution','High concentration','Any concentration','Specific T'],ans:0,exp:'Kohlrausch: at infinite dilution; ions independent.'},
  ],
  tips: ['E°_cell = E°_cathode − E°_anode.','ΔG = −nFE: spontaneous if E>0 and ΔG<0.'],
},

'Chemical Kinetics': {
  concepts: ['Rate = −(1/a)d[A]/dt; depends on concentration, T, catalyst, surface area.','Rate law: r = k[A]^m[B]^n (determined experimentally, not from stoichiometry).','First-order: t₁/₂ = 0.693/k (independent of concentration).','Arrhenius: k = Ae^(−Ea/RT); higher T or lower Ea → higher k.','Catalyst: lowers Ea; provides alternate pathway; does not change K or ΔH.'],
  formulas: [
    {name:'Rate law',eq:'r = k[A]^m[B]^n  (overall order = m+n)',note:''},
    {name:'Zero order',eq:'[A] = [A]₀ − kt  |  t₁/₂ = [A]₀/2k',note:''},
    {name:'First order integrated',eq:'[A] = [A]₀e^(−kt)  |  k = (2.303/t)log([A]₀/[A])',note:''},
    {name:'First order t₁/₂',eq:'t₁/₂ = 0.693/k = ln2/k',note:'Independent of initial concentration!'},
    {name:'Second order t₁/₂',eq:'t₁/₂ = 1/(k[A]₀)',note:'Depends on initial concentration'},
    {name:'Arrhenius equation',eq:'k = Ae^(−Ea/RT)  |  lnk = lnA − Ea/RT',note:'A = pre-exponential factor; R = 8.314 J/mol·K'},
    {name:'Temperature effect',eq:'log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂)',note:''},
    {name:'Activation energy from Arrhenius',eq:'Ea = 2.303R × log(k₂/k₁) / (1/T₁ − 1/T₂)',note:''},
  ],
  notes: ['t₁/₂ first order constant: radioactive decay, N₂O₅ decomposition, H₂O₂ decomposition.','Pseudo first order: one reactant in large excess (e.g., hydrolysis of ester in water).','Rate constant k: units depend on order. Zero: mol/L/s; 1st: s⁻¹; 2nd: L/mol/s.','Collision theory: fraction of effective collisions = e^(−Ea/RT).'],
  pyqs: [
    {year:'2022',q:'First order, t₁/₂=10 min. k=',opts:['0.0693 min⁻¹','0.693 min⁻¹','6.93 min⁻¹','0.00693 min⁻¹'],ans:0,exp:'k = 0.693/t₁/₂ = 0.693/10 = 0.0693 min⁻¹'},
    {year:'2021',q:'Rate = k[A]²[B]. Order:',opts:['3','2','1','0'],ans:0,exp:'Order = 2+1 = 3.'},
    {year:'2020',q:'Catalyst lowers:',opts:['Activation energy','ΔH of reaction','Order','Equilibrium constant'],ans:0,exp:'Catalyst provides lower Ea pathway.'},
    {year:'2019',q:'First order t₁/₂ depends on:',opts:['Only k','Only [A]₀','Both','Neither'],ans:0,exp:'t₁/₂ = 0.693/k: only on k, independent of concentration.'},
  ],
  tips: ['t₁/₂ first order = 0.693/k: independent of [A]₀.','Order from experiment; molecularity from mechanism step.'],
},

'Surface Chemistry': {
  concepts: ['Adsorption: accumulation of substance (adsorbate) on surface (adsorbent).','Physisorption: weak vdW forces; reversible; multilayer; low Ea. Chemisorption: strong covalent/ionic; irreversible; monolayer; high Ea.','Freundlich adsorption isotherm: x/m = kP^(1/n).','Colloidal sols: dispersed particles 1–1000 nm; heterogeneous.','Tyndall effect: scattering of light by colloidal particles.'],
  formulas: [
    {name:'Freundlich isotherm',eq:'x/m = kP^(1/n)  |  log(x/m) = logk + (1/n)logP',note:'x=mass adsorbed; m=mass adsorbent; P=pressure; k,n=constants'},
    {name:'Langmuir isotherm',eq:'x/m = abP/(1+bP)',note:'Monolayer adsorption; a,b = Langmuir constants'},
    {name:'Coagulation (Hardy-Schulze rule)',eq:'Higher valency of flocculating ion → greater coagulating power',note:''},
    {name:'Gold number',eq:'Min mg of protective colloid to prevent coagulation of 10 mL gold sol by 1 mL 10% NaCl',note:'Lower gold number = better protective colloid'},
  ],
  notes: ['Lyophilic sols: solvent-loving (gelatin, starch, gum); stable; reversible.','Lyophobic sols: solvent-hating (gold sol, Fe(OH)₃); unstable; coagulate easily.','Emulsion: colloidal system of two immiscible liquids; needs emulsifier.','Micelles: formed when surfactant concentration > CMC; clean by enclosing grease.','Dialysis: removal of dissolved impurities from colloid through semipermeable membrane.'],
  pyqs: [
    {year:'2022',q:'Tyndall effect is shown by:',opts:['Colloidal solution','True solution','Both','Neither'],ans:0,exp:'Colloidal particles scatter light → Tyndall effect. True solutions: no scattering.'},
    {year:'2021',q:'Chemisorption involves:',opts:['Strong bond formation','Weak vdW forces','Multilayer','Easily reversible'],ans:0,exp:'Chemisorption: strong covalent/ionic bond; monolayer; irreversible.'},
    {year:'2020',q:'Coagulating power: Al³⁺ vs Na⁺:',opts:['Al³⁺ higher','Na⁺ higher','Equal','Depends on colloid'],ans:0,exp:'Hardy-Schulze: higher charge → greater coagulating power. Al³⁺(3+) > Na⁺(1+).'},
  ],
  tips: ['Tyndall effect = colloidal property.','Chemisorption: strong, monolayer, specific. Physisorption: weak, multilayer.'],
},

'General Principles and Processes of Isolation of Elements': {
  concepts: ['Metallurgy: extraction and purification of metals from ores.','Steps: mining → crushing → concentration → reduction → refining.','Concentration: gravity separation, magnetic, froth flotation, leaching.','Reduction: pyrometallurgy (smelting), hydrometallurgy, electrometallurgy.','Refining: distillation, liquation, electrolytic, zone refining, van Arkel method.'],
  formulas: [
    {name:'Ellingham diagram',eq:'ΔG°_f vs T plot for metal oxides; lower line = more stable oxide; reduces the one above it',note:''},
    {name:'Thermite reaction',eq:'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe  (ΔG < 0; Al reduces Fe₂O₃)',note:''},
    {name:'Froth flotation',eq:'Pine oil: hydrophobic ore floats; hydrophilic gangue sinks',note:'Used for sulphide ores (Cu₂S, PbS, ZnS)'},
    {name:'Leaching of Al₂O₃ (Bayer process)',eq:'Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O  (dissolves Al₂O₃; gangue SiO₂/Fe₂O₃ remain)',note:''},
    {name:'Van Arkel method',eq:'Ti + 2I₂ →(500°C) TiI₄ →(1400°C) Ti + 2I₂  (vapour phase purification)',note:'For high-purity Ti, Zr, Hf'},
  ],
  notes: ['Zone refining: for ultra-pure semiconductors (Si, Ge); impurities concentrate in molten zone.','Electrolytic refining: anode = impure metal; cathode = pure metal; same metal salt solution.','Blister copper: 98% pure; further refined electrolytically.','Roasting: heating sulphide ore in air → oxide + SO₂.','Calcination: heating carbonate/hydroxide ore → oxide + CO₂/H₂O.'],
  pyqs: [
    {year:'2022',q:'Froth flotation uses:',opts:['Pine oil (hydrophobic ore floats)','HCl acid','NaOH base','Water only'],ans:0,exp:'Pine oil: ore particles become hydrophobic and float with froth.'},
    {year:'2021',q:'Zone refining is used for:',opts:['Ultra-pure semiconductors','Alloy making','Leaching','Roasting'],ans:0,exp:'Zone refining: Si, Ge purification for semiconductors.'},
    {year:'2020',q:'In electrolytic refining, pure metal deposits at:',opts:['Cathode','Anode','Both','Electrolyte'],ans:0,exp:'Cathode: pure metal deposited; anode: impure metal dissolves.'},
  ],
  tips: ['Zone refining: semiconductors.','Froth flotation: sulphide ores.'],
},

'p-Block Elements (Class 12)': {
  concepts: ['Group 15 (N family): N₂, P, As, Sb, Bi. Oxides, hydrides, halides — varying properties.','Group 16 (O family): O, S, Se, Te, Po. H₂SO₄, H₂S, SO₂ chemistry.','Group 17 (Halogens): F, Cl, Br, I, At. Interhalogen compounds, oxyacids.','Group 18 (Noble gases): He, Ne, Ar, Kr, Xe, Rn. Xe forms compounds (XeF₂, XeF₄, XeF₆).','Common: tendency for lower oxidation states increases down group; inert pair effect.'],
  formulas: [
    {name:'Inert pair effect',eq:'Heavier elements prefer lower oxidation state (n−2): Pb²⁺>Pb⁴⁺; Tl⁺>Tl³⁺; Bi³⁺>Bi⁵⁺',note:''},
    {name:'Oxidation states of N',eq:'−3 (NH₃) | 0 (N₂) | +1 (N₂O) | +2 (NO) | +3 (N₂O₃/HNO₂) | +4 (NO₂) | +5 (N₂O₅/HNO₃)',note:''},
    {name:'Oxidation states of S',eq:'−2 (H₂S) | 0 (S) | +4 (SO₂/H₂SO₃) | +6 (SO₃/H₂SO₄)',note:''},
    {name:'Contact process (H₂SO₄)',eq:'4FeS₂+11O₂→2Fe₂O₃+8SO₂ | 2SO₂+O₂⇌2SO₃(V₂O₅) | SO₃+H₂SO₄→H₂S₂O₇ (oleum)→H₂SO₄',note:''},
    {name:'Halogen oxoacids strength',eq:'HOCl < HOClO < HOClO₂ < HOClO₃  (strength increases with more O)',note:''},
  ],
  notes: ['HF: weakest haloacid (HF < HCl < HBr < HI in acid strength due to bond strength).','F: no positive oxidation state (most electronegative).','XeF₂: linear; XeF₄: square planar; XeF₆: distorted octahedral.','Bleaching powder: Ca(OCl)Cl; bleaches by releasing Cl₂ in moist air.','Peroxodisulphate: S₂O₈²⁻ (OS of S = +7); unusual oxidation state.'],
  pyqs: [
    {year:'2022',q:'Most stable oxide of nitrogen:',opts:['N₂O','NO','NO₂','N₂O₅'],ans:0,exp:'N₂O: most stable (exists as gas; others reactive). Thermodynamically, also NO debate, but N₂O most common answer.'},
    {year:'2021',q:'XeF₄ structure:',opts:['Square planar','Tetrahedral','Octahedral','Linear'],ans:0,exp:'XeF₄: 4 bonds + 2 lone pairs = sp³d² → square planar.'},
    {year:'2020',q:'Acid strength of halogen acids:',opts:['HF < HCl < HBr < HI','HI < HBr < HCl < HF','HF > HCl > HBr > HI','HCl > HF > HBr > HI'],ans:0,exp:'Bond strength: H-F strongest → hardest to dissociate → weakest acid. HI weakest bond → strongest acid.'},
  ],
  tips: ['HF: weakest acid; strongest H-bond.','XeF₄: square planar (2 lone pairs, 4 bonds).'],
},

'd- and f-Block Elements': {
  concepts: ['d-block (transition metals): Groups 3–12; incompletely filled d orbitals.','Properties: high density, high mp, variable oxidation states, coloured ions, catalytic activity, paramagnetism.','Coloured ions: due to d-d transitions (need partially filled d; Cu²⁺=blue, Fe³⁺=yellow).','Lanthanoids (4f): Ce–Lu; lanthanoid contraction; nearly identical properties.','Actinoids (5f): Th–Lr; radioactive; mostly synthetic.'],
  formulas: [
    {name:'Magnetic moment',eq:'μ = √[n(n+2)]  BM  (n = unpaired electrons)',note:''},
    {name:'Lanthanoid contraction',eq:'Atomic/ionic radius decreases across lanthanoids (La³⁺ to Lu³⁺) due to poor 4f shielding',note:''},
    {name:'Common oxidation states',eq:'Cr: +2,+3,+6 | Mn: +2,+4,+7 | Fe: +2,+3 | Co: +2,+3 | Cu: +1,+2 | Zn: +2',note:''},
    {name:'KMnO₄ reactions',eq:'Acidic: MnO₄⁻→Mn²⁺(colorless) | Neutral: MnO₄⁻→MnO₂(brown) | Basic: MnO₄⁻→MnO₄²⁻(green)',note:''},
    {name:'K₂Cr₂O₇ reactions',eq:'Cr₂O₇²⁻ + 6e⁻ + 14H⁺ → 2Cr³⁺ + 7H₂O  (acidic medium)',note:''},
  ],
  notes: ['Zn, Cd, Hg: NOT transition metals (fully filled d orbitals in all states).','Mn: highest no. of oxidation states (+2 to +7).','Sc and Cu: border cases; Sc has empty d after ionisation; Cu has d¹⁰.','Actinoids: larger range of OS than lanthanoids; 5f better shielding than 4f.'],
  pyqs: [
    {year:'2022',q:'Transition metal ion with 5 unpaired e⁻:',opts:['Mn²⁺ (d⁵)','Fe²⁺ (d⁶)','Cu²⁺ (d⁹)','Zn²⁺ (d¹⁰)'],ans:0,exp:'Mn²⁺: [Ar]3d⁵; 5 unpaired electrons.'},
    {year:'2021',q:'KMnO₄ in acidic medium: Mn goes from +7 to:',opts:['+2','+4','+6','+3'],ans:0,exp:'Acidic: MnO₄⁻→Mn²⁺; 5e⁻ change.'},
    {year:'2020',q:'Coloured ions due to:',opts:['d-d transitions','s-p transitions','f-f transitions','Nuclear transitions'],ans:0,exp:'d-d electronic transitions absorb visible light → complementary colour observed.'},
  ],
  tips: ['Mn²⁺: 5 unpaired; maximum unpaired in first row.','KMnO₄: acidic→Mn²⁺; basic→MnO₄²⁻; neutral→MnO₂.'],
},

'Coordination Compounds': {
  concepts: ['Central metal + ligands (Lewis bases). Coordination number = donor atoms bonded to metal.','Werner\'s theory: primary valence (ionisable) vs secondary valence (CN; not ionisable).','CFSE: depends on ligand field strength and geometry.','Isomers: ionisation, linkage, coordinate, geometric (cis-trans), optical.','Applications: cisplatin (anticancer), haemoglobin (O₂ transport), chlorophyll (Mg).'],
  formulas: [
    {name:'Magnetic moment',eq:'μ = √[n(n+2)]  BM',note:'n = unpaired electrons'},
    {name:'CFSE (octahedral, t₂g^a e_g^b)',eq:'CFSE = (−0.4a + 0.6b)Δ_o',note:'t₂g: −0.4Δ_o each; e_g: +0.6Δ_o each'},
    {name:'EAN rule',eq:'EAN = Z − oxidation state + 2×(CN)',note:'Noble gas config if rule satisfied'},
    {name:'Spectrochemical series (weak→strong field)',eq:'I⁻ < Br⁻ < S²⁻ < Cl⁻ < F⁻ < OH⁻ < ox < H₂O < NH₃ < en < CN⁻ < CO',note:'Weak field → high spin; strong field → low spin'},
    {name:'Geometric isomerism',eq:'Square planar MX₂L₂: cis (same X adjacent) and trans (X opposite)',note:'cis-platin: cis-[Pt(NH₃)₂Cl₂]'},
  ],
  notes: ['Monodentate: Cl⁻,NH₃,H₂O. Bidentate: en(ethylenediamine),ox(oxalate). Hexadentate: EDTA.','Chelate effect: polydentate ligand forms ring structure → more stable.','[Co(NH₃)₆]³⁺ = hexaamminecobalt(III); [Fe(CN)₆]³⁻ = hexacyanoferrate(III).','Low spin: strong field ligands → more electrons paired → less unpaired → less magnetic.','Cisplatin = cis-[Pt(NH₃)₂Cl₂]: anticancer; trans-platin: inactive.'],
  pyqs: [
    {year:'2022',q:'[Co(NH₃)₆]³⁺: OS of Co:',opts:['+3','+6','+2','0'],ans:0,exp:'6 NH₃ neutral; complex 3+; Co = +3.'},
    {year:'2021',q:'EDTA denticity:',opts:['Hexadentate','Bidentate','Tetradentate','Monodentate'],ans:0,exp:'EDTA: 2N + 4O donor atoms = hexadentate.'},
    {year:'2020',q:'μ of [Cr(H₂O)₆]³⁺ (d³):',opts:['3.87 BM','5.92 BM','2.83 BM','1.73 BM'],ans:0,exp:'Cr³⁺ d³: 3 unpaired; μ=√(3×5)=√15=3.87 BM'},
    {year:'2019',q:'Cisplatin used as:',opts:['Anticancer drug','Antibiotic','Catalyst','Preservative'],ans:0,exp:'cis-[Pt(NH₃)₂Cl₂]: anticancer drug.'},
  ],
  tips: ['μ = √[n(n+2)] BM.','EDTA = hexadentate.','Cisplatin = anticancer.'],
},

'Haloalkanes and Haloarenes': {
  concepts: ['Haloalkanes: alkyl halides; sp³ C−X; polar; reactive via SN1, SN2, elimination.','Haloarenes: aryl halides; sp² C−X; resonance makes less reactive than haloalkanes.','SN2: bimolecular; backside attack; inversion (Walden inversion); favours 1°.','SN1: unimolecular; carbocation; racemisation; favours 3°.','Optical isomerism: chiral centre (sp³ C with 4 different groups).'],
  formulas: [
    {name:'SN2 rate',eq:'Rate = k[RX][Nu⁻]  (bimolecular; inversion of config at chiral C)',note:'Best: 1° alkyl, polar aprotic solvent, strong nucleophile'},
    {name:'SN1 rate',eq:'Rate = k[RX]  (unimolecular; carbocation intermediate; racemisation)',note:'Best: 3° alkyl, polar protic solvent, weak nucleophile'},
    {name:'Reactivity order',eq:'R-I > R-Br > R-Cl > R-F  (C−I weakest bond → most reactive)',note:''},
    {name:'SN1 vs SN2 substrate',eq:'SN2: CH₃X > 1° > 2° | SN1: 3° > 2° > 1°',note:'Steric hindrance vs carbocation stability'},
    {name:'Optical activity',eq:'Specific rotation [α] = observed rotation / (l × c)',note:'l = path length (dm); c = concentration (g/mL)'},
  ],
  notes: ['Haloarenes: C−X bond has partial double bond character (resonance) → stronger, less reactive.','DDT: organochlorine insecticide; bioaccumulation in food chain.','Freons (CFCs): refrigerants → ozone depletion.','Meso compound: chiral centres but internally symmetric → optically inactive.'],
  pyqs: [
    {year:'2022',q:'SN2 most readily for:',opts:['CH₃Br','(CH₃)₃CBr','(CH₃)₂CHBr','C₂H₅Br'],ans:0,exp:'SN2: least steric hindrance → CH₃Br fastest.'},
    {year:'2021',q:'SN1 proceeds via:',opts:['Carbocation intermediate','Free radical','Carbanion','Concerted mechanism'],ans:0,exp:'SN1: ionisation → carbocation → nucleophile attack.'},
    {year:'2020',q:'Optical activity requires:',opts:['Chiral centre (4 diff groups)','Double bond','Ring structure','Polar bond'],ans:0,exp:'Chirality: sp³ C with 4 different substituents.'},
  ],
  tips: ['SN2: 1° best, inversion. SN1: 3° best, racemisation.','Haloarene less reactive than haloalkane.'],
},

'Alcohols, Phenols and Ethers': {
  concepts: ['Alcohols: −OH on sp³ C; 1°, 2°, 3°; H-bonding raises bp.','Phenols: −OH on aromatic ring; more acidic than alcohols; activated toward EAS.','Ethers: R−O−R; inert to most reagents; good solvents.','Lucas test: ZnCl₂/HCl distinguishes 1°, 2°, 3° alcohols.','Acidity: phenol > H₂O > alcohol (resonance stabilises phenoxide).'],
  formulas: [
    {name:'Acidity order',eq:'Phenol (pKa≈10) > H₂O (15.7) > Alcohol (16–18)',note:'Phenoxide stabilised by resonance → phenol more acidic'},
    {name:'Lucas test',eq:'3°: immediate turbidity | 2°: turbidity ~5 min | 1°: no reaction at RT',note:'ZnCl₂/conc. HCl; turbidity = RCl (insoluble in HCl)'},
    {name:'Oxidation',eq:'1° alcohol → (mild oxidant) → aldehyde → (strong) → carboxylic acid | 2° → ketone | 3° → oxidation not easy',note:'PCC: 1° → aldehyde (stops)'},
    {name:'Victor Meyer test',eq:'1°: red; 2°: blue; 3°: colourless  (nitrous acid + base)',note:''},
    {name:'Williamson synthesis',eq:'R−O⁻ + R\'X → R−O−R\'  (SN2: alkoxide + alkyl halide → ether)',note:''},
  ],
  notes: ['Kolbe\'s reaction: phenol + CO₂/NaOH → sodium salicylate → salicylic acid (aspirin precursor).','Aspirin: acetylsalicylic acid; analgesic + antipyretic.','Reimer-Tiemann reaction: phenol + CHCl₃/NaOH → o-hydroxybenzaldehyde.','Diethyl ether: good anaesthetic; low bp.'],
  pyqs: [
    {year:'2022',q:'Most acidic:',opts:['Phenol','Ethanol','Water','Methanol'],ans:0,exp:'Phenol: pKa≈10; phenoxide resonance-stabilised → most acidic.'},
    {year:'2021',q:'Lucas test: 3° alcohol:',opts:['Immediate turbidity','5 min turbidity','No reaction','On heating'],ans:0,exp:'3° alcohol reacts immediately with ZnCl₂/HCl.'},
    {year:'2020',q:'Oxidation of 2° alcohol gives:',opts:['Ketone','Aldehyde','Carboxylic acid','Ester'],ans:0,exp:'2° → ketone.'},
  ],
  tips: ['Phenol more acidic than alcohol.','Lucas: 3° immediate; 2° slow; 1° no reaction.'],
},

'Aldehydes, Ketones and Carboxylic Acids': {
  concepts: ['Carbonyl group C=O: nucleophilic addition for aldehydes/ketones; condensation reactions.','Aldehydes more reactive than ketones (less steric hindrance + electronic).','Carboxylic acids: −COOH; acidic (pKa 4–5); H-bonding; high bp.','Tollens (silver mirror) and Fehling (brick-red) tests identify aldehydes.','Cannizzaro: no α-H aldehydes; Aldol: α-H present.'],
  formulas: [
    {name:'Tollens\' test',eq:'RCHO + 2Ag(NH₃)₂⁺ → RCOO⁻ + 2Ag↓ + 4NH₃ + H₂O',note:'Silver mirror; aldehydes only'},
    {name:'Fehling\'s test',eq:'RCHO + 2Cu²⁺(Fehling) → RCOO⁻ + Cu₂O↓(brick red)',note:'Aliphatic aldehydes only; not aromatic, not ketones'},
    {name:'Iodoform test',eq:'RCOCH₃ + 3I₂ + 3NaOH → CHI₃↓ (yellow) + RCOONa',note:'CH₃CO− group; also CH₃CHOH−'},
    {name:'Aldol condensation',eq:'2CH₃CHO →(base) CH₃CH(OH)CH₂CHO →(heat) CH₃CH=CHCHO + H₂O',note:'Needs α-H'},
    {name:'Cannizzaro',eq:'2HCHO →(50% NaOH) CH₃OH + HCOONa',note:'No α-H required; HCHO, C₆H₅CHO'},
    {name:'Acidity order (carboxylic)',eq:'HCOOH > CH₃COOH > C₂H₅COOH  (inductive effect)',note:'Electron-withdrawing groups increase acidity: CCl₃COOH >> CH₃COOH'},
  ],
  notes: ['Formic acid (HCOOH): has aldehyde properties; gives Tollens\'/Fehling\'s.','Fisher esterification: RCOOH + R\'OH ⇌ RCOOR\' + H₂O (acid catalyst).','LiAlH₄: reduces COOH to 1° alcohol; NaBH₄: reduces aldehyde/ketone only.'],
  pyqs: [
    {year:'2022',q:'Tollens\' test given by:',opts:['Aldehydes','Ketones','COOH','Alcohols'],ans:0,exp:'Tollens: silver mirror test; only aldehydes (not ketones).'},
    {year:'2021',q:'Aldol condensation requires:',opts:['α-H','No α-H','Two different aldehydes','Strong acid'],ans:0,exp:'Aldol: needs α-H for enolate formation.'},
    {year:'2020',q:'Cannizzaro by:',opts:['HCHO','CH₃CHO','C₂H₅CHO','CH₃COCH₃'],ans:0,exp:'HCHO has no α-H → Cannizzaro.'},
  ],
  tips: ['Tollens: silver mirror (aldehyde).','Cannizzaro: no α-H (HCHO, PhCHO).','Iodoform: CH₃CO− group.'],
},

'Amines': {
  concepts: ['Amines: derivatives of NH₃; primary (1 alkyl), secondary (2), tertiary (3).','Basicity: alkyl amines > NH₃ > aryl amines (lone pair delocalised in ring → less basic).','In water: 2° > 1° > 3° > NH₃ (solvation effect reduces 3° basicity).','Diazonium salts: ArN₂⁺X⁻; formed at 0–5°C; versatile intermediates.','Gabriel synthesis: primary amines only (from phthalimide).'],
  formulas: [
    {name:'Basicity (gas phase)',eq:'3° > 2° > 1° > NH₃  (inductive effect)',note:''},
    {name:'Basicity (aqueous)',eq:'2° > 1° > 3° > NH₃  (inductive + solvation)',note:'3° poor solvation'},
    {name:'Aniline vs aliphatic',eq:'Aliphatic > NH₃ > Aniline  (ring delocalises N lone pair)',note:''},
    {name:'Diazotisation',eq:'ArNH₂ + NaNO₂ + HCl →(0–5°C) ArN₂⁺Cl⁻ + 2H₂O',note:'Must keep 0–5°C; higher T decomposes diazonium'},
    {name:'Coupling reaction',eq:'ArN₂⁺ + activated ArH → Ar−N=N−Ar (azo dye)',note:'EAS; phenol/aniline react at p-position'},
    {name:'Carbylamine test',eq:'1°RNH₂ + CHCl₃ + 3KOH →(heat) RNC + 3KCl + 3H₂O',note:'Foul-smelling isocyanide; specific for 1° amines'},
  ],
  notes: ['Hinsberg test: 1° → soluble sulfonamide + base; 2° → insoluble; 3° → no reaction.','Basicity: lone pair availability. Resonance → less available → less basic.','Reducing agents for nitro to amine: Fe/HCl, Sn/HCl, H₂/Pt.'],
  pyqs: [
    {year:'2022',q:'Basicity: alkyl > NH₃ > aryl:',opts:['Correct','Aryl>alkyl','NH₃>all','All equal'],ans:0,exp:'Aniline: lone pair delocalised into ring → less basic than NH₃.'},
    {year:'2021',q:'Diazonium salt formation temperature:',opts:['0–5°C','25°C','100°C','Below 0°C'],ans:0,exp:'0–5°C; higher → decomposition.'},
    {year:'2020',q:'Carbylamine test: positive for:',opts:['Primary amines','Secondary','Tertiary','Quaternary'],ans:0,exp:'Carbylamine (isocyanide) test: specific to primary amines.'},
  ],
  tips: ['Basicity: alkyl > NH₃ > aryl amines.','Diazonium: 0–5°C only.','Carbylamine = 1° amines only.'],
},

'Biomolecules': {
  concepts: ['Carbohydrates: (CH₂O)ₙ; mono- (glucose/fructose), di- (sucrose/maltose/lactose), polysaccharides.','Proteins: amino acids joined by peptide bonds; primary through quaternary structure.','Nucleic acids: DNA (deoxyribose, T not U) and RNA (ribose, U not T); complementary base pairs.','Enzymes: protein catalysts; highly specific (lock-and-key model); lower activation energy.','Lipids: esters of fatty acids + glycerol; not polymers; energy storage and cell membrane.'],
  formulas: [
    {name:'Peptide bond',eq:'−CO−NH−  (formed by condensation: loss of H₂O between −COOH and −NH₂)',note:''},
    {name:'Glucose ring',eq:'α-D-glucose: −OH at C1 axial (below) | β-D-glucose: −OH at C1 equatorial (above)',note:'Mutarotation: interconversion in solution'},
    {name:'DNA base pairing',eq:'A = T  (2 H-bonds) | G ≡ C  (3 H-bonds)',note:'RNA: A = U instead of A = T'},
    {name:'Saponification value',eq:'mg KOH to saponify 1 g fat; higher SV = shorter fatty acid chains',note:''},
    {name:'Iodine value',eq:'g I₂ absorbed by 100 g fat; higher IV = more unsaturation (C=C)',note:''},
  ],
  notes: ['Glucose: aldohexose (C6). Fructose: ketohexose (C6).','Sucrose: glucose+fructose (non-reducing). Maltose: glucose+glucose (reducing). Lactose: glucose+galactose (reducing).','Starch: α-1,4 glycosidic bonds (amylose) + α-1,4 and α-1,6 (amylopectin).','Cellulose: β-1,4 glycosidic bonds; humans cannot digest (no β-glucosidase).','DNA double helix: B-DNA; right-handed; 10 bp/turn; 3.4 nm pitch.','Isoelectric point: pH at which amino acid = zwitterion (no net charge).'],
  pyqs: [
    {year:'2022',q:'Reducing sugar:',opts:['Maltose','Sucrose','Both','Neither'],ans:0,exp:'Maltose: free aldehyde group → reducing. Sucrose: no free anomeric C → non-reducing.'},
    {year:'2021',q:'DNA: Adenine pairs with:',opts:['Thymine (T)','Uracil (U)','Guanine (G)','Cytosine (C)'],ans:0,exp:'DNA: A−T (2 H-bonds); G−C (3 H-bonds).'},
    {year:'2020',q:'Cellulose is polymer of:',opts:['β-D-glucose','α-D-glucose','Fructose','Ribose'],ans:0,exp:'Cellulose: β-D-glucose with β-1,4-glycosidic bonds.'},
    {year:'2019',q:'Enzyme active site:',opts:['Specific pocket where substrate binds','Entire enzyme surface','Only cofactor','Random site'],ans:0,exp:'Lock-and-key model: substrate fits specific active site.'},
  ],
  tips: ['Sucrose = non-reducing.','DNA: A=T (2 H-bonds); G≡C (3 H-bonds).'],
},

'Polymers': {
  concepts: ['Addition polymerisation: alkenes; no by-product. Condensation: bifunctional monomers; water lost.','Thermoplastics: soften on heating (PVC, polythene, polystyrene). Thermosetting: rigid network (Bakelite, urea-formaldehyde).','Natural rubber: cis-polyisoprene; vulcanisation with S → crosslinks → stronger.','Biodegradable: PHBV. Non-biodegradable: polythene, PVC, Nylon.','Rubber: elastomer (can stretch 5× and recover); vulcanised for durability.'],
  formulas: [
    {name:'Nylon-6,6 monomers',eq:'Hexamethylenediamine [H₂N(CH₂)₆NH₂] + Adipic acid [HOOC(CH₂)₄COOH] → −NH(CH₂)₆NHCO(CH₂)₄CO−ₙ + H₂O',note:''},
    {name:'Nylon-6 monomer',eq:'Caprolactam (ring opens) → −NH(CH₂)₅CO−ₙ',note:'Addition polymer despite name'},
    {name:'Dacron (Terylene)',eq:'Ethylene glycol + Terephthalic acid → −OCH₂CH₂OOCΦCO−ₙ + H₂O',note:'Polyester'},
    {name:'Natural rubber',eq:'cis-1,4-polyisoprene; monomer = isoprene (2-methylbuta-1,3-diene)',note:''},
    {name:'Bakelite',eq:'Phenol + formaldehyde → 3D crosslinked network (thermosetting)',note:''},
  ],
  notes: ['Polythene: low density (branched, LDPE) and high density (linear, HDPE).','PVC: addition polymer; rigid; used in pipes, flooring.','Teflon (PTFE): addition polymer of CF₂=CF₂; non-stick, chemically inert.','Buna-S (SBR): butadiene + styrene; tyre rubber.','Buna-N (NBR): butadiene + acrylonitrile; oil-resistant.'],
  pyqs: [
    {year:'2022',q:'Nylon-6,6 is:',opts:['Condensation polymer','Addition polymer','Natural polymer','Elastomer'],ans:0,exp:'Nylon-6,6: condensation of two different bifunctional monomers.'},
    {year:'2021',q:'Vulcanisation involves:',opts:['S crosslinks','Carbon black addition','Hydrogenation','Copolymerisation'],ans:0,exp:'Vulcanisation: sulphur crosslinks between polyisoprene chains.'},
    {year:'2020',q:'Bakelite is:',opts:['Thermosetting','Thermoplastic','Elastomer','Fibre'],ans:0,exp:'Bakelite: 3D network → thermosetting → cannot be remoulded.'},
  ],
  tips: ['Nylon-6,6: condensation; Polythene: addition.','Thermosetting: Bakelite, melamine. Thermoplastic: PVC, polythene.'],
},

'Chemistry in Everyday Life': {
  concepts: ['Drugs: interact with biological targets (enzymes, receptors, nucleic acids).','Antibiotics: kill/inhibit bacteria; penicillin (cell wall), chloramphenicol (ribosome).','Analgesics: paracetamol, aspirin (non-narcotic); morphine, codeine (narcotic).','Antacids: neutralise HCl; Mg(OH)₂, Al(OH)₃, NaHCO₃, CaCO₃.','Soaps/detergents: micelle formation around grease (hydrophobic tail inward).'],
  formulas: [
    {name:'Soap structure',eq:'RCOONa: hydrophobic tail (hydrocarbon) + hydrophilic head (−COO⁻Na⁺)',note:''},
    {name:'Soap scum',eq:'2RCOO⁻Na⁺ + CaCl₂ → (RCOO)₂Ca↓(scum) + 2NaCl',note:'Hard water: Ca²⁺/Mg²⁺ → scum'},
    {name:'Detergent advantage',eq:'R−C₆H₄−SO₃⁻Na⁺ (sulfonate): soluble Ca/Mg salts → works in hard water',note:''},
    {name:'Antacid reaction',eq:'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O  |  NaHCO₃ + HCl → NaCl + H₂O + CO₂',note:''},
  ],
  notes: ['Penicillin: β-lactam ring; inhibits transpeptidase → cell wall synthesis blocked.','Sulfa drugs: competitive inhibitors of enzyme making folic acid in bacteria.','Aspirin: acetylsalicylic acid; analgesic + antipyretic + anti-inflammatory + anticoagulant.','Antifertility drugs: synthetic estrogen/progesterone.','Food preservatives: sodium benzoate, sodium metabisulphite.','Artificial sweeteners: saccharin (300× sweet), aspartame (160×), sucralose (600×).'],
  pyqs: [
    {year:'2022',q:'Aspirin is:',opts:['Analgesic and antipyretic','Only analgesic','Only antipyretic','Antibiotic'],ans:0,exp:'Aspirin: analgesic + antipyretic + anti-inflammatory.'},
    {year:'2021',q:'Soaps don\'t work in hard water because:',opts:['Form insoluble Ca/Mg salts','Too concentrated','Need high T','Acidic'],ans:0,exp:'Ca²⁺/Mg²⁺ + soap → insoluble scum → no micelle formation.'},
    {year:'2020',q:'Penicillin acts by:',opts:['Inhibiting cell wall synthesis','Disrupting DNA','Blocking ribosome','Inhibiting folic acid enzyme'],ans:0,exp:'Penicillin: inhibits transpeptidase → cell wall synthesis.'},
  ],
  tips: ['Soaps: scum in hard water; detergents work in hard water.','Aspirin: analgesic + antipyretic + anticoagulant.'],
},


// ═══════════════════════════════════════════
// BIOLOGY — CLASS 11 (22 chapters)
// ═══════════════════════════════════════════

'The Living World': {
  concepts: ['Biology: study of life. Characteristics: growth, metabolism, reproduction, response to stimuli, homeostasis.','Taxonomy: classification; Nomenclature: naming; Identification; Classification; Characterisation.','Binomial nomenclature (Carolus Linnaeus, 1758): genus + species; italics in print; genus capitalised.','Hierarchy: Kingdom → Phylum → Class → Order → Family → Genus → Species (most specific).','Species: basic taxonomic unit; organisms capable of interbreeding to produce fertile offspring.'],
  formulas: [
    {name:'Taxonomic hierarchy mnemonic',eq:'King Philip Came Over For Good Soup (K-P-C-O-F-G-S)',note:'Kingdom→Phylum→Class→Order→Family→Genus→Species'},
    {name:'Mango classification',eq:'Plantae → Angiospermae → Dicotyledonae → Sapindales → Anacardiaceae → Mangifera → indica',note:''},
    {name:'Human classification',eq:'Animalia → Chordata → Mammalia → Primates → Hominidae → Homo → sapiens',note:''},
  ],
  notes: ['Metabolism: sum of all chemical reactions; unique to living organisms; best defining criterion.','Reproduction not universal (mules, worker bees) → not absolute criterion.','Consciousness (response to stimuli) is another universal criterion.','Herbarium: pressed dried plant specimens. Museum: preserved specimens. Zoo: living animals. Botanical garden: living plants.','Biodiversity: variety at genetic, species, and ecosystem levels.'],
  pyqs: [
    {year:'2022',q:'Scientific name of humans:',opts:['Homo sapiens','Homo erectus','Homo habilis','Pan troglodytes'],ans:0,exp:'Modern humans: Homo sapiens (sapiens = wise).'},
    {year:'2021',q:'Most fundamental criterion of life:',opts:['Metabolism','Reproduction','Movement','Growth'],ans:0,exp:'Metabolism universal; reproduction absent in some living organisms (mules).'},
    {year:'2020',q:'Binomial nomenclature introduced by:',opts:['Carolus Linnaeus','Darwin','Haeckel','Aristotle'],ans:0,exp:'Linnaeus introduced binomial nomenclature (1758).'},
    {year:'2019',q:'Lowest taxonomic category:',opts:['Species','Genus','Family','Order'],ans:0,exp:'Species is the lowest and most specific taxonomic unit.'},
  ],
  tips: ['Kingdom highest; Species lowest.','Metabolism = most fundamental characteristic.'],
},

'Biological Classification': {
  concepts: ['Whittaker 5-kingdom: Monera, Protista, Fungi, Plantae, Animalia (1969).','Monera: prokaryotes (bacteria + cyanobacteria + archaebacteria); no nucleus; 70S ribosomes.','Protista: unicellular eukaryotes (diatoms, dinoflagellates, euglenoids, slime moulds, protozoans).','Fungi: chitin cell wall; heterotrophic (saprotrophic); mycelium; spore formation.','Viruses: acellular; obligate intracellular parasites; not in any kingdom.'],
  formulas: [
    {name:'Kingdom mnemonic',eq:'My Plants Feel Partly Alive (Monera-Protista-Fungi-Plantae-Animalia)',note:''},
    {name:'Prokaryote vs Eukaryote',eq:'Prokaryote: no membrane-bound nucleus; 70S; circular DNA; no membrane organelles',note:'Eukaryote: true nucleus; 80S; linear DNA; membrane organelles'},
  ],
  notes: ['Archaebacteria: extreme environments — halophiles (high salt), thermoacidophiles (hot acid), methanogens (marsh gas).','Cyanobacteria (blue-green algae): photosynthetic prokaryotes; fix N₂; Nostoc, Anabaena.','Mycoplasma: smallest living cells; no cell wall; pleomorphic.','Viroids: only RNA, no protein coat; cause plant diseases (potato spindle tuber disease).','Prions: infectious proteins; cause scrapie, BSE, CJD.','Lichens: symbiosis algae + fungi (algae=phycobiont; fungi=mycobiont); bioindicators of SO₂ pollution.'],
  pyqs: [
    {year:'2022',q:'Mycoplasma characteristic:',opts:['No cell wall','No DNA','Multicellular','Eukaryotic'],ans:0,exp:'Mycoplasma: smallest living cell; lack cell wall → pleomorphic.'},
    {year:'2021',q:'Viroids differ from viruses: viroids lack:',opts:['Protein coat','RNA','DNA','Both RNA and DNA'],ans:0,exp:'Viroids: only RNA, no protein coat (unlike viruses).'},
    {year:'2020',q:'Lichens: good indicators of:',opts:['SO₂ pollution','Heavy metals','CO₂','Ozone'],ans:0,exp:'Lichens: very sensitive to SO₂; disappear in polluted air.'},
    {year:'2019',q:'Archaebacteria in hot acid springs:',opts:['Thermoacidophiles','Halophiles','Methanogens','Cyanobacteria'],ans:0,exp:'Thermoacidophiles: hot, acidic environments.'},
  ],
  tips: ['Viroid = RNA only; Prion = protein only.','Lichens = bioindicators of air quality.'],
},

'Plant Kingdom': {
  concepts: ['Algae: chlorophyll; aquatic; thallophytes. Bryophytes: first land plants; need water for reproduction. Pteridophytes: vascular; no seeds. Gymnosperms: naked seeds; Angiosperms: enclosed seeds.','Alternation of generations: gametophyte (n) and sporophyte (2n) alternate.','Dominant generation: Algae/Bryophytes=gametophyte; Pteridophytes/Gymnosperms/Angiosperms=sporophyte.','Economic importance: food, fibre, medicine, timber.'],
  formulas: [
    {name:'Classification summary',eq:'Algae(Thallophyta) → Bryophyta → Pteridophyta → Gymnospermae → Angiospermae',note:'Increasing complexity; land adaptation'},
    {name:'Ploidy alternation',eq:'Gametophyte (n) → fertilisation → Zygote (2n) → Sporophyte (2n) → meiosis → Spores (n) → Gametophyte',note:''},
    {name:'Algal pigments and storage',eq:'Chlorophyceae: chlorophyll a,b; starch | Phaeophyceae: fucoxanthin; laminarin | Rhodophyceae: phycoerythrin; floridean starch',note:''},
  ],
  notes: ['Bryophytes: amphibians of plant kingdom; have rhizoids, not true roots.','Pteridophytes: first vascular plants; Selaginella, Equisetum, Dryopteris.','Gymnosperms: male cone + female cone; wind-pollinated; Pinus, Cycas, Ginkgo.','Angiosperms: flower; fruit encloses seed; double fertilisation; most successful group.','Heterospory: two types of spores (microspores and megaspores); precursor to seed habit.'],
  pyqs: [
    {year:'2022',q:'Dominant generation in bryophytes:',opts:['Gametophyte','Sporophyte','Both equal','Depends on species'],ans:0,exp:'Bryophytes: gametophyte is dominant, free-living generation.'},
    {year:'2021',q:'Algae with fucoxanthin (brown pigment):',opts:['Phaeophyceae','Chlorophyceae','Rhodophyceae','Cyanobacteria'],ans:0,exp:'Phaeophyceae (brown algae): fucoxanthin gives brown colour.'},
    {year:'2020',q:'First vascular plants:',opts:['Pteridophytes','Bryophytes','Gymnosperms','Algae'],ans:0,exp:'Pteridophytes: first plants with vascular tissue (xylem + phloem).'},
    {year:'2019',q:'Double fertilisation is a feature of:',opts:['Angiosperms','Gymnosperms','Pteridophytes','Bryophytes'],ans:0,exp:'Double fertilisation: unique to angiosperms (one sperm+egg; one+polar nuclei).'},
  ],
  tips: ['Bryophytes = amphibians of plant kingdom.','Double fertilisation = angiosperms only.'],
},

'Animal Kingdom': {
  concepts: ['Classification based on: body symmetry, coelom, notochord, segmentation, diploblastic/triploblastic.','Phyla: Porifera, Coelenterata, Platyhelminthes, Nematoda, Annelida, Arthropoda, Mollusca, Echinodermata, Chordata.','Arthropoda: largest phylum; exoskeleton; jointed legs.','Chordata: notochord, dorsal nerve cord, pharyngeal gill slits at some stage.','Mammals: homeotherms; mammary glands; hair; diaphragm.'],
  formulas: [
    {name:'Key characteristics',eq:'Porifera: pores + spongocoel + choanocytes | Coelenterata: cnidoblasts (stinging cells) | Echinodermata: water vascular system',note:''},
    {name:'Body cavities',eq:'Acoelomate: no coelom (Platyhelminthes) | Pseudocoelomate: false coelom (Nematoda) | Coelomate: true coelom lined by mesoderm',note:''},
    {name:'Symmetry',eq:'Porifera: asymmetrical | Coelenterata,Echinodermata: radial | Others: bilateral',note:''},
  ],
  notes: ['Porifera (sponges): cellular organisation; hermaphrodite; canal system; spicules.','Coelenterata: diploblastic; cnidoblasts; polymorphism (polyp + medusa).','Platyhelminthes: flatworms; acoelomate; parasitic (Taenia, Fasciola).','Nematoda: roundworms; Ascaris; pseudocoelomate; complete digestive system.','Annelida: segmented worms; Earthworm, Leech; closed circulatory system.','Arthropoda: jointed appendages; open circulation; Prawn, Cockroach, Butterfly.','Mollusca: soft body; mantle; Pila, Octopus, Mytilus.'],
  pyqs: [
    {year:'2022',q:'Largest animal phylum:',opts:['Arthropoda','Chordata','Mollusca','Nematoda'],ans:0,exp:'Arthropoda: >80% of all known animal species.'},
    {year:'2021',q:'Water vascular system in:',opts:['Echinodermata','Arthropoda','Mollusca','Annelida'],ans:0,exp:'Echinodermata: water vascular system for locomotion and feeding.'},
    {year:'2020',q:'Cnidoblasts characteristic of:',opts:['Coelenterata','Porifera','Platyhelminthes','Annelida'],ans:0,exp:'Coelenterata: cnidoblasts (stinging cells) for prey capture.'},
    {year:'2019',q:'Notochord present throughout life in:',opts:['Amphioxus (Branchiostoma)','Frog','Shark','Pigeon'],ans:0,exp:'Branchiostoma (lancelet): notochord persists from head to tail throughout life.'},
  ],
  tips: ['Arthropoda = largest phylum.','Echinodermata = water vascular system.'],
},

'Morphology of Flowering Plants': {
  concepts: ['Root: absorption; types — tap (dicot), fibrous (monocot), adventitious. Modifications: storage, support, parasitism.','Stem: support; bears leaves, buds, flowers. Modifications: thorns, tendrils, tubers, corms.','Leaf: photosynthesis; parts: petiole, lamina, leaf base. Modifications: spines, tendrils, scale leaves.','Flower: reproductive organ; sepals+petals+stamens+carpels.','Fruit: mature ovary; seed: mature ovule.'],
  formulas: [
    {name:'Floral formula symbols',eq:'K=calyx, C=corolla, A=androecium, G=gynoecium | ⊕=actinomorphic | %= zygomorphic | ♂=male | ♀=female | ☿=bisexual',note:''},
    {name:'Floral formula: Solanaceae',eq:'⊕ K₍₅₎ C₍₅₎ A₅ G₍₂₎',note:'Tomato, potato, brinjal family'},
    {name:'Floral formula: Fabaceae',eq:'% K₅ C₁₊₂₊₂ A₍₉₎₊₁ G₁',note:'Pea family; papilionaceous corolla'},
    {name:'Phyllotaxy types',eq:'Alternate (sunflower), Opposite (guava), Whorled (Alstonia)',note:''},
  ],
  notes: ['Venation: reticulate (dicot); parallel (monocot).','Monocot stem: scattered vascular bundles; dicot: ring arrangement.','Modifications of roots: carrot,radish (storage); Banyan (prop roots); Mangrove (pneumatophores).','Modifications of stem: potato,ginger (underground); Onion (bulb); Cactus stem (photosynthesis); Tendrils of cucumber.','Modifications of leaves: spines of cactus; Pitcher plant (insectivorous); Tendrils of pea.'],
  pyqs: [
    {year:'2022',q:'Parallel venation in:',opts:['Wheat','Mango','Peepal','Rose'],ans:0,exp:'Monocots like wheat: parallel venation.'},
    {year:'2021',q:'Ginger is a modification of:',opts:['Stem (rhizome)','Root','Leaf','Flower'],ans:0,exp:'Ginger: underground stem (rhizome); has nodes and internodes.'},
    {year:'2020',q:'Sweet potato is modified:',opts:['Root','Stem','Leaf','Fruit'],ans:0,exp:'Sweet potato: modified storage root (fusiform).'},
    {year:'2019',q:'Pea tendril is modified:',opts:['Leaf','Stem','Stipule','Petiole'],ans:0,exp:'Pea: leaf tendrils (leaflets modified into tendrils).'},
  ],
  tips: ['Ginger/potato = stem modifications; carrot/sweet potato = root modifications.','Reticulate = dicot; parallel = monocot venation.'],
},

'Anatomy of Flowering Plants': {
  concepts: ['Tissues: meristematic (dividing) and permanent (non-dividing).','Simple permanent tissues: parenchyma (storage/photosynthesis), collenchyma (support), sclerenchyma (mechanical support).','Complex permanent tissues: xylem (water+mineral transport) and phloem (food transport).','Dicot stem: vascular bundles in ring with pith; Monocot stem: scattered bundles; no pith distinct.','Annual rings in wood: due to activity of vascular cambium.'],
  formulas: [
    {name:'Xylem components',eq:'Tracheids + Vessels (dead) + Xylem fibre + Xylem parenchyma (living)',note:'Tracheids: primitive; Vessels: advanced; conduct water upward'},
    {name:'Phloem components',eq:'Sieve tubes + Companion cells + Phloem fibre + Phloem parenchyma',note:'Sieve tubes: enucleate; companion cells: nucleated, control sieve tubes'},
    {name:'Bark',eq:'Cork (phellem) + Cork cambium (phellogen) + Secondary cortex (phelloderm) = Periderm',note:''},
  ],
  notes: ['Stomata: guard cells control opening/closing; K⁺ pump mechanism.','Casparian strip: in endodermis; prevents apoplast movement of water.','Apoplast pathway: through cell walls. Symplast: through cytoplasm and plasmodesmata.','Secondary growth: due to vascular cambium (wood) and cork cambium (bark).','Heartwood (duramen): dark, non-functional xylem. Sapwood (alburnum): light, functional.'],
  pyqs: [
    {year:'2022',q:'Conducting tissue in xylem:',opts:['Vessels and tracheids','Only parenchyma','Only fibres','Sieve tubes'],ans:0,exp:'Xylem: tracheids and vessels conduct water; dead cells.'},
    {year:'2021',q:'Companion cells associated with:',opts:['Sieve tubes','Tracheids','Vessels','Guard cells'],ans:0,exp:'Companion cells: nucleated; closely associated with enucleate sieve tubes.'},
    {year:'2020',q:'Casparian strip present in:',opts:['Endodermis','Epidermis','Cortex','Pericycle'],ans:0,exp:'Casparian strip: in endodermal cell walls; prevents apoplast water movement.'},
    {year:'2019',q:'Annual rings formed by activity of:',opts:['Vascular cambium','Cork cambium','Apical meristem','Lateral meristem'],ans:0,exp:'Vascular cambium: seasonal activity → annual rings in wood.'},
  ],
  tips: ['Xylem conducts water (upward); Phloem conducts food (bidirectional).','Casparian strip = endodermis = forces apoplast into symplast.'],
},

'Cell Cycle and Cell Division': {
  concepts: ['Cell cycle: G₁ (growth) → S (DNA synthesis) → G₂ (preparation) → M (mitosis/meiosis).','Mitosis: equational division; 2n → 2n; for growth, repair, asexual reproduction.','Meiosis: reductional division; 2n → n; for gamete formation; 2 divisions (Meiosis I + II).','Meiosis I: homologs separate (reductional). Meiosis II: chromatids separate (like mitosis).','Crossing over (in Prophase I): genetic recombination; exchange between homologous chromosomes.'],
  formulas: [
    {name:'Cell cycle duration',eq:'S phase: ~10–12 h | G₁: variable (hours to years) | G₂: ~4 h | M phase: ~1 h',note:''},
    {name:'Mitosis stages',eq:'Prophase → Metaphase → Anaphase → Telophase | PMAT mnemonic',note:''},
    {name:'Meiosis I stages',eq:'Prophase I: Leptotene→Zygotene→Pachytene→Diplotene→Diakinesis | then M-A-T',note:''},
    {name:'Significance of meiosis',eq:'Maintains chromosome number | Generates genetic variation (crossing over, independent assortment)',note:''},
  ],
  notes: ['G₀ phase: cells that have exited cell cycle (quiescent); neurons, muscle cells.','S phase: DNA replication occurs; each chromosome replicates → 2 sister chromatids.','Synapsis (Zygotene): pairing of homologous chromosomes.','Bivalent/tetrad (Pachytene): paired homologs; site of crossing over.','Chiasmata (Diplotene): visible crossing-over points.','Synaptonemal complex: protein structure holding homologs during Prophase I.'],
  pyqs: [
    {year:'2022',q:'DNA synthesis occurs in:',opts:['S phase','G₁ phase','G₂ phase','M phase'],ans:0,exp:'S (synthesis) phase: DNA replication.'},
    {year:'2021',q:'Crossing over occurs in:',opts:['Pachytene of Meiosis I','Metaphase II','Anaphase I','Prophase of mitosis'],ans:0,exp:'Crossing over: Pachytene of Prophase I (when homologs are paired).'},
    {year:'2020',q:'Mitosis results in:',opts:['2 diploid cells identical to parent','2 haploid cells','4 haploid cells','4 diploid cells'],ans:0,exp:'Mitosis: 1 cell → 2 identical diploid daughter cells.'},
    {year:'2019',q:'Reduction in chromosome number occurs at:',opts:['Meiosis I','Meiosis II','Mitosis','S phase'],ans:0,exp:'Meiosis I: homologous chromosomes separate → 2n→n (reductional division).'},
  ],
  tips: ['Crossing over = Pachytene (Prophase I).','Meiosis I = reductional; Meiosis II = equational.'],
},

'Transport in Plants': {
  concepts: ['Osmosis: movement of water from high ψ_w to low ψ_w through semipermeable membrane.','Water potential ψ_w = ψ_s + ψ_p (solute + pressure potential).','Transpiration: loss of water vapour from aerial parts; creates transpiration pull.','Translocation of sugars: phloem; pressure flow hypothesis; bidirectional.','Mineral absorption: passive (diffusion) and active (against gradient, energy-dependent).'],
  formulas: [
    {name:'Water potential',eq:'ψ_w = ψ_s + ψ_p  |  ψ_s = −iCRT  (always negative)  |  ψ_p = turgor pressure',note:'Water moves from high ψ_w to low ψ_w'},
    {name:'Osmotic pressure',eq:'π = iCRT  |  ψ_s = −π',note:''},
    {name:'Pressure flow hypothesis',eq:'Loading of sugar in phloem (source) → ↑solute → ↓ψ_w → water enters → ↑pressure → flow to sink',note:'Munch hypothesis'},
    {name:'Transpiration rate factors',eq:'Temperature↑, humidity↓, wind↑, light↑ → transpiration↑',note:''},
  ],
  notes: ['Turgid cell: positive ψ_p (wall pressure). Flaccid cell: ψ_p = 0.','Plasmolysis: cell in hypertonic solution → water leaves → protoplast shrinks → detaches from wall.','Apoplast: cell wall + intercellular spaces. Symplast: cytoplasm + plasmodesmata.','Transpiration pull (cohesion-tension theory): explains upward movement of water in tall trees.','Active absorption: against concentration gradient; requires ATP; carrier proteins.'],
  pyqs: [
    {year:'2022',q:'Water moves from soil to root by:',opts:['Osmosis (high ψ_w → low ψ_w)','Active transport only','Transpiration pull only','Diffusion of H⁺'],ans:0,exp:'Osmosis: soil water potential > root cell water potential.'},
    {year:'2021',q:'Pressure flow hypothesis explains transport in:',opts:['Phloem','Xylem','Both','Neither'],ans:0,exp:'Pressure flow (Munch): translocation of sugars in phloem.'},
    {year:'2020',q:'Transpiration pull theory: related to which property of water?',opts:['Cohesion-tension','Surface tension only','Adhesion only','Viscosity'],ans:0,exp:'Cohesion-tension theory: water cohesion + leaf tension creates pull.'},
    {year:'2019',q:'Stomatal opening mechanism involves:',opts:['K⁺ influx into guard cells','K⁺ efflux','Ca²⁺ influx','Na⁺ influx'],ans:0,exp:'K⁺ pumped into guard cells → ↓ψ_w → water enters → stomata open.'},
  ],
  tips: ['Water always moves high ψ_w → low ψ_w.','Phloem: bidirectional (pressure flow); Xylem: unidirectional upward.'],
},

'Mineral Nutrition': {
  concepts: ['Essential elements: 17 essential for plants (C,H,O from air/water; rest from soil).','Macronutrients (>1 g/kg DW): N, P, K, Ca, Mg, S. Micronutrients (<1 g/kg): Fe, Mn, Cu, Zn, Mo, B, Cl, Ni.','Nitrogen fixation: conversion of N₂ to NH₃; Rhizobium (symbiotic with legumes); Azotobacter (free-living).','Nitrification: NH₄⁺→NO₂⁻ (Nitrosomonas) → NO₃⁻ (Nitrobacter).','Nitrogen cycle: fixation → nitrification → assimilation → ammonification → denitrification.'],
  formulas: [
    {name:'Nitrogen fixation',eq:'N₂ + 8H⁺ + 8e⁻ + 16ATP → 2NH₃ + H₂ + 16ADP + 16Pᵢ  (nitrogenase enzyme)',note:'Requires anaerobic conditions; leghemoglobin in root nodules protects nitrogenase'},
    {name:'Deficiency symptoms',eq:'N: chlorosis (yellowing) | P: purple leaves | K: necrosis of leaf tips | Mg: interveinal chlorosis | Fe: young leaf chlorosis',note:''},
  ],
  notes: ['Leghemoglobin: pink pigment in root nodules; scavenges O₂ to protect nitrogenase.','Denitrification: Pseudomonas converts NO₃⁻ → N₂ (released to atmosphere).','Ammonification: decomposers convert organic N → NH₄⁺.','Critical concentration: minimum element concentration for normal growth.','Hydroponics: growing plants in nutrient solution without soil.'],
  pyqs: [
    {year:'2022',q:'Nitrogenase enzyme is protected from O₂ by:',opts:['Leghemoglobin','Haemoglobin','Myoglobin','Cytochrome'],ans:0,exp:'Leghemoglobin in root nodules: maintains low O₂; protects nitrogenase.'},
    {year:'2021',q:'Nitrogen-fixing organism symbiotic with legumes:',opts:['Rhizobium','Azotobacter','Clostridium','Nitrosomonas'],ans:0,exp:'Rhizobium: symbiotic N-fixer in legume root nodules.'},
    {year:'2020',q:'Nitrification: NH₄⁺ → NO₂⁻ by:',opts:['Nitrosomonas','Nitrobacter','Rhizobium','Pseudomonas'],ans:0,exp:'Nitrosomonas: NH₄⁺ → NO₂⁻; Nitrobacter: NO₂⁻ → NO₃⁻.'},
    {year:'2019',q:'Deficiency of N causes:',opts:['Chlorosis (yellowing)','Necrosis','Purple leaves','Wilting'],ans:0,exp:'N deficiency: chlorosis — yellowing due to reduced chlorophyll.'},
  ],
  tips: ['Rhizobium: symbiotic; Azotobacter: free-living N₂ fixers.','Leghemoglobin: protects nitrogenase from O₂.'],
},

'Photosynthesis in Higher Plants': {
  concepts: ['Photosynthesis: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.','Light reactions (thylakoid): photolysis of water, O₂ release, ATP + NADPH formation.','Calvin cycle (stroma): CO₂ fixation by RuBisCO; uses 3ATP + 2NADPH per CO₂.','C3: first product 3-PGA. C4: first product OAA (4C). CAM: nocturnal CO₂ fixation.','PS I (700 nm, P700) and PS II (680 nm, P680) work in series (Z-scheme).'],
  formulas: [
    {name:'Photosynthesis equation',eq:'6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂',note:''},
    {name:'Light reaction products',eq:'12H₂O → 24H⁺ + 24e⁻ + 6O₂ (PS II) | 18ATP + 12NADPH produced per C₃H₆O₃',note:''},
    {name:'Calvin cycle ATP/NADPH',eq:'3 ATP + 2 NADPH per CO₂ fixed | 18 ATP + 12 NADPH for 1 glucose',note:''},
    {name:'C4 pathway',eq:'CO₂+PEP →(PEP carboxylase,mesophyll) OAA → malate → bundle sheath → CO₂ → Calvin cycle',note:'PEP carboxylase: higher affinity for CO₂; no photorespiration'},
    {name:'Emerson enhancement effect',eq:'Rate with 680+700 nm > sum of rates individually',note:'Evidence for two photosystems'},
  ],
  notes: ['PS II comes first in Z-scheme (despite lower number); P680 → excitation → electron transfer.','O₂ from photolysis of water at PS II (not CO₂ or CO).','RuBisCO: most abundant enzyme on Earth; fixes CO₂ in Calvin cycle; can also react with O₂ (photorespiration).','C4 plants: sugarcane, maize, sorghum; efficient in hot, dry, high-light; no photorespiration.','CAM plants: cactus, pineapple, Agave; stomata open at night.'],
  pyqs: [
    {year:'2022',q:'Site of light reactions:',opts:['Thylakoid membranes','Stroma','Cytoplasm','Mitochondria'],ans:0,exp:'Light reactions: thylakoid membranes (grana stacks).'},
    {year:'2021',q:'First CO₂ fixation product in C3 plants:',opts:['3-PGA (3-phosphoglycerate)','OAA','Malate','Pyruvate'],ans:0,exp:'C3: RuBisCO + CO₂ + RuBP → two 3-PGA molecules.'},
    {year:'2020',q:'O₂ in photosynthesis comes from:',opts:['Water','CO₂','Both','Glucose'],ans:0,exp:'Photolysis of H₂O at PS II → O₂ released.'},
    {year:'2019',q:'PEP carboxylase in ___ plants:',opts:['C4','C3','CAM only','Bryophytes'],ans:0,exp:'C4 plants: PEP carboxylase in mesophyll cells; high CO₂ affinity.'},
  ],
  tips: ['PS II → 680 nm; PS I → 700 nm.','C4: maize, sugarcane; no photorespiration.'],
},

'Respiration in Plants': {
  concepts: ['Aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36–38 ATP.','Glycolysis (cytoplasm): glucose → 2 pyruvate; net 2 ATP + 2 NADH.','Krebs cycle (mitochondrial matrix): 2 acetyl-CoA → 6CO₂ + 2 ATP + 8 NADH + 2 FADH₂.','Electron Transport Chain (ETC, inner mitochondrial membrane): NADH → 2.5 ATP; FADH₂ → 1.5 ATP.','Anaerobic: glycolysis → fermentation (yeast: ethanol+CO₂; muscle: lactic acid).'],
  formulas: [
    {name:'Overall aerobic respiration',eq:'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36–38 ATP',note:''},
    {name:'Glycolysis net yield',eq:'1 glucose → 2 pyruvate + 2 ATP(net) + 2 NADH',note:'Substrate-level phosphorylation'},
    {name:'Krebs cycle (per acetyl-CoA)',eq:'1 acetyl-CoA → 2CO₂ + 3NADH + 1FADH₂ + 1GTP',note:'Per glucose: ×2 = 6CO₂+8NADH+2FADH₂+2GTP'},
    {name:'ATP from ETC',eq:'1 NADH → ~2.5 ATP | 1 FADH₂ → ~1.5 ATP (chemiosmosis)',note:''},
    {name:'Total ATP (approximate)',eq:'Glycolysis: 2 | Krebs: 2 | ETC: 32–34 | Total: ~36–38 ATP per glucose',note:''},
    {name:'RQ (Respiratory Quotient)',eq:'RQ = CO₂ evolved / O₂ consumed | Carbohydrate: 1 | Fat: <1 (0.7) | Protein: ~0.9',note:''},
  ],
  notes: ['Acetyl-CoA entry to Krebs: pyruvate → acetyl-CoA + CO₂ (pyruvate dehydrogenase; mitochondrial matrix).','Oxidative phosphorylation: ATPase (ATP synthase) uses proton gradient → ATP.','Fermentation: anaerobic; inefficient (only 2 ATP); ethanol or lactic acid.','Amphibolic pathway: glycolysis can be used for biosynthesis (fat synthesis uses acetyl-CoA).'],
  pyqs: [
    {year:'2022',q:'Glycolysis occurs in:',opts:['Cytoplasm','Mitochondria','Nucleus','Chloroplast'],ans:0,exp:'Glycolysis: in cytosol (cytoplasm); no organelle needed.'},
    {year:'2021',q:'RQ of carbohydrate:',opts:['1','0.7','0.9','1.5'],ans:0,exp:'Carbohydrate: CO₂/O₂ = 1 (equal moles).'},
    {year:'2020',q:'Pyruvate dehydrogenase acts in:',opts:['Mitochondrial matrix','Cytoplasm','Thylakoid','Nucleus'],ans:0,exp:'Pyruvate → Acetyl-CoA: in mitochondrial matrix.'},
    {year:'2019',q:'Fermentation in yeast produces:',opts:['Ethanol + CO₂','Lactic acid','Acetyl-CoA','Pyruvate only'],ans:0,exp:'Yeast fermentation: glucose → ethanol + CO₂ (anaerobic).'},
  ],
  tips: ['Glycolysis: cytoplasm; Krebs: mitochondrial matrix; ETC: inner mitochondrial membrane.','RQ: carbohydrate=1; fat<1; protein~0.9.'],
},

'Plant Growth and Development': {
  concepts: ['Growth: irreversible increase in size/mass. Phases: meristematic → elongation → maturation.','Plant growth regulators (PGRs): auxins, gibberellins, cytokinins, ABA, ethylene.','Auxin (IAA): apical dominance; phototropism; root initiation; inhibits lateral bud growth.','Gibberellin: stem elongation; seed germination; parthenocarpy; breaks dormancy.','Cytokinin: cell division; delays senescence; promotes lateral bud growth.','ABA: abscisic acid; stress hormone; closes stomata; seed dormancy.','Ethylene: fruit ripening; promotes senescence; triple response in seedlings.'],
  formulas: [
    {name:'Arithmetic growth',eq:'Lt = L₀ + rt  (constant rate of elongation)',note:'r = growth rate constant'},
    {name:'Geometric (exponential) growth',eq:'W_t = W₀e^(r_t)',note:'r = relative growth rate; typical for early growth'},
    {name:'PGR summary',eq:'Auxin: cell elongation | Gibberellin: elongation + germination | Cytokinin: division | ABA: inhibition | Ethylene: ripening',note:''},
    {name:'Photoperiodism',eq:'SDP (short day): flower when night > critical | LDP (long day): flower when night < critical | Day-neutral: independent',note:''},
  ],
  notes: ['Apical dominance: auxin from apex inhibits lateral bud growth; remove apex → lateral buds grow.','Bolting (premature elongation of internodes): caused by gibberellins.','Vernalisation: low temperature treatment to induce flowering; requirement in some plants.','Senescence: aging; ABA and ethylene promote; cytokinins delay.','Phytochrome: photoreceptor for photoperiodism; P_r ↔ P_fr interconversion.'],
  pyqs: [
    {year:'2022',q:'Hormone promoting fruit ripening:',opts:['Ethylene','Auxin','Gibberellin','Cytokinin'],ans:0,exp:'Ethylene: promotes fruit ripening; used commercially (calcium carbide → acetylene).'},
    {year:'2021',q:'Stomata close in response to:',opts:['ABA','Auxin','Cytokinin','Gibberellin'],ans:0,exp:'ABA (abscisic acid): stress hormone; triggers stomatal closure.'},
    {year:'2020',q:'Apical dominance is due to:',opts:['Auxin from apex','Gibberellin','Cytokinin','ABA'],ans:0,exp:'Auxin (IAA) from apical bud inhibits lateral bud growth.'},
    {year:'2019',q:'Bolting (internodal elongation) caused by:',opts:['Gibberellins','Auxins','Cytokinins','ABA'],ans:0,exp:'Gibberellins: promote stem elongation → bolting.'},
  ],
  tips: ['ABA = stress hormone; closes stomata; seed dormancy.','Ethylene = ripening; also promotes senescence.'],
},

'Digestion and Absorption': {
  concepts: ['Alimentary canal: mouth → pharynx → oesophagus → stomach → small intestine → large intestine → anus.','Digestion: mechanical (grinding) + chemical (enzymatic hydrolysis).','Small intestine: main site of digestion and absorption; villi and microvilli increase surface area.','Enzymes: salivary amylase (starch), pepsin (proteins in stomach), pancreatic enzymes (all), intestinal enzymes.','Absorption: active transport (glucose, amino acids) and passive (fatty acids, glycerol).'],
  formulas: [
    {name:'Digestive enzymes and substrates',eq:'Salivary amylase: starch→maltose | Pepsin (pH 2): proteins | Trypsin/chymotrypsin: proteins | Pancreatic amylase: starch | Lipase: triglycerides | Lactase: lactose',note:''},
    {name:'HCl in stomach',eq:'Parietal cells secrete HCl; pH ~2; activates pepsinogen → pepsin; kills bacteria',note:''},
    {name:'Bile',eq:'Liver produces; stored in gall bladder; emulsifies fats (no enzymes in bile); bile salts + bile pigments',note:''},
    {name:'Absorption sites',eq:'Iron: duodenum | Glucose, AA: jejunum/ileum | Water, electrolytes: large intestine | Vitamin B12: ileum',note:''},
  ],
  notes: ['Brunner\'s glands: secrete alkaline mucus in duodenum (neutralises acidic chyme).','Crypts of Lieberkuhn: intestinal glands; secrete succus entericus (intestinal juice).','Lacteals: lymph vessels in villi; absorb fat (chylomicrons) → lymph → blood.','Rennin: enzyme in infants; coagulates milk protein (casein).','Mastication: chewing increases surface area; mixed with saliva → bolus.'],
  pyqs: [
    {year:'2022',q:'Emulsification of fats is done by:',opts:['Bile','Lipase','Pepsin','HCl'],ans:0,exp:'Bile: emulsifies fats into smaller droplets; no enzymatic activity.'},
    {year:'2021',q:'Enzyme that digests starch in mouth:',opts:['Salivary amylase','Pepsin','Trypsin','Sucrase'],ans:0,exp:'Salivary amylase (ptyalin): digests starch → maltose.'},
    {year:'2020',q:'HCl in stomach is secreted by:',opts:['Parietal (oxyntic) cells','Chief (peptic) cells','Goblet cells','G cells'],ans:0,exp:'Parietal cells: HCl. Chief cells: pepsinogen.'},
    {year:'2019',q:'Fat absorption occurs via:',opts:['Lacteals (lymphatics)','Blood capillaries','Portal vein directly','Mesenteric veins'],ans:0,exp:'Fats → chylomicrons → lacteals (lymph) → thoracic duct → blood.'},
  ],
  tips: ['Bile emulsifies; lipase digests fats.','Fat absorbed by lacteals; glucose/AA by blood capillaries.'],
},

'Breathing and Exchange of Gases': {
  concepts: ['Respiratory system: nasal cavity → pharynx → larynx → trachea → bronchi → bronchioles → alveoli.','Breathing: inspiration (diaphragm contracts + external intercostals contract → lung volume↑).','Expiration: passive; diaphragm relaxes → lung volume↓.','Gas exchange: O₂ and CO₂ by simple diffusion across alveolar membrane.','Transport: O₂ as oxyhaemoglobin (98.5%); CO₂ as bicarbonate (70%), dissolved (7%), carbaminohaemoglobin (23%).'],
  formulas: [
    {name:'Lung volumes',eq:'TV=500mL | IRV=3000mL | ERV=1100mL | RV=1200mL',note:'TV=tidal; IRV=inspiratory reserve; ERV=expiratory reserve; RV=residual'},
    {name:'Lung capacities',eq:'VC (vital) = TV+IRV+ERV = 4600 mL | TLC = VC+RV = 5800 mL | FRC = ERV+RV = 2300 mL',note:''},
    {name:'Oxyhaemoglobin dissociation',eq:'Sigmoid (S-shaped) curve | Bohr effect: ↑CO₂/↑H⁺/↑temp → right shift (↓O₂ affinity)',note:''},
    {name:'CO₂ transport',eq:'Bicarbonate: 70% | Carbaminohaemoglobin: 23% | Dissolved: 7%',note:'Chloride shift: HCO₃⁻ out of RBC, Cl⁻ in (Hamburger shift)'},
    {name:'pO₂ and pCO₂',eq:'Alveolar: pO₂=104mmHg, pCO₂=40mmHg | Venous blood: pO₂=40, pCO₂=45mmHg',note:''},
  ],
  notes: ['Alveolar surface: large area (~75 m²); one cell thick; rich blood supply → efficient diffusion.','Tidal volume: air in/out per normal breath (~500 mL).','Residual volume: cannot be expelled; keeps alveoli open.','Emphysema: damaged alveoli; reduced surface area; reduced breathing capacity.'],
  pyqs: [
    {year:'2022',q:'Vital capacity =',opts:['TV + IRV + ERV','TV + IRV','TV + ERV','IRV + ERV'],ans:0,exp:'VC = TV(500) + IRV(3000) + ERV(1100) = 4600 mL.'},
    {year:'2021',q:'Most CO₂ transported as:',opts:['Bicarbonate ions','Dissolved in plasma','Carbaminohaemoglobin','Carbonic acid'],ans:0,exp:'CO₂: 70% as HCO₃⁻ (bicarbonate) in plasma.'},
    {year:'2020',q:'O₂-Hb dissociation curve: Bohr effect (↑CO₂):',opts:['Right shift (↓affinity)','Left shift (↑affinity)','No change','S-curve becomes linear'],ans:0,exp:'Bohr effect: ↑CO₂/↑H⁺ → right shift → O₂ released to tissues.'},
    {year:'2019',q:'Tidal volume:',opts:['500 mL','3000 mL','1100 mL','1200 mL'],ans:0,exp:'Tidal volume: normal breathing volume ≈ 500 mL.'},
  ],
  tips: ['VC = TV + IRV + ERV = 4600 mL.','CO₂: 70% bicarbonate; O₂: 98.5% oxyhaemoglobin.'],
},

'Body Fluids and Circulation': {
  concepts: ['Blood: plasma (55%) + formed elements (45% — RBC, WBC, platelets).','Haemoglobin: in RBC; Fe²⁺-containing; transports O₂.','Heart: 4-chambered; right side: deoxygenated blood; left side: oxygenated.','Cardiac cycle: systole (contraction) + diastole (relaxation); ~0.8 s; ~72 beats/min.','ECG: P wave (atrial depolarisation), QRS (ventricular depolarisation), T wave (ventricular repolarisation).'],
  formulas: [
    {name:'Cardiac output',eq:'CO = Stroke volume × Heart rate  |  Normal: ~5 L/min (70 mL × 72 beats)',note:''},
    {name:'Blood pressure',eq:'Normal: 120/80 mmHg  (systolic/diastolic)',note:'Pulse pressure = 120−80 = 40 mmHg'},
    {name:'Blood components',eq:'Plasma: 90-92% water + proteins (albumin, globulin, fibrinogen) + glucose, ions, hormones',note:''},
    {name:'ABO blood groups',eq:'A: anti-B antibody | B: anti-A | AB: no antibodies | O: anti-A and anti-B',note:''},
    {name:'Rh factor',eq:'Rh+ : D antigen present | Rh−: absent | Erythroblastosis fetalis: Rh− mother, Rh+ fetus',note:''},
  ],
  notes: ['WBC types: neutrophils (most common, phagocytic), eosinophils (allergy), basophils (heparin/histamine), lymphocytes (immunity), monocytes (phagocytic).','Platelets: thrombocytes; blood clotting; 2.5 lakh/mm³.','Sinoatrial node (SA node): pacemaker; in right atrium; generates impulse.','AV node → Bundle of His → Purkinje fibres → ventricular contraction.','Lymph: plasma − proteins; bathes tissues; returned to blood via thoracic duct.'],
  pyqs: [
    {year:'2022',q:'Pacemaker of heart:',opts:['SA node','AV node','Bundle of His','Purkinje fibres'],ans:0,exp:'SA node (sinoatrial node): generates cardiac impulse; natural pacemaker.'},
    {year:'2021',q:'Universal donor blood group:',opts:['O','AB','A','B'],ans:0,exp:'O: no A or B antigens on RBC; can donate to all groups.'},
    {year:'2020',q:'Normal cardiac output:',opts:['~5 L/min','~1 L/min','~10 L/min','~0.5 L/min'],ans:0,exp:'CO = 70 mL × 72 beats/min ≈ 5 L/min.'},
    {year:'2019',q:'Erythroblastosis fetalis occurs when:',opts:['Rh− mother + Rh+ fetus','Rh+ mother + Rh− fetus','Both Rh+','Both Rh−'],ans:0,exp:'Rh− mother sensitised by Rh+ fetal blood → anti-Rh antibodies → 2nd pregnancy affected.'},
  ],
  tips: ['SA node = pacemaker; O = universal donor; AB = universal recipient.','Cardiac output = SV × HR ≈ 5 L/min.'],
},

'Excretory Products and their Elimination': {
  concepts: ['Kidney: functional unit = nephron. Urine formation: filtration → reabsorption → secretion.','Glomerular filtration: 180 L/day filtered; 1.5 L urine produced.','Loop of Henle: countercurrent mechanism; creates osmotic gradient in medulla.','Regulation: ADH (antidiuretic hormone) increases water reabsorption; aldosterone increases Na⁺ reabsorption.','Kidney failure treatment: dialysis (artificial kidney) or transplant.'],
  formulas: [
    {name:'Urine composition',eq:'Water (95%) + urea + creatinine + uric acid + NaCl + other salts',note:''},
    {name:'GFR (glomerular filtration rate)',eq:'~125 mL/min = ~180 L/day in healthy adult',note:''},
    {name:'Filtration fraction',eq:'GFR/renal plasma flow × 100 ≈ 19%',note:''},
    {name:'Countercurrent mechanism',eq:'Loop of Henle (descending: permeable to water, not solutes; ascending: impermeable to water, permeable to solutes) creates hyperosmotic medullary interstitium',note:''},
    {name:'ADH effect',eq:'ADH (vasopressin) from posterior pituitary → collecting duct permeable to water → concentrated urine',note:''},
  ],
  notes: ['Juxtaglomerular apparatus (JGA): regulates kidney function; secretes renin.','RAAS: renin → angiotensin I → ACE → angiotensin II → aldosterone (Na⁺ reabsorption, K⁺ secretion, BP↑).','Diabetes insipidus: low ADH → dilute, large volume urine.','Gout: excess uric acid → crystals in joints.','Ornithine cycle (urea cycle): liver converts NH₃ to urea (less toxic).'],
  pyqs: [
    {year:'2022',q:'Functional unit of kidney:',opts:['Nephron','Glomerulus','Bowman\'s capsule','Loop of Henle'],ans:0,exp:'Nephron: structural and functional unit of kidney.'},
    {year:'2021',q:'ADH promotes:',opts:['Water reabsorption in collecting duct','Na⁺ reabsorption','K⁺ secretion','GFR increase'],ans:0,exp:'ADH: makes collecting duct permeable to water → concentrated urine.'},
    {year:'2020',q:'GFR in healthy adult:',opts:['125 mL/min','1 mL/min','1250 mL/min','12.5 mL/min'],ans:0,exp:'GFR ≈ 125 mL/min ≈ 180 L/day.'},
    {year:'2019',q:'Renin secreted by:',opts:['Juxtaglomerular cells','Glomerulus','Collecting duct','Distal convoluted tubule'],ans:0,exp:'JG cells: secrete renin → RAAS → aldosterone → Na⁺ reabsorption.'},
  ],
  tips: ['Nephron = functional unit.','ADH → water reabsorption; Aldosterone → Na⁺ reabsorption.'],
},

'Locomotion and Movement': {
  concepts: ['Muscle types: skeletal (striated, voluntary), smooth (unstriated, involuntary), cardiac (striated, involuntary).','Sliding filament theory: actin slides over myosin; sarcomere shortens; no change in thick/thin filament length.','Neuromuscular junction: acetylcholine released → motor end plate → action potential → muscle contraction.','Joints: fibrous (immovable), cartilaginous (slightly movable), synovial (freely movable).','Disorders: myasthenia gravis, muscular dystrophy, tetany, arthritis, osteoporosis.'],
  formulas: [
    {name:'Sarcomere structure',eq:'Z line — I band — A band — H zone — A band — I band — Z line',note:'I band: only actin. A band: myosin+actin overlap. H zone: only myosin.'},
    {name:'Changes during contraction',eq:'I band shortens | H zone shortens | A band stays same | Sarcomere shortens',note:''},
    {name:'ATP in muscle contraction',eq:'ATP → ADP + Pᵢ + energy (myosin head bends) | Ca²⁺ from SR binds troponin → tropomyosin shifts → actin binding site exposed',note:''},
    {name:'Bone composition',eq:'~67% inorganic (Ca₃(PO₄)₂, CaCO₃) + ~33% organic (collagen)',note:''},
  ],
  notes: ['Troponin-tropomyosin: regulatory proteins on actin; normally block myosin binding sites.','Ca²⁺ from sarcoplasmic reticulum (SR) → binds troponin → exposes actin sites → cross-bridge formation.','Rigor mortis: after death; ATP depleted → myosin stays attached to actin → stiffness.','Synovial joints: ball-and-socket (shoulder, hip), hinge (knee, elbow), pivot (atlas-axis).','Human body: 206 bones; 639 muscles.'],
  pyqs: [
    {year:'2022',q:'During muscle contraction, which band does NOT change length?',opts:['A band','I band','H zone','Sarcomere'],ans:0,exp:'A band = constant length; contains entire myosin length. I band and H zone shorten.'},
    {year:'2021',q:'Ca²⁺ binds to ___ during muscle contraction:',opts:['Troponin','Tropomyosin','Actin','Myosin'],ans:0,exp:'Ca²⁺ binds troponin → shifts tropomyosin → exposes actin binding sites.'},
    {year:'2020',q:'Sliding filament theory: during contraction:',opts:['Actin slides over myosin','Myosin shortens','Both shorten','Neither slides'],ans:0,exp:'Actin (thin filaments) slide over myosin (thick); neither filament itself shortens.'},
    {year:'2019',q:'Ball-and-socket joint at:',opts:['Shoulder and hip','Knee','Elbow','Wrist'],ans:0,exp:'Ball-and-socket: shoulder and hip; allow movement in all planes.'},
  ],
  tips: ['A band: unchanged; I band and H zone: shorten during contraction.','Ca²⁺ → troponin → exposes actin → cross-bridge forms.'],
},

'Neural Control and Coordination': {
  concepts: ['Neuron: structural + functional unit of nervous system. Parts: dendrites, cell body, axon, terminal buttons.','Action potential: resting potential −70 mV; depolarisation (Na⁺ in) → +30 mV; repolarisation (K⁺ out).','Synapse: electrical signal → chemical signal (neurotransmitter) → next cell.','CNS: brain + spinal cord. PNS: cranial + spinal nerves + autonomic NS.','Reflex arc: receptor → afferent neuron → nerve centre → efferent neuron → effector.'],
  formulas: [
    {name:'Resting membrane potential',eq:'−70 mV; maintained by Na⁺-K⁺ ATPase (3Na⁺ out, 2K⁺ in)',note:''},
    {name:'Action potential',eq:'Depolarisation: Na⁺ influx → −70→+30 mV | Repolarisation: K⁺ efflux → back to −70 mV | Refractory period: cannot fire again immediately',note:''},
    {name:'Synapse',eq:'Axon terminal → synaptic vesicles release neurotransmitter → receptor on post-synaptic membrane',note:''},
    {name:'Brain regions',eq:'Cerebrum: voluntary actions, memory, intelligence | Cerebellum: coordination, balance | Medulla oblongata: heart rate, respiration | Hypothalamus: temperature, hunger, thirst',note:''},
  ],
  notes: ['All-or-nothing law: neuron fires completely or not at all; amplitude fixed once threshold reached.','Saltatory conduction: in myelinated fibres; impulse jumps between Nodes of Ranvier; faster.','Acetylcholine: major excitatory NT at NMJ and parasympathetic. Noradrenaline: sympathetic.','Eye: rods (low light, rhodopsin) and cones (colour, photopsin/iodopsin).','Ear: Organ of Corti (hearing) in cochlea; utricle+saccule+semicircular canals (balance).'],
  pyqs: [
    {year:'2022',q:'Resting membrane potential maintained by:',opts:['Na⁺-K⁺ ATPase pump','Ca²⁺ pump','Cl⁻ channels','K⁺ influx'],ans:0,exp:'Na⁺-K⁺ ATPase: 3Na⁺ out, 2K⁺ in per cycle → −70 mV maintained.'},
    {year:'2021',q:'Saltatory conduction in:',opts:['Myelinated nerves','Unmyelinated nerves','Both','Smooth muscle'],ans:0,exp:'Myelinated axons: impulse jumps between Nodes of Ranvier → faster conduction.'},
    {year:'2020',q:'Coordination and balance controlled by:',opts:['Cerebellum','Cerebrum','Medulla','Hypothalamus'],ans:0,exp:'Cerebellum: motor coordination, balance, posture.'},
    {year:'2019',q:'Neurotransmitter at neuromuscular junction:',opts:['Acetylcholine','Dopamine','Serotonin','Noradrenaline'],ans:0,exp:'ACh (acetylcholine): major NT at NMJ.'},
  ],
  tips: ['Cerebellum = balance + coordination.','ACh = NMJ and parasympathetic; Noradrenaline = sympathetic.'],
},

'Chemical Coordination and Integration': {
  concepts: ['Endocrine system: ductless glands; hormones secreted into blood.','Hypothalamus: master controller; controls pituitary via releasing/inhibiting hormones.','Pituitary: master gland; anterior (GH,TSH,ACTH,FSH,LH,prolactin) and posterior (ADH,oxytocin).','Thyroid: thyroxine (T₄) and triiodothyronine (T₃) — metabolism, growth. Calcitonin — Ca²⁺ homeostasis.','Adrenal: cortex (cortisol,aldosterone) and medulla (adrenaline,noradrenaline).'],
  formulas: [
    {name:'Hormone classification',eq:'Peptide/protein: insulin, glucagon, PTH, ADH | Steroids: cortisol, aldosterone, sex hormones | Amino acid derivatives: thyroxine, adrenaline',note:''},
    {name:'Insulin vs Glucagon',eq:'Insulin: ↓blood glucose (promotes glycogenesis, lipogenesis) | Glucagon: ↑blood glucose (promotes glycogenolysis, gluconeogenesis)',note:''},
    {name:'Negative feedback',eq:'High T₃/T₄ → inhibit TRH (hypothalamus) + TSH (pituitary) → less thyroid hormone',note:'Classic negative feedback loop'},
    {name:'Hormone effects',eq:'GH: growth; excess → gigantism/acromegaly; deficiency → dwarfism | TSH: thyroid stimulation | ACTH: adrenal cortex',note:''},
  ],
  notes: ['Diabetes mellitus: Type I (no insulin); Type II (insulin resistance).','Diabetes insipidus: no ADH → dilute urine; not related to blood sugar.','Graves\' disease: autoimmune; excess T₄; exophthalmos (bulging eyes).','Cretinism: hypothyroidism in children; mental retardation, stunted growth.','Oxytocin: childbirth contractions + milk ejection.','Erythropoietin (EPO): kidney; stimulates RBC production.'],
  pyqs: [
    {year:'2022',q:'Master endocrine gland:',opts:['Pituitary','Thyroid','Hypothalamus','Adrenal'],ans:0,exp:'Pituitary: master gland; controls other endocrine glands via tropic hormones.'},
    {year:'2021',q:'Hormone responsible for lowering blood glucose:',opts:['Insulin','Glucagon','Cortisol','Adrenaline'],ans:0,exp:'Insulin (from β-cells of islets of Langerhans): lowers blood glucose.'},
    {year:'2020',q:'ADH acts on:',opts:['Collecting duct','Glomerulus','Proximal tubule','Loop of Henle'],ans:0,exp:'ADH: increases water permeability of collecting duct → concentrated urine.'},
    {year:'2019',q:'Adrenaline is secreted by:',opts:['Adrenal medulla','Adrenal cortex','Anterior pituitary','Thyroid'],ans:0,exp:'Adrenaline (epinephrine): adrenal medulla; fight-or-flight hormone.'},
  ],
  tips: ['Insulin: lowers glucose; Glucagon: raises glucose.','Pituitary = master gland; Hypothalamus = master of master.'],
},

// ═══════════════════════════════════════════
// BIOLOGY — CLASS 12 (16 chapters)
// ═══════════════════════════════════════════

'Reproduction in Organisms': {
  concepts: ['Asexual: single parent; no gametes; genetically identical offspring (clones).','Sexual: two parents (usually); gamete fusion; genetic variation.','Asexual types: binary fission (Amoeba, bacteria), budding (Hydra, yeast), fragmentation (Spirogyra), sporulation, vegetative propagation.','Vegetative propagation in plants: stems (runners, rhizomes), leaves, roots.','Juvenile phase → reproductive phase → senescent phase.'],
  formulas: [
    {name:'Types of asexual reproduction',eq:'Binary fission: 1→2 | Budding: bud separates | Fragmentation: body breaks | Spore formation | Vegetative propagation',note:''},
    {name:'Oestrous vs menstrual cycle',eq:'Oestrous: non-primates; no menstruation | Menstrual cycle: primates; shedding of endometrium if no fertilisation',note:''},
  ],
  notes: ['Parthenogenesis: development of egg without fertilisation; honey bee drones (males) are haploid.','Conidia: asexual spores of Penicillium (not enclosed). Zoospores: flagellated spores in algae/fungi.','Gemmules: internal buds in sponges (Porifera) for asexual reproduction.','Clone: genetically identical copies; all asexual offspring are clones.','External fertilisation: fish, amphibians (requires water). Internal fertilisation: reptiles, birds, mammals.'],
  pyqs: [
    {year:'2022',q:'Vegetative reproduction in Hydra by:',opts:['Budding','Binary fission','Fragmentation','Spore formation'],ans:0,exp:'Hydra: vegetative reproduction by budding.'},
    {year:'2021',q:'Parthenogenesis in honey bee produces:',opts:['Drones (males)','Workers (females)','Queen','Both males and females'],ans:0,exp:'Drone bees: develop from unfertilised eggs (parthenogenesis) → haploid males.'},
    {year:'2020',q:'Conidia are produced by:',opts:['Penicillium','Mucor','Rhizopus','Spirogyra'],ans:0,exp:'Penicillium: produces conidia (exogenous, non-motile asexual spores).'},
    {year:'2019',q:'Which shows external fertilisation?',opts:['Frog','Dog','Human','Hen'],ans:0,exp:'Frogs: external fertilisation in water; spawn eggs in water.'},
  ],
  tips: ['Hydra: budding; Amoeba: binary fission; Penicillium: conidia.','Parthenogenesis → drones in honey bees.'],
},

'Sexual Reproduction in Flowering Plants': {
  concepts: ['Stamen: anther (pollen) + filament. Carpel: stigma + style + ovary (ovules).','Microsporogenesis: 2n pollen mother cell → meiosis → 4 microspores → pollen grain.','Megasporogenesis: 2n megaspore mother cell → meiosis → 1 functional megaspore → embryo sac.','Embryo sac: 8-nucleate, 7-celled. Double fertilisation: syngamy (egg+sperm→2n zygote) + triple fusion (2 polar nuclei+sperm→3n endosperm).','Pollination: transfer of pollen from anther to stigma.'],
  formulas: [
    {name:'Embryo sac structure',eq:'Egg cell + 2 synergids (egg apparatus) + 2 polar nuclei (central cell) + 3 antipodals = 7 cells, 8 nuclei',note:''},
    {name:'Double fertilisation',eq:'Syngamy: n sperm + n egg → 2n zygote | Triple fusion: n sperm + 2n (2 polar nuclei) → 3n primary endosperm nucleus',note:''},
    {name:'Pollen grain structure',eq:'2-celled: vegetative cell + generative cell | or 3-celled if generative divides before dispersal',note:''},
    {name:'Apomixis',eq:'Seed formation without fertilisation; agamospermy; occurs in grass family (Poaceae)',note:''},
  ],
  notes: ['Tapetum: innermost layer of anther wall; nourishes developing microspores.','Self-incompatibility: prevents self-pollination; genetic mechanism.','Emasculation: removal of anthers from bisexual flower before pollen release (in artificial hybridisation).','Polyembryony: more than one embryo in seed (common in citrus); nucellar embryos are clones of mother.','Endosperm: nourishes embryo; 3n in angiosperms; n in gymnosperms.'],
  pyqs: [
    {year:'2022',q:'Number of nuclei in embryo sac:',opts:['8','4','2','7'],ans:0,exp:'Embryo sac: 8 nuclei (egg×1 + synergids×2 + polar nuclei×2 + antipodals×3).'},
    {year:'2021',q:'Triple fusion results in:',opts:['Endosperm (3n)','Zygote (2n)','Embryo (2n)','Seed coat'],ans:0,exp:'Triple fusion: sperm(n) + 2 polar nuclei (2n total) → 3n primary endosperm.'},
    {year:'2020',q:'Tapetum function:',opts:['Nourishes developing pollen grains','Mechanical support to anther','Produces nectar','None'],ans:0,exp:'Tapetum: nutritive tissue; provides food to developing microspores/pollen.'},
    {year:'2019',q:'Double fertilisation unique to:',opts:['Angiosperms','Gymnosperms','Pteridophytes','Bryophytes'],ans:0,exp:'Double fertilisation: exclusively in angiosperms.'},
  ],
  tips: ['Embryo sac: 7 cells, 8 nuclei.','Double fertilisation → zygote (2n) + endosperm (3n).'],
},

'Human Reproduction': {
  concepts: ['Male: testes (sperm + testosterone), epididymis, vas deferens, seminal vesicles, prostate, penis.','Female: ovaries, fallopian tubes, uterus (implantation site), cervix, vagina.','Menstrual cycle: ~28 days; menstruation (1–5) → follicular (6–13) → ovulation (14) → luteal (15–28).','Fertilisation: in ampullary-isthmic junction of fallopian tube; zygote → blastocyst → implantation.','Gestation: ~9 months (40 weeks/280 days); parturition = childbirth.'],
  formulas: [
    {name:'Spermatogenesis summary',eq:'Spermatogonia (2n) → primary spermatocyte (2n) → meiosis I → secondary spermatocytes (n) → meiosis II → spermatids (n) → spermiation → spermatozoa',note:''},
    {name:'Oogenesis summary',eq:'Oogonia (2n) → primary oocyte (2n) → meiosis I → secondary oocyte (n) + 1st polar body → meiosis II (after fertilisation) → egg + 2nd polar body',note:''},
    {name:'Hormonal changes',eq:'Follicular: FSH↑ → follicle grows → oestrogen↑ → LH surge → ovulation (day 14) → corpus luteum → progesterone↑',note:''},
    {name:'HCG',eq:'Human chorionic gonadotropin: secreted by trophoblast; maintains corpus luteum; basis of pregnancy test',note:''},
  ],
  notes: ['Leydig cells: testosterone. Sertoli cells: nourishment + blood-testis barrier.','FSH: spermatogenesis (males); follicle development (females).','LH: testosterone (males); ovulation + corpus luteum (females).','Corpus luteum: secretes progesterone → maintains uterine lining for implantation.','Blastocyst: ~6 days after fertilisation; inner cell mass (ICM) → embryo; trophoblast → placenta.'],
  pyqs: [
    {year:'2022',q:'Testosterone secreted by:',opts:['Leydig cells','Sertoli cells','Seminiferous tubules','Epididymis'],ans:0,exp:'Leydig (interstitial) cells: testosterone secretion.'},
    {year:'2021',q:'Corpus luteum secretes:',opts:['Progesterone','Only oestrogen','FSH','LH'],ans:0,exp:'Corpus luteum: progesterone (mainly) + some oestrogen.'},
    {year:'2020',q:'Fertilisation site in humans:',opts:['Ampullary region of fallopian tube','Uterus','Ovary','Cervix'],ans:0,exp:'Fertilisation: ampullary-isthmic junction of oviduct/fallopian tube.'},
    {year:'2019',q:'HCG produced by:',opts:['Trophoblast','Corpus luteum','Anterior pituitary','Ovary'],ans:0,exp:'HCG: syncytiotrophoblast → maintains corpus luteum.'},
  ],
  tips: ['Leydig cells = testosterone; Sertoli = nourishment.','Corpus luteum → progesterone; HCG maintains it.'],
},

'Reproductive Health': {
  concepts: ['Reproductive health: total well-being in reproductive processes, functions and system.','Population control: family planning; contraceptive methods.','Contraception: natural (abstinence), barrier (condoms), IUDs, oral pills, surgical (vasectomy/tubectomy).','STIs: sexually transmitted infections — gonorrhoea, syphilis, HIV/AIDS, hepatitis B.','Amniocentesis: foetal sex determination from amniotic fluid; banned for sex selection in India.'],
  formulas: [
    {name:'Contraceptive methods',eq:'Barrier: condom (male/female), diaphragm, cervical cap | IUDs: Cu-T, LNG-IUS | Oral pills: combined oestrogen+progestogen | Emergency: within 72h',note:''},
    {name:'Failure rates (Pearl index)',eq:'Oral pills: ~0.1-1% failure | IUDs: 1-2% | Condoms: 2-15% | Natural: 10-20%',note:'Lower % = more effective'},
    {name:'IVF-ET',eq:'In vitro fertilisation + embryo transfer; "test-tube baby"; first: Louise Brown (1978)',note:''},
  ],
  notes: ['IUDs: Cu-T (increases phagocytosis, toxic to sperm) or hormone-releasing (thickens cervical mucus).','Tubectomy: female sterilisation (fallopian tube ligation/cutting). Vasectomy: male (vas deferens cut).','MTP (medical termination of pregnancy): legal in India up to 20 weeks (first trimester safest).','GIFT: gamete intra-fallopian transfer. ZIFT: zygote intra-fallopian transfer. ICSI: intracytoplasmic sperm injection.','STI prevention: single partner, condom use, avoidance of IV drug sharing.'],
  pyqs: [
    {year:'2022',q:'Emergency contraception effective within:',opts:['72 hours','24 hours','1 week','1 month'],ans:0,exp:'Emergency contraceptive pills: within 72 hours of unprotected sex.'},
    {year:'2021',q:'First test-tube baby:',opts:['Louise Brown','Dolly the sheep','Not yet born','Indira Gandhi'],ans:0,exp:'Louise Brown (1978): first IVF baby (UK).'},
    {year:'2020',q:'Cu-T works by:',opts:['Increasing phagocytosis + toxic to sperm','Preventing ovulation','Blocking egg cell','Hormonal suppression'],ans:0,exp:'Cu-T: Cu²⁺ ions toxic to sperm + increases phagocytosis.'},
    {year:'2019',q:'ZIFT involves transfer of:',opts:['Zygote into fallopian tube','Embryo into uterus','Gametes into tube','Egg into uterus'],ans:0,exp:'ZIFT: Zygote Intra-Fallopian Transfer — fertilised egg into fallopian tube.'},
  ],
  tips: ['IVF = test tube; first baby = Louise Brown (1978).','Cu-T: toxic to sperm, not hormonal.'],
},

'Principles of Inheritance and Variation': {
  concepts: ['Mendel\'s Laws: Segregation and Independent Assortment.','Incomplete dominance: intermediate phenotype in F1 (snapdragon: RR=red, rr=white, Rr=pink).','Codominance: both alleles fully expressed (ABO blood groups: AB).','Sex-linked traits: on X chromosome; more common in males (XY).','Chromosome theory of inheritance: Sutton and Boveri; genes on chromosomes.'],
  formulas: [
    {name:'Monohybrid ratio',eq:'F₂ phenotype: 3:1 | Genotype: 1:2:1 (AA:Aa:aa)',note:''},
    {name:'Dihybrid ratio',eq:'F₂: 9:3:3:1 (two independent traits)',note:'AaBb × AaBb'},
    {name:'Testcross',eq:'Dominant phenotype × homozygous recessive (aa) | 1:1 = heterozygous; all dominant = homozygous',note:''},
    {name:'ABO blood group genetics',eq:'I^A and I^B codominant; both dominant over i | AB: I^A I^B | A: I^A I^A or I^A i | B: I^B I^B or I^B i | O: ii',note:''},
    {name:'Sex determination',eq:'Humans: XX female, XY male | Birds: ZZ male, ZW female | Grasshopper: XX female, X0 male',note:''},
  ],
  notes: ['Haemophilia: X-linked recessive; carrier female (X^H X^h); affected male X^h Y.','Colour blindness: X-linked recessive; same pattern.','Down syndrome: trisomy 21 (47 chromosomes); non-disjunction in meiosis.','Turner syndrome: 45,X (44+X); female; infertile; webbed neck.','Klinefelter: 47,XXY; male phenotype; infertile; gynaecomastia.','Pleiotropy: one gene → multiple traits (phenylketonuria).','Epistasis: one gene masks another (different gene pair interaction).'],
  pyqs: [
    {year:'2022',q:'F₂ phenotype ratio in monohybrid:',opts:['3:1','1:2:1','9:3:3:1','1:1'],ans:0,exp:'Monohybrid F₂: 3 dominant : 1 recessive.'},
    {year:'2021',q:'AB blood group is example of:',opts:['Codominance','Complete dominance','Incomplete dominance','Recessive'],ans:0,exp:'I^A and I^B both expressed → codominance.'},
    {year:'2020',q:'Haemophilia is:',opts:['X-linked recessive','X-linked dominant','Autosomal recessive','Autosomal dominant'],ans:0,exp:'Haemophilia A,B: X-linked recessive.'},
    {year:'2019',q:'Down syndrome: trisomy of chromosome:',opts:['21','18','13','X'],ans:0,exp:'Down syndrome: extra chromosome 21 (trisomy 21).'},
  ],
  tips: ['3:1 monohybrid; 9:3:3:1 dihybrid.','Haemophilia + colour blindness: X-linked recessive.'],
},

'Molecular Basis of Inheritance': {
  concepts: ['DNA double helix (Watson-Crick, 1953): antiparallel; A=T (2H-bonds), G≡C (3H-bonds); right-handed B-DNA.','Replication: semiconservative (Meselson-Stahl, 1958); leading strand continuous, lagging strand (Okazaki fragments) discontinuous.','Transcription: DNA template strand (3\'→5\') → mRNA (5\'→3\'); RNA polymerase.','Translation: mRNA codon → tRNA anticodon → amino acid chain; ribosome.','Genetic code: triplet, degenerate, non-overlapping, non-ambiguous, universal.'],
  formulas: [
    {name:"Chargaff's rule",eq:'[A] = [T]  |  [G] = [C]  |  purines = pyrimidines',note:'Only for double-stranded DNA; not for ssRNA'},
    {name:'DNA structure (B-DNA)',eq:'Right-handed helix | 10 bp per turn | 3.4 nm per turn | 0.34 nm per bp | 2 nm diameter',note:''},
    {name:'Genetic code statistics',eq:'4³ = 64 codons | 61 sense (amino acid) + 3 stop (UAA,UAG,UGA)',note:'AUG: start codon AND codes Met'},
    {name:'Transcription units',eq:'Template/antisense strand: 3\'→5\' | Coding/sense strand: 5\'→3\' | mRNA: 5\'→3\'',note:'mRNA same sequence as coding strand except T→U'},
    {name:'lac operon',eq:'Structural genes: lacZ(β-gal) + lacY(permease) + lacA(transacetylase) | Regulated by repressor binding to operator | Inducer (allolactose) removes repressor',note:''},
  ],
  notes: ['Purines: Adenine (A) and Guanine (G) — double ring.','Pyrimidines: Cytosine (C), Thymine (T), Uracil (U) — single ring.','DNA polymerase: requires primer; synthesises 5\'→3\'; cannot initiate new strand.','Okazaki fragments: on lagging strand; joined by DNA ligase.','Pre-mRNA: exons + introns; splicing removes introns; snRNPs in spliceosome.','CpG islands: methylation signals; gene regulation.'],
  pyqs: [
    {year:'2022',q:'Replication semiconservative proven by:',opts:['Meselson-Stahl','Watson-Crick','Hershey-Chase','Griffith'],ans:0,exp:'Meselson-Stahl (1958): ¹⁵N/¹⁴N labelling → each daughter has one old strand.'},
    {year:'2021',q:'Stop codons:',opts:['UAA, UAG, UGA','AUG, UGA, UAA','UAA, AGU, UGA','UGA, AGA, UAA'],ans:0,exp:'Stop codons: UAA (ochre), UAG (amber), UGA (opal).'},
    {year:'2020',q:"[A]/[T] ratio in ds DNA by Chargaff's rule:",opts:['1','2','0.5','Variable'],ans:0,exp:'[A]=[T] → [A]/[T] = 1.'},
    {year:'2019',q:'tRNA amino acid attachment site:',opts:["3'-CCA end",'5\' end','Anticodon loop','D-loop'],ans:0,exp:'Amino acids attach at 3\'-CCA terminus of tRNA.'},
  ],
  tips: ['AUG = start (Met); UAA, UAG, UGA = stop.','Purines (A,G) = double ring; Pyrimidines (C,T,U) = single ring.'],
},

'Evolution': {
  concepts: ['Oparin-Haldane: chemical evolution in primordial soup; abiotic synthesis of organic molecules.','Miller-Urey (1953): amino acids formed from CH₄, NH₃, H₂, H₂O + electric spark.','Darwin: natural selection; variation + heredity + struggle for existence → survival of fittest.','Hardy-Weinberg: allele frequencies constant in large, random-mating population with no disturbing forces.','Speciation: geographic isolation → genetic divergence → reproductive isolation.'],
  formulas: [
    {name:'Hardy-Weinberg equation',eq:'p + q = 1  (allele freq) | p² + 2pq + q² = 1  (genotype freq)',note:'p=freq A; q=freq a; p²=AA; 2pq=Aa; q²=aa'},
    {name:'HW equilibrium conditions',eq:'Large population | Random mating | No mutation | No migration | No natural selection',note:'Violation of any → evolution occurring'},
    {name:'Evolution timeline',eq:'Earth: 4.6 Gya | First cells: ~3.8 Gya | Multicellular: ~1.5 Gya | Land plants: ~430 Mya | Dinosaurs: 230–65 Mya | Homo sapiens: ~0.1 Mya',note:''},
  ],
  notes: ['Homologous organs: same origin, different function → divergent evolution (human hand ↔ bat wing).','Analogous organs: different origin, same function → convergent evolution (bird wing ↔ insect wing).','Vestigial organs: reduced, non-functional remnants (human coccyx, appendix, ear muscles).','Adaptive radiation: rapid evolution from common ancestor into different niches (Darwin\'s finches).','Genetic drift: chance change in allele frequency; significant in small populations.','Founder effect: small coloniser population has low genetic diversity.','Bottleneck effect: population reduction → loss of alleles.'],
  pyqs: [
    {year:'2022',q:'Miller-Urey: what was demonstrated?',opts:['Abiotic amino acid synthesis','Life from sea','Virus evolution','DNA replication'],ans:0,exp:'Miller-Urey (1953): amino acids formed abiotically from simple gases + energy.'},
    {year:'2021',q:'HW disturbed by:',opts:['Natural selection','Large population','Random mating','No mutation'],ans:0,exp:'Natural selection changes allele frequencies → disturbs HW equilibrium.'},
    {year:'2020',q:'Homologous organs indicate:',opts:['Divergent evolution','Convergent','Parallel','None'],ans:0,exp:'Same origin, different function = divergent evolution.'},
    {year:'2019',q:'Analogous organs indicate:',opts:['Convergent evolution','Divergent','Adaptive radiation','Speciation'],ans:0,exp:'Different origin, same function = convergent evolution.'},
  ],
  tips: ['Homologous = divergent; Analogous = convergent.','p² + 2pq + q² = 1: HW genotype frequencies.'],
},

'Human Health and Disease': {
  concepts: ['Innate immunity: non-specific; from birth; skin, mucus, phagocytes, NK cells, complement.','Adaptive immunity: specific; lymphocytes; humoral (B cells → antibodies) and cell-mediated (T cells).','Antibodies (immunoglobulins): Y-shaped; IgG (most abundant; crosses placenta), IgA (secretory), IgM (first), IgE (allergy), IgD.','AIDS: HIV targets CD4+ T helper cells; ELISA for diagnosis; no cure; ART (antiretroviral therapy).','Cancer: uncontrolled cell division; oncogenes promote; tumour suppressor genes inhibit.'],
  formulas: [
    {name:'Antibody structure',eq:'2 heavy (H) chains + 2 light (L) chains; disulfide bonds; Fab (antigen binding) + Fc (effector)',note:''},
    {name:'HIV',eq:'Retrovirus; ssRNA; reverse transcriptase; targets CD4+ T helper cells; depletes them → AIDS',note:'Detected by ELISA; confirmed by Western blot'},
    {name:'Malaria cycle',eq:'Sporozoite (saliva) → liver → merozoites → RBCs (multiple cycles) → fever when RBCs burst',note:'Plasmodium vivax (benign); P. falciparum (malignant; most dangerous)'},
    {name:'Cancer types',eq:'Sarcoma: connective tissue/muscle | Carcinoma: epithelial tissue | Leukaemia: blood cells | Lymphoma: lymph nodes',note:''},
  ],
  notes: ['Typhoid: Salmonella typhi; contaminated food/water; Widal test.','Pneumonia: Streptococcus/Haemophilus; infects alveoli; cough + fever.','Malaria: Plasmodium; female Anopheles mosquito vector; fever, chills.','Allergies: IgE-mediated; mast cells release histamine → inflammation.','Autoimmunity: immune attacks self (rheumatoid arthritis, lupus, type I diabetes, MS).','Colostrum: first milk; rich in IgA → passive immunity to newborn.'],
  pyqs: [
    {year:'2022',q:'HIV attacks:',opts:['CD4+ T helper cells','B cells','RBCs','Macrophages only'],ans:0,exp:'HIV: infects/destroys CD4+ T helper cells → immune compromise.'},
    {year:'2021',q:'Malaria caused by:',opts:['Plasmodium','Salmonella','Haemophilus','Trypanosoma'],ans:0,exp:'Malaria: Plasmodium (4 species); spread by female Anopheles.'},
    {year:'2020',q:'IgG unique property:',opts:['Crosses placenta','Secretory','Produced first','Causes allergy'],ans:0,exp:'IgG: only Ig to cross placenta → passive immunity to fetus.'},
    {year:'2019',q:'Widal test:',opts:['Typhoid','Malaria','AIDS','Dengue'],ans:0,exp:'Widal test: agglutination test for Salmonella typhi antigens.'},
  ],
  tips: ['HIV: CD4+ T cells; ELISA test.','IgG: most abundant + crosses placenta.'],
},

'Strategies for Enhancement in Food Production': {
  concepts: ['Plant breeding: hybridisation of varieties to combine desirable traits.','Mutation breeding: artificial mutations (radiation, chemicals) to create useful variants.','Polyploidy: multiple chromosome sets; often larger plants (colchicine induces polyploidy).','Animal husbandry: scientific management of livestock for food production.','Biofortification: improving nutritional quality of crops (Golden Rice: β-carotene).'],
  formulas: [
    {name:'Green Revolution crops',eq:'HYV (High Yielding Varieties): wheat (Norman Borlaug/M.S.Swaminathan), rice (IR-8)',note:''},
    {name:'Hybridisation steps',eq:'Select parents → Emasculation (remove anthers) → Bagging → Cross-pollination → Bagging again',note:''},
    {name:'Mutation breeding examples',eq:'Sharbati Sonora wheat | NP-835 groundnut | CO-1 sugarcane (high sugar)',note:''},
    {name:'Animal breeding',eq:'Inbreeding: same breed | Outbreeding: different breeds; outcrossing, crossbreeding, interspecific hybridisation',note:''},
  ],
  notes: ['Somatic hybridisation: fusion of protoplasts from different species → somatic hybrid.','Cybrid: somatic hybrid where only cytoplasm fused, not nuclei.','Spirulina: single-cell protein (SCP); highly nutritious; grown on waste water.','Biocontrol: using natural enemies to control pests (Bt toxin, ladybird for aphids).','Aquaculture: fish farming; mariculture (marine organisms).'],
  pyqs: [
    {year:'2022',q:'Green Revolution associated with:',opts:['High yielding wheat varieties','Bt cotton','Golden rice','Tissue culture'],ans:0,exp:'Green Revolution: HYV wheat (Norman Borlaug); increased food production dramatically.'},
    {year:'2021',q:'Golden Rice: biofortified with:',opts:['β-carotene (pro-vitamin A)','Iron','Zinc','Protein'],ans:0,exp:'Golden Rice: transgenic rice with β-carotene gene → orange colour → vitamin A source.'},
    {year:'2020',q:'Colchicine causes:',opts:['Polyploidy','Mutation','Hybridisation','Viral infection'],ans:0,exp:'Colchicine: inhibits spindle formation → chromosome doubling → polyploidy.'},
    {year:'2019',q:'Emasculation in plant breeding:',opts:['Removal of anthers','Removal of stigma','Pollination','Bagging'],ans:0,exp:'Emasculation: remove stamens/anthers from bisexual flower to prevent self-pollination.'},
  ],
  tips: ['Golden Rice = β-carotene. Green Revolution = HYV wheat/rice.','Emasculation = remove anthers before hybridisation.'],
},

'Microbes in Human Welfare': {
  concepts: ['Microbes used in: fermentation (bread, alcohol, yogurt), antibiotics, sewage treatment, biogas, biofertilisers.','Fermented foods: yogurt (Lactobacillus), cheese (Lactococcus, Propionibacterium), bread (Saccharomyces).','Antibiotics: penicillin (Penicillium notatum), streptomycin (Streptomyces griseus).','Sewage treatment: primary (physical), secondary (biological — aerobic bacteria), tertiary (chemical).','Biogas: methane from anaerobic breakdown of organic waste by methanogens.'],
  formulas: [
    {name:'Biogas composition',eq:'CH₄ (60–70%) + CO₂ (30–40%) + traces of H₂S',note:'Produced by methanogenic bacteria under anaerobic conditions'},
    {name:'Sewage treatment',eq:'Primary: settling/sedimentation | Secondary: aerobic bacteria → BOD reduction | Tertiary: chemical treatment → removes P,N',note:''},
    {name:'Biofertilisers',eq:'Rhizobium (legume symbiont) | Azospirillum/Azotobacter (free-living) | Cyanobacteria (Anabaena) | Mycorrhiza (fungi+root)',note:''},
    {name:'Activated sludge',eq:'Flocs of bacteria (aerobic) break down organic matter in sewage aeration tanks → BOD reduced',note:''},
  ],
  notes: ['BOD: biochemical oxygen demand; measure of organic pollution; aerobic bacteria consume O₂ to degrade organic matter.','Flocs: masses of bacteria + fungal filaments in secondary treatment.','Vinegar: acetic acid; produced by Acetobacter from ethanol.','Toddy: fermented coconut palm sap; traditional beverage.','Mycorrhiza: symbiosis of fungi with plant roots; increases phosphate absorption.','BGA (blue-green algae): important biofertiliser in paddy fields.'],
  pyqs: [
    {year:'2022',q:'Antibiotic penicillin from:',opts:['Penicillium notatum','Streptomyces','Trichoderma','Aspergillus'],ans:0,exp:'Penicillin: discovered by Fleming from Penicillium notatum.'},
    {year:'2021',q:'BOD in polluted water is:',opts:['High','Low','Zero','Moderate'],ans:0,exp:'High BOD = high organic pollution = high O₂ demand by bacteria.'},
    {year:'2020',q:'Biogas mainly contains:',opts:['Methane','CO₂','H₂','N₂'],ans:0,exp:'Biogas: ~60-70% methane (CH₄).'},
    {year:'2019',q:'Cyanobacteria used as biofertiliser in:',opts:['Paddy fields','Wheat fields','Vegetable gardens','Tea estates'],ans:0,exp:'Cyanobacteria (Anabaena, Nostoc): N₂-fixers; biofertiliser in paddy (rice) fields.'},
  ],
  tips: ['Penicillin from Penicillium notatum.','BOD high = more pollution.'],
},

'Biotechnology: Principles and Processes': {
  concepts: ['rDNA technology: joining DNA from different organisms using restriction enzymes + ligase.','Restriction enzymes (endonucleases): cut at specific palindromic sequences; give sticky or blunt ends.','PCR: amplifies DNA; thermostable Taq polymerase; 3 steps: denaturation (94°C) → annealing (55°C) → extension (72°C).','Gel electrophoresis: separates DNA fragments by size; smaller migrate faster toward anode.','Vectors: plasmids, bacteriophages; must have ori, selectable marker, MCS.'],
  formulas: [
    {name:'PCR (Polymerase Chain Reaction)',eq:'Denaturation (94°C) → Annealing (55°C, primers bind) → Extension (72°C, Taq synthesises)',note:'n cycles → 2ⁿ copies; exponential amplification'},
    {name:'EcoRI recognition',eq:"5'-G↓AATTC-3' / 3'-CTTAA↑G-5' → sticky ends (4nt overhang)",note:'Palindromic; most commonly tested restriction enzyme'},
    {name:'Gel electrophoresis',eq:'DNA (−ve charge) → anode (+ve) | Agarose gel | Ethidium bromide staining | UV visualisation',note:'Smaller fragments = faster migration = shorter distance from wells'},
    {name:'Cloning vector requirements',eq:'ori (replication) + selectable marker (antibiotic resistance) + MCS (multiple cloning site)',note:''},
  ],
  notes: ['DNA ligase: joins fragments ("molecular glue").','Ti plasmid (Agrobacterium tumefaciens): natural plant vector; T-DNA integrates into plant genome.','Competent cells: treated with CaCl₂ + heat shock or electroporation to take up DNA.','Southern blotting: DNA. Northern: RNA. Western: protein. Eastern: lipids/carbohydrates.','BACs/YACs: for very large DNA inserts (human genome project).'],
  pyqs: [
    {year:'2022',q:'PCR uses which enzyme?',opts:['Taq DNA polymerase (thermostable)','E. coli DNA polymerase','RNA polymerase','Reverse transcriptase'],ans:0,exp:'Taq polymerase: thermostable; from Thermus aquaticus; not denatured at 94°C.'},
    {year:'2021',q:'Restriction enzymes recognise:',opts:['Palindromic sequences','Random sequences','Promoter regions','tRNA genes'],ans:0,exp:'Restriction enzymes: cut at specific palindromic recognition sequences.'},
    {year:'2020',q:'DNA in gel electrophoresis moves toward:',opts:['Anode (+)','Cathode (−)','Either','Stays'],ans:0,exp:'DNA: phosphate backbone negatively charged → moves to anode (+).'},
    {year:'2019',q:'Ti plasmid from:',opts:['Agrobacterium tumefaciens','E. coli','Bacillus','Salmonella'],ans:0,exp:'Ti plasmid: from Agrobacterium; causes crown gall disease; used for plant transformation.'},
  ],
  tips: ['Taq polymerase thermostable → not denatured at 94°C.','Southern=DNA; Northern=RNA; Western=protein.'],
},

'Biotechnology and its Applications': {
  concepts: ['Bt crops: Bacillus thuringiensis toxin gene in plants → insect resistance (Bt cotton, Bt brinjal).','Golden Rice: β-carotene gene from Narcissus; vitamin A precursor; addresses blindness in developing world.','Insulin production: human insulin gene in E. coli; Humulin (recombinant insulin).','Gene therapy: replacing defective genes; SCID (severe combined immunodeficiency) treated using ADA gene.','Bioremediation: using microbes to degrade pollutants.'],
  formulas: [
    {name:'Bt toxin mechanism',eq:'cry genes in Bt → Cry proteins (protoxin) → activated in insect gut (alkaline pH) → binds gut epithelium receptors → pores → cell lysis → death',note:'Harmless to humans (different gut pH)'},
    {name:'Insulin production',eq:'Pro-insulin (A+C+B chains) → remove C-peptide → mature insulin (A+B chains joined by S-S)',note:'E. coli produces insulin using rDNA technology'},
    {name:'PCR for diagnosis',eq:'HIV diagnosis: PCR detects viral RNA even before antibodies formed (early detection)',note:'Also: cancer diagnosis, forensic DNA fingerprinting'},
    {name:'ELISA',eq:'Enzyme-Linked Immunosorbent Assay: detects antibodies or antigens (HIV, hepatitis B diagnosis)',note:''},
  ],
  notes: ['ADA deficiency: adenosine deaminase; first gene therapy trial.','RNAi (RNA interference): dsRNA → silences specific mRNA → gene knockdown; used against plant viruses.','Biopiracy: use of traditional knowledge or genetic resources without authorisation/compensation.','GEAC: Genetic Engineering Appraisal Committee (India); approves GM organism release.','Cry proteins: different cry genes target different insects (coleopterans, lepidopterans, dipterans).'],
  pyqs: [
    {year:'2022',q:'Bt cotton is resistant to:',opts:['Bollworm insects','Herbicides','Viruses','Fungi'],ans:0,exp:'Bt cotton: cry gene → insect-resistant (against bollworm Helicoverpa).'},
    {year:'2021',q:'Golden Rice contains:',opts:['β-carotene gene','Bt gene','ADA gene','cry gene'],ans:0,exp:'Golden Rice: β-carotene (pro-vitamin A) gene from Narcissus.'},
    {year:'2020',q:'Humulin is:',opts:['Recombinant human insulin','Plant insulin','Animal insulin','Synthetic non-recombinant'],ans:0,exp:'Humulin: recombinant human insulin from E. coli using rDNA technology.'},
    {year:'2019',q:'ADA gene therapy for:',opts:['SCID','AIDS','Cancer','Haemophilia'],ans:0,exp:'SCID (severe combined immunodeficiency): ADA gene therapy restores immune function.'},
  ],
  tips: ['Bt = bollworm resistance; cry genes.','Humulin = recombinant insulin from E. coli.'],
},

'Organisms and Populations': {
  concepts: ['Ecology: study of organisms and their interactions with environment.','Population: same species in same area at same time; has attributes: natality, mortality, density, age structure.','Population interactions: predation, competition, mutualism, commensalism, amensalism, parasitism.','r-strategists: small body, short life, high reproductive rate (r). K-strategists: large, long-lived, few offspring.','Population growth: exponential (J-curve) and logistic (S-curve).'],
  formulas: [
    {name:'Exponential growth',eq:'dN/dt = rN  |  N_t = N₀e^(rt)',note:'r = intrinsic rate of natural increase; J-shaped curve; unlimited resources'},
    {name:'Logistic growth',eq:'dN/dt = rN[(K−N)/K]',note:'K = carrying capacity; S-shaped (sigmoid) curve; resource limitation'},
    {name:'Population density',eq:'D = N/area  (or volume for aquatic)',note:''},
    {name:'Temperature effect: Van\'t Hoff rule',eq:'Q₁₀ = rate at (T+10°C) / rate at T°C ≈ 2 (for physiological processes)',note:''},
    {name:'Bergmann\'s rule',eq:'Body size larger in colder climates (less surface area/volume ratio → less heat loss)',note:''},
  ],
  notes: ['Natality: birth rate. Mortality: death rate. Immigration: moving in. Emigration: moving out.','Age pyramid: age distribution graphically; expansive (young pop), stable, declining.','Allen\'s rule: shorter appendages in colder climates (less heat loss).','Gause\'s competitive exclusion principle: two species competing for same resource → one eliminated.','Lotka-Volterra equations: predator-prey dynamics; oscillations.','Camouflage, mimicry: anti-predation adaptations.'],
  pyqs: [
    {year:'2022',q:'Logistic growth: S-shaped curve has inflection point at:',opts:['N = K/2','N = K','N = 0','N = 2K'],ans:0,exp:'Maximum growth rate (inflection) of logistic curve at N = K/2.'},
    {year:'2021',q:'Carrying capacity (K) represents:',opts:['Max population environment can sustain','Initial population','Exponential growth rate','Minimum viable population'],ans:0,exp:'K = maximum population size environment can support indefinitely.'},
    {year:'2020',q:'Mutualism example:',opts:['Lichens (algae+fungi)','Tapeworm+host','Barnacles on whale','Crow+predator'],ans:0,exp:'Lichens: algae + fungi; both benefit = mutualism.'},
    {year:'2019',q:'Population with no resource limitation follows ___ growth:',opts:['Exponential (J-shaped)','Logistic (S-shaped)','Linear','None'],ans:0,exp:'No limitation → exponential (geometric) growth; J-shaped curve.'},
  ],
  tips: ['Logistic: S-shaped; max growth rate at N=K/2.','Exponential: J-shaped; no resource limitation.'],
},

'Ecosystem': {
  concepts: ['Ecosystem: biotic (organisms) + abiotic (environment) components interacting.','Producers → Primary consumers → Secondary → Tertiary: food chain; ~10% energy transfer.','NPP = GPP − respiration; energy available to next trophic level = NPP.','Biogeochemical cycles: carbon, nitrogen, phosphorus, water, sulphur cycles.','Ecosystem services: provisioning, regulating, cultural, supporting.'],
  formulas: [
    {name:'10% law (Lindeman, 1942)',eq:'Energy at next trophic level = 10% of previous level',note:'90% lost as heat, respiration, excretion'},
    {name:'GPP and NPP',eq:'GPP (gross primary productivity) = total photosynthesis | NPP = GPP − respiration',note:''},
    {name:'Ecological efficiency',eq:'Ecological efficiency = energy at trophic level n+1 / energy at level n × 100%',note:'Typically ~10%; called Lindeman efficiency'},
    {name:'Pyramid types',eq:'Pyramid of energy: always upright | Pyramid of numbers: may be inverted (tree ecosystem) | Pyramid of biomass: may be inverted (aquatic)',note:''},
  ],
  notes: ['Producers (autotrophs): 1st trophic level; eg, plants, algae, cyanobacteria.','Decomposers: fungi and bacteria; break down dead organic matter → mineralisation → nutrient recycling.','Detritivores: feed on dead matter (earthworms, millipedes, crabs).','Succession: gradual change in community composition over time.','Primary succession: bare rock → pioneer species → climax community.','Secondary succession: disturbed area → faster recovery.','Nitrogen cycle: fixation → nitrification → assimilation → ammonification → denitrification.'],
  pyqs: [
    {year:'2022',q:'Pyramid of energy is always:',opts:['Upright','Inverted','Can be both','Biconical'],ans:0,exp:'Pyramid of energy: always upright (energy decreases at each trophic level).'},
    {year:'2021',q:'If 1000 J at producers, at secondary consumers:',opts:['10 J','100 J','1 J','50 J'],ans:0,exp:'10% law: producers→1°: 100J; 1°→2°: 10J.'},
    {year:'2020',q:'GPP − respiration =',opts:['NPP','Secondary productivity','Biomass','Decomposition'],ans:0,exp:'NPP = GPP − R.'},
    {year:'2019',q:'Decomposers role:',opts:['Nutrient recycling','Primary production','Predation','Competition'],ans:0,exp:'Decomposers: recycle nutrients from dead matter back to abiotic environment.'},
  ],
  tips: ['Pyramid of energy: always upright.','GPP = NPP + R.'],
},

'Biodiversity and Conservation': {
  concepts: ['Biodiversity: genetic, species, and ecosystem diversity.','Hotspots: areas with exceptionally high species diversity AND high threat; 34 globally (e.g., Western Ghats, Himalayas, Indo-Burma).','IUCN Red List categories: Extinct (EX), Extinct in Wild (EW), Critically Endangered (CR), Endangered (EN), Vulnerable (VU).','Conservation: in-situ (habitat protection) and ex-situ (zoos, seed banks, botanical gardens).','Reasons for biodiversity loss: habitat destruction, invasive species, overexploitation, pollution, climate change (HIPPO).'],
  formulas: [
    {name:'Latitudinal gradient',eq:'Species richness increases from poles to tropics (highest near equator)',note:'More solar energy + stable climate + longer evolutionary time'},
    {name:'Species-area relationship',eq:'log S = log C + Z log A  →  S = C A^Z',note:'S=species richness; A=area; C,Z=constants; Z=0.1-0.2 for small islands; 0.6-1.2 for continental'},
    {name:'Sacred groves',eq:'Forest patches protected by tribal communities; rich in biodiversity; found across India',note:''},
    {name:'Biodiversity hotspot criteria',eq:'>1500 endemic plant species + >70% primary habitat lost',note:'34 hotspots worldwide; 2 in India (Western Ghats + Sri Lanka; Himalayas)'},
  ],
  notes: ['India: one of 17 mega-diverse countries; 2 hotspots.','In-situ conservation: national parks, wildlife sanctuaries, biosphere reserves, sacred groves.','Ex-situ: zoos, botanical gardens, seed banks (Svalbard Global Seed Vault), cryopreservation.','Biosphere reserves: core (no human activity) + buffer + transition zones.','Alien/invasive species: major threat (water hyacinth, Lantana, Parthenium in India).','Mass extinctions: 5 past events; current = 6th (Anthropocene).'],
  pyqs: [
    {year:'2022',q:'Biodiversity hotspot in India:',opts:['Western Ghats','Thar Desert','Gangetic Plain','Deccan Plateau'],ans:0,exp:'Western Ghats (+ Sri Lanka): one of India\'s 2 hotspots; high endemism.'},
    {year:'2021',q:'Ex-situ conservation:',opts:['Seed bank','National park','Wildlife sanctuary','Biosphere reserve'],ans:0,exp:'Seed bank: ex-situ; preserves germplasm outside natural habitat.'},
    {year:'2020',q:'Species richness: as you go from equator to poles:',opts:['Decreases','Increases','Stays same','Irregular'],ans:0,exp:'Latitudinal gradient: species richness highest at equator; decreases toward poles.'},
    {year:'2019',q:'IUCN "extinct in the wild" means:',opts:['Survives only in captivity/cultivation','Completely extinct','Critically endangered','Threatened'],ans:0,exp:'EW (Extinct in the Wild): only in zoos/botanical gardens; gone from natural habitat.'},
  ],
  tips: ['In-situ: national parks; ex-situ: zoos and seed banks.','Western Ghats = India\'s hotspot.'],
},

'Environmental Issues': {
  concepts: ['Pollution: air, water, soil, noise, radioactive.','Air pollution: CO, CO₂, SO₂, NO_x, particulates, SPM, ozone.','Greenhouse effect: CO₂, CH₄, N₂O, CFCs, H₂O trap IR → global warming.','Ozone depletion: CFCs → Cl• → chain destruction of O₃.','Water pollution: BOD, heavy metals, eutrophication, oil spills.'],
  formulas: [
    {name:'Greenhouse gases',eq:'CO₂ (most significant by quantity) | CH₄ (20× more potent) | N₂O | CFCs | H₂O vapour | O₃',note:''},
    {name:'Ozone depletion',eq:'CFC → UV → Cl• + CFCl₂• | Cl• + O₃ → ClO• + O₂ | ClO• + O → Cl• + O₂ (chain)',note:'Each Cl• destroys ~10⁵ O₃ molecules'},
    {name:'BOD (Biochemical Oxygen Demand)',eq:'Higher BOD → more organic pollution → less dissolved O₂ → dead aquatic life',note:'Clean water: BOD < 5 mg/L; polluted: > 17 mg/L'},
    {name:'Eutrophication',eq:'Excess nutrients (N, P) → algal bloom → algae die → decomposition → O₂ depletion → dead zone',note:''},
  ],
  notes: ['PM 2.5: fine particles; most dangerous (lung → bloodstream).','Minamata disease: Hg poisoning in fish → humans (Japan, 1956).','Itai-itai disease: Cd poisoning (Japan).','Blue baby syndrome (methaemoglobinaemia): nitrate in groundwater converts Hb → met-Hb.','Chipko movement: tree-hugging protest against deforestation (India, 1970s).','Montreal Protocol (1987): global agreement to phase out CFCs.','Kyoto Protocol/Paris Agreement: CO₂ emission reduction targets.'],
  pyqs: [
    {year:'2022',q:'Ozone layer depleted by:',opts:['CFCs','CO₂','SO₂','NO_x'],ans:0,exp:'CFCs → Cl• radicals → catalytic destruction of O₃ in stratosphere.'},
    {year:'2021',q:'Eutrophication caused by:',opts:['Excess nutrients (N,P)','Heavy metals','Thermal pollution','Radiation'],ans:0,exp:'Eutrophication: excess N and P → algal bloom → O₂ depletion.'},
    {year:'2020',q:'Minamata disease caused by:',opts:['Mercury (Hg)','Cadmium (Cd)','Lead (Pb)','Arsenic (As)'],ans:0,exp:'Minamata: mercury poisoning; bioaccumulated in fish → humans.'},
    {year:'2019',q:'BOD measures:',opts:['Organic pollution in water','Air pollution','Soil pollution','Noise pollution'],ans:0,exp:'BOD: amount of O₂ needed by microorganisms to break down organic matter in water sample.'},
  ],
  tips: ['CFCs → O₃ depletion; CO₂ → global warming (different problems!).','Minamata = Hg; Itai-itai = Cd.'],
},

}; // END OF CONTENT_DB

// ═══════════════════════════════════════════
// DEFAULT FALLBACK (should not be needed)
// ═══════════════════════════════════════════
function getChapterContent(chapter) {
  return CONTENT_DB[chapter] || {
    concepts: [`${chapter}: study NCERT thoroughly — majority of NEET questions are NCERT-based.`,'Focus on diagrams, definitions, bold terms, and in-text examples.','Previous year questions closely follow NCERT text.','Distinguish between similar-looking concepts — frequently tested.','Make one-page summary of key points for revision.'],
    formulas: [{name:'Refer NCERT',eq:'All formulas in this chapter are in NCERT textbook',note:'Learn with units and conditions'}],
    notes: ['Read NCERT chapter at least 3 times before exam.','Solve all NCERT in-text and exercise questions.','Note exceptions and special cases — frequently tested.','Connect to related chapters for conceptual depth.'],
    pyqs: [{year:'NEET',q:`A conceptual question from ${chapter}:`,opts:['NCERT-based correct answer','Distractor B','Distractor C','Distractor D'],ans:0,exp:'Verify all answers with NCERT textbook.'}],
    tips: [`${chapter}: NCERT is primary source.`,'Focus on diagrams and labelling.'],
  };
}
