// Proposed educational projection of the reviewed v0.29 candidate.
// Admit only with the bounded educational publication decision.
export const informationPreservationPathway = {
  "id": "information-preservation",
  "title": "Preservation of information",
  "question": "What remains recoverable after a transformation?",
  "summary": "Separate probability, communication, estimation, measurement, relational views and reversible computation.",
  "scope": "Selected source passages, source previews and independently constructed teaching examples. This pathway is not a complete literature audit or specialist certification.",
  "stages": [
    {
      "id": "information-preservation-01",
      "title": "Measure sets before interpreting probabilities",
      "focus": "Aggregation and overlap",
      "prompt": "Check the difference between measure additivity for disjoint sets and overlapping sets.",
      "exercise": "Let A={1,2} and B={2,3} under counting measure. Calculate the union using the separate measures and their intersection.",
      "answer": "μ(A∪B)=μ(A)+μ(B)−μ(A∩B)=2+2−1=3. Disjoint finite sets need no correction.",
      "limit": "The identity is for finite measures of measurable sets here. A measure is not yet a probability model unless suitably normalized; an empirical observation needs a justified model.",
      "bridge": "An additive measure constrains aggregation, but empirical observations require a separate probability model.",
      "works": [
        {
          "workId": "lebesgue-integral",
          "title": "Intégrale, Longueur, Aire",
          "authors": [
            "Henri Lebesgue"
          ],
          "year": "1902",
          "catalogUrl": "https://zenodo.org/records/2313710",
          "sourceUrl": "https://www.numdam.org/article/ASENS_1903_3_20__453_0.pdf",
          "edition": "1902 thesis record; 1903 author exposition",
          "locator": "1902 Chapter I, pp. 235–248 (chapter listing only); 1903 Sur les séries trigonométriques, p. 453, first footnote (scan inspected)",
          "scope": "The 1903 exposition defines measurable sets through inner and outer measure and states additivity for disjoint sets, directing readers to the 1902 thesis for proofs.",
          "limit": "The original 1902 Chapter I text was not inspected. Use the 1903 exposition for this reading stage; the finite counting exercise is independently constructed.",
          "evidenceType": "supplement"
        }
      ]
    },
    {
      "id": "information-preservation-02",
      "title": "Declare the probability model",
      "focus": "Probability support and recoverability",
      "prompt": "Distinguish events and their probabilities from the information measures and communication tasks defined using them.",
      "exercise": "Let X={a,b,c}, O=(0,0,1), K=(0,1,1) in state order a,b,c. Compare probability vectors (1/2,0,1/2) and (1/3,1/3,1/3). Can the target K always be recovered?",
      "answer": "With zero mass on b, H(K|O)=0. With uniform positive mass, H(K|O)=2/3 bit. The states a,b have equal observations but different targets, so all-state recovery fails under either distribution.",
      "limit": "For finite random variables, zero conditional entropy means deterministic recovery on the positive-probability support; full support suffices to infer the all-state condition from the entropy equality alone; without it that implication can fail. This is not a theorem about statistical sufficiency for a parameterized family.",
      "bridge": "A communication model need not be a model of a physical instrument or its uncertainty.",
      "works": [
        {
          "workId": "kolmogorov-probability",
          "title": "Foundations of the Theory of Probability",
          "authors": [
            "A. N. Kolmogorov"
          ],
          "year": "1950",
          "catalogUrl": "https://ci.nii.ac.jp/ncid/BA11242763",
          "sourceUrl": "https://web.uni-miskolc.hu/~matgt/pdf/valseg/Kolmogorov.pdf",
          "edition": "1950 English translation edited by Nathan Morrison; exact catalog year",
          "locator": "Preface p. v; Chapter I §1, pp. 2–3; §2, Remark 2, p. 5 (scan inspected)",
          "scope": "The 1950 text defines a finite probability field using nonnegative normalized weights and distinguishes probability zero from the empty event. The preface identifies measure and integration as antecedents.",
          "limit": "Selected passages only; the support-entropy exercise is a finite teaching construction, not a result attributed to Kolmogorov. The earlier 1956 review is retained in the predecessor.",
          "evidenceType": "passage"
        },
        {
          "workId": "shannon-communication",
          "title": "A Mathematical Theory of Communication",
          "authors": [
            "Claude E. Shannon"
          ],
          "year": "1948",
          "catalogUrl": "https://apice.unibo.it/bin/view/Publication/Shannon1948II?language=en",
          "sourceUrl": "https://www.cs.yale.edu/homes/yry/readings/general/shannon1948.pdf",
          "edition": "Corrected reprint of 1948 installments",
          "locator": "Part I §§6, 12; reprint p. 20",
          "scope": "Discrete-source entropy and equivocation express probability-dependent uncertainty; noisy reception may leave uncertainty about the transmitted symbol.",
          "limit": "Only selected discrete-source passages reviewed. Continuous channels and Part II results are not audited.",
          "evidenceType": "passage"
        }
      ]
    },
    {
      "id": "information-preservation-03",
      "title": "Observe a system",
      "focus": "Estimate rather than recover",
      "prompt": "Identify state, observation, estimation objective and measurement uncertainty. Distinguish a traceable measurement from one adequate for the task.",
      "exercise": "A scalar state has Gaussian prior mean 10 and variance 4. Observe z=13 with independent zero-mean Gaussian measurement noise of variance 1. Compute the posterior mean and variance.",
      "answer": "Gain=4/5; posterior mean=62/5=12.4 and variance=4/5=0.8. Both (state, noise)=(12,1) and (13,0) satisfy z=13.",
      "limit": "The model determines a conditional distribution, not the actual state exactly. The example uses a single scalar update, not a full Kalman filter implementation or instrument certification.",
      "bridge": "A measured or stored observation is also a representation; consider what relations it retains.",
      "works": [
        {
          "workId": "kalman-filter",
          "title": "A New Approach to Linear Filtering and Prediction Problems",
          "authors": [
            "R. E. Kalman"
          ],
          "year": "1960",
          "catalogUrl": "https://doi.org/10.1115/1.3662552",
          "sourceUrl": "https://www.fermatslibrary.com/s/a-new-approach-to-linear-filtering-and-prediction-problems",
          "edition": "Publisher abstract and text transcription",
          "locator": "1960 introduction, estimation formulation, Example 2; modern notation supplement Welch & Bishop §1",
          "scope": "State-transition formulation treats estimation of unobserved signals through noisy data; a recursive covariance equation supports optimal linear estimation under its hypotheses.",
          "limit": "Yale PDF screenshot failed; original-text transcription and publisher abstract consulted. Modern scalar Gaussian example below is independently derived, not a reproduction.",
          "evidenceType": "passage"
        },
        {
          "workId": "vim-metrology",
          "title": "International Vocabulary of Metrology – Basic and General Concepts and Associated Terms",
          "authors": [
            "Joint Committee for Guides in Metrology"
          ],
          "year": "2012",
          "catalogUrl": "https://www.bipm.org/en/doi/10.59161/jcgm200-2012",
          "sourceUrl": "https://jcgm.bipm.org/vim/en/2.41.html",
          "edition": "Direct standard definition",
          "locator": "VIM 3 §2.41, especially Note 5",
          "scope": "A calibration chain establishes metrological traceability, not by itself acceptable uncertainty or freedom from mistakes.",
          "limit": "No instrument, calibration, or real measurement has been certified.",
          "evidenceType": "passage"
        }
      ]
    },
    {
      "id": "information-preservation-04",
      "title": "Quantify uncertainty",
      "focus": "Correlation and decision rules",
      "prompt": "Use VIM 2.41 Note 5 as a starting point. Choose a measurement model and acceptance interval; state uncertainty, correlations and the decision rule before assessing whether the result suffices.",
      "exercise": "For y=x₁+x₂ with estimate 10 mm and each standard uncertainty 0.2 mm, vary correlation ρ over −1/2,0,+1/2. Apply the declared illustrative rule: accept only when 10±2u(y) lies wholly in [9.5,10.5] mm.",
      "answer": "Var(y)=0.08(1+ρ) mm². For ρ=−1/2, variance=0.04 and expanded uncertainty=0.4 mm: accepted by this rule. At 0 or +1/2, expanded uncertainty exceeds 0.5 mm: not accepted by this rule.",
      "limit": "Not accepted does not prove nonconformance. k=2 is a stipulated multiplier, not a universal 95% confidence guarantee. No real metrology or certification is performed.",
      "bridge": "Traceability and intended-use adequacy are distinct requirements.",
      "works": [
        {
          "workId": "gum-uncertainty",
          "title": "Evaluation of measurement data — Guide to the expression of uncertainty in measurement",
          "authors": [
            "Joint Committee for Guides in Metrology"
          ],
          "year": "2008",
          "catalogUrl": "https://www.bipm.org/en/doi/10.59161/jcgm100-2008e",
          "sourceUrl": "https://www.bipm.org/documents/20126/2071204/JCGM_100_2008_E.pdf/cb0ef43f-baa5-11cf-3f85-4dcd86f77bd6",
          "edition": "Direct standard passage",
          "locator": "JCGM 100:2008 §5.2.2, p. 21, eqs. (13)–(16)",
          "scope": "Covariance contributions matter when inputs are correlated; a linear model makes the variance propagation exact for specified input covariance.",
          "limit": "Coverage factor is not a universal confidence guarantee; conformity rules are separate. Teaching example is not a conformity assessment.",
          "evidenceType": "passage"
        }
      ]
    },
    {
      "id": "information-preservation-05",
      "title": "Separate observation, control and viability",
      "focus": "State recovery, steering and safe evolution",
      "prompt": "Choose a finite-dimensional linear time-invariant state-space example. Compare observability and reachability matrix ranks. Separately, specify a safe state set, allowed inputs and time horizon, and ask whether a trajectory can remain in it.",
      "exercise": "For the discrete LTI model p′=p+v, v′=v+u, observe p. Compare unconstrained observability and reachability. Then restrict p∈{0,1,2}, v∈{−1,0,1}, u∈{−1,0,1}; can all initial safe states remain safe?",
      "answer": "O₂ rows (1,0),(1,1) and reachability columns (0,1),(1,1) both have rank 2. Starting at (2,1), p′=3 regardless of u, so no safe next state. Seven of nine safe states admit a safe trajectory for each of horizons 1–3.",
      "limit": "Ranks refer to the unconstrained noise-free LTI model with known inputs. The safety example adds a finite state/input restriction and existential control choices; it does not establish robust or stochastic viability.",
      "bridge": "State recovery, ability to steer and continued constraint satisfaction are different properties.",
      "works": [
        {
          "workId": "kalman-control",
          "title": "On the general theory of control systems",
          "authors": [
            "R. E. Kalman"
          ],
          "year": "1960",
          "catalogUrl": "https://www.sciencedirect.com/science/article/abs/pii/S1474667017700948",
          "sourceUrl": "https://www.control.utoronto.ca/~broucke/ece557f/kalman.pdf",
          "edition": "Matching work, alternative proceedings printing",
          "locator": "Observability section, scanned p. 487; duality p. 489, eq. (62)",
          "scope": "The linear stationary single-output treatment connects recovery of state coordinates to linear independence; controllability and observability are dual under the stated construction.",
          "limit": "Scan pagination differs from publisher listing (491–502). Modern discrete LTI rank example is not a claim about arbitrary nonlinear or constrained systems.",
          "evidenceType": "passage"
        },
        {
          "workId": "aubin-viability",
          "title": "Viability Theory: New Directions",
          "authors": [
            "Jean-Pierre Aubin",
            "Alexandre M. Bayen",
            "Patrick Saint-Pierre"
          ],
          "year": "2011",
          "catalogUrl": "https://link.springer.com/book/10.1007/978-3-642-16684-6",
          "sourceUrl": "https://link.springer.com/chapter/10.1007/978-3-642-16684-6_2",
          "edition": "2011 publisher book/chapter preview; related 1994 Saint-Pierre article abstract",
          "locator": "2011 Chapter 2, pp. 43–104 (publisher preview); Saint-Pierre, Approximation of the viability kernel, 1994, 29:187–209 (publisher abstract)",
          "scope": "The 2011 book concerns evolution under viability constraints; the 1994 abstract separately studies discrete recursive inclusions and viability kernels.",
          "limit": "Full 2011 chapter and 1994 article proofs were not inspected. No specific theorem is attributed; the finite deterministic safe-set recursion is an independent teaching example.",
          "evidenceType": "overview"
        }
      ]
    },
    {
      "id": "information-preservation-06",
      "title": "Represent relationships",
      "focus": "View determinacy and a rewriting language",
      "prompt": "On a specified class of database instances, choose a view mapping and target query. Ask whether equal view outputs force equal target outputs. Separately ask whether the answer is expressible in the chosen rewriting language.",
      "exercise": "Use fictional keyed rows (item,amount,recorded status). Compare {(A,10,0)} with {(A,10,1)}. The view keeps item and amount. Which target is determined? Then take the identity view of a unary relation and ask for the Boolean emptiness query in a monotone query language.",
      "answer": "The amount target is determined; the status target collides. Separately, the identity view determines emptiness, but adding a tuple changes true to false, so no monotone Boolean rewriting exists. A language with negation can express it.",
      "limit": "Recorded status is not authenticated settlement. Use fixed set-valued relations, not SQL bag/null semantics. The emptiness example is a constructed restricted-language witness, not a reproduction of the paper’s more sophisticated results.",
      "bridge": "Compare the ability to determine an answer with the ability to express or compute it.",
      "works": [
        {
          "workId": "codd-relational",
          "title": "A Relational Model of Data for Large Shared Data Banks",
          "authors": [
            "E. F. Codd"
          ],
          "year": "1970",
          "catalogUrl": "https://dblp.org/rec/journals/cacm/Codd70.html",
          "sourceUrl": "https://db.dobo.sk/wp-content/uploads/2015/11/Codd_1970_A_relational_model.pdf",
          "edition": "Original paper scan and IBM abstract",
          "locator": "1970 §1.3, PDF page 3 (printed p. 379)",
          "scope": "Relations are sets of tuples; their presentation and physical access paths are distinct from the logical relation.",
          "limit": "The exercise uses set semantics and an explicit key constraint; not a claim about SQL bags, nulls or database migrations generally.",
          "evidenceType": "passage"
        },
        {
          "workId": "nash-determinacy",
          "title": "Views and Queries: Determinacy and Rewriting",
          "authors": [
            "Alan Nash",
            "Luc Segoufin",
            "Victor Vianu"
          ],
          "year": "2010",
          "catalogUrl": "https://dblp.org/rec/journals/tods/NashSV10.html",
          "sourceUrl": "https://dbucsd.github.io/paperpdfs/2010_3.pdf",
          "edition": "Author/institution-hosted article",
          "locator": "2010 §1, pp. 21:2–21:4",
          "scope": "Equal view outputs imply equal target query answers in determinacy; rewriting adds a requirement on an available language.",
          "limit": "Only definitions and introductory separation reviewed. No verification of all decidability or expressiveness theorems.",
          "evidenceType": "passage"
        }
      ]
    },
    {
      "id": "information-preservation-07",
      "title": "Compare soundness and recovery",
      "focus": "Sound abstraction versus complete recovery",
      "prompt": "Compare a sound but lossy abstraction with a transformation made reversible by retaining extra state. Which information is required in each case?",
      "exercise": "Take sets {−2,2} and {−2,0,2}. Their integer interval hull is the same. Square values using an interval transfer that overapproximates all possible squares. Separately compute parity in a work bit, copy it to an output bit, then uncompute the work bit.",
      "answer": "Both hulls are [−2,2]; the abstract square range [0,4] contains all actual squares but does not determine whether the concrete input contains 0. The reversible circuit maps (x,0,0) to (x,0,x mod 2), retaining x while clearing the work bit.",
      "limit": "Conservative enclosure is sound for this defined property, not exact recovery. Logical reversibility is a property of the full configuration; parity alone is lossy and no thermodynamic claim follows.",
      "bridge": "Return to the proof and computational routes to formulate the appropriate preservation contract.",
      "works": [
        {
          "workId": "cousot-abstraction",
          "title": "Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs by Construction or Approximation of Fixpoints",
          "authors": [
            "Patrick Cousot",
            "Radhia Cousot"
          ],
          "year": "1977",
          "catalogUrl": "https://www.di.ens.fr/~cousot/COUSOTpapers/POPL77.shtml",
          "sourceUrl": "https://cs.nyu.edu/~pmc309/publications.www/CousotCousot-POPL-77-ACM-p238--252-1977.pdf",
          "edition": "1977 POPL article, author-hosted original scan",
          "locator": "§1, p. 238; §6, p. 242, conditions 6.0–6.5 (scan inspected)",
          "scope": "The paper relates abstract and concrete contexts using abstraction and concretization maps, requiring conservative containment and local transfer consistency rather than exact reconstruction.",
          "limit": "Only the introduction and selected consistency conditions were examined, not all lattice or fixpoint proofs. The interval-square construction is a separately defined finite exercise.",
          "evidenceType": "passage"
        },
        {
          "workId": "bennett-reversible",
          "title": "Logical Reversibility of Computation",
          "authors": [
            "Charles H. Bennett"
          ],
          "year": "1973",
          "catalogUrl": "https://ieeexplore.ieee.org/abstract/document/5391327",
          "sourceUrl": "https://www.dna.caltech.edu/courses/cs191/paperscs191/bennett1973.pdf",
          "edition": "Original paper scan",
          "locator": "1973 pp. 525 and 529, introduction and discussion",
          "scope": "A reversible simulation records enough history, copies output, then reverses the intermediate computation to restore input and clear temporary history.",
          "limit": "No physical-energy, overhead or general Turing-machine simulation certification. Finite XOR example demonstrates only the constructed gate circuit.",
          "evidenceType": "passage"
        }
      ]
    }
  ],
  "checkpoint": {
    "statement": "For a declared nonempty finite state set X, deterministic maps O:X→Y and K:X→Z, there exists a decoder R:O(X)→Z with K=R∘O exactly when equal observations imply equal target values for all states in X.",
    "proof": "Necessity: apply R to equal observations. Sufficiency: define R(y)=K(x) for any x with O(x)=y; the implication makes the definition independent of the chosen x. The decoder is required only on attainable observations.",
    "failure": "A single collision O(a)=O(b) with K(a)≠K(b) refutes recovery. Further deterministic processing of O cannot separate such a pair; additional evidence or an explicitly justified domain restriction is needed.",
    "limit": "This elementary factorization condition is aligned with the view-determinacy literature. It is not new as a general result, and does not prove efficient computation, permitted rewriting, authentication, statistical sufficiency or decision authority.",
    "prompt": "Choose an observation and a target property. Construct two states with the same observation and ask whether the target can differ.",
    "pathwayLimit": "Statistical sufficiency, deterministic recovery, sound abstraction, traceability and logical reversibility are different conditions. No one measure or recovery test settles all of them."
  },
  "continuation": [
    {
      "path": "logic-computation",
      "reason": "Investigate the semantics of the computation that performs recovery."
    },
    {
      "path": "proof-foundations",
      "reason": "Specify what a preservation certificate must establish."
    }
  ],
  "supplements": [
    {
      "title": "Welch & Bishop, An Introduction to the Kalman Filter",
      "url": "https://www.cs.unc.edu/~welch/media/pdf/kalman_intro.pdf",
      "locator": "2006 revision, §1, p. 2",
      "scope": "Modern independent exposition of state and measurement equations; not the cataloged original paper."
    },
    {
      "title": "JCGM 106:2012 — conformity assessment",
      "url": "https://www.bipm.org/documents/20126/2071204/JCGM_106_2012_E.pdf/fe9537d2-e7d7-e146-5abb-2649c3450b25",
      "locator": "§8.2–8.3, p. 20",
      "scope": "Decision rules and guard bands are distinct from uncertainty calculation; not a new catalog accession."
    },
    {
      "title": "Lebesgue, Sur les séries trigonométriques (1903)",
      "url": "https://www.numdam.org/article/ASENS_1903_3_20__453_0.pdf",
      "locator": "p. 453, first footnote",
      "scope": "Author’s subsequent exposition of measure and integration; distinct from the 1902 thesis."
    },
    {
      "title": "Saint-Pierre, Approximation of the viability kernel (1994)",
      "url": "https://doi.org/10.1007/BF01204182",
      "locator": "Publisher abstract; Applied Mathematics and Optimization 29, pp. 187–209",
      "scope": "Related discrete-inclusion research; not a substitute for the 2011 chapter or its proofs."
    }
  ]
} as const;
