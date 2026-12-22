"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Code2,
  ExternalLink,
  GitBranch,
  GitPullRequest,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

type PrStatus = "Merged" | "Open";

interface SymPyMergedPr {
  id: string;
  title: string;
  module: string;
  prNumber: number;
  prUrl: string;
  mathExpression: string;
  beforeFix: string;
  afterFix: string;
  description: string;
  verification: string;
}

interface OpenPr {
  number: number;
  url: string;
  title: string;
}

interface OtherOrg {
  org: string;
  repo: string;
  repoUrl: string;
  prs: Array<{
    number: number;
    url: string;
    title: string;
    status: PrStatus;
  }>;
}

const SYMPY_MERGED: SymPyMergedPr[] = [
  {
    id: "diagonal-calculus",
    title: "Diagonal Matrix Algebraic Calculus",
    module: "sympy.matrices.expressions.diagonal",
    prNumber: 31317,
    prUrl: "https://github.com/sympy/sympy/pull/31317",
    mathExpression: "DiagMatrix(v)^{-1} = DiagMatrix(v^{-1})",
    beforeFix:
      "Diagonal matrix expressions left trace, determinant, powers, inverse, conjugate, and adjoint as generic unevaluated expression nodes.",
    afterFix:
      "Implemented closed-form _eval_trace, _eval_determinant, _eval_power, _eval_inverse, _eval_conjugate, and _eval_adjoint hooks for DiagMatrix and DiagonalMatrix.",
    description:
      "Added closed-form trace, determinant, power, inverse, conjugate, and adjoint evaluation for DiagMatrix and DiagonalMatrix.",
    verification: "PR #31317 · Merged into sympy:master",
  },
  {
    id: "permutation-power",
    title: "PermutationMatrix Power Guard",
    module: "sympy.matrices.expressions.permutation",
    prNumber: 31311,
    prUrl: "https://github.com/sympy/sympy/pull/31311",
    mathExpression: "P^k valid for k ∈ ℤ",
    beforeFix:
      "PermutationMatrix._eval_power passed non-integer and symbolic exponents directly to Permutation.__pow__, which only handles integer powers.",
    afterFix:
      "Checks that the exponent is an integer before delegating; non-integer and symbolic powers remain unevaluated instead of producing invalid permutation powers.",
    description:
      "Fixed PermutationMatrix._eval_power for non-integer and symbolic exponents by guarding the integer-only permutation power path.",
    verification: "PR #31311 · Merged into sympy:master",
  },
  {
    id: "hermitian-squareness",
    title: "Hermitian / Antihermitian Squareness Guards",
    module: "sympy.assumptions.handlers.sets",
    prNumber: 31303,
    prUrl: "https://github.com/sympy/sympy/pull/31303",
    mathExpression: "M non-square ⇒ Q.hermitian(M) = False",
    beforeFix:
      "HermitianPredicate and AntihermitianPredicate compared elements before checking shape, so tall matrices could return True and wide matrices raised IndexError.",
    afterFix:
      "Added explicit `if not mat.is_square: return False` guards to both MatrixBase predicate handlers.",
    description:
      "Checks squareness before elementwise comparison in Hermitian and antihermitian assumption handlers.",
    verification: "PR #31303 · Merged into sympy:master",
  },
  {
    id: "kronecker-power",
    title: "KroneckerProduct Exponentiation & Powers",
    module: "sympy.matrices.expressions.kronecker",
    prNumber: 31284,
    prUrl: "https://github.com/sympy/sympy/pull/31284",
    mathExpression: "(A ⊗ B)^p = A^p ⊗ B^p, p ∈ ℤ",
    beforeFix:
      "MatPow(KroneckerProduct(A, B), p) stayed unevaluated even when the exponent was a concrete or symbolic integer.",
    afterFix:
      "KroneckerProduct._eval_power(exp) distributes integer powers over square factors and returns Identity for exp = 0.",
    description:
      "Implemented mixed-product power distribution for Kronecker products across concrete and symbolic integer exponents.",
    verification: "PR #31284 · Merged into sympy:master",
  },
  {
    id: "zeromatrix",
    title: "KroneckerProduct ZeroMatrix Canonicalization",
    module: "sympy.matrices.expressions.kronecker",
    prNumber: 31207,
    prUrl: "https://github.com/sympy/sympy/pull/31207",
    mathExpression: "A ⊗ 0_{m×n} = 0_{(rows·m)×(cols·n)}",
    beforeFix:
      "KroneckerProduct containing a ZeroMatrix factor remained unevaluated after .doit() and failed fuzzy boolean matrix checks.",
    afterFix:
      "KroneckerProduct with a ZeroMatrix factor canonicalizes to a single ZeroMatrix with the correct dimensions.",
    description:
      "Canonicalized Kronecker products with a ZeroMatrix factor into a single ZeroMatrix and simplified factor extraction.",
    verification: "PR #31207 · Merged into sympy:master",
  },
  {
    id: "kronecker-trace",
    title: "KroneckerProduct.trace() Evaluation",
    module: "sympy.matrices.expressions.kronecker",
    prNumber: 31011,
    prUrl: "https://github.com/sympy/sympy/pull/31011",
    mathExpression: "tr(A ⊗ B) = tr(A) · tr(B)",
    beforeFix:
      "Trace(KroneckerProduct(A, B)) expanded dense blocks and raised NonSquareMatrixError on rectangular factors whose full product is square.",
    afterFix:
      "KroneckerProduct._eval_trace returns Mul(Trace(factor), ...) guarded by overall squareness checks, avoiding dense expansion.",
    description:
      "Evaluates KroneckerProduct traces as a product of factor traces and handles rectangular factors without NonSquareMatrixError.",
    verification: "PR #31011 · Merged into sympy:master",
  },
  {
    id: "matrixunit",
    title: "MatrixUnit.trace() Canonical Evaluation",
    module: "sympy.matrices.expressions.special",
    prNumber: 31010,
    prUrl: "https://github.com/sympy/sympy/pull/31010",
    mathExpression: "tr(E_{i,j}) = δ_{i,j}",
    beforeFix:
      "Trace(MatrixUnit(n, n, i, j)) returned incorrect results for diagonal matrix units, and is_square needed a valid boolean contract.",
    afterFix:
      "MatrixUnit.trace() evaluates to KroneckerDelta(i, j) with bounded indices, and is_square returns a fuzzy-safe boolean.",
    description:
      "Fixed MatrixUnit trace evaluation to KroneckerDelta(i, j) and corrected is_square for square matrix units.",
    verification: "PR #31010 · Merged into sympy:master",
  },
];

const SYMPY_OPEN: OpenPr[] = [
  {
    number: 31336,
    url: "https://github.com/sympy/sympy/pull/31336",
    title:
      "matrices.expressions: evaluate Trace and Determinant for CompanionMatrix",
  },
  {
    number: 31232,
    url: "https://github.com/sympy/sympy/pull/31232",
    title:
      "assumptions: register KroneckerProduct in matrix predicate handlers",
  },
  {
    number: 31746,
    url: "https://github.com/sympy/sympy/pull/31746",
    title:
      "solvers: use exact polynomial remainder in checksol for ComplexRootOf",
  },
  {
    number: 31593,
    url: "https://github.com/sympy/sympy/pull/31593",
    title:
      "polys: handle expanded constants in _construct_composite and filter zeros in sympy_dict_to_dm",
  },
];

const OTHER_ORGS: OtherOrg[] = [
  {
    org: "ArviZ",
    repo: "arviz-devs/arviz-stats",
    repoUrl: "https://github.com/arviz-devs/arviz-stats",
    prs: [
      {
        number: 616,
        url: "https://github.com/arviz-devs/arviz-stats/pull/616",
        title: "Use raw log_likelihood ratios for loo_expectations k-hat",
        status: "Merged",
      },
      {
        number: 622,
        url: "https://github.com/arviz-devs/arviz-stats/pull/622",
        title:
          "Allow log_lik_fun in SamplingWrapper.check_implemented_methods",
        status: "Merged",
      },
      {
        number: 624,
        url: "https://github.com/arviz-devs/arviz-stats/pull/624",
        title: "Handle scalar probs in loo_influence",
        status: "Merged",
      },
    ],
  },
  {
    org: "xarray",
    repo: "pydata/xarray",
    repoUrl: "https://github.com/pydata/xarray",
    prs: [
      {
        number: 12001,
        url: "https://github.com/pydata/xarray/pull/12001",
        title:
          "Use PEP 695 type parameters in backends, rolling, and missing",
        status: "Merged",
      },
    ],
  },
  {
    org: "sktime",
    repo: "sktime/sktime",
    repoUrl: "https://github.com/sktime/sktime",
    prs: [
      {
        number: 12431,
        url: "https://github.com/sktime/sktime/pull/12431",
        title:
          "[BUG] Skip test_conditional_deseasonalization when statsmodels is not installed",
        status: "Open",
      },
      {
        number: 12439,
        url: "https://github.com/sktime/sktime/pull/12439",
        title: "[BUG] Fix integer fh TypeError in test_arar.py",
        status: "Open",
      },
    ],
  },
  {
    org: "CVXPY",
    repo: "cvxpy/cvxpy",
    repoUrl: "https://github.com/cvxpy/cvxpy",
    prs: [
      {
        number: 3804,
        url: "https://github.com/cvxpy/cvxpy/pull/3804",
        title: "Re-enable TestQuantumRelEntr.test_1 on Windows",
        status: "Open",
      },
    ],
  },
];

function StatusBadge({ status }: { status: PrStatus }) {
  if (status === "Merged") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
        <span>Merged</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-300 border border-sky-500/30 shrink-0">
      <GitPullRequest className="w-3 h-3 text-sky-400" />
      <span>Open</span>
    </span>
  );
}

export default function OpenSource(): React.JSX.Element {
  const [selectedContrib, setSelectedContrib] = useState<string>(
    SYMPY_MERGED[0].id,
  );

  const activeItem =
    SYMPY_MERGED.find((item) => item.id === selectedContrib) ||
    SYMPY_MERGED[0];

  return (
    <section
      id="opensource"
      className="pt-10 pb-10 px-6 max-w-7xl mx-auto scroll-mt-20"
    >
      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium mb-3">
          <GitPullRequest className="w-3.5 h-3.5" />
          <span>Verified Dec 2026 · 11 merged PRs · 5 repositories</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          SymPy &amp; Mathematical Systems
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-normal">
          Core contributor to <strong>SymPy</strong> matrix expressions (
          <code>sympy.matrices.expressions</code>) and matrix assumptions (
          <code>sympy.assumptions</code>) — 7 merged and 4 open PRs — with
          additional upstream contributions to ArviZ, xarray, sktime, and CVXPY
          ahead of Google Summer of Code 2027.
        </p>
      </div>

      {/* SymPy Spotlight — Primary Track */}
      <ScrollReveal direction="up">
        <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden border-emerald-500/30 mb-8">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300 text-2xl font-semibold shrink-0">
                ∫dx
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-white">
                    SymPy Upstream Track Record
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    <GitBranch className="w-3 h-3" />
                    GSoC 2027 Candidate
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 font-normal">
                  github.com/sympy/sympy · 7 merged PRs · 4 open PRs · reviewed
                  and merged by core maintainer S.Y. Lee (@sylee957)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/sympy/sympy/pulls?q=is%3Apr+author%3Avyassoham+is%3Amerged"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs font-medium text-emerald-300 transition-all shadow-sm"
              >
                <span>View Merged PRs (7)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/sympy/sympy/pulls?q=is%3Apr+author%3Avyassoham+is%3Aopen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-xs font-medium text-zinc-200 transition-all shadow-sm"
              >
                <span>Open PRs (4)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Merged SymPy PR Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 pt-6">
            {SYMPY_MERGED.map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={selectedContrib === item.id}
                onClick={() => setSelectedContrib(item.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedContrib(item.id);
                  }
                }}
                className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedContrib === item.id
                    ? "bg-emerald-500/[0.08] border-emerald-500/50 shadow-lg shadow-emerald-500/10"
                    : "bg-white/[0.02] border-white/[0.06] hover:border-emerald-500/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors group/link"
                      title="View officially merged PR on GitHub"
                    >
                      <span>PR #{item.prNumber}</span>
                      <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                    <StatusBadge status="Merged" />
                  </div>

                  <h4 className="text-sm font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[11px] font-mono text-zinc-400 mb-2">
                    {item.module}
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed mb-3 font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/[0.05] text-xs text-zinc-400 flex items-center justify-between gap-2">
                  <span className="font-mono text-emerald-300 text-[11px] truncate">
                    {item.mathExpression}
                  </span>
                  <span className="text-xs text-indigo-400 hover:underline font-medium shrink-0">
                    Inspect →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Mathematical Proof & Algebraic Inspector */}
          <div className="mt-6 p-5 rounded-xl bg-black/40 border border-emerald-500/20">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">
                  Algebraic Transformation Inspector: {activeItem.title}
                </span>
              </div>
              <a
                href={activeItem.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-300 bg-purple-500/15 border border-purple-500/30 px-2 py-0.5 rounded hover:bg-purple-500/25 transition-colors"
              >
                <CheckCircle2 className="w-3 h-3 text-purple-400" />
                <span>{activeItem.verification}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 rounded-lg bg-red-950/20 border border-red-500/20 text-red-200">
                <span className="text-[11px] font-medium text-red-400 block mb-1">
                  Before Fix (Legacy Behavior):
                </span>
                <p className="text-zinc-400 leading-relaxed">
                  {activeItem.beforeFix}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-emerald-200">
                <span className="text-[11px] font-medium text-emerald-400 block mb-1">
                  After Fix (Verified PR Implementation):
                </span>
                <p className="text-emerald-300 leading-relaxed">
                  {activeItem.afterFix}
                </p>
              </div>
            </div>
          </div>

          {/* Open SymPy PRs */}
          <div className="mt-8 pt-8 border-t border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-bold text-white">
                  Open SymPy Pull Requests (4)
                </h4>
              </div>
              <a
                href="https://github.com/sympy/sympy/pulls?q=is%3Apr+author%3Avyassoham+is%3Aopen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-3.5">
              {SYMPY_OPEN.map((pr) => (
                <a
                  key={pr.number}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-black/30 border border-white/[0.06] hover:border-emerald-500/30 hover:bg-white/[0.03] transition-colors group block"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold font-mono text-emerald-300 group-hover:underline">
                      <span>PR #{pr.number}</span>
                      <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <StatusBadge status="Open" />
                  </div>
                  <p className="text-xs text-zinc-200 font-medium leading-relaxed">
                    {pr.title}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Additional Organizations */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              More Open-Source Contributions
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Grouped by organization · merged and open PRs verified December
              2026.
            </p>
          </div>
          <a
            href="https://github.com/vyassoham"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors self-start sm:self-auto"
          >
            <span>View GitHub profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {OTHER_ORGS.map((org) => {
            const mergedCount = org.prs.filter(
              (pr) => pr.status === "Merged",
            ).length;
            const openCount = org.prs.length - mergedCount;

            return (
              <div
                key={org.repo}
                className="glass-card p-5 sm:p-6 rounded-2xl border border-white/[0.08] flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-white/[0.06]">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      {org.org}
                    </h4>
                    <a
                      href={org.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-zinc-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1"
                    >
                      <span>{org.repo}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {mergedCount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                        {mergedCount} Merged
                      </span>
                    )}
                    {openCount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono bg-sky-500/10 text-sky-300 border border-sky-500/25">
                        {openCount} Open
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3">
                  {org.prs.map((pr) => (
                    <li
                      key={pr.number}
                      className="p-3 rounded-lg bg-black/30 border border-white/[0.04] hover:border-white/[0.1] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <a
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold font-mono text-emerald-300 hover:underline"
                        >
                          <span>PR #{pr.number}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        <StatusBadge status={pr.status} />
                      </div>
                      <p className="text-xs text-zinc-200 font-medium leading-relaxed">
                        {pr.title}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
