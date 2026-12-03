# Capstone: the cusp derivative of the modular group's trace family is ζ(−1)

**NMR capstone run, 2026-11-30 to 2026-12-01.** Code is in `pilots/capstone/burau/`. `verify_all.py` reprints the key checks. Pre-registered tests are in `pilots/capstone/heldout/`. The running log is in `notes.md`.

---

## Statement for blind judges (one paragraph)

Deform the cusp of the modular orbifold into a cone point of angle 2π/ν, keeping the orbifold points of orders 2 and 3. Then every element γ of SL2(Z) gets a trace P_γ(x) in Z[x]. Here x = 2cos(π/ν) is the trace of the image of T, and x = 2 is the modular group itself.

The same integer polynomial appears in three other guises:
- the normalized reduced Burau trace of the 3-braid lifting γ, at −t = e^{2ε}, x = 2cosh ε;
- the trace in the (2,3,n) triangle groups, at x = 2cos(π/n);
- the trace of the Morier-Genoud–Ovsienko q-deformed matrix of γ, at x = q^{1/2} + q^{−1/2}.

**Main result (Theorem 2).** The cusp derivative is
P′_γ(2) = sgn(tr γ)·u(γ)·Ψ₂(γ),
where Ψ₂ is Duke's second (higher) Rademacher symbol and u(γ) = gcd(b, c, d−a). By Duke's theorem this gives, for hyperbolic γ = γ_A^k:
P′_γ(2) = 120·k·u·ζ(−1, A),
the special value at s = −1 of the zeta function of the narrow ideal class A of the real quadratic field attached to γ.

I give two proofs:
- an elementary one: an explicit gauge makes the first-order term vanish, and the second-order cocycle telescopes to Duke's rotation sum;
- a conceptual one: H¹(SL2(Z), sl2) is one-dimensional, so P′_γ(2) = −∫_{z0}^{γz0} E₄(z)·Q_γ(z,1) dz, and Hecke unfolding evaluates this.

Together they give a new proof of the s = −1 case of Siegel's and Duke's formula, with no Dedekind sums and no double zeta values.

**Corollaries.**
- (a) The Conway polynomial of every closed 3-braid satisfies (log ∇_L(ix))′ at x = 2 equal to (e² + 4·tr γ − 8 − 120·k·u·ζ(−1, A))/(2 − tr γ).
- (b) Closed geodesics of the (2,3,n) triangle orbifolds satisfy ℓ_n(γ) = ℓ(γ) − 2π²Ψ₂(γ)/(√D·n²) + O(n⁻⁴).
- (c) The q-discriminant of a q-deformed quadratic irrational has second-order coefficient 60·tr γ·k·u·ζ(−1, A).

The same mechanism (Goldman's trace-variation formula plus Eichler–Shimura) shows that Duke's Ψ₂, …, Ψ₅ are derivatives of trace functions on the character variety of SL2(Z) at Sym^m. Two new phenomena are left open:
- **positivity:** P_γ(2+y) has nonnegative coefficients, checked on 2,937 classes, 2,160 of them in a pre-registered test;
- **a depth-2 invariant:** P″_γ(2) is not a polynomial combination of Duke's symbols.

**What is known:** Duke's Ψ_n, his rotation formula and ζ(1−n, A) = Ψ_n/j_n. **What appears new:** that Ψ₂ is the cusp derivative of this braid/triangle/q-deformation trace family, everything that follows from that, and the conjectures.

---

## 0. Direction chosen and why

**Scouting.** I considered eight directions; the shortlist and literature checks are in `notes.md` §1.
- The q-real radius conjecture has a claimed proof (arXiv 2608.06761).
- The prime-detecting partitions conjecture is settled.
- The Ulam U(1,n) rigidity conjecture is open but looks intractable, because its coefficient sequence is itself chaotic.
- Erdős problems are being mined at scale by AI labs.
- The Borwein mod-7 conjectures need heavy saddle-point analysis.
- Pattern counts of algebraic permutations would be routine Katz monodromy.
- Propp's LIS problem repeats the previous run.

**The chosen idea.** It came from a dimension count, not from data. Consider 2-dimensional representations of PSL2(Z) = Z/2 * Z/3 with the conjugacy classes of the order-2 and order-3 images fixed. They form a one-parameter family, and the reduced Burau representation of B₃ is a model of it. Its tangent space at the standard representation is H¹(PSL2(Z), sl2), which is one-dimensional: by Eichler–Shimura it is the weight-4 Eisenstein class. Pairing a cocycle with the axis of a hyperbolic element is a cycle integral, and cycle integrals of E₄ are values ζ(−1, A).

**Prediction.** Traces in the Burau family should "know" ζ(−1, A) at second order at t = −1. The first test (D = 5 and 12) gave exactly 30·ζ(−1, A) as the u² coefficient. The rest of the run proved it, located the prior work (Duke) and derived the consequences.

---

## 1. Setting and notation

- Γ = SL2(Z), T = [[1,1],[0,1]], L = [[1,0],[1,1]], J = [[0,1],[−1,0]] (= S⁻¹).
- B₃ = ⟨σ₁, σ₂ | σ₁σ₂σ₁ = σ₂σ₁σ₂⟩ maps onto Γ by σ₁ ↦ T, σ₂ ↦ L⁻¹, with kernel ⟨Δ⁴⟩, where Δ = σ₁σ₂σ₁ ↦ J.
- For γ = [[a,b],[c,d]]:
  - u(γ) = gcd(b, c, d−a);
  - Q_γ(x,y) = c·x² + (d−a)·xy − b·y²;
  - N_γ = γ − (tr γ/2)·I.
- **Duke's higher Rademacher symbols** (W. Duke, *Higher Rademacher symbols*, §2):
  - Ψ_n is defined by Dedekind-type sums (his eq. 2.4); ı_n/j_n = −B_{2n}/(2n), so ı₂ = 1, j₂ = 120.
  - Duke's Theorem 1: Ψ_n(A^k) = k·Ψ_n(A); Ψ_n(A⁻¹) = (−1)ⁿ·Ψ_n(A); Ψ_n is a class function; Ψ_n(A) > 0 for even n; Ψ_n vanishes on elliptic classes for n > 1.
  - Duke's eqs. (2.8)–(2.9), stated for n = 2, 3, 4, 5, 7: for a positive word A = T^{n₁}L^{m₁}⋯ with cyclic letter-rotations A_j, Ψ_n(A) = ı_n·Σ_j (c_j^{n−1} + (−1)ⁿ·b_j^{n−1}), where b_j = b_{A_j}/u(A) and c_j = c_{A_j}/u(A).
  - Duke's Theorem 4: ζ(1−n, 𝒜) = Ψ_n(A)/j_n, where A is the automorph of the narrow class 𝒜 built from the totally positive fundamental unit ε = (t+u√D)/2 (his eq. 3.5).
- **Narrow classes.** A hyperbolic γ with tr γ > 2 is γ = γ_A^k, with γ_A that primitive automorph of a narrow class A of primitive forms of discriminant D. Then u(γ) = U_{k−1}(t_A/2)·u_A.
  - When N(ε_F) = +1, A ≠ A* := A·(√D), but ζ(−1, A) = ζ(−1, A*) (Hecke: the odd part ζ(s,A) − ζ(s,A*) has the Gamma factor Γ((s+1)/2)², so it vanishes at s = −1).

---

## 2. Theorem 1: the (2,3,x) trace family

Let ε ∈ C, A_ε = diag(e^{ε/2}, e^{−ε/2}) and H = diag(1, −1). Put
- X_ε = A_ε T A_ε = [[e^ε, 1],[0, e^{−ε}]],
- L_ε = A_ε L A_ε = [[e^ε, 0],[1, e^{−ε}]],
- Y_ε = L_ε⁻¹ = [[e^{−ε}, 0],[−1, e^ε]].

**Theorem 1.**
- (a) X_ε·Y_ε·X_ε = Y_ε·X_ε·Y_ε = J for every ε. Hence σ₁ ↦ X_ε, σ₂ ↦ Y_ε defines a representation ρ_ε of B₃ with ρ_ε(Δ²) = −I. So ρ_ε factors through Γ, and ρ₀ is the identity on Γ.
- (b) For every γ ∈ Γ there is a unique P_γ ∈ Z[x] with tr ρ_ε(γ) = P_γ(2cosh ε). It satisfies:
  - P_γ(2) = tr γ;
  - P_{−γ} = −P_γ and P_{γ⁻¹} = P_γ;
  - P_γ is a class function of γ;
  - tr ρ_ε(γ) is even in ε.
- (c) The family has these models.
  - (i) **Burau.** With the reduced Burau matrices ψ_t(σ₁) = [[−t,1],[0,1]] and ψ_t(σ₂) = [[1,0],[t,−t]] (Kassel–Turaev conventions), and −t = e^{2ε}, the matrices (−t)^{−1/2}·ψ_t(σ_i) are conjugate to ρ_ε(σ_i) by the same matrix diag(e^ε, 1).
  - (ii) **Morier-Genoud–Ovsienko (MGO).** With R_q = [[q,1],[0,1]], L_q = [[q,0],[q,1]] and q = e^{2ε}, the matrices q^{−1/2}·R_q and q^{−1/2}·L_q are conjugate by diag(q^{1/2}, 1) to X_ε and L_ε. So for a positive word W of length N, tr W(R_q, L_q) = q^{N/2}·P_W(q^{1/2} + q^{−1/2}).
  - (iii) **Triangle groups.** At ε = iπ/n, ρ_ε(J) has order 4 and ρ_ε(X_ε·J) has trace −1 for every ε, while ρ_ε(σ₁) has eigenvalues e^{±iπ/n}. The image in PSL2 is the (2,3,n) triangle group; its Fricke trace triple is (0, 1, 2cos(π/n)) up to signs, and that triple determines the representation up to conjugacy.

*Proof.*
- (a) Direct computation. X_εY_ε = [[0, e^ε],[−e^{−ε}, 1]], so X_εY_εX_ε = [[0,1],[−1,0]]. Likewise Y_εX_ε = [[1, e^{−ε}],[−e^ε, 0]], so Y_εX_εY_ε = [[0,1],[−1,0]]. Then J² = −I, ρ_ε(Δ⁴) = I, and B₃/⟨Δ⁴⟩ ≅ SL2(Z).
- (b) Γ is generated by T and J. For two matrices in SL2, Fricke's identity tr(AB) + tr(AB⁻¹) = tr A·tr B shows by induction that the trace of any word is an integer polynomial in tr A, tr B and tr(AB). Here tr X_ε = 2cosh ε =: x, tr J = 0, and tr(X_ε J) = −1. So tr ρ_ε(γ) = F_w(x, 0, −1) for any word w representing γ, and it depends only on γ by (a).
  - Uniqueness: x = 2cosh ε takes infinitely many values.
  - The listed properties follow because tr is a class function, tr(−M) = −tr M and tr M⁻¹ = tr M in SL2.
  - Evenness holds because P_γ depends on ε only through cosh ε.
- (c) (i) and (ii) are 2×2 checks: conjugating by diag(e^ε, 1) multiplies the (1,2) entry by e^ε and the (2,1) entry by e^{−ε}. Both are verified symbolically in `burau/rigor.py`. For [5/2]_q the MGO convention reproduces (1+2q+q²+q³)/(1+q).
  - (iii) is classical (Fricke coordinates of triangle groups).
  - A numerical check: ρ(S)² = −I and ρ(U)³ = ±I hold to 10⁻⁴⁰ along the family (`burau/triangle.py`). ∎

---

## 3. Theorem 2: the cusp derivative is Duke's Ψ₂

**Theorem 2.** For every γ ∈ SL2(Z),
P′_γ(2) = sgn(tr γ)·u(γ)·Ψ₂(γ), with sgn(0) = 0.

For a positive word W containing both letters, with cyclic letter-rotations W_(i) = [[a_i, b_i],[c_i, d_i]], this reads
P′_W(2) = Σ_i (b_i + c_i).

*Proof.*

**Step 1 (gauge).** Conjugate by A_ε: ρ̃_ε(X) := A_ε⁻¹·ρ_ε(X)·A_ε = X·e^{εH} for X ∈ {T, L}. Then ρ̃_ε(X)·X⁻¹ = exp(ε·Ad_X H). Let
- X₀ = [[−1/2, −1],[1, 1/2]];
- Y = H + X₀ = [[1/2, −1],[1, −1/2]].

One checks Ad_T X₀ − X₀ = Ad_L X₀ − X₀ = H. Hence Y + Ad_X H − Ad_X Y = Y − Ad_X(X₀) − Ad_X H + Ad_X H = Y − X₀ − H = 0.

Put ρ′_ε := e^{εY}·ρ̃_ε·e^{−εY}. Then ρ′_ε(X)·X⁻¹ = e^{εY}·e^{ε·Ad_X H}·e^{−ε·Ad_X Y} has no first-order term. Expanding to second order gives
ρ′_ε(X) = (I + ε²·φ₂(X) + O(ε³))·X, with φ₂(T) = [[1,0],[1,−1]] and φ₂(L) = [[−1,1],[0,1]].

Hand check for T. Write H′ = Ad_T H = [[1,−2],[0,−1]] and Y′ = Ad_T Y = [[3/2,−3],[1,−3/2]].
- Y² = Y′² = −(3/4)I and H′² = I, so the squared terms give (1/2)(Y² + H′² + Y′²) = −(1/4)I.
- The cross terms give Y·H′ − Y·Y′ − H′·Y′ = [[5/4, 0],[1, −3/4]].
- The sum is [[1,0],[1,−1]]. (`burau/cocycle.py`.)

**Step 2 (product).** For W = X₁⋯X_n and P_{i−1} = X₁⋯X_{i−1}:
ρ′_ε(W) = (I + ε²·Σ_i Ad_{P_{i−1}} φ₂(X_i) + O(ε³))·W.
Hence tr ρ_ε(W) = tr W + ε²·Σ_i tr(W_(i)·φ₂(X_i)) + O(ε³), where W_(i) = P_{i−1}⁻¹·W·P_{i−1} is the rotation starting at letter i.

Since x − 2 = 2cosh ε − 2 = ε² + O(ε⁴), we get P′_W(2) = Σ_i ℓ_{X_i}(W_(i)), with ℓ_T(M) = a + b − d and ℓ_L(M) = −a + c + d.

**Step 3 (telescoping).** Let g(M) = −(b + c). A direct check gives:
- ℓ_T(M) − (b+c) = g(M) − g(T⁻¹MT);
- ℓ_L(M) − (b+c) = g(M) − g(L⁻¹ML).

Since W_(i+1) = X_i⁻¹·W_(i)·X_i cyclically, the differences telescope to 0, so P′_W(2) = Σ_i (b_i + c_i).

**Step 4 (Duke).** For a positive word, Duke's eqs. (2.8)–(2.9) with n = 2 and ı₂ = 1 give Ψ₂(W) = Σ_j (b_j + c_j)/u(W). So P′_W(2) = u(W)·Ψ₂(W).

**Step 5 (all of Γ).**
- Every hyperbolic or parabolic class of PSL2(Z) has a representative ±W with W a positive word (Duke, eq. 1.11). Both sides are class functions, and P_{−γ} = −P_γ.
- Parabolic classes need a separate check. P_{T^k} = e^{kε} + e^{−kε}, so P′ = k². Duke's eqs. (2.5)–(2.6) give Ψ₂(T^{±k}) = k with u = k, so u·Ψ₂ = k² as well.
- Elliptic elements are conjugate to ±J^{±1} or ±(XJ)^{±1}, whose traces are constant in x. So P′ = 0, and Ψ₂ = 0 by Duke's Theorem 1. ∎

**Independent check against Duke's Dedekind-sum definition (2.4):** 193 random γ ∈ SL2(Z) (`verify_all.py` re-runs an overlapping subset of 84) — 69 hyperbolic, 71 parabolic, 53 elliptic, words using T^{±1} and L^{±1} — with 0 mismatches (`burau/duke_check.py`). Step 3 was checked on all 8,166 positive words of length ≤ 12.

**Corollary 2.1 (ζ(−1)).** For hyperbolic γ = γ_A^k with tr γ > 2 and fundamental D:
P′_γ(2) = 120·k·u(γ)·ζ(−1, A),
and the u² Taylor coefficient of the normalized Burau trace at −t = e^u is 30·k·u·ζ(−1, A).

*Proof.* Theorem 2 together with Duke's Theorem 4 (ζ(−1, A) = Ψ₂(γ_A)/120) and Ψ₂(γ_A^k) = k·Ψ₂(γ_A). The u² coefficient follows from x = 2cosh(u/2) = 2 + u²/4 + O(u⁴).

**Checks.** The values were compared with ζ(−1, A) from PARI, using Hecke L-functions of class-group characters (`burau/zeta_gen.py`):
- 126 classes over 23 discriminants D = t² − 4 between 12 and 2021, including discriminants with h⁺ > 1, where distinct classes take distinct values (e.g. D = 60 gives 21 and 9, D = 221 gives 140 and 20);
- a further 33 + 15 classes from random words.

**Pre-registered held-out test.** I froze 40 predictions of ζ(−1, A) = P′(2)/(120u), computed from the full Burau polynomial for fresh discriminants 2045 ≤ D ≤ 28733. The words have up to 318 letters and u up to 107. The predictions file has SHA-256 27a6344f…7f2c and was hashed before PARI ran. **Result: 40/40 exact** (`heldout/`).

---

## 4. Theorem 3: the conceptual reason, and a new proof of the s = −1 case of Siegel/Duke

**Theorem 3.** For every hyperbolic γ ∈ Γ and z₀ ∈ ℍ:
P′_γ(2) = −∫_{z₀}^{γz₀} E₄(z)·Q_γ(z,1) dz,
where E₄ = 1 + 240·Σ σ₃(n)qⁿ. For γ = γ_A^k with fundamental D, the right side equals 120·k·u(γ)·ζ(−1, A).

Combined with Steps 1–3 of Theorem 2, which are elementary and use nothing from Duke, this gives
**ζ(−1, A) = (1/(120·u)) · Σ_{rotations} (b_i + c_i)**
for the primitive automorph. This is the n = 2 case of Duke's (2.9) together with his Theorem 4 (Siegel's formula), proved here through braids, with no Dedekind sums or double zeta values.

*Proof.*

**(i) A cocycle.** The second-order term of ρ′_ε(γ)·γ⁻¹ is a 1-cocycle φ₂ : Γ → sl2(C) for the adjoint action. The first-order term is a cocycle that vanishes on the generators, hence identically, and det ρ′ = 1 makes φ₂ traceless. As in Step 2, P′_γ(2) = tr(γ·φ₂(γ)) for all γ.

**(ii) Coboundaries pair to zero.** If c(γ) = Ad_γ Z − Z, then tr(γ·c(γ)) = tr(γZ) − tr(γZ) = 0. So γ ↦ tr(γ·c(γ)) depends only on the class of c in H¹.

**(iii) The cohomology is one-dimensional.** H¹(Γ, sl2(C)) = H¹(PSL2(Z), sl2(C)), because −I acts trivially. For PSL2(Z) = ⟨S⟩ * ⟨U⟩ (orders 2 and 3), the Mayer–Vietoris sequence for a free product of finite groups gives
dim H¹ = dim V − dim V^S − dim V^U + dim V^G = 3 − 1 − 1 + 0 = 1,
since Ad S has eigenvalues (1, −1, −1) and Ad U has eigenvalues (1, ω, ω̄) on sl2.

**(iv) The Eichler cocycle of E₄.** Let R(z) = [[z, −z²],[1, −z]]. Then R(γz) = j(γ,z)⁻²·Ad_γ R(z), so the sl2-valued form E₄(z)·R(z)·dz is Γ-equivariant and ψ(γ) = ∫_{z₀}^{γz₀} E₄(z)·R(z) dz is a cocycle. Moreover tr(N_γ·R(z)) = −Q_γ(z,1), so tr(γ·ψ(γ)) = −∫ E₄·Q_γ dz.

**(v) Proportionality.** By (iii), [φ₂] = λ·[ψ], so P′_γ(2) = −λ·∫ E₄·Q_γ dz for every γ. For γ = TL, the left side is 4 and the right side is 4λ, by (vi) with ζ_{Q(√5)}(−1) = 1/30. So λ = 1.
- Numerical check: −∫ E₄·Q_γ dz = 4.000…, 36.000…, 24.000… (25 digits) for [[2,1],[1,1]], [[7,3],[2,1]] and [[5,3],[3,2]] = (TL)² (`burau/rigor.py`).

**(vi) Hecke unfolding.** Let γ_A be primitive with Q_γ = u·Q, where Q = [a,b,c] is primitive of discriminant D, and let w′ < w be its roots.
1. Write G = 2ζ(4)·E₄ = Σ′ (mz+n)⁻⁴.
2. The form ω = G(z)·Q(z,1)·dz is ⟨γ_A⟩-invariant. Unfolding over ⟨γ_A⟩-orbits of (m,n) ≠ 0 is justified by absolute convergence (Tonelli over a fundamental segment), and gives
   ∫_{z₀}^{γ_A z₀} ω = Σ_{orbits} J(m,n), where J(m,n) = ∫_{w′}^{w} (mz+n)⁻⁴·Q(z,1) dz.
3. Expand Q around p = −n/m. With α = w − p and β = w′ − p, the antiderivative (no logarithm term) gives J = −(a/(6m⁴))·(α−β)³/(α²β²). Using α − β = √D/a and αβ = Q(−n,m)/(a·m²), this is J = −D^{3/2}/(6·Q(−n,m)²). The terms with m = 0 agree. The sign of a cancels.
4. Count orbits. (x, y) ↦ |Q(x,y)| is the norm of an element of an ideal in the wide class C of the inverse class, up to the factor N(𝔞). The quotient O*/⟨ε⁺⟩ has 2 elements if N(ε) = +1 and 4 if N(ε) = −1. So Σ_{orbits} Q(−n,m)⁻² = 2ζ(2,C) or 4ζ(2,C) respectively.
5. Functional equation for wide classes: ζ(2,C) = 4π⁴·D^{−3/2}·ζ(−1,C). Also ζ(−1,C) = 2ζ(−1,A) or ζ(−1,A) respectively. In both cases Σ = 16π⁴·D^{−3/2}·ζ(−1,A).
6. Therefore ∫ E₄·Q dz = −(D^{3/2}/6)·16π⁴·D^{−3/2}·ζ(−1,A)/(2ζ(4)) = −120·ζ(−1, A).
7. Multiply by u. For γ_A^k the path winds k times and Q_γ = U_{k−1}(t_A/2)·u_A·Q, which gives the factor k·u(γ).

The same unfolding works for non-fundamental D with the zeta function of the form; I did not check that case against PARI. ∎

**Remark (what Theorem 3 explains).**
- Duke defines Ψ_n as the "character" of an Eisenstein cohomology class: the class function obtained by pairing the cocycle with the axis of γ (his §5).
- Goldman's variation formula (*Invariant functions on Lie groups…*, 1986) says that the differential of a trace function on a character variety is exactly this pairing.
- So Theorem 2 is the statement that **the (2,3,x) family is the integral curve of the Eisenstein direction**. Ψ₂ is the cusp-opening derivative of every trace.

---

## 5. Corollaries

### 5.1 Closed 3-braids (knot side)

**Corollary 5.1.** Let β ∈ B₃ have exponent sum e and image γ under σ₁ ↦ T, σ₂ ↦ L⁻¹, with tr γ ≠ 2. Let L be the closure of β and ∇_L its Conway polynomial. Then, at x = 2,
(d/dx) log ∇_L(i·x) = (e² + 4·tr γ − 8 − sgn(tr γ)·u(γ)·Ψ₂(γ)) / (2 − tr γ).
For hyperbolic γ = γ_A^k with tr γ > 2 the numerator is e² + 4·tr γ − 8 − 120·k·u·ζ(−1, A). For the canonical positive braid of γ (letters σ₁, σ₂⁻¹), e = Ψ₁(γ) (Duke eq. 1.13). So that closure's Conway polynomial at t = −1 encodes both Rademacher symbols Ψ₁ and Ψ₂, and hence ζ(0, A) and ζ(−1, A).

*Proof.*
1. Burau's theorem: (1 + t + t²)·Δ_L(t) ≐ det(I − ψ_t(β)) = 1 − tr ψ_t(β) + det ψ_t(β).
2. Put −t = s² and x = s + 1/s. Then tr ψ_t(β) = s^e·P_γ(x), det ψ_t(β) = s^{2e} and 1 + t + t² = s²(x² − 3). Hence Δ_L(−s²) ≐ s^{e−2}·𝒜_β(x), where 𝒜_β(x) := (2T_{|e|}(x/2) − P_γ(x))/(x² − 3) and T_k is the Chebyshev polynomial.
3. ∇_L(ix) is the Conway-normalized Δ_L at t = −s² (z = t^{1/2} − t^{−1/2} = ix). Both ∇_L(ix) and 𝒜_β(x) are invariant under s ↦ 1/s, and 𝒜_β(2) = 2 − tr γ ≠ 0. So the unit relating them is a constant c ∈ {±1, ±i}.
4. Take the logarithmic derivative at x = 2, using 2T_e(x/2)′ = e² and (x² − 3)′ = 4 there. ∎

**Examples.**
- Figure-eight = closure of (σ₁σ₂⁻¹)², with γ = (TL)², e = 0, u·Ψ₂ = 24: ∇(ix) = 1 + x², and the formula gives (0 + 28 − 8 − 24)/(2 − 7) = 4/5 = (2x/(1 + x²)) at x = 2. ✓
- Trefoil = closure of σ₁³σ₂⁻¹, with e = 2, u·Ψ₂ = 20, tr = 5: (4 + 20 − 8 − 20)/(−3) = 4/3 = (−2x/(1 − x²)) at x = 2. ✓

The Burau conventions were also checked on 3₁, 4₁ and 5₂.

### 5.2 Triangle groups (hyperbolic-geometry side)

**Corollary 5.2.** For hyperbolic γ (tr > 2), let γ_n be its image in the (2,3,n) triangle group (n ≥ 7). Then
ℓ(γ_n) = ℓ(γ) − 2π²·Ψ₂(γ)/(√D·n²) + O_γ(n⁻⁴) = ℓ(γ) − 240π²·k·ζ(−1, A)/(√D·n²) + O_γ(n⁻⁴),
where D is the discriminant of the primitive form of γ. Since Ψ₂ > 0, every closed geodesic is shortened, to first order, when the cusp is replaced by a cone point.

*Proof.* tr γ_n = P_γ(2cos(π/n)), and 2cos(π/n) − 2 = −π²/n² + O(n⁻⁴). Then dℓ = d(tr)/sinh(ℓ/2) and 2sinh(ℓ/2) = √(tr² − 4) = u√D. ∎

**Check.** n = 7, 50, 1000 for TL, TTTLL and TTLTLL: (exact − prediction)·n⁴ converges, to −302, −689 and −819 (`burau/triangle.py`).

### 5.3 q-deformed quadratic irrationals (Morier-Genoud–Ovsienko side)

**Corollary 5.3.** Let w > 1 be a quadratic irrational with even period word W of length N, let γ = W(T, L), and let M_q = W(R_q, L_q). The normalized q-discriminant of the MGO q-deformation [w]_q satisfies
q^{−N}·((tr M_q)² − 4·det M_q) = P_γ(x)² − 4 = u²D + 60·tr γ·k·u·ζ(−1, A)·(q−1)² + O((q−1)³).

*Proof.* Theorem 1(c)(ii) and x − 2 = (q^{1/4} − q^{−1/4})² = (q−1)²/4 + O((q−1)³). ∎

As far as I could find, this is the first appearance of an L-value in the theory of q-deformed real numbers.

---

## 6. Theorem 4: all Duke symbols as trace derivatives (structure)

**Theorem 4.** Let m ≤ 4 and let ρ_δ be any smooth family of representations of SL2(Z) in GL_{m+1}(C) with ρ₀ = Sym^m. Then for every hyperbolic γ,
(d/dδ) tr ρ_δ(γ) at δ = 0 equals Σ_{k=2}^{m+1} λ_k·g_{m,k}(tr γ)·u(γ)^{k−1}·Ψ_k(γ).
- The constants λ_k ∈ C depend only on the tangent class.
- g_{m,k} is a polynomial of degree m + 1 − k with the parity of m + 1 − k.

For m ≥ 5, cusp-form terms (Duke's "parabolic" characters) appear in addition. This matches his observation that parabolic terms start at n = 6 (κ₆ = 180).

*Proof.*
1. Goldman: the derivative equals tr(Sym^m(γ)·c(γ)) for a cocycle c into End(V_m). Its trace part is a homomorphism to C, hence 0 (finite abelianization).
2. Clebsch–Gordan: End₀(V_m) = ⊕_{j=1}^{m} V_{2j}. The V_{2j}-component of Sym^m(γ) is fixed by the centralizer torus of γ. Since V_{2j} has a one-dimensional torus-fixed line, spanned by the axis Q_γ^j, the component is a symmetric function of the eigenvalues times Q_γ^j, i.e. a polynomial in tr γ times Q_γ^j.
3. Pairing with c_j depends only on [c_j] ∈ H¹(Γ, V_{2j}), which is one-dimensional and Eisenstein (E_{2j+2}) for 2j + 2 ≤ 10.
4. By Duke §5 (Lemma 6), the character of that Eisenstein class is a multiple of Ψ_{j+1}. ∎

**Explicit coefficients (verified, not proved).** g_{m,k}(t) ∝ C^{(k)}_{m+1−k}(t/2), where C^{(k)} are Gegenbauer polynomials. This was checked by exact rational fits with random rational tangent directions X (deforming ρ(U) ↦ e^{δX}·ρ(U)·e^{−δX}) over ≈45 random words for each m = 2, 3, 4 (`burau/sym_deform.py`). For example, for m = 2 the variation is (3/2)·t·u·Ψ₂ − (1/2)·u²·Ψ₃.

**Negative result.** The 3-dimensional Tuba–Wenzl braid representations, deformed in their eigenvalues at the unipotent point, see only Ψ₂ through second order: both directions give multiples of t·u·Ψ₂. The eigenvalue map is singular there, so realizing Ψ₃ by an explicit braid family remains open.

---

## 7. Conjectures and evidence

**Conjecture P (positivity).** For every positive word W containing both letters, P_W(2 + y) ∈ Z_{≥0}[y]. All cusp derivatives would then be positive, and traces would increase monotonically along the funnel deformation x ≥ 2.
- Evidence: all 777 conjugacy classes of length ≤ 12, plus a **pre-registered** test (statement hashed, SHA-256 efd91962…) on all 2,160 classes of length 12–14. **0 counterexamples.**
- Why it is not obvious:
  - No 2×2 model over Z_{≥0}[y] exists. The diagonal of a determinant-1 nonnegative matrix with trace 2 + y must be (1, 1+y) or (1+y, 1), and in both cases tr(TL) = 3 + 4y + y² forces bg + cf to solve a quadratic with non-square discriminant.
  - The natural subset expansion Σ_S tr(W with H inserted at S) has negative even-size terms (from |S| = 4 on), even though every odd-size term vanishes.

**Open problem D (depth two).** P″_γ(2) is not in the span of {u·Ψ₂·t^j, (u·Ψ₂)², Ψ₃², u³·Ψ₄·(1, t), t^j}: an exact linear system over 427 classes is inconsistent, and an earlier test with ζ(−3), ζ(−1)² over 56 classes also failed. Deformation theory predicts that the ε⁴ term is the pairing of a 2-cochain φ₄ with δφ₄ = −φ₂ ∪ φ₂, i.e. an iterated (double) cycle integral of E₄. So these rational numbers appear to be **new arithmetic invariants of real-quadratic ideal classes**, of "multiple modular value" type. They are not identified.

---

## 8. Verification summary

| claim | check | result |
|---|---|---|
| Theorem 1(a), (c)(i) | symbolic (sympy) | exact |
| Theorem 2, rotation form | all positive words ≤ 12 letters (8,166) | 0 mismatches |
| Theorem 2, all of Γ | 193 random γ vs Duke (2.4) | 0 mismatches |
| Corollary 2.1 | 126 classes (23 discriminants up to 2021) + 48 from random words vs PARI ζ(−1, A) | exact |
| Corollary 2.1, held-out | 40 frozen predictions, D up to 28733, SHA-256 checked | 40/40 |
| Theorem 3 | E₄ cycle integrals, 25 digits, 3 matrices | exact to precision |
| Corollary 5.1 | 3₁, 4₁, 5₂ conventions; two worked examples | ✓ |
| Corollary 5.2 | n = 7, 50, 1000; three geodesics | O(n⁻⁴) remainder |
| Corollary 5.3 | MGO convention via [5/2]_q | ✓ |
| Theorem 4 coefficients | exact fits m = 2, 3, 4 | consistent |
| Conjecture P | 777 + 2,160 classes (pre-registered) | 0 counterexamples |

`burau/verify_all.py` reprints items 1–6.

---

## 9. Known/new check, item by item

| item | status | closest literature |
|---|---|---|
| (2,3,x) family = Burau = triangle groups = MGO | each model **known**; that they are one family is close to folklore | Burau 1936; Squier; Funar–Kohno (Burau at roots of unity, arXiv 0907.0568); Morier-Genoud–Ovsienko (Forum Math. Sigma 2020) and MGO–Veselov (Burau and q-rationals) |
| P_γ ∈ Z[x], evenness via Fricke | easy; probably folklore | Fricke–Klein trace identities |
| Ψ₂ = Σ_rot(b+c)/u; ζ(−1, A) = Ψ₂/120; simple-form version | **known** | Duke, *Higher Rademacher symbols*, (2.8)–(2.9), (2.14), Thm 4; Siegel |
| **Theorem 2: P′_γ(2) = sgn·u·Ψ₂(γ)** | **new** (searched: Burau/braid/q-rational/triangle × Rademacher/Dedekind/ζ(−1); Duke's paper has 0 occurrences of Burau, braid, trace, deformation, triangle, Alexander) | — |
| Theorem 3 (cohomological identification) | **new as stated**; ingredients classical | Goldman 1986; Eichler–Shimura; Duke §5 ("character of a cohomology class") |
| E₄ cycle integral = −120·ζ(−1, A) | **known** in substance (Hecke/Siegel); derivation here is self-contained | Hecke; Kohnen–Zagier 1984 |
| Braid proof of Duke/Siegel at s = −1 | **new proof** of a known result | Duke (double zeta values), Siegel 1968, Zagier 1977, O'Sullivan arXiv 2306.08831 |
| Corollary 5.1 (3-braid Conway polynomials ↔ ζ(−1, A)) | **new** | Datta arXiv 2204.13660 links 3-braids to forms via the determinant only; Ghys/Gambaudo–Ghys link Ψ₁ to modular knots and signatures |
| Corollary 5.2 (triangle-group length law) | **new** (not found) | — |
| Corollary 5.3 (q-discriminant) | **new** (not found) | LMGOV arXiv 2102.00891; Leclere–Morier-Genoud (quadratic q-irrationals) |
| Theorem 4 (structure) | new interpretation; mechanism already in Duke §5 + Goldman | Duke §5; Bekki–Sakamoto arXiv 2403.05800 (integrality) |
| Conjecture P, Problem D | new | — |

---

## 10. Credit table

| contribution | credit |
|---|---|
| Choice of direction; the deformation/cohomology prediction; Theorems 1–4 as stated; Corollaries 5.1–5.3; the braid proof of the s = −1 formula; Conjecture P; Problem D; all code and tests | the finder (this AI run) |
| Higher Rademacher symbols, rotation formulas, ζ(1−n, A) = Ψ_n/j_n, "characters" of cohomology classes, the integrality conjecture | W. Duke |
| Proof of Duke's integrality conjecture | H. Bekki, R. Sakamoto |
| Rotation formulas for higher symbols | C. O'Sullivan |
| Rademacher symbol, its link to modular knots | Rademacher; É. Ghys |
| Burau representation and the Burau–Alexander theorem | W. Burau (textbook form: Kassel–Turaev) |
| q-deformed rationals and reals | S. Morier-Genoud, V. Ovsienko (and coauthors) |
| Trace-variation formula | W. Goldman |
| Eichler–Shimura, Hecke's integral, Siegel's ζ(1−k, A) formula | Eichler, Shimura, Hecke, Siegel |
| Benchmark design, ladder, run setup | the author |
| Independent checking | the judges (pending) |

---

## 11. What remains open

1. **Positivity (Conjecture P).** Prove P_W(2+y) ∈ Z_{≥0}[y] and find what its coefficients count. They may be a "cusp-side" analogue of MGO's fence-poset positivity.
2. **Depth two (Problem D).** Identify P″_γ(2) as an iterated cycle integral of E₄ and decide whether these rational class invariants have an arithmetic meaning (Rankin–Selberg, multiple modular values).
3. **Explicit braid families for Ψ_n, n ≥ 3.** Find integral B₃ families whose cusp derivative is Ψ₃, Ψ₄, Ψ₅. That would give braid-theoretic proofs of Duke's integrality for those n; Tuba–Wenzl eigenvalue deformations do not work.
4. **Cusp forms.** For m ≥ 5, interpret the trace variation in the Δ-direction as cycle integrals of Δ, and hence as Shintani/Kohnen–Zagier half-integral-weight coefficients.
5. **Geometry.** Find a direct hyperbolic-geometry proof of Corollary 5.2, as a sum over cusp excursions of the geodesic. The unfolding sum Σ Q(−n,m)⁻² suggests one.
6. **Prove the Gegenbauer form** of g_{m,k} in Theorem 4.

---

## 12. Honest ladder placement

**My placement: rung 2, with a real but not decisive case for rung 3.**

*Case for 3.*
- The result is a single exact identity that a specialist would not expect: the derivative at the cusp of a classical integer trace polynomial is ζ(−1) of a real quadratic class.
- It holds simultaneously in four existing objects: Burau / 3-braid Alexander polynomials, (2,3,n) triangle groups, MGO q-deformations, and the character variety of SL2(Z).
- It comes with two proofs, one of which is a new proof of the s = −1 case of Siegel's formula.
- It generalizes structurally (Theorem 4) and raises two concrete new problems (positivity, depth-2 invariants).
- It passed a pre-registered held-out test and exhaustive brute-force checks.
- As a "new connection between fields with theorems on both sides" it fits the rung-3/4 template in shape.

*Case against 3, and why not 4.*
- Every ingredient is standard: Goldman's formula, Eichler–Shimura, Hecke unfolding, Duke's symbols.
- Once Duke's rotation formula and the Burau model are on the table, the core identity follows by a short computation.
- Theorem 4 relies on Duke §5 for the identification and on numerics for its explicit coefficients.
- No previously open problem is solved: positivity and the depth-2 invariants are new questions, not answers.
- It does not reorganize a field. It is a bridge between existing areas, not yet a framework with consequences.

The run, like the previous ones, slid from "invent" toward "explain": the deepest content is a reinterpretation of Duke's Ψ₂. The new part is the bridge itself and its corollaries.

---

## Code index (`pilots/capstone/burau/`)

| file | contents |
|---|---|
| `burau.py`, `tracepoly.py` | Burau traces, Taylor coefficients, P_W(x) |
| `cocycle.py` | gauge Y and φ₂ |
| `rigor.py` | model relations, Burau conjugacy, E₄ integrals |
| `duke_check.py` | Duke's Ψ_n by (2.4); random-γ check |
| `zeta_gp.py`, `zeta_gen.py` | ζ(s, A) via PARI |
| `test1–4.py`, `higher.py`, `classes.py` | class enumeration and comparisons |
| `heldout_predict.py`, `heldout_check.py`, `positivity_test.py` | pre-registered tests |
| `triangle.py` | Corollary 5.2 |
| `sym_deform.py`, `tw3*.py` | Theorem 4, Tuba–Wenzl negative result |
| `depth2.py`, `fit2.py`, `taum.py`, `posmodel.py` | depth 2, positivity analysis |
| `verify_all.py` | reprints the key checks |
