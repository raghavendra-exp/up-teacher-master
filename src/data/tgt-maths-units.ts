export interface MathUnitTableBlock {
  type: 'table';
  rows: string[][];
}

export interface MathUnitTextBlock {
  type: 'text';
  content: string;
}

export interface MathUnitSection {
  title: string;
  blocks: (MathUnitTableBlock | MathUnitTextBlock)[];
}

export interface MathUnitTrap {
  area: string;
  mistake: string;
  rule: string;
}

export interface TgtMathsUnit {
  unitNumber: number;
  id: string;
  title: string;
  sections: MathUnitSection[];
  cheatSheet: string[][];
  traps: MathUnitTrap[];
  mcqCount: number;
}

export const TGT_MATHS_UNITS: TgtMathsUnit[] = [
  {
    "unitNumber": 1,
    "id": "tgt-math-unit-1",
    "title": "COMMERCIAL MATHEMATICS",
    "sections": [
      {
        "title": "SECTION 01  |  WORK AND TIME + PIPES & CISTERNS Unitary vs. LCM Grid Method, MDH Chain Rule, Efficiency-Wages, Alternate Days & Inlet-Outlet Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Core Concepts & Master Formula Bank"
          },
          {
            "type": "text",
            "content": "Unitary (1/n) Method vs. LCM (Total Work) Method: Agar koi vyakti ek kaam ko n days mein poora karta hai, toh uska 1 day ka work = 1/n hota hai. Exam mein fractions (1/n) se bachne ke liye hamesha LCM Method use karein: Total Work = LCM of given days/hours aur Efficiency (per day work) = Total Work / Time."
          },
          {
            "type": "text",
            "content": "Fundamental Relation: Total Work = Efficiency × Time. Jab Total Work constant ho, toh Efficiency aur Time ek-doosre ke inversely proportional hote hain (E₁ : E₂ = T₂ : T₁)."
          },
          {
            "type": "text",
            "content": "Efficiency & Wages Distribution Rule: Mazdoori (Wages) hamesha kiye gaye kaam (Work Done) ke ratio mein banti hai: Wages ∝ Work Done = Efficiency × Time. Agar sabhi workers shuru se ant tak ek saath (equal days) kaam karein, toh Wages Ratio = Efficiency Ratio ho jaata hai."
          },
          {
            "type": "text",
            "content": "Pipes & Cisterns Sign Convention: Inlet pipe (tank bharne wala) ki efficiency Positive (+) li jaati hai, jabki Outlet/Leak pipe (tank khaali karne wala) ki efficiency Negative (−) li jaati hai. Net 1-hour filling = (+Inlet Efficiency) − (Outlet Efficiency)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Concept / Case",
                "Direct Formula",
                "Exam Usage & Condition"
              ],
              [
                "Two Persons Together (A + B)",
                "T = (x × y) / (x + y)",
                "Jab A x days aur B y days mein kaam kare"
              ],
              [
                "One Person Alone (from A+B & A)",
                "T_B = (x × y) / (y − x)",
                "Jab A+B x days aur A akela y days le (y > x)"
              ],
              [
                "Three Persons Together (A + B + C)",
                "T = (xyz) / (xy + yz + zx)",
                "Best hai ki LCM(x, y, z) lekar solve karein"
              ],
              [
                "MDH Chain Rule (With Work & Wages)",
                "(M₁ × D₁ × H₁ × E₁) / (W₁ × R₁) = (M₂ × D₂ × H₂ × E₂) / (W₂ × R₂)",
                "M=Men, D=Days, H=Hours, E=Efficiency, W=Work, R=Rupees"
              ],
              [
                "Geometric Mean Day Rule",
                "T_{A+B} = √(a × b)",
                "Jab A ko (A+B) se a days zyada aur B ko b days zyada lagein"
              ],
              [
                "Pipe + Leak Emptying Time",
                "T_{leak} = (x × y) / (y − x)",
                "Bina leak tank x hr mein bhare, leak ke saath y hr mein bhare"
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.2 Must-Know Short Tricks & 1-Line Solved Examples"
          },
          {
            "type": "text",
            "content": "TRICK 1: LCM Total-Work Grid Method (Zero-Fraction Approach) Concept: Sabhi time values ka LCM lekar Total Work maanein. Har worker ki 1-day efficiency = Total Work / Days nikaalein. Example: A ek kaam 12 days mein aur B 18 days mein karta hai. Dono milkar kitne din mein karenge? 1-Line Shortcut: Total Work = LCM(12, 18) = 36 units. Efficiency: A = 36/12 = 3 u/day, B = 36/18 = 2 u/day. Together (A+B) = 3 + 2 = 5 u/day → Time = 36 / 5 = 7.2 days (7 1/5 days)."
          },
          {
            "type": "text",
            "content": "TRICK 2: Leaving / Joining Mid-Way Shortcut (Uniform Denominator Rule) Golden Rule (Before Completion — 'Kaam khatam hone se X din pehle chhoda'): Jo worker end se t din pehle kaam chhodta hai, usko jaane mat do — uska t din ka extra work Total Work mein ADD (+) kar do aur sabke combined efficiency se divide karo. Golden Rule (After Starting — 'Shuru hone ke X din baad chhoda'): Jo worker shuruat ke t din baad chhodkar chala gaya, uska t din ka work Total Work mein se SUBTRACT (−) kar do aur bache hue workers ki efficiency se divide karo. Example: A (10 days), B (12 days), C (15 days) ek saath shuru karte hain. A 2 din baad chhod deta hai, aur B kaam khatam hone se 3 din pehle chhod deta hai. Total days? 1-Line Shortcut: Total Work = LCM(10, 12, 15) = 60. Efficiencies: A = 6, B = 5, C = 4. A ne 2 din baad chhoda → −(2 × 6) = −12; B ne 3 din pehle chhoda → +(3 × 5) = +15. Effective Work = 60 − 12 + 15 = 63 (ab B aur C poore time rahe) → Time = 63 / (5 + 4) = 63 / 9 = 7 days."
          },
          {
            "type": "text",
            "content": "TRICK 3: Alternate-Day Cycle Trick (Pairing & Remainder Handling) Step 1: 2-day ya 3-day ka 1 complete cycle work nikaalein. Step 2: Total Work ko cycle work se divide karke maximum complete cycles (k) nikaalein (k × cycle_days). Step 3: Bache hue (Remaining) work ko agle din turn-wise workers se karwayein. Example: Pipe A tank ko 6 hr mein bharta hai aur Pipe B 4 hr mein khaali karta hai. Tank 3/4 bhara hai aur dono ko alternate hours mein khola jaaye (B se shuru), toh tank kab khaali hoga? 1-Line Shortcut: Capacity = LCM(6, 4) = 12 units. Initial water = (3/4) × 12 = 9 units. A = +2 u/hr, B = −3 u/hr. 2-hr cycle (B then A) = −3 + 2 = −1 unit. Pehle 6 cycles (12 hr) mein 6 units khaali → bacha 9 − 6 = 3 units. Agle 13th hour mein B ki baari hai (−3 u/hr), toh 3 units poora khaali! Total time = 12 + 1 = 13 hours."
          },
          {
            "type": "text",
            "content": "TRICK 4: Men–Women–Children ('AND' vs. 'OR') Single-Step Efficiency Ratio Case A ('OR' Condition — '4 Men OR 6 Women'): Direct equate karein: 4M = 6W → M : W = 6 : 4 = 3 : 2. Case B ('AND' Condition — '4 Men AND 6 Women'): Equations ko equate karke M aur W ko alag-alag side laayein aur coefficient swap karein. Example: 3 Men + 4 Women ek kaam 16 days mein karte hain, jabki 4 Men + 3 Women wahi kaam 12 days mein karte hain. 7 Men + 7 Women kitne din mein karenge? 1-Line Shortcut: (3M + 4W) × 16 = (4M + 3W) × 12 → 4(3M + 4W) = 3(4M + 3W) → 12M + 16W = 12M + 9W (agar equal aaye toh values check karein; say 2M + 3W in 10d and 3M + 2W in 8d: 10(2M+3W) = 8(3M+2W) → 20M + 30W = 24M + 16W → 4M = 14W → M:W = 7:2). Total Work = (2×7 + 3×2) × 10 = 200 units. For 5M + 5W = 5(7+2) = 45 u/day → Time = 200 / 45 = 40/9 days."
          }
        ]
      },
      {
        "title": "SECTION 02  |  SPEED, TIME & DISTANCE + TRAINS & BOATS Unit Conversions, Average & Relative Speed, Crossing Trains, Boats-Streams & Inverse Ratio Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Core Concepts & Master Formula Bank"
          },
          {
            "type": "text",
            "content": "Basic Relations & Unit Conversion: Distance = Speed × Time. Units ko match karna compulsory hai: 1 km/hr = 5/18 m/s (chhoti unit mein jaane ke liye chhote numerator 5/18 se multiply) aur 1 m/s = 18/5 km/hr (badi unit mein jaane ke liye 18/5 se multiply)."
          },
          {
            "type": "text",
            "content": "Average Speed (Harmonic Mean vs. Weighted Mean): Jab distance alag-alag ho, toh hamesha Average Speed = Total Distance / Total Time lagayein. Jab distances equal hon, tabhi harmonic mean formula (2xy/(x+y)) lagta hai — kabhi bhi arithmetic mean (x+y)/2 mat lagayein!"
          },
          {
            "type": "text",
            "content": "Relative Speed & Train Crossing Rules: Same direction mein speeds subtract hoti hain (|v₁ − v₂|), aur opposite direction mein add hoti hain (v₁ + v₂). Jab train kisi stationary point (pole/man/tree) ko cross kare toh Distance = Length of Train (L₁); jab platform/bridge/tunnel ko cross kare toh Distance = L₁ + L₂."
          },
          {
            "type": "text",
            "content": "Boats & Streams: Still water mein boat ki speed = u, stream (dhara) ki speed = v. Downstream (dhara ke saath) speed D = u + v; Upstream (dhara ke viruddh) speed U = u − v. Reverse formulas: u = (D + U) / 2 aur v = (D − U) / 2."
          },
          {
            "type": "table",
            "rows": [
              [
                "Concept / Scenario",
                "Direct Formula",
                "Exam Notes & Sign Rule"
              ],
              [
                "Average Speed (2 Equal Distances)",
                "V_{avg} = (2xy) / (x + y)",
                "Jaane ki speed x aur wapas aane ki y (same distance)"
              ],
              [
                "Average Speed (3 Equal Distances)",
                "V_{avg} = (3xyz) / (xy + yz + zx)",
                "Teen equal stretches speeds x, y, z se cover karne par"
              ],
              [
                "Train Crossing Moving Train",
                "t = (L₁ + L₂) / (v₁ ± v₂)",
                "+ for opposite direction, − for same direction"
              ],
              [
                "Train Crossing Man in Moving Train",
                "t = L_{train} / (v₁ ± v₂)",
                "Sirf us train ki length leni hai jo cross kar rahi hai"
              ],
              [
                "Boat Round-Trip Time Formula",
                "T = (2 × d × u) / (u² − v²)",
                "d distance downstream jaakar wapas upstream aane ka total time"
              ],
              [
                "Boat Distance from Round-Trip Time",
                "d = T × (u² − v²) / (2u)",
                "Direct distance nikaalne ka 5-second formula"
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.2 Must-Know Short Tricks & 1-Line Solved Examples"
          },
          {
            "type": "text",
            "content": "TRICK 1: Inverse Speed–Time Ratio & Early/Late Arrival Formula Concept: Jab Distance constant ho, toh S₁ : S₂ = T₂ : T₁. Agar speed a/b ho jaaye, toh time b/a ho jaata hai aur time difference = |(b − a)/a| × Original Time. Early/Late Direct Distance Formula: Distance = (S₁ × S₂) / |S₁ − S₂| × ΔT (jahan ΔT hours mein hai: Early + Late = ADD; Early + Early = SUBTRACT; Late + Late = SUBTRACT). Example: Ek student 4 km/hr se school jaata hai toh 10 min late hota hai; 5 km/hr se jaata hai toh 5 min jaldi pahunchta hai. School ki doori? 1-Line Shortcut: ΔT = 10 + 5 = 15 min = 15/60 hr = 1/4 hr. Distance = (4 × 5) / (5 − 4) × (1/4) = 20 × 1/4 = 5 km."
          },
          {
            "type": "text",
            "content": "TRICK 2: Crossing-Each-Other Post-Meeting Time Formula Concept: Do trains/persons A aur B ek hi samay par X aur Y se ek-doosre ki taraf chalte hain. Raaste mein milne (cross karne) ke baad, A ko Y pahunchne mein t₁ time aur B ko X pahunchne mein t₂ time lagta hai. Master Formula: S₁ / S₂ = √(t₂ / t₁)  aur  Meeting Time from Start = √(t₁ × t₂). Example: Do trains A aur B milne ke baad apni destinations par 4 hr aur 9 hr mein pahunchti hain. Agar A ki speed 60 km/hr hai, toh B ki speed kya hai? 1-Line Shortcut: 60 / S₂ = √(9 / 4) = 3 / 2 → S₂ = (60 × 2) / 3 = 40 km/hr (aur milne ka samay = √(4×9) = 6 hr)."
          },
          {
            "type": "text",
            "content": "TRICK 3: Stoppage Time Per Hour Formula Formula: Stoppage Minutes per Hour = ((Faster Speed without stoppages − Slower Speed with stoppages) / Faster Speed) × 60. Example: Bina ruke ek bus ki speed 54 km/hr hai, aur stoppages ke saath 45 km/hr hai. Bus har ghante kitne minute rukti hai? 1-Line Shortcut: Stoppage = ((54 − 45) / 54) × 60 = (9 / 54) × 60 = (1/6) × 60 = 10 minutes/hour."
          }
        ]
      },
      {
        "title": "SECTION 03  |  SIMPLE INTEREST (SI) & COMPOUND INTEREST (CI) n-Times Rule, CI–SI Difference Formulas, Pascal Ratio-Tree (2:1, 3:3:1, 4:6:4:1) & Installment Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Core Formulas: SI, CI & Compounding Frequencies"
          },
          {
            "type": "text",
            "content": "Simple Interest (SI): Har saal sirf Principal (P) par interest lagta hai (SI = P×R×T / 100, Amount A = P + SI = P(1 + RT/100)). Agar time days mein ho toh 365 se aur months mein ho toh 12 se divide karein."
          },
          {
            "type": "text",
            "content": "Compound Interest (CI): Har period ke baad interest Principal mein judkar naya Principal ban jaata hai: A = P(1 + R/100)ⁿ aur CI = A − P."
          },
          {
            "type": "text",
            "content": "Compounding Conversion Rule: Half-Yearly (Ardh-varshik): Rate = R/2, Time = 2T; Quarterly (Traimasik): Rate = R/4, Time = 4T; Monthly: Rate = R/12, Time = 12T. Fractional Time (`n + f` years, e.g., `2 1/3` yrs): A = P(1 + R/100)ⁿ × (1 + fR/100)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Topic / Case",
                "Master Formula",
                "Shortcut / Exam Note"
              ],
              [
                "SI: Money Becomes n Times",
                "R = ((n − 1) × 100) / T",
                "n₁ se n₂ times ke liye: T₁ / T₂ = (n₁ − 1) / (n₂ − 1)"
              ],
              [
                "2-Year CI − SI Difference",
                "CI − SI = P × (R / 100)²",
                "Alternate: CI / SI = (200 + R) / 200"
              ],
              [
                "3-Year CI − SI Difference",
                "CI − SI = P × (R/100)² × ((300 + R)/100)",
                "Direct P, R, ya (CI − SI) nikaalne ke liye best"
              ],
              [
                "Effective 2-Yr CI Rate (%)",
                "R_{eff} = 2R + (R² / 100)",
                "Jaise R = 10% par 2-yr CI = 20 + 1 = 21% of P"
              ],
              [
                "SI Equal Annual Installment",
                "x = (100 A) / [100t + R·t(t−1)/2]",
                "A = Total debt due after t years; x = each installment"
              ],
              [
                "CI Equal Annual Installment",
                "P = x/(1 + R/100) + x/(1 + R/100)² + ...",
                "P = Loan/Cash Principal; x = each equal installment"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.2 Must-Know Short Tricks & Solved Examples"
          },
          {
            "type": "table",
            "rows": [
              [
                "TRICK 1: Pascal's Ratio-Tree Shortcut (2:1, 3:3:1, 4:6:4:1) Multipliers: 2 Years → 2 : 1",
                "3 Years → 3 : 3 : 1",
                "4 Years → 4 : 6 : 4 : 1. Kaise Lagayein: P ka R% nikaalein (A), phir A ka R% nikaalein (B), phir B ka R% nikaalein (C). 3 years ke liye: Total CI = 3A + 3B + 1C, aur Pehla term (3A) = SI, jabki baaki bacha (3B + 1C) = CI − SI difference! Example: P = ₹8000, R = 5%, T = 3 years par CI aur CI − SI nikaalein. 1-Line Shortcut: A = 5% of 8000 = 400; B = 5% of 400 = 20; C = 5% of 20 = 1. Using 3 : 3 : 1: CI = 3(400) + 3(20) + 1(1) = 1200 + 60 + 1 = ₹1261, aur CI − SI = 60 + 1 = ₹61!"
              ]
            ]
          },
          {
            "type": "text",
            "content": "TRICK 2: CI Exponential Doubling / Tripling Trick Concept: CI mein har equal time interval (T years) mein money same multiplication factor (k) se multiply hota hai: P → kP → k²P → k³P. Example: Koi dhanrashi CI par 5 saal mein 3 guna (3x) ho jaati hai. Kitne saal mein 27 guna (27x) hogi? 1-Line Shortcut: 27 = 3³ (power = 3). Time = 5 × 3 = 15 years."
          },
          {
            "type": "text",
            "content": "TRICK 3: CI Installment Fraction-Power Ratio Method (No Formula Needed) Concept: R% ko fraction a/b mein badlein → 1 year ratio = b : (b + a). 2 years ke liye square (b² : (b+a)²), 3 years ke liye cube (b³ : (b+a)³) karein aur Installment column ko equal bana dein. Example: ₹2100 ka loan 10% CI par 2 equal annual installments mein chukana hai. Har installment kitne ki hogi? 1-Line Shortcut: 10% = 1/10 → Yr 1: 10 : 11; Yr 2: 10² : 11² = 100 : 121. Installment equal karne ke liye Yr 1 ko 11 se multiply karein → 110 : 121. Total Principal units = 110 + 100 = 210 units = ₹2100 → 1 unit = ₹10 → Each Installment = 121 × 10 = ₹1210."
          }
        ]
      },
      {
        "title": "SECTION 04  |  BANKING, TAXATION & ELEMENTARY RULES / FLOWCHARTS Savings Passbook 10th-Day Rule, RD Maturity, Income Tax Slabs & 87A, GST/ITC, Partnership & Flowchart Dry-Run",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Banking Calculations (Savings, RD, FD & Hire Purchase)"
          },
          {
            "type": "text",
            "content": "Account Types Quick Check: Savings Account (daily/monthly minimum balance par interest); Current Account (business ke liye, zero interest, overdraft facility); Fixed Deposit (FD) (lump-sum amount fixed tenure ke liye, quarterly/annual CI formula); Recurring Deposit (RD) (har mahine fixed amount P jama karna n months tak)."
          },
          {
            "type": "text",
            "content": "Savings Bank Passbook Interest Rule (UP TGT Classical Rule): Har mahine ki 10th tareekh (10th day) se lekar mahine ki aakhiri tareekh (last day) ke beech jo minimum balance hota hai, wahi us mahine ka Qualifying Principal (P_m) hota hai. Agar 10th tareekh ke baad deposit ho toh wo us mahine count nahi hota; agar withdrawal ho toh ghata hua balance count hota hai. Formula: Interest = (Σ P_monthly × R) / (12 × 100) = (Σ P_monthly × R) / 1200."
          },
          {
            "type": "text",
            "content": "Recurring Deposit (RD) Maturity Formula: Agar ₹P per month n months tak R% p.a. par jama ho: Equivalent 1-month Principal = P × n(n + 1)/2. Isliye Interest (I) = P × [n(n + 1) / 24] × (R / 100) aur Maturity Value (MV) = (P × n) + I."
          },
          {
            "type": "text",
            "content": "Hire Purchase / Installment Buying Rate Formula: Cash Price = C, Down Payment = D, Balance Due = B = C − D. Agar n monthly installments of ₹E di jaayein, toh Total Interest I = (n × E) − B. Simple Interest basis par effective annual rate: R = (2400 × I) / [n × (2B + (n − 1) × (B − E))] ya equivalent monthly principal sum ΣP_i par R = (I × 1200) / ΣP_i."
          },
          {
            "type": "text",
            "content": "WORKED EXAMPLE: Savings Passbook Entry & Recurring Deposit Q1 (Passbook): Ek Savings account mein Jan 1 ko ₹4000 balance tha. Jan 8 ko ₹2000 jama hue, Jan 15 ko ₹1500 nikale gaye, Feb 12 ko ₹3000 jama hue. 4% p.a. par Jan aur Feb ka total interest kya hoga? Solution: Jan (10th to 31st): 8 Jan ko balance 4000+2000=6000 tha, par 15 Jan ko 1500 nikalne se min balance = ₹4500. Feb (10th to 28th): 12 Feb ko deposit hua (10th ke baad), isliye min balance = ₹4500 hi rahega. ΣP = 4500 + 4500 = ₹9000 → I = (9000 × 4) / 1200 = ₹30. Q2 (RD): ₹500/month 2 years (24 months) ke liye 10% p.a. RD mein jama karne par Maturity Value? Solution: I = 500 × (24 × 25 / 24) × (10 / 100) = 500 × 25 × 0.1 = ₹1250. MV = (500 × 24) + 1250 = 12000 + 1250 = ₹13,250."
          },
          {
            "type": "text",
            "content": "4.2 Taxation Mathematics (Income Tax & GST / VAT)"
          },
          {
            "type": "text",
            "content": "Income Tax Calculation Pipeline: Gross Total Income (GTI) → Minus Standard Deduction (salaried ke liye ₹50,000 Old Regime / ₹75,000 New Regime) → Minus Chapter VI-A Deductions (Old Regime mein Sec 80C max ₹1.5 Lakh, Sec 80D health insurance) = Net Taxable Income (NTI, rounded off to nearest ₹10 u/s 288A)."
          },
          {
            "type": "text",
            "content": "Tax Slabs, Rebate u/s 87A & Cess: Progressive slab-wise tax calculate karein (Old Regime: 0–2.5L Nil, 2.5–5L @ 5%, 5–10L @ 20%, >10L @ 30%; Rebate u/s 87A: NTI ≤ ₹5L par tax Nil; New Regime u/s 115BAC: 0–3L Nil, 3–7L @ 5%, 7–10L @ 10%, 10–12L @ 15%, 12–15L @ 20%, >15L @ 30%; Rebate u/s 87A: NTI ≤ ₹7L par tax Nil). Ant mein calculated tax par 4% Health & Education Cess add karein: Total Tax Payable = Tax × 1.04."
          },
          {
            "type": "text",
            "content": "GST / VAT & Reverse Tax-Inclusive Shortcut: Discount hamesha Marked Price (MP) par milta hai (Successive Discounts D_eff = D₁ + D₂ − D₁D₂/100), aur GST hamesha Discounted Selling Price (SP) par lagta hai (Final Bill = SP × (1 + r/100)). Intra-state sale mein GST do equal parts (CGST = r/2%, SGST = r/2%) mein bant-ta hai; Inter-state mein poora IGST = r% lagta hai. Input Tax Credit (ITC): Net GST Payable to Govt = Output GST (collected on sale) − Input GST (paid on purchase). Reverse Base Price Formula: Base Price = (Tax-Inclusive Price × 100) / (100 + r)."
          },
          {
            "type": "text",
            "content": "4.3 Elementary Rules (Proportion & Partnership) & Flowcharts"
          },
          {
            "type": "text",
            "content": "Rule of Three & Chain Rule: Direct Proportion mein x₁/y₁ = x₂/y₂; Inverse Proportion mein x₁y₁ = x₂y₂. Compound/Chain Rule mein arrows lagakar direct/inverse quantities ko cross-multiply karte hain."
          },
          {
            "type": "text",
            "content": "Partnership Rule: Profit Ratio = (Investment₁ × Time₁) : (Investment₂ × Time₂) : (Investment₃ × Time₃). Working partner ko pehle salary/commission dekar bacha hua profit capital-time ratio mein baanta jaata hai."
          },
          {
            "type": "text",
            "content": "Algorithm vs. Flowchart: Algorithm kisi problem ko solve karne ka step-by-step finite textual procedure hai, jabki Flowchart us algorithm ka standard geometric symbols ke through graphical/pictorial representation hai. Control structures 3 prakar ke hote hain: Sequence (top-to-bottom), Selection/Branching (If–Else diamond box), aur Iteration/Looping (condition true hone tak wapas pehle step par jaana)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Geometric Shape",
                "Symbol Name",
                "Function & UP TGT Exam Keywords"
              ],
              [
                "Oval / Rounded Rectangle",
                "Terminal (Start / Stop)",
                "Program ka beginning (START) aur end (STOP/EXIT) dikhata hai"
              ],
              [
                "Parallelogram",
                "Input / Output (I/O)",
                "READ / INPUT data lene aur PRINT / DISPLAY output dikhane ke liye"
              ],
              [
                "Rectangle",
                "Process / Assignment",
                "Arithmetic calculation ya variable assignment (Sum = A + B, i = i + 1)"
              ],
              [
                "Diamond (Rhombus)",
                "Decision / Branching",
                "Conditional check (Is A > B?) jisse 2 branches (Yes/True aur No/False) nikalti hain"
              ],
              [
                "Arrow Lines",
                "Flowlines / Direction",
                "Execution control ka exact sequence aur direction dikhate hain"
              ],
              [
                "Small Circle / Pentagon",
                "Connector (On/Off-Page)",
                "Circle = Same page par lines jodne ke liye; Pentagon = Next page connector"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3 WORKED FLOWCHART DRY-RUN TRACING EXAMPLES (UP TGT PATTERN) Trace 1 (Sum of First N Natural Numbers Loop): START → Input N = 4 → Set S = 0, i = 1 → Decision: Is i <= N? → If Yes: S = S + i, i = i + 1, loop back to Decision → If No: Print S, STOP. Dry Run: i=1 (S=1) → i=2 (S=3) → i=3 (S=6) → i=4 (S=10) → i=5 (5 <= 4 False) → Output: S = 10. Trace 2 (Factorial Calculation Loop): START → Input N = 5 → F = 1, k = 1 → Decision: Is k <= N? → Yes: F = F * k, k = k + 1 → No: Print F. Dry Run: k=1..5 tak F = 1×1×2×3×4×5 = 120 → Output: F = 120. Trace 3 (Greatest of 3 Numbers A=12, B=25, C=19): START → Read A, B, C → Decision 1: Is A > B? (12 > 25 is No) → Go to Decision 2: Is B > C? (25 > 19 is Yes) → Print B → STOP. Output: 25."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Chapter",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Work & Time",
        "W = E × T; T_{A+B} = xy/(x+y); MDH/W = const; T_{A+B} = √(ab)",
        "LCM ko Total Work maanein; leave-before-end work ADD (+) karein"
      ],
      [
        "Pipes & Cisterns",
        "Net = (+Inlet) − (Outlet); Leak time = xy/(y−x)",
        "Alternate hours mein tank bharne ke last positive jump ka dhyan rakhein"
      ],
      [
        "Speed & Distance",
        "km/hr × 5/18 = m/s; V_{avg} = 2xy/(x+y); D = [S₁S₂/|S₁−S₂|]·ΔT",
        "S₁/S₂ = √(t₂/t₁); Stoppage min/hr = [(S_{fast}−S_{slow})/S_{fast}] × 60"
      ],
      [
        "Trains & Boats",
        "Train t = (L₁+L₂)/(v₁±v₂); Boat u = (D+U)/2, v = (D−U)/2",
        "Round trip T = 2du / (u²−v²); Pole crossing mein sirf Train length lein"
      ],
      [
        "Simple Interest",
        "SI = PRT/100; R = (n−1)100/T; x = 100A / [100t + Rt(t−1)/2]",
        "T₁/T₂ = (n₁−1)/(n₂−1); Equal interest par P₁ : P₂ = 1/R₁T₁ : 1/R₂T₂"
      ],
      [
        "Compound Interest",
        "A = P(1+R/100)ⁿ; 2-yr D = P(R/100)²; 3-yr D = P(R/100)²(300+R)/100",
        "Pascal Ratios: 2yr 2:1, 3yr 3:3:1, 4yr 4:6:4:1; P → kP → k²P"
      ],
      [
        "Banking (SB & RD)",
        "Savings I = (ΣP_{min} × R)/1200; RD I = P·[n(n+1)/24]·(R/100)",
        "SB mein 10th se last day ka min balance lein; RD mein n = months"
      ],
      [
        "Taxation & GST",
        "Tax = Slab Tax × 1.04; Base = Inclusive × 100 / (100+r)",
        "GST discounted SP par lagta hai; Net GST = Output GST − Input ITC"
      ],
      [
        "Partnership & Flow",
        "Profit = Inv₁×T₁ : Inv₂×T₂; Oval=Start/Stop, Parallelogram=I/O",
        "Rectangle=Process (=), Diamond=Decision (?), Circle=Connector"
      ]
    ],
    "traps": [
      {
        "area": "1. Savings Passbook Deposit Date",
        "mistake": "10th tareekh ke baad jama rashi ko usi mahine ke balance mein jod dena.",
        "rule": "10th ke baad deposit agle mahine count hota hai; 10th ke baad withdrawal turant ghat-ta hai."
      },
      {
        "area": "2. RD Denominator & Time Unit",
        "mistake": "RD formula mein 12 se divide karna ya n ko years mein put kar dena.",
        "rule": "RD mein hamesha n months mein hota hai aur denominator 24 (n(n+1)/24) hota hai."
      },
      {
        "area": "3. GST on Marked Price",
        "mistake": "Seedhe Marked Price (MP) par GST jod dena.",
        "rule": "Pehle MP par discount ghatakar SP nikaalein, phir SP par GST lagayein."
      },
      {
        "area": "4. Flowchart I/O vs. Decision Box",
        "mistake": "Input/Output ke liye Rectangle ya Decision ke liye Parallelogram tick karna.",
        "rule": "I/O = Parallelogram (READ/PRINT); Process = Rectangle; Decision = Diamond (?)."
      },
      {
        "area": "5. Average Speed Arithmetic Mean",
        "mistake": "Jaane ki speed x aur aane ki y hone par (x+y)/2 laga dena.",
        "rule": "Equal distance par hamesha Harmonic Mean 2xy/(x+y) lagayein."
      },
      {
        "area": "6. CI vs. SI Installment Mix-up",
        "mistake": "CI installment mein SI installment formula lagana ya vice-versa.",
        "rule": "CI mein fraction power ratio (b:b+a, b²:(b+a)²); SI mein 100A / [100t + Rt(t−1)/2]."
      },
      {
        "area": "7. Half-Yearly / Quarterly CI",
        "mistake": "R ko half karke T ko double karna bhool jaana.",
        "rule": "Half-yearly: R/2, 2T; Quarterly: R/4, 4T."
      },
      {
        "area": "8. Income Tax Cess & 87A Rebate",
        "mistake": "4% Health & Education Cess add karna bhool jaana ya 87A limit miss karna.",
        "rule": "Slab tax ke baad +4% Cess zaroor jodein; Old ≤ ₹5L aur New ≤ ₹7L par tax Nil."
      },
      {
        "area": "9. Upstream / Downstream Speed",
        "mistake": "Boat ki speed u nikaalte waqt (D−U)/2 laga dena.",
        "rule": "Still water boat speed u = (D+U)/2; Stream speed v = (D−U)/2."
      },
      {
        "area": "10. Alternate-Day Negative Work",
        "mistake": "Pipe filling/emptying mein cycle ke baad last jump skip kar dena.",
        "rule": "Last positive fill se pehle capacity − positive inlet work tak cycles chalayein."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 2,
    "id": "tgt-math-unit-2",
    "title": "STATISTICS",
    "sections": [
      {
        "title": "SECTION 01  |  FREQUENCY DISTRIBUTION & GRAPHICAL REPRESENTATION Data Types, Inclusive-to-Exclusive Conversion, Frequency Density, Diagrams, Histogram, Ogive & Graphical Rules",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Types of Data & Grouped Frequency Distribution Rules"
          },
          {
            "type": "text",
            "content": "Primary vs. Secondary Data: Primary Data wo hota hai jo investigator khud pehli baar original source se collect karta hai (e.g., Census enumeration, direct survey); Secondary Data pehle se kisi agency/journal/report mein published data hota hai."
          },
          {
            "type": "text",
            "content": "Qualitative vs. Quantitative Data: Qualitative (Attributes) mein non-numerical characteristics aate hain (gender, literacy, honesty); Quantitative (Variables) do tarah ke hote hain: Discrete (exact countable jumps, e.g., number of children, goals) aur Continuous (kisi interval mein koi bhi decimal value le sakte hain, e.g., height, weight, temperature)."
          },
          {
            "type": "text",
            "content": "Exclusive vs. Inclusive Class Intervals: Exclusive Method (10–20, 20–30) mein upper limit 20 agle class (20–30) mein count hoti hai. Inclusive Method (10–19, 20–29) mein dono limits usi class mein shamil hoti hain. Median, Mode, aur Histogram banane ke liye Inclusive ko Exclusive mein badalna zaroori hai: Correction Factor (CF) = (Lower Limit of 2nd Class − Upper Limit of 1st Class) / 2 = (20 − 19) / 2 = 0.5. Har class ke Lower Limit mein 0.5 ghatayein aur Upper Limit mein 0.5 jodein (9.5–19.5, 19.5–29.5)."
          },
          {
            "type": "text",
            "content": "Key Frequency Formulas: Class Mark (Mid-Value x) = (L + U) / 2; Class Width (h) = U − L (true exclusive limits ke baad); Relative Frequency = f / N (sum = 1); Frequency Density = Frequency / Class Width (f / h)."
          },
          {
            "type": "text",
            "content": "1.2 Pictorial & Graphical Representation Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Diagram / Graph Type",
                "Structure & Formula",
                "Graphical Location & UP TGT Exam Rule"
              ],
              [
                "Bar Diagram (1D)",
                "Simple, Multiple, Sub-divided (Component), Percentage Bar",
                "Sirf Height (Length) matters, width equal rehti hai; qualitative/discrete data compare karne ke liye."
              ],
              [
                "Pie Chart (2D Angular)",
                "Circle divided into sectors proportional to values",
                "Central Angle = (Component / Total) × 360°; Percentage = (Angle / 360°) × 100."
              ],
              [
                "Histogram (2D Area)",
                "Adjacent rectangles on continuous X-axis (no gaps)",
                "Area of rectangle ∝ Frequency. Unequal class width par Height = Frequency Density = f / h. Locates Mode graphically."
              ],
              [
                "Frequency Polygon",
                "Mid-values (x_i, f_i) joined by straight line segments",
                "Ends ko X-axis par zero-frequency extra classes se band karte hain; 2 distributions compare karne mein best."
              ],
              [
                "Frequency Curve",
                "Smoothed free-hand curve through polygon vertices",
                "Jab N bahut bada aur class width h bahut chhoti ho toh polygon frequency curve ban jaata hai."
              ],
              [
                "Ogive (CF Curve)",
                "Less-than Ogive (rising) & More-than Ogive (falling)",
                "Dono Ogives ke intersection point ka X-coordinate = Median hota hai. Quartiles (Q₁, Q₃), Deciles, Percentiles bhi locate karta hai."
              ]
            ]
          },
          {
            "type": "text",
            "content": "EXAM GOLDEN RULES & 1-LINE SHORTCUT EXAMPLES (SECTION 1) Graphical Location Golden Rule: Histogram se Mode milta hai (modal bar ke top corners ko adjacent bars ke top corners se cross-join karne par intersection ka X-coordinate); Ogive se Median & Partition Values milte hain; Arithmetic Mean (AM) ko kabhi bhi graphically locate nahi kiya ja sakta! Example 1 (Unequal Class Width Histogram): Class 10–20 ki frequency 15 hai aur class 20–50 ki frequency 30 hai. Histogram mein 20–50 ki adjusted height kya hogi? → Shortcut: Width₁ = 10 (standard), Width₂ = 30. Adjusted Height = Frequency Density × 10 = (30 / 30) × 10 = 10 (or Frequency Density = 1.0). Example 2 (Pie Chart Angle): Kisi family ka food expenditure 25% hai aur rent ka central angle 108° hai. Food ka angle aur Rent ka percentage? → Shortcut: 1% = 3.6°. Food = 25 × 3.6° = 90°; Rent = 108° / 3.6° = 30%."
          }
        ]
      },
      {
        "title": "SECTION 02  |  MEASURES OF CENTRAL TENDENCY (MEAN, MEDIAN, MODE, GM & HM) Formulas, Algebraic Properties, Karl Pearson Empirical Relation, AM≥GM≥HM & Origin-Scale Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Master Formula Table: Mean, Median, Mode, GM & HM"
          },
          {
            "type": "table",
            "rows": [
              [
                "Measure",
                "Core Formula",
                "Key Property & Exam Condition"
              ],
              [
                "Arithmetic Mean (AM)",
                "Ungrouped: X̄ = Σx / NGrouped Step-Dev: X̄ = A + (Σfu / N) × h",
                "u = (x − A)/h; Σ(x_i − X̄) = 0; Σ(x_i − A)² is minimum when A = X̄."
              ],
              [
                "Combined & Weighted Mean",
                "X̄₁₂ = (n₁X̄₁ + n₂X̄₂) / (n₁ + n₂)Weighted: X̄_w = Σ(w_i x_i) / Σw_i",
                "Do ya zyada groups ko milane par direct formula lagayein."
              ],
              [
                "Median (M)",
                "Odd N: ((N+1)/2)th term (sorted!)Grouped: M = l + [((N/2) − cf) / f] × h",
                "cf = median class se just pehle wali class ki cumulative frequency; Σ|x_i − A| min at A = M."
              ],
              [
                "Quartiles (Q₁, Q₃)",
                "Q₁ = l + [((N/4) − cf) / f] × hQ₃ = l + [((3N/4) − cf) / f] × h",
                "Decile D_k mein kN/10 aur Percentile P_k mein kN/100 use karein (Q₂ = D₅ = P₅₀ = Median)."
              ],
              [
                "Mode (Z)",
                "Grouped: Z = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h",
                "f₁ = modal class freq, f₀ = preceding freq, f₂ = succeeding freq."
              ],
              [
                "Empirical Relation",
                "Mode = 3 Median − 2 Mean",
                "Equivalent form: Mean − Mode = 3(Mean − Median) (moderately skewed distribution)."
              ],
              [
                "Geometric Mean (GM)",
                "GM = (x₁ · x₂ · ... · x_n)^(1/n)Log form: log GM = (Σ f log x) / N",
                "Percentages, ratios, aur average growth rate nikaalne ke liye best average."
              ],
              [
                "Harmonic Mean (HM)",
                "HM = N / Σ(1/x_i) (or N / Σ(f_i/x_i))",
                "Average speed (equal distances) aur rates nikaalne ke liye best; agar koi x_i = 0 ho toh HM undefined."
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.2 Special Series Means, AM–GM–HM Identity & Short Tricks"
          },
          {
            "type": "text",
            "content": "Standard Series Means (Direct Memorize): First n natural numbers ka AM = (n + 1) / 2; First n odd numbers ka AM = n; First n even numbers ka AM = n + 1; Squares of first n natural numbers ka AM = (n + 1)(2n + 1) / 6; Cubes of first n natural numbers ka AM = n(n + 1)² / 4."
          },
          {
            "type": "text",
            "content": "AM–GM–HM Inequality & 2-Number Identity: Positive numbers ke liye hamesha AM ≥ GM ≥ HM hota hai (equality AM = GM = HM tabhi hoti hai jab sabhi observations equal hon). 2 Positive Numbers `a` aur `b` ke liye: GM² = AM × HM (i.e., GM = √(AM × HM))."
          },
          {
            "type": "text",
            "content": "MUST-KNOW SHORT TRICKS: CENTRAL TENDENCY TRICK 1 (Origin & Scale Transformation): Agar har observation x_i ko y_i = a + b·x_i mein badal dein, toh sabhi positional aur mathematical averages (Mean, Median, Mode, Quartiles) usi tarah badal jaate hain: Mean(y) = a + b·Mean(x), Median(y) = a + b·Median(x), Mode(y) = a + b·Mode(x) (affected by BOTH origin a and scale b). TRICK 2 (AP / Equidistant Series Shortcut): Kisi bhi Arithmetic Progression (e.g., 7, 11, 15, 19, 23, 27) ke liye Mean = Median = (First Term + Last Term) / 2 = (7 + 27) / 2 = 17. TRICK 3 (Wrong-Observation Correction Trick): Corrected Mean = Old Mean + (Correct Value − Wrong Value) / N. Example: 20 students ka mean 45 tha; ek student ke 32 ko galti se 52 padha gaya → Corrected Mean = 45 + (32 − 52)/20 = 45 − 1 = 44."
          }
        ]
      },
      {
        "title": "SECTION 03  |  MEASURES OF DISPERSION, SKEWNESS & KURTOSIS Absolute vs. Relative Dispersion, Computational SD Shortcuts, Empirical Ratios (10:12:15) & Origin-Scale Rules",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Absolute vs. Relative Dispersion Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Dispersion Measure",
                "Absolute Formula (Same Unit)",
                "Relative Formula (Unitless)",
                "Exam Note & Property"
              ],
              [
                "Range",
                "Range = L − S",
                "Coeff. of Range = (L − S) / (L + S)",
                "Sirf 2 extreme values (L = Largest, S = Smallest) par based."
              ],
              [
                "Quartile Deviation (QD)",
                "QD = (Q₃ − Q₁) / 2",
                "Coeff. of QD = (Q₃ − Q₁) / (Q₃ + Q₁)",
                "Semi-Interquartile Range; open-end classes ke liye best dispersion measure."
              ],
              [
                "Mean Deviation (MD)",
                "MD = Σf|x − A| / N",
                "Coeff. of MD = MD / A",
                "MD is minimum jab deviations Median (`A = M`) se liye jaayein."
              ],
              [
                "Variance (σ²) & SD (σ)",
                "σ² = (Σfx² / N) − (Σfx / N)²Step-dev: σ = h√[(Σfu²/N) − (Σfu/N)²]",
                "CV = (σ / X̄) × 100 (Coefficient of Variation)",
                "Best & rigid measure; lower CV = more consistent / uniform / stable data."
              ],
              [
                "Combined SD (σ₁₂)",
                "σ₁₂ = √{[n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] / (n₁ + n₂)}",
                "Jahan d₁ = X̄₁ − X̄₁₂ aur d₂ = X̄₂ − X̄₁₂",
                "Agar X̄₁ = X̄₂ ho, toh d₁ = d₂ = 0 ho jaata hai."
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.2 Empirical Dispersion Ratios, Skewness & Kurtosis Snapshot"
          },
          {
            "type": "text",
            "content": "Empirical Relation (Moderately Skewed Distribution): QD : MD : SD = 10 : 12 : 15  ⇒  6 QD = 5 MD = 4 SD  ⇒  QD = (2/3)σ aur MD = (4/5)σ."
          },
          {
            "type": "text",
            "content": "Skewness (Symmetry ka Aabhaav): Symmetrical distribution mein Mean = Median = Mode (Sk = 0). Positive Skewness (Right-tailed): Mean > Median > Mode; Negative Skewness (Left-tailed): Mean < Median < Mode. Karl Pearson’s Coefficient: Sk_p = (Mean − Mode) / σ = 3(Mean − Median) / σ. Bowley’s Quartile Coefficient: Sk_B = (Q₃ + Q₁ − 2M) / (Q₃ − Q₁) (limits −1 to +1)."
          },
          {
            "type": "text",
            "content": "Kurtosis (Peakedness): β₂ = μ₄ / μ₂² aur γ₂ = β₂ − 3. Mesokurtic (Normal curve): β₂ = 3, γ₂ = 0; Leptokurtic (zyada nukila/peaked): β₂ > 3, γ₂ > 0; Platykurtic (chapta/flat-topped): β₂ < 3, γ₂ < 0."
          },
          {
            "type": "text",
            "content": "MUST-KNOW SHORT TRICKS: DISPERSION TRICK 1 (Origin & Scale Master Rule — Most Repeated in UP TGT): Agar y_i = a + b·x_i, toh sabhi dispersion measures change of origin (`a`) se COMPLETELY INDEPENDENT hote hain (constant add/subtract karne par dispersion nahi badalta!) aur sirf scale (`|b|`) par depend karte hain: Range(y) = |b|·Range(x), QD(y) = |b|·QD(x), MD(y) = |b|·MD(x), σ_y = |b|·σ_x, aur Var(y) = b²·Var(x). TRICK 2 (First `n` Natural Numbers / Any `n` Consecutive Integers): Variance = (n² − 1) / 12 aur SD = √[(n² − 1) / 12]. Example: First 7 natural numbers ka SD = √[(49 − 1)/12] = √4 = 2! (Even 101, 102, ..., 107 ka SD bhi 2 hi hoga because origin shift doesn't affect SD!). TRICK 3 (Any 2 Numbers `a` and `b`): SD = |a − b| / 2 aur Variance = (a − b)² / 4."
          }
        ]
      },
      {
        "title": "SECTION 04  |  BIRTH & DEATH STATISTICS (VITAL STATISTICS) & INDEX NUMBERS Mortality & Fertility Rates (CBR, CDR, IMR, MMR, TFR, GRR, NRR) + Laspeyres, Paasche, Fisher & Adequacy Tests",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Birth and Death Statistics (Vital Statistics) Master Tables"
          },
          {
            "type": "text",
            "content": "Data Sources: Census (decennial headcount — har 10 saal mein), Civil Registration System (CRS) (Registration of Births & Deaths Act, 1969 ke tahat continuous registration), aur Sample Registration System (SRS) (RGI dwara dual-record survey jo IMR, CBR, CDR, TFR ke reliable annual estimates deta hai)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Vital Measure",
                "Exact Formula",
                "Denominator, Multiplier & Interpretation"
              ],
              [
                "Crude Death Rate (CDR)",
                "CDR = (D / P) × 1000",
                "D = Total deaths in year, P = Mid-year total population (per 1,000)"
              ],
              [
                "Age-Specific Death Rate (ASDR)",
                "ASDR = (D_x / P_x) × 1000",
                "Age group x ki deaths divided by mid-year population of age x"
              ],
              [
                "Standardized Death Rate (STDR)",
                "STDR = Σ(P_x^s · m_x) / ΣP_x^s",
                "Do shehron/deshon ki mortality compare karne ke liye standard population P_x^s"
              ],
              [
                "Infant Mortality Rate (IMR)",
                "IMR = (D₀ / B) × 1000",
                "D₀ = Deaths under 1 year age; denominator = Total Live Births (`B`) (per 1,000)"
              ],
              [
                "Maternal Mortality Ratio (MMR)",
                "MMR = (Maternal Deaths / B) × 1,00,000",
                "EXAM TRAP: Denominator Live Births hai par multiplier 1,00,000 (1 Lakh) hai!"
              ],
              [
                "Crude Birth Rate (CBR)",
                "CBR = (B / P) × 1000",
                "B = Total live births in year, P = Mid-year total population (per 1,000)"
              ],
              [
                "General Fertility Rate (GFR)",
                "GFR = (B / F_{15–49}) × 1000",
                "Denominator = Reproductive age (15–49 yrs) ki female population (per 1,000)"
              ],
              [
                "Age-Specific Fertility Rate (ASFR)",
                "ASFR = (B_x / F_x) × 1000",
                "Age group x ki women se hue live births per 1,000 women of age x"
              ],
              [
                "Total Fertility Rate (TFR)",
                "TFR = 5 × Σ(ASFR / 1000) (for 5-yr groups)",
                "Ek woman dwara poore reproductive period mein paida average children (Replacement ≈ 2.1)"
              ],
              [
                "Gross & Net Reproduction Rate",
                "GRR = 5 × Σ(ASFR_{female}/1000)NRR = Σ(ASFR_{female} · S_x)",
                "GRR sirf female births leta hai (mortality ignore); NRR survival factor S_x include karta hai (NRR ≤ GRR). NRR = 1 ⇒ Exact replacement; NRR > 1 ⇒ Population growing; NRR < 1 ⇒ Declining."
              ]
            ]
          },
          {
            "type": "text",
            "content": "4.2 Index Numbers: Weighted Indices, Adequacy Tests & CPI"
          },
          {
            "type": "text",
            "content": "Notation & Price Relative: Base year (0) ke price aur quantity = (p₀, q₀); Current year (1) ke price aur quantity = (p₁, q₁). Price Relative (R) = (p₁ / p₀) × 100. Simple Aggregative Price Index = (Σp₁ / Σp₀) × 100 (unit-dependent defect)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Index Name",
                "Formula",
                "Weights & Bias Property"
              ],
              [
                "Laspeyres Price Index (P_L)",
                "P_{01}^L = (Σp₁q₀ / Σp₀q₀) × 100",
                "Base-year quantity (q₀) weights; Upward bias (P_L > P_P generally)"
              ],
              [
                "Paasche Price Index (P_P)",
                "P_{01}^P = (Σp₁q₁ / Σp₀q₁) × 100",
                "Current-year quantity (q₁) weights; Downward bias"
              ],
              [
                "Dorbish-Bowley Index (P_{DB})",
                "P_{01}^{DB} = (P_L + P_P) / 2",
                "Laspeyres aur Paasche ka Arithmetic Mean (AM)"
              ],
              [
                "Fisher's Ideal Index (P_F)",
                "P_{01}^F = √(P_L × P_P) = √[(Σp₁q₀/Σp₀q₀)×(Σp₁q₁/Σp₀q₁)] × 100",
                "Laspeyres aur Paasche ka Geometric Mean (GM); satisfies TRT & FRT"
              ],
              [
                "Marshall-Edgeworth (P_{ME})",
                "P_{01}^{ME} = [Σp₁(q₀ + q₁) / Σp₀(q₀ + q₁)] × 100",
                "Base aur current quantities ke sum (q₀ + q₁) ko weight leta hai"
              ],
              [
                "Walsch & Kelly's Index",
                "Walsch: Σp₁√(q₀q₁) / Σp₀√(q₀q₁) × 100Kelly's: (Σp₁q / Σp₀q) × 100",
                "Kelly's index fixed standard quantity q use karta hai (satisfies Circular Test)"
              ],
              [
                "Test of Adequacy",
                "Mathematical Condition",
                "Which Index Satisfies It?"
              ],
              [
                "1. Unit Test",
                "Units (kg se quintal) badalne par index change na ho",
                "Sabhi weighted indices satisfy karte hain (EXCEPT Simple Aggregative)"
              ],
              [
                "2. Time Reversal Test (TRT)",
                "P_{01} × P_{10} = 1 (without factor 100)",
                "Fisher's, Marshall-Edgeworth, Walsch, Kelly's, Simple GM of Relatives (NOT P_L or P_P)"
              ],
              [
                "3. Factor Reversal Test (FRT)",
                "P_{01} × Q_{01} = V_{01} = Σp₁q₁ / Σp₀q₀",
                "ONLY Fisher's Ideal Index satisfies FRT (isi liye ise *Ideal Index* kehte hain)"
              ],
              [
                "4. Circular Test",
                "P_{01} × P_{12} × P_{20} = 1",
                "Simple GM of Price Relatives & Kelly's fixed-weight index (Fisher FAILS Circular Test!)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "CPI, REAL WAGE, PURCHASING POWER & BASE SHIFTING FORMULAS + WORKED EXAMPLE Consumer Price Index (CPI / Cost of Living Index): Family Budget Method: CPI = Σ(R · W) / ΣW (jahan R = (p₁/p₀)×100 aur W = p₀q₀). Purchasing Power & Real Wage: Purchasing Power of Money = 1 / CPI (or 100 / CPI); Real Wage = (Money Wage / CPI) × 100. Base Shifting Formula: New Index = (Old Index / Old Index of New Base Year) × 100. Worked Example: Agar P_L = 144 aur P_P = 121 ho, toh Fisher's Ideal Index aur Dorbish-Bowley Index nikaalein. → Solution: P_F = √(144 × 121) = 12 × 11 = 132; P_{DB} = (144 + 121) / 2 = 132.5."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Topic Area",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut & Property"
      ],
      [
        "Data & Graphs",
        "CF = (L₂ − U₁)/2; Freq Density = f/h; Pie Angle = (Val/Total)×360°",
        "Histogram → Mode; Ogive → Median; AM cannot be graphed"
      ],
      [
        "Central Tendency",
        "M = l + [(N/2 − cf)/f]h; Z = l + [(f₁−f₀)/(2f₁−f₀−f₂)]h",
        "Mode = 3 Median − 2 Mean; AM ≥ GM ≥ HM; 2 nos: GM² = AM × HM"
      ],
      [
        "Dispersion & Skew",
        "σ² = Σfx²/N − (Σfx/N)²; CV = (σ/X̄)×100; 6 QD = 5 MD = 4 SD",
        "1st n natural nos: Var = (n²−1)/12; 2 nos: SD = |a−b|/2; β₂ = 3 (Normal)"
      ],
      [
        "Origin & Scale (y=a+bx)",
        "Mean/Median/Mode: a + b·Stat(x) (Both a & b affect)",
        "Range/QD/MD/SD: |b|·Stat(x) (Independent of `a`); Var(y) = b²·Var(x)"
      ],
      [
        "Mortality Rates",
        "CDR = (D/P)×1000; IMR = (D₀/B)×1000",
        "MMR uses × 1,00,000 per Live Births; STDR uses standard pop P_x^s"
      ],
      [
        "Fertility & Reprod.",
        "CBR = (B/P)×1000; GFR = (B/F_{15–49})×1000; TFR = 5·Σ(ASFR/1000)",
        "GRR = female births only; NRR includes survival S_x (NRR ≤ GRR; 1=replace)"
      ],
      [
        "Index Numbers",
        "P_L = Σp₁q₀/Σp₀q₀; P_P = Σp₁q₁/Σp₀q₁; P_F = √(P_L × P_P)",
        "Fisher satisfies TRT & FRT, FAILS Circular Test; Real Wage = (Wage/CPI)×100"
      ]
    ],
    "traps": [
      {
        "area": "1. Fisher's Index & Circular Test",
        "mistake": "Yeh maan lena ki Fisher's 'Ideal' Index sabhi 4 tests satisfy karta hai.",
        "rule": "Fisher satisfies Time & Factor Reversal, par Circular Test FAIL karta hai!"
      },
      {
        "area": "2. IMR vs. MMR Multiplier",
        "mistake": "MMR mein 1,000 se multiply karna ya IMR mein mid-year population lena.",
        "rule": "IMR = (D₀ / Live Births) × 1,000; MMR = (Maternal Deaths / Live Births) × 1,00,000."
      },
      {
        "area": "3. Origin Shift on Standard Deviation",
        "mistake": "Har observation mein +5 jodne par SD ko bhi σ + 5 kar dena.",
        "rule": "Origin shift (+a ya −a) se Range, QD, MD, SD, Variance unchanged rehte hain!"
      },
      {
        "area": "4. Unsorted Data for Median / Quartiles",
        "mistake": "Raw data ko ascending/descending sort kiye bina middle term ko Median le lena.",
        "rule": "Median, Q₁, Q₃ ke liye raw data ko pehle sort karna compulsory hai."
      },
      {
        "area": "5. Grouped Median cf Selection",
        "mistake": "Median class ki hi cumulative frequency ko formula mein put kar dena.",
        "rule": "Formula mein median class se just preceding (upar wali) class ka cf dalta hai."
      },
      {
        "area": "6. Histogram with Unequal Widths",
        "mistake": "Unequal class intervals hone par bhi direct frequency ko bar height bana dena.",
        "rule": "Unequal width par Bar Height = Frequency Density = Frequency / Class Width."
      },
      {
        "area": "7. Graphical Location of Mean",
        "mistake": "Ogive ya Histogram se Arithmetic Mean nikaalne ka option tick karna.",
        "rule": "Histogram → Mode; Ogive → Median; Arithmetic Mean graphically nahi milta."
      },
      {
        "area": "8. Minimum Sum of Deviations",
        "mistake": "Σ(x − A)² aur Σ|x − A| ke minimum points ko aapas mein mix kar dena.",
        "rule": "Σ(x − A)² minimum at Mean; Σ|x − A| minimum at Median."
      },
      {
        "area": "9. Negative Scale (y = a − bx) in SD",
        "mistake": "y = 10 − 3x mein SD(y) = −3·SD(x) likh dena.",
        "rule": "SD kabhi negative nahi hota: SD(y) = |−3|·SD(x) = +3·SD(x) (Var = 9·Var(x))."
      },
      {
        "area": "10. GRR vs. NRR Inequality",
        "mistake": "NRR > GRR tick kar dena.",
        "rule": "Kyunki survival probability S_x ≤ 1, isliye hamesha `NRR ≤ GRR` hota hai."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 3,
    "id": "tgt-math-unit-3",
    "title": "ALGEBRA",
    "sections": [
      {
        "title": "SECTION 01  |  THEORY OF EQUATIONS, LOGARITHMS, RATIO & PROPORTION Vieta's Formulas, Descartes' Rule, Root Transformations, Quadratic Extremes, Log Laws & Componendo-Dividendo",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Polynomials, Vieta's Relations & Transformation of Equations"
          },
          {
            "type": "text",
            "content": "Remainder & Factor Theorems: Polynomial f(x) ko (x − a) se divide karne par Remainder = f(a). Agar f(a) = 0, toh (x − a) ek factor hai. Fundamental Theorem of Algebra: n degree ke polynomial equation ke exact n roots (real or complex, counting multiplicity) hote hain."
          },
          {
            "type": "text",
            "content": "Descartes' Rule of Signs & Conjugate Root Theorems: f(x) = 0 ke maximum positive real roots = f(x) mein sign changes ki sankhya; maximum negative real roots = f(−x) mein sign changes ki sankhya. Conjugate Pairs: Rational coefficients wale polynomial mein irrational/surd roots (α + √β aur α − √β) hamesha pair mein hote hain; real coefficients mein complex roots (a + ib aur a − ib) hamesha conjugate pairs mein hote hain."
          },
          {
            "type": "table",
            "rows": [
              [
                "Degree / Operation",
                "Vieta's / Transformation Rule",
                "Symmetric Identities & Shortcut"
              ],
              [
                "Quadratic (ax²+bx+c=0)",
                "α + β = −b/a, αβ = c/a",
                "|α − β| = √D / |a|; α² + β² = (α+β)² − 2αβ"
              ],
              [
                "Cubic (ax³+bx²+cx+d=0)",
                "Σα = −b/a, Σαβ = c/a, αβγ = −d/a",
                "Σα² = (Σα)² − 2Σαβ; Σ(1/α) = −c/d"
              ],
              [
                "Biquadratic (ax⁴+...+e=0)",
                "Σα = −b/a, Σαβ = c/a, Σαβγ = −d/a, αβγδ = e/a",
                "Alternate signs: −, +, −, + from highest power"
              ],
              [
                "Root Transformations",
                "New roots −α ⇒ f(−x)=0; 1/α ⇒ f(1/x)=0",
                "kα ⇒ f(x/k)=0; α+k ⇒ f(x−k)=0; α² ⇒ f(√x)=0"
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.2 Quadratic Graph, Common Roots, Location of Roots & Linear Systems"
          },
          {
            "type": "text",
            "content": "Discriminant (`D = b² − 4ac`) & Sign of `f(x) = ax² + bx + c`: D > 0 ⇒ Real & distinct; D = 0 ⇒ Real & equal (−b/2a); D < 0 ⇒ Imaginary conjugates. Parabola vertex = (−b/2a, −D/4a). Agar a > 0, toh minimum value = −D/4a at x = −b/2a (aur f(x) > 0 ∀ x ∈ ℝ iff a > 0 and D < 0). Agar a < 0, toh maximum value = −D/4a at x = −b/2a."
          },
          {
            "type": "text",
            "content": "Common Roots (`a₁x²+b₁x+c₁=0` & `a₂x²+b₂x+c₂=0`): Both roots common: a₁/a₂ = b₁/b₂ = c₁/c₂. Exactly one root common: (c₁a₂ − c₂a₁)² = (b₁c₂ − b₂c₁)(a₁b₂ − a₂b₁)."
          },
          {
            "type": "text",
            "content": "Location of Roots wrt number `k`: (i) k lies between roots (α < k < β) ⇔ a · f(k) < 0; (ii) Both roots > k ⇔ D ≥ 0, a · f(k) > 0, aur −b/(2a) > k; (iii) Both roots < k ⇔ D ≥ 0, a · f(k) > 0, aur −b/(2a) < k."
          },
          {
            "type": "text",
            "content": "Linear Equations (`a₁x+b₁y=c₁`, `a₂x+b₂y=c₂`): a₁/a₂ ≠ b₁/b₂ ⇒ Unique solution; a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ Infinitely many solutions; a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ No solution (parallel lines)."
          },
          {
            "type": "text",
            "content": "1.3 Logarithms, Ratio & Proportion Fast Formulas"
          },
          {
            "type": "text",
            "content": "Logarithm Laws (`a > 0, a ≠ 1, m, n > 0`): log_a(mn) = log_a m + log_a n; log_a(m/n) = log_a m − log_a n; log_a(m^k) = k log_a m; Base-Change: log_b a = (log_c a) / (log_c b) = 1 / log_a b; Power-Base Rule: log_{a^q}(b^p) = (p/q) log_a b; a^(log_a x) = x. Number of digits in `a^n` = ⌊n log₁₀ a⌋ + 1."
          },
          {
            "type": "text",
            "content": "Ratio & Proportion: If a/b = c/d: Componendo-Dividendo: (a + b)/(a − b) = (c + d)/(c − d); Mean Proportional of a, b = √(ab); Third Proportional of a, b = b²/a; Fourth Proportional of a, b, c = bc/a. k-Method: a/b = c/d = e/f = k ⇒ (pa + qc + re)/(pb + qd + rf) = k."
          }
        ]
      },
      {
        "title": "SECTION 02  |  PROGRESSIONS & SERIES (AP, GP, HP, SPECIAL, e^x & ln(1+x)) AP-GP-HP Shortcuts, Inequalities, Telescoping Sums, Exponential e-Series & Logarithmic Expansions",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 AP, GP, HP & Special Series Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Progression / Series",
                "Standard Formulas",
                "Insertion & Shortcut Rules"
              ],
              [
                "Arithmetic Progression (AP)",
                "T_n = a + (n−1)d; S_n = (n/2)[2a + (n−1)d] = (n/2)(a + l)",
                "Insert n AMs: d = (b−a)/(n+1); Sum of n AMs = n × (a+b)/2"
              ],
              [
                "Geometric Progression (GP)",
                "T_n = a r^(n−1); S_n = a(r^n − 1)/(r − 1); S_∞ = a/(1 − r) (|r|<1)",
                "Insert n GMs: r = (b/a)^(1/(n+1)); Product of n GMs = (√ab)^n"
              ],
              [
                "AGP (a, (a+d)r, ...)",
                "S_∞ = a/(1−r) + dr/(1−r)² (|r| < 1)",
                "Multiply series by r, shift 1 term & subtract to get GP"
              ],
              [
                "Harmonic Progression (HP)",
                "T_n = 1 / [a + (n−1)d]; HM = 2ab / (a + b)",
                "HP ka koi direct S_n formula nahi hota; reciprocals ko AP se solve karein"
              ],
              [
                "Special Series Sums",
                "Σn = n(n+1)/2; Σn² = n(n+1)(2n+1)/6; Σn³ = [n(n+1)/2]²",
                "1st n odd = n²; 1st n even = n(n+1); Σn³ = (Σn)²"
              ]
            ]
          },
          {
            "type": "text",
            "content": "HIGH-YIELD AP / GP / HP SHORT TRICKS (SOLVE IN 5 SECONDS) AP Trick 1: Agar T_p = q aur T_q = p, toh common difference d = −1, T_r = p + q − r, aur `T_{p+q} = 0`. AP Trick 2: Agar p · T_p = q · T_q, toh `T_{p+q} = 0`; aur agar S_p = S_q (p ≠ q), toh `S_{p+q} = 0`. AP Trick 3 (Sum Ratio to Term Ratio): Agar do APs ke n terms ke sum ka ratio S_n / S'_n = f(n) diya ho, toh m-th terms ka ratio T_m / T'_m nikaalne ke liye `n` ko `(2m − 1)` se replace karein! (Reverse: T_m / T'_m se S_n / S'_n ke liye m → (n + 1)/2). AM–GM–HM Inequality: Positive real numbers ke liye hamesha AM ≥ GM ≥ HM aur 2 numbers ke liye GM² = AM × HM. Note: If a, b, c are in AP, GP, or HP, then b² ≥ ac (in AP), b² = ac (in GP), b² ≤ ac (in HP)."
          },
          {
            "type": "text",
            "content": "2.2 Exponential & Logarithmic Series (UP TGT Must-Memorize Expansions)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Series Name",
                "Power Series Expansion & Convergence",
                "Standard Exam Values & Tricks"
              ],
              [
                "Exponential Series (e^x)",
                "e^x = 1 + x/1! + x²/2! + x³/3! + ... (∀ x ∈ ℝ)",
                "e = 1 + 1/1! + 1/2! + 1/3! + ... ≈ 2.71828 (2 < e < 3)"
              ],
              [
                "Alternate e^{-x} & Hyperbolic",
                "e^{-x} = 1 − x/1! + x²/2! − x³/3! + ...(e^x + e^{-x})/2 = 1 + x²/2! + x⁴/4! + ...",
                "(e^x − e^{-x})/2 = x + x³/3! + x⁵/5! + ...; a^x = e^(x ln a)"
              ],
              [
                "Standard e-Series Sums",
                "Σ_{n=0}^∞ 1/n! = e; Σ_{n=1}^∞ n/n! = e",
                "Σ_{n=1}^∞ n²/n! = 2e; Σ_{n=1}^∞ n³/n! = 5e (Bell numbers: 1, 1, 2, 5, 15)"
              ],
              [
                "Logarithmic Series ln(1+x)",
                "ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... (−1 < x ≤ 1)",
                "Put x = 1: `ln 2 = 1 − 1/2 + 1/3 − 1/4 + ...`"
              ],
              [
                "ln(1−x) & (1/2)ln[(1+x)/(1−x)]",
                "ln(1 − x) = −(x + x²/2 + x³/3 + x⁴/4 + ...) (−1 ≤ x < 1)",
                "(1/2)ln[(1+x)/(1−x)] = x + x³/3 + x⁵/5 + ... (|x| < 1)"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 03  |  COMBINATORICS (PERMUTATIONS, COMBINATIONS & BINOMIAL THEOREM) Dictionary Rank, Circular Arrangements, Stars & Bars, Derangements, Binomial Identities & NGT",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Permutations & Combinations: Identities & High-Yield Tricks"
          },
          {
            "type": "text",
            "content": "Core Formulas & Identities: ^nP_r = n! / (n − r)!; ^nC_r = n! / [r!(n − r)!]; ^nC_r = ^nC_{n−r}; ^nC_x = ^nC_y ⇒ x = y OR x + y = n; Pascal's Rule: ^nC_r + ^nC_{r−1} = ^{n+1}C_r; Ratio Rule: ^nC_r / ^nC_{r−1} = (n − r + 1) / r."
          },
          {
            "type": "text",
            "content": "Circular Permutations: n distinct objects ko circle mein arrange karne ke tarike = (n − 1)! (clockwise ≠ anticlockwise). Agar garland/necklace ho (reflection same) toh = (n − 1)! / 2."
          },
          {
            "type": "text",
            "content": "Beggar's / Stars-and-Bars Method: n identical objects ko r distinct persons mein baantne (ya x₁ + x₂ + ... + x_r = n ke solutions): Non-negative integers (`x_i ≥ 0`): ^{n + r − 1}C_{r − 1}; Positive integers (`x_i ≥ 1`): ^{n − 1}C_{r − 1}."
          },
          {
            "type": "text",
            "content": "Derangement Formula (`D_n` — No object in its own envelope): D_n = n! [1 − 1/1! + 1/2! − 1/3! + ... + (−1)^n / n!]. Direct Values Memorize: D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44."
          },
          {
            "type": "text",
            "content": "Geometry Counting: n-sided polygon mein Diagonals = n(n − 3)/2. n points mein se m collinear hon toh: Straight Lines = ^nC₂ − ^mC₂ + 1; Triangles = ^nC₃ − ^mC₃."
          },
          {
            "type": "text",
            "content": "SHORTCUT: DICTIONARY RANK OF A WORD (30-SECOND METHOD) Steps (Example: Find rank of `MATHS`): (1) Letters ko alphabetical order mein number dein: A(1), H(2), M(3), S(4), T(5). (2) Word M A T H S ke har letter ke right side mein usse chhote numbers count karein: M(3) ke right mein A(1), H(2) (2); A(1) ke right mein 0; T(5) ke right mein H(2), S(4) (2); H(2) ke right mein 0; S(4) ke right mein 0. (3) Right se 0!, 1!, 2!, 3!, 4! se multiply karke add karein aur ant mein + 1 jodein: 2×4! + 0×3! + 2×2! + 0×1! + 0×0! + 1 = 48 + 0 + 4 + 0 + 0 + 1 = 53rd rank!"
          },
          {
            "type": "text",
            "content": "3.2 Binomial Theorem (Positive Integral & Any Index)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Concept",
                "Formula",
                "Shortcut & Exam Condition"
              ],
              [
                "General & Middle Term",
                "T_{r+1} = ^nC_r x^{n−r} a^r in (x + a)^n",
                "n even: 1 middle term T_{(n/2)+1}; n odd: 2 middle terms T_{(n+1)/2}, T_{(n+3)/2}"
              ],
              [
                "Independent Term Shortcut",
                "In (a x^p + b / x^q)^n, independent term x⁰:",
                "Direct `r = np / (p + q)` (agar r non-integer ho toh no independent term)"
              ],
              [
                "Binomial Coefficient Sums",
                "C₀ + C₁ + ... + C_n = 2^nC₀ + C₂ + C₄ + ... = C₁ + C₃ + ... = 2^{n−1}",
                "C₀² + C₁² + ... + C_n² = ^{2n}C_n = (2n)! / (n!)²; Σ r·C_r = n·2^{n−1}"
              ],
              [
                "Numerically Greatest Term",
                "In (1 + x)^n, compute m = [(n + 1)|x|] / (1 + |x|)",
                "If m is integer: T_m = T_{m+1} (both NGT); if m non-integer: T_{⌊m⌋ + 1} is NGT"
              ],
              [
                "Negative / Fractional Index",
                "(1 + x)^n = 1 + nx + [n(n−1)/2!]x² + ... (|x|<1)",
                "(1−x)^{−1} = 1+x+x²+...; (1−x)^{−2} = 1+2x+3x²+...; (1−x)^{−3} = 1+3x+6x²+..."
              ],
              [
                "Multinomial Expansion",
                "Number of terms in (x₁ + x₂ + ... + x_k)^n",
                "Total terms = ^{n + k − 1}C_{k − 1} (e.g., (a+b+c)^n has (n+1)(n+2)/2 terms)"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  MATRICES & DETERMINANTS (UP TO 3 × 3 ORDER) Determinant Identities, Special Matrices, Symmetric/Skew-Symmetric Rules, Adjoint-Inverse & Cramer's Rule",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Determinants: Core Properties & Standard 3×3 Identities"
          },
          {
            "type": "text",
            "content": "Properties of Determinants (`n × n` matrix `A`): (1) |A^T| = |A|; (2) Do rows/columns interchange karne par sign change (−Δ); (3) Do rows/columns identical ya proportional hon toh Δ = 0; (4) Scalar multiplication: `|kA| = k^n |A|`; (5) |AB| = |A||B|; (6) R_i → R_i + k R_j se Δ unchanged rehta hai."
          },
          {
            "type": "text",
            "content": "Standard 3×3 Determinant Identities (Direct Memorize):  • Vandermonde Type 1: |1, 1, 1 ; a, b, c ; a², b², c²| = (a − b)(b − c)(c − a).  • Vandermonde Type 2: |1, 1, 1 ; a, b, c ; a³, b³, c³| = (a − b)(b − c)(c − a)(a + b + c).  • Circulant Determinant: |a, b, c ; b, c, a ; c, a, b| = −(a³ + b³ + c³ − 3abc) = −(1/2)(a+b+c)[(a−b)² + (b−c)² + (c−a)²]."
          },
          {
            "type": "text",
            "content": "Coordinate Geometry via Determinants: Triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃) ka Area = (1/2) |det([x₁,y₁,1 ; x₂,y₂,1 ; x₃,y₃,1])|. Points collinear ⇔ det = 0."
          },
          {
            "type": "text",
            "content": "4.2 Special Matrices, Symmetric/Skew-Symmetric & Adjoint–Inverse Properties"
          },
          {
            "type": "table",
            "rows": [
              [
                "Topic / Matrix Type",
                "Defining Equation",
                "Must-Know Exam Property"
              ],
              [
                "Idempotent / Involutory / Nilpotent",
                "Idempotent: A² = A (|A| = 0 or 1)Involutory: A² = I (|A| = ±1, A⁻¹ = A)",
                "Nilpotent: A^k = O (|A| = 0 always)Orthogonal: A A^T = I (|A| = ±1, A⁻¹ = A^T)"
              ],
              [
                "Symmetric vs. Skew-Symmetric",
                "Symmetric: A^T = A (a_{ij} = a_{ji})Skew-Symmetric: A^T = −A (a_{ij} = −a_{ji})",
                "Skew-symmetric ke diagonal elements = 0; odd order skew-symmetric ka `|A| = 0`; A = (1/2)(A+A^T) + (1/2)(A−A^T)"
              ],
              [
                "Transpose & Inverse Reversal",
                "(A + B)^T = A^T + B^T; (AB)^T = B^T A^T",
                "(AB)⁻¹ = B⁻¹ A⁻¹; (A^T)⁻¹ = (A⁻¹)^T; |A⁻¹| = 1 / |A|"
              ],
              [
                "Adjoint Master Identities (n × n)",
                "A(adj A) = (adj A)A = |A| I_n`|adj A| = |A|^{n − 1}`",
                "adj(adj A) = |A|^{n − 2} A; `|adj(adj A)| = |A|^{(n−1)²}`adj(kA) = k^{n−1} adj(A); adj(AB) = (adj B)(adj A)"
              ],
              [
                "2×2 Inverse 2-Second Trick",
                "For A = [[a, b], [c, d]] (ad − bc ≠ 0)",
                "A⁻¹ = [1 / (ad − bc)] × [[d, −b], [−c, a]] (swap diag, negate off-diag)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "4.3 Solving Linear Systems (`AX = B`) & Consistency Flowchart"
          },
          {
            "type": "text",
            "content": "Cramer's Rule & Matrix Inversion: X = A⁻¹ B = (adj A · B) / |A| aur x = Δ₁/Δ, y = Δ₂/Δ, z = Δ₃/Δ (jahan Δ = |A|)."
          },
          {
            "type": "text",
            "content": "Consistency Decision Rules: (1) `Δ ≠ 0` ⇒ System Consistent with Unique Solution. (2) `Δ = 0` and `(adj A)B ≠ O` (at least one Δ_i ≠ 0) ⇒ System Inconsistent (No Solution). (3) `Δ = 0` and `(adj A)B = O` (all Δ_i = 0) ⇒ Consistent with Infinitely Many Solutions (unless planes are parallel inconsistent). (4) Homogeneous (`AX = O`): Δ ≠ 0 ⇒ Trivial solution (x=y=z=0); Δ = 0 ⇒ Non-trivial (infinitely many) solutions."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Algebra Sub-Unit",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Theory of Equations",
        "α+β = −b/a, αβ = c/a; |α−β| = √D/|a|; Vertex (−b/2a, −D/4a)",
        "1 common root: (c₁a₂−c₂a₁)² = (b₁c₂−b₂c₁)(a₁b₂−a₂b₁)"
      ],
      [
        "Logarithms & Ratio",
        "log_{a^q}(b^p) = (p/q)log_a b; Digits in a^n = ⌊n log₁₀ a⌋ + 1",
        "Componendo-Dividendo: a/b = c/d ⇒ (a+b)/(a−b) = (c+d)/(c−d)"
      ],
      [
        "AP, GP, HP & Special",
        "S_∞(GP) = a/(1−r); GM² = AM × HM; Σn³ = [n(n+1)/2]²",
        "T_p=q, T_q=p ⇒ T_{p+q}=0; S_n/S'_n se T_m/T'_m ke liye n → 2m−1"
      ],
      [
        "Exp & Log Series",
        "e^x = Σ x^n/n!; Σ n²/n! = 2e; Σ n³/n! = 5e",
        "ln(1+x) = x − x²/2 + x³/3 − ...; ln 2 = 1 − 1/2 + 1/3 − ..."
      ],
      [
        "P&C & Derangements",
        "Circular: (n−1)! vs (n−1)!/2; Non-neg sol: ^{n+r−1}C_{r−1}",
        "Derangements: D₂=1, D₃=2, D₄=9, D₅=44; Diagonals = n(n−3)/2"
      ],
      [
        "Binomial Theorem",
        "T_{r+1} = ^nC_r x^{n−r} a^r; Σ C_r = 2^n; Σ C_r² = ^{2n}C_n",
        "Independent term in (ax^p + b/x^q)^n: r = np / (p + q)"
      ],
      [
        "Determinants & Mat.",
        "|kA| = k^n |A|; |adj A| = |A|^{n−1}; |adj(adj A)| = |A|^{(n−1)²}",
        "Odd-order skew-symmetric |A| = 0; (AB)⁻¹ = B⁻¹A⁻¹"
      ]
    ],
    "traps": [
      {
        "area": "1. |kA| vs. |adj A| Powers",
        "mistake": "3×3 matrix ke liye |2A| = 2|A| ya |adj A| = |A|³ likh dena.",
        "rule": "n×n matrix par `|kA| = k^n |A|` (2³ = 8|A|) aur `|adj A| = |A|^{n−1}` (|A|²)."
      },
      {
        "area": "2. Matrix Inverse / Transpose Order",
        "mistake": "(AB)⁻¹ = A⁻¹ B⁻¹ ya (AB)^T = A^T B^T laga dena.",
        "rule": "Hamesha Reversal Law lagta hai: `(AB)⁻¹ = B⁻¹ A⁻¹` aur `(AB)^T = B^T A^T`."
      },
      {
        "area": "3. ln(1+x) vs. ln(1−x) Signs",
        "mistake": "ln(1−x) mein alternating signs (+ − + −) laga dena.",
        "rule": "ln(1+x) mein alternate signs; `ln(1−x)` mein SAARE terms negative hote hain!"
      },
      {
        "area": "4. S_n / S'_n to T_m / T'_m Replacement",
        "mistake": "n ki jagah 2m + 1 ya m hi put kar dena.",
        "rule": "Sum ratio se m-th term ratio ke liye hamesha `n → 2m − 1` put karein."
      },
      {
        "area": "5. Odd-Order Skew-Symmetric Det",
        "mistake": "Skew-symmetric matrix ka determinant non-zero maan lena.",
        "rule": "Har odd order (`3×3, 5×5`) skew-symmetric matrix ka determinant hamesha `0` hota hai."
      },
      {
        "area": "6. Circular Permutation Garland Trap",
        "mistake": "Mala/necklace/garland mein bhi (n−1)! formula laga dena.",
        "rule": "Clockwise = Anticlockwise (garland/beads) mein `(n−1)! / 2` lagta hai."
      },
      {
        "area": "7. Stars-and-Bars Positive vs Non-Neg",
        "mistake": "x + y + z = 10 ke positive solutions mein ^{12}C₂ laga dena.",
        "rule": "Non-negative (≥ 0): ^{n+r−1}C_{r−1}; Positive (`≥ 1`): `^{n−1}C_{r−1}` (^9C₂)."
      },
      {
        "area": "8. Log Base-Change & Domain",
        "mistake": "log_a(x²) ko 2 log_a x bina x > 0 check kiye likhna.",
        "rule": "Log sirf positive real numbers ke liye defined hai; log_{a^q}(b^p) = (p/q)log_a b."
      },
      {
        "area": "9. Infinite GP Convergence Condition",
        "mistake": "|r| > 1 hone par bhi S_∞ = a / (1 − r) laga dena.",
        "rule": "S_∞ = a / (1 − r) sirf tabhi valid hai jab `|r| < 1` (`−1 < r < 1`) ho."
      },
      {
        "area": "10. Quadratic Max/Min Value Sign",
        "mistake": "a < 0 hone par −D/4a ko minimum value tick kar dena.",
        "rule": "a > 0 ⇒ Minimum = −D/4a; `a < 0` ⇒ Maximum `= −D/4a`."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 4,
    "id": "tgt-math-unit-4",
    "title": "PROBABILITY",
    "sections": [
      {
        "title": "SECTION 01  |  SAMPLE SPACE, EVENTS & CLASSICAL / AXIOMATIC PROBABILITY Algebra of Events, De Morgan's Laws, Odds in Favour/Against, 2-Dice Triangle, Cards & Leap-Year Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Foundations, Set-Probability Dictionary & De Morgan's Laws"
          },
          {
            "type": "text",
            "content": "Basic Definitions: Random Experiment: Aisa experiment jiske sabhi possible outcomes pehle se maloom hon, par exact outcome predict na kiya ja sake. Sample Space (`S`): Sabhi possible outcomes ka set. Event (`E`): Sample space ka koi bhi subset (E ⊆ S). Impossible Event (`∅`): P(∅) = 0. Sure / Certain Event (`S`): P(S) = 1."
          },
          {
            "type": "text",
            "content": "Algebra of Events (Set-Probability Dictionary):  • A ∪ B ⇒ Event A OR B (at least one of A, B).  • A ∩ B ⇒ Both A AND B occur simultaneously.  • A' (or Ā) ⇒ Complement of A (not A), P(A') = 1 − P(A).  • A − B = A ∩ B' ⇒ Only A occurs (and B does not).  • A Δ B = (A − B) ∪ (B − A) ⇒ Exactly one of A or B occurs.  • Mutually Exclusive (Disjoint): A ∩ B = ∅ (ek saath ghatit nahi ho sakte).  • Exhaustive Events: A₁ ∪ A₂ ∪ ... ∪ A_n = S (unke union se poora sample space banta hai)."
          },
          {
            "type": "text",
            "content": "De Morgan's Laws: (1) (A ∪ B)' = A' ∩ B' (neither A nor B); (2) (A ∩ B)' = A' ∪ B' (not both A and B)."
          },
          {
            "type": "text",
            "content": "Classical, Axiomatic & Odds Definitions: Classical (Laplace): P(E) = n(E) / n(S) (jab outcomes equally likely hon). Axiomatic: 0 ≤ P(E) ≤ 1, P(S) = 1, aur disjoint events ke liye P(A ∪ B) = P(A) + P(B). Odds in Favour of `E`: m : n ⇒ P(E) = m / (m + n) aur P(E') = n / (m + n). Odds Against `E`: n : m ⇒ P(E) = m / (m + n) (dhyan dein: numerator hamesha favourable outcomes m hota hai!)."
          },
          {
            "type": "text",
            "content": "1.2 Standard Sample-Space Reference Tables & 5-Second Shortcuts"
          },
          {
            "type": "table",
            "rows": [
              [
                "Experiment",
                "Sample Space `n(S)`",
                "Master Structure & 5-Second Exam Shortcut"
              ],
              [
                "Coins (n tosses)",
                "n(S) = 2^n",
                "Pascal's Triangle Trick: n tosses mein exact r Heads aane ki probability = ^nC_r / 2^n. (e.g., 4 coins mein 2 Heads = ^4C₂ / 16 = 6/16 = 3/8)."
              ],
              [
                "Dice (n throws)",
                "n(S) = 6^n(2 dice: 36, 3 dice: 216)",
                "2-Dice Sum Triangle Trick (Sums 2 to 12):Sums: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12Ways: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 (Max 6 ways for sum 7!)."
              ],
              [
                "Playing Cards (52)",
                "Total 52: 26 Red (13 Heart ♥, 13 Diamond ♦) + 26 Black (13 Spade ♠, 13 Club ♣)",
                "Face Cards = `12` (4 Kings + 4 Queens + 4 Jacks).Honour Cards = `16` (12 Face cards + 4 Aces). Number cards (2–10) = 36."
              ],
              [
                "Leap vs. Non-Leap Year",
                "Non-Leap: 365 = 52×7 + 1 dayLeap Year: 366 = 52×7 + 2 days",
                "53 Sundays/Mondays in Non-Leap Year: P = 1/7.53 Sundays/Mondays in Leap Year: P = 2/7 (2 consecutive days ke 7 pairs mein se 2 mein Sunday aata hai)."
              ]
            ]
          },
          {
            "type": "text",
            "content": "COMPLEMENTARY ('AT LEAST ONE') SHORTCUT & 1-LINE EXAMPLES Golden Rule: Jab bhi question mein 'at least one' (kam se kam ek) dikhe, toh direct cases ginne ke bajay hamesha P(at least one) = 1 − P(none) lagayein! Example 1 (2-Dice Sum): Do dice uchhalne par sum ≥ 10 aane ki probability? → Triangle Shortcut: Sum 10 (3 ways) + Sum 11 (2 ways) + Sum 12 (1 way) = 6 ways ⇒ P = 6 / 36 = 1 / 6. Example 2 (Cards): 52 cards ke pack se 1 card nikaalne par 'ya toh King ya Red card' (King OR Red) hone ki probability? → Shortcut: 26 Red cards (jisme 2 Red Kings already shamil hain) + 2 Black Kings = 28 cards ⇒ P = 28 / 52 = 7 / 13."
          }
        ]
      },
      {
        "title": "SECTION 02  |  ADDITION THEOREM OF PROBABILITY & INEQUALITIES Union of 2 & 3 Events, Exact-One / At-Least-Two Venn Identities & Probability Bounds",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Addition Theorem & Exact-Count Venn Diagram Identities"
          },
          {
            "type": "table",
            "rows": [
              [
                "Event Description",
                "Exact Formula",
                "Venn Diagram Intuition / Exam Note"
              ],
              [
                "Addition Theorem (2 Events)",
                "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
                "If A, B mutually exclusive (A ∩ B = ∅), P(A ∪ B) = P(A) + P(B)"
              ],
              [
                "Addition Theorem (3 Events)",
                "P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C)",
                "Alternate signs: + singles, − pairs, + triple intersection"
              ],
              [
                "Only A (A − B)",
                "P(A ∩ B') = P(A) − P(A ∩ B)",
                "Venn diagram mein A ka woh hissa jo B se bahar hai"
              ],
              [
                "Exactly One of A, B (A Δ B)",
                "P(A) + P(B) − 2P(A ∩ B) = P(A ∪ B) − P(A ∩ B)",
                "Intersection ko do baar subtract karte hain (2P(A ∩ B))"
              ],
              [
                "Neither A Nor B",
                "P(A' ∩ B') = 1 − P(A ∪ B)",
                "De Morgan's Law se direct complement nikaalein"
              ],
              [
                "At Least Two of A, B, C",
                "P(A∩B) + P(B∩C) + P(C∩A) − 2P(A∩B∩C)",
                "Triple region 3 baar count hota hai, isliye −2 karte hain"
              ],
              [
                "Exactly Two of A, B, C",
                "P(A∩B) + P(B∩C) + P(C∩A) − 3P(A∩B∩C)",
                "Triple region ko poori tarah hatane ke liye −3 karte hain"
              ],
              [
                "Exactly One of A, B, C",
                "ΣP(A) − 2ΣP(A ∩ B) + 3P(A ∩ B ∩ C)",
                "High-yield UP TGT identity — direct formula yaad rakhein"
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.2 Probability Bounds & Boole's / Bonferroni Inequalities"
          },
          {
            "type": "text",
            "content": "Intersection Bounds (Bonferroni / Fréchet Bounds): Kisi bhi do events A aur B ke liye: max(0, P(A) + P(B) − 1) ≤ P(A ∩ B) ≤ min(P(A), P(B)). Example: Agar P(A) = 0.7 aur P(B) = 0.8 ho, toh P(A ∩ B) ka minimum maan 0.7 + 0.8 − 1 = 0.5 aur maximum maan min(0.7, 0.8) = 0.7 hoga."
          },
          {
            "type": "text",
            "content": "Boole's Inequality (Sub-additivity): Kisi bhi finite ya countable events A₁, A₂, ..., A_n ke liye: P(A₁ ∪ A₂ ∪ ... ∪ A_n) ≤ P(A₁) + P(A₂) + ... + P(A_n) (equality tabhi hold karti hai jab events pairwise mutually exclusive hon)."
          }
        ]
      },
      {
        "title": "SECTION 03  |  CONDITIONAL PROBABILITY, MULTIPLICATION THEOREM & INDEPENDENCE Reduced Sample Space Trick, With/Without Replacement, Complementary Independence & Mutual Exclusivity Trap",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Conditional Probability & Multiplication Theorem"
          },
          {
            "type": "table",
            "rows": [
              [
                "Conditional Probability Formula: Event B already occur hone ke baad A ke occur hone ki probability: P(A",
                "B) = P(A ∩ B) / P(B) = n(A ∩ B) / n(B) (provided P(B) > 0). Properties: 0 ≤ P(A",
                "B) ≤ 1; P(A'",
                "B) = 1 − P(A",
                "B); P((A ∪ B)",
                "C) = P(A",
                "C) + P(B",
                "C) − P((A ∩ B)",
                "C)."
              ]
            ]
          },
          {
            "type": "text",
            "content": "Reduced Sample Space Shortcut: Full ratio formula P(A ∩ B)/P(B) lagane ke bajay, given condition B ko hi naya sample space (n(B)) maankar usmein A ke favourable outcomes (n(A ∩ B)) seedhe gin lein! Example: Do dice fenkne par sum 8 aaya (B = {(2,6),(3,5),(4,4),(5,3),(6,2)}, n(B)=5), toh dono dice par even numbers ((2,6),(4,4),(6,2), 3 cases) hone ki probability seedhe 3/5 hogi."
          },
          {
            "type": "table",
            "rows": [
              [
                "Multiplication Theorem (Chain Rule): P(A ∩ B) = P(A) · P(B",
                "A) = P(B) · P(A",
                "B). Teen events ke liye: P(A ∩ B ∩ C) = P(A) · P(B",
                "A) · P(C",
                "A ∩ B)."
              ]
            ]
          },
          {
            "type": "text",
            "content": "With Replacement vs. Without Replacement Shortcut: Ek bag mein R Red aur B Black balls (Total = N) hain. 2 balls nikaalne par dono Red hone ki probability: With Replacement: (R / N) × (R / N) = (R / N)² (independent draws); Without Replacement: (R / N) × [(R − 1) / (N − 1)] = ^R C₂ / ^N C₂ (dependent draws)."
          },
          {
            "type": "text",
            "content": "3.2 Independent Events & Mutually Exclusive Comparison"
          },
          {
            "type": "table",
            "rows": [
              [
                "Independent Events Condition: Do events A aur B independent hote hain iff `P(A ∩ B) = P(A) · P(B)` (equivalently P(A",
                "B) = P(A) aur P(B",
                "A) = P(B)). Complementary Independence Theorem: Agar A aur B independent hain, toh (A, B'), (A', B), aur (A', B') bhi independent hote hain ⇒ `P(A ∪ B) = 1 − P(A')P(B')`."
              ]
            ]
          },
          {
            "type": "text",
            "content": "Pairwise vs. Mutual Independence (3 Events `A, B, C`): Pairwise independence ke liye P(A∩B)=P(A)P(B), P(B∩C)=P(B)P(C), P(C∩A)=P(C)P(A) kaafi hai, par Mutual Independence ke liye in teeno ke saath `P(A ∩ B ∩ C) = P(A)P(B)P(C)` bhi hold karna zaroori hai! (Pairwise independent events ka mutually independent hona zaroori nahi hai)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Comparison Point",
                "Mutually Exclusive",
                "Independent"
              ],
              [
                "Mathematical Definition",
                "P(A ∩ B) = 0 (A ∩ B = ∅)",
                "P(A ∩ B) = P(A) · P(B)"
              ],
              [
                "Conceptual Meaning",
                "Ek ka hona doosre ko rokta hai (Set property)",
                "Ek ka hona doosre ki probability ko affect nahi karta"
              ],
              [
                "Union Formula P(A ∪ B)",
                "P(A) + P(B)",
                "P(A) + P(B) − P(A)P(B) = 1 − P(A')P(B')"
              ],
              [
                "UP TGT Golden Theorem",
                "Agar P(A) > 0 aur P(B) > 0 hain, toh A aur B kabhi bhi ek saath Mutually Exclusive aur Independent NAHI ho sakte!",
                "Kyunki P(A∩B) = 0 aur P(A)P(B) > 0 barabar nahi ho sakte."
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  APPLICATIONS: TOTAL PROBABILITY, BAYES' THEOREM & BINOMIAL TRIALS Total Probability, Bayes' Tree-Branch Ratio Shortcut, Binomial Distribution, Alternating Turns & Geometry Prob.",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Law of Total Probability & Bayes' Theorem (Inverse Probability)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Law of Total Probability: Agar E₁, E₂, ..., E_n sample space S ka mutually exclusive aur exhaustive partition banate hain, toh kisi bhi event A ke liye: `P(A) = Σ_{i=1}^n P(E_i) · P(A",
                "E_i)`."
              ],
              [
                "Bayes' Theorem (Posterior / Inverse Probability): Event A ghatit ho chuka hai; uske cause E_k se aane ki probability: `P(E_k",
                "A) = [P(E_k) · P(A",
                "E_k)] / Σ_{i=1}^n [P(E_i) · P(A",
                "E_i)]`."
              ],
              [
                "BAYES' THEOREM 20-SECOND TREE-BRANCH WEIGHT SHORTCUT Method: Har branch ka weight w_i = P(E_i) × P(A",
                "E_i) likhein (common denominators cancel kar dein!), phir P(E_k",
                "A) = w_k / (w₁ + w₂ + ... + w_n). Worked Example: Bag I mein 3 Red, 4 Black balls hain; Bag II mein 5 Red, 2 Black balls hain. Ek bag randomly chuna gaya aur 1 ball nikali gayi jo Red nikli. Yah ball Bag II se aane ki probability kya hai? 20-Second Shortcut: P(Bag I) = 1/2, P(Bag II) = 1/2. Weights: w₁ = (1/2) × (3/7) = 3/14; w₂ = (1/2) × (5/7) = 5/14. Denominator 14 cancel karein (w₁ : w₂ = 3 : 5) ⇒ P(Bag II",
                "Red) = 5 / (3 + 5) = 5 / 8!"
              ]
            ]
          },
          {
            "type": "text",
            "content": "4.2 Bernoulli Trials, Binomial Distribution & Classical UP TGT Applications"
          },
          {
            "type": "text",
            "content": "Bernoulli Trials & Binomial Distribution: n independent trials (har trial mein sirf 2 outcomes: Success p aur Failure q = 1 − p) mein exact r successes ki probability: `P(X = r) = ^nC_r p^r q^{n−r}` (r = 0, 1, ..., n). Parameters: Mean (μ) = np, Variance (σ²) = npq, Standard Deviation (σ) = √(npq). Golden Rule: Binomial distribution mein hamesha `Mean > Variance` hota hai (kyunki 0 < q < 1)."
          },
          {
            "type": "text",
            "content": "Problem-Solving / Target-Hitting Shortcut: Agar A, B, C kisi problem ko independently probabilities p₁, p₂, p₃ se solve karte hain: (i) Problem solve ho jaane ki probability = 1 − (1 − p₁)(1 − p₂)(1 − p₃); (ii) Exactly one se solve hone ki probability = p₁q₂q₃ + q₁p₂q₃ + q₁q₂p₃."
          },
          {
            "type": "text",
            "content": "Alternating Turns (Infinite GP Winning Probability): A aur B baari-baari (A pehle shuru karta hai) ek die/coin fenkte hain. A ke jeetne ki single-turn probability p_A (q_A = 1 − p_A) aur B ki p_B (q_B = 1 − p_B) ho, toh `P(A wins) = p_A / (1 − q_A q_B)` aur P(B wins) = 1 − P(A wins) = (q_A p_B) / (1 − q_A q_B)."
          },
          {
            "type": "text",
            "content": "Algebra & Geometry Probability Tricks: (i) Quadratic x² + bx + c = 0 ke real roots hone ki condition: b² ≥ 4c. (ii) Regular hexagon ke 6 vertices mein se 3 vertices chunne par equilateral triangle banne ki probability = 2 / ^6C₃ = 2 / 20 = 1 / 10."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Probability Topic",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Classical & Odds",
        "P(E) = n(E)/n(S); Odds in favour m:n or against n:m ⇒ P(E) = m/(m+n)",
        "53 Sundays: Non-leap = 1/7, Leap = 2/7; Face cards = 12, Honour = 16"
      ],
      [
        "2-Dice & Coins",
        "n coins: P(r H) = ^nC_r / 2^n; 2 dice sum 2..12 ways:",
        "Symmetry: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 out of 36 (Sum 7 max = 6/36)"
      ],
      [
        "Addition Theorem",
        "P(A∪B) = P(A)+P(B)−P(A∩B); P(only A) = P(A)−P(A∩B)",
        "P(exactly 1 of A,B) = P(A)+P(B)−2P(A∩B); P(A'∩B') = 1−P(A∪B)"
      ],
      [
        "3-Event Union & Exact",
        "P(A∪B∪C) = ΣP(A) − ΣP(A∩B) + P(A∩B∩C)",
        "Exactly 2: ΣP(A∩B) − 3P(A∩B∩C); At least 2: ΣP(A∩B) − 2P(A∩B∩C)"
      ],
      [
        "Conditional & Indep.",
        "P(A|B) = P(A∩B)/P(B); Indep: P(A∩B) = P(A)P(B)",
        "If A, B indep ⇒ P(A∪B) = 1 − P(A')P(B'); Reduced sample space trick"
      ],
      [
        "Total Prob & Bayes'",
        "P(A) = Σ P(E_i)P(A|E_i); P(E_k|A) = w_k / Σ w_i",
        "Tree-branch weights w_i = P(E_i)P(A|E_i) likhkar ratio nikaalein"
      ],
      [
        "Binomial & Alt. Turns",
        "P(X=r) = ^nC_r p^r q^{n−r}; Mean = np, Var = npq",
        "Binomial: Mean > Variance always; Alt. turns: P(A wins) = p_A / (1 − q_A q_B)"
      ]
    ],
    "traps": [
      {
        "area": "1. Mutually Exclusive vs. Independent",
        "mistake": "Disjoint (A ∩ B = ∅) events ko independent maan lena.",
        "rule": "Positive probabilities wale two events kabhi bhi ek saath Mutually Exclusive aur Independent nahi ho sakte!"
      },
      {
        "area": "2. Odds Against vs. Odds in Favour",
        "mistake": "Odds against 3 : 5 hone par P(E) = 3/8 tick kar dena.",
        "rule": "Odds against n : m mein pehla number failures (n) hota hai ⇒ `P(E) = m / (m + n) = 5/8`."
      },
      {
        "area": "3. Leap Year 53 Sundays Trap",
        "mistake": "Leap year mein 366/7 dekhkar 1/7 ya 53/366 laga dena.",
        "rule": "Leap year mein 2 extra days hote hain (7 pairs mein 2 favorable) ⇒ `2/7`; Non-leap year `1/7`."
      },
      {
        "area": "4. With vs. Without Replacement",
        "mistake": "Without replacement mein bhi (R/N)² laga dena.",
        "rule": "Without replacement mein 2nd draw par total aur favorable dono 1 kam hote hain: (R/N) × (R−1)/(N−1)."
      },
      {
        "area": "5. Pairwise vs. Mutual Independence",
        "mistake": "3 events ke pairwise independent hone par P(A∩B∩C) = P(A)P(B)P(C) maan lena.",
        "rule": "Pairwise independence se mutual independence guarantee nahi hoti (Bernstein's counterexample)."
      },
      {
        "area": "6. Face Cards vs. Honour Cards",
        "mistake": "Ace (Ikka) ko Face card mein gin lena (16 face cards).",
        "rule": "Face cards = `12` (K, Q, J); Ace milakar `16` Honour cards bante hain."
      },
      {
        "area": "7. Exactly One of A, B Formula",
        "mistake": "P(A) + P(B) − P(A ∩ B) ko 'exactly one' samajh lena.",
        "rule": "P(A) + P(B) − P(A ∩ B) union (at least one) hai; Exactly one `= P(A) + P(B) − 2P(A ∩ B)`."
      },
      {
        "area": "8. Binomial Mean vs. Variance",
        "mistake": "Question mein Mean = 4 aur Variance = 5 diya hone par binomial valid maan lena.",
        "rule": "Binomial mein npq < np (q < 1), isliye `Mean > Variance` hamesha satya hai (Var ≥ Mean impossible)."
      },
      {
        "area": "9. Conditional Probability Denominator",
        "mistake": "P(A",
        "rule": "B) mein P(A) se divide kar dena."
      },
      {
        "area": "10. Alternating Turns Formula",
        "mistake": "A aur B ki alag-alag winning probabilities hone par p / (1 − q²) laga dena.",
        "rule": "General formula `P(A wins) = p_A / (1 − q_A q_B)` lagayein (p_A = p_B hone par hi 1/(1+q) banta hai)."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 5,
    "id": "tgt-math-unit-5",
    "title": "SET THEORY & GROUP THEORY",
    "sections": [
      {
        "title": "SECTION 01  |  SET THEORY: SET ALGEBRA, EQUIVALENCE RELATIONS, PEANO & INDUCTION Power Set Cardinality, De Morgan & Symmetric Difference, Equivalence Partitions, Peano's 5 Axioms & Induction",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Laws of Set Algebra & Cardinality Formulas"
          },
          {
            "type": "text",
            "content": "Subsets & Power Set: Agar n(A) = m, toh Total Subsets = 2^m, Proper Subsets = 2^m − 1 (A khud chhodkar), aur Non-empty Proper Subsets = 2^m − 2 (∅ aur A chhodkar). Power Set `P(A)` sabhi subsets ka set hai: n[P(A)] = 2^m, aur n[P(P(A))] = 2^{2^m}."
          },
          {
            "type": "text",
            "content": "Cartesian Product: A × B = {(a, b) : a ∈ A, b ∈ B}. n(A × B) = n(A) · n(B). Generally A × B ≠ B × A (unless A = B or one is ∅). Agar A aur B mein k common elements hain, toh (A × B) aur (B × A) mein `k²` common elements honge!"
          },
          {
            "type": "table",
            "rows": [
              [
                "Law / Operation",
                "Primary Identity",
                "Dual / Secondary Identity"
              ],
              [
                "Idempotent & Identity Laws",
                "A ∪ A = A, A ∩ A = A",
                "A ∪ ∅ = A, A ∩ U = A, A ∪ U = U, A ∩ ∅ = ∅"
              ],
              [
                "Distributive Laws",
                "A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)",
                "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"
              ],
              [
                "De Morgan's Laws",
                "(A ∪ B)' = A' ∩ B'",
                "(A ∩ B)' = A' ∪ B'",
                "A − (B ∪ C) = (A − B) ∩ (A − C)"
              ],
              [
                "Difference & Symmetric Diff.",
                "A − B = A ∩ B' = A − (A ∩ B)",
                "A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)"
              ],
              [
                "Cardinality Identities",
                "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
                "n(A Δ B) = n(A) + n(B) − 2n(A ∩ B)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.2 Relations, Equivalence Relations & Counting Shortcuts"
          },
          {
            "type": "text",
            "content": "Types of Relations on Set `A` (`n(A) = n`): Total relations from A to B (n(A)=m, n(B)=n) = 2^{mn}.  • Reflexive: (a, a) ∈ R ∀ a ∈ A (Diagonal ke sabhi n pairs must be present). Count = 2^{n² − n}.  • Irreflexive: (a, a) ∉ R ∀ a ∈ A. Count = 2^{n² − n}.  • Symmetric: (a, b) ∈ R ⇒ (b, a) ∈ R. Count = 2^{n(n + 1)/2}.  • Anti-Symmetric: (a, b) ∈ R and (b, a) ∈ R ⇒ a = b. Count = 2^n · 3^{n(n − 1)/2}.  • Transitive: (a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R."
          },
          {
            "type": "text",
            "content": "Equivalence Relation & Partitions: Jo relation Reflexive + Symmetric + Transitive (RST) teeno ho, use Equivalence Relation kehte hain (e.g., Congruence modulo n, Parallel lines, Similarity of triangles). Fundamental Theorem: Har Equivalence Relation set A ko mutually disjoint Equivalence Classes (Partitions) mein baant-ta hai, aur n elements wale set par total Equivalence Relations ki sankhya Bell Number `B_n` hoti hai (B₁=1, B₂=2, B₃=5, B₄=15, B₅=52)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Partial Order Relation (POSET): Reflexive + Anti-Symmetric + Transitive (RAT) (e.g., divisibility a",
                "b on ℕ, subset ⊆ on P(A))."
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.3 Peano's Postulates & Principle of Mathematical Induction (PMI)"
          },
          {
            "type": "text",
            "content": "Peano's 5 Axioms (Natural Numbers `ℕ` ka Axiomatic Nirman):  1. 1 ∈ ℕ (Zero/One is a natural number).  2. Har n ∈ ℕ ka ek unique successor S(n) = n + 1 ∈ ℕ hota hai.  3. 1 kisi bhi natural number ka successor nahi hai (S(n) ≠ 1 ∀ n ∈ ℕ).  4. Successor function injective (one-one) hai: S(m) = S(n) ⇒ m = n.  5. Induction Axiom: Yadi K ⊆ ℕ mein 1 ∈ K ho aur n ∈ K ⇒ S(n) ∈ K ho, toh K = ℕ."
          },
          {
            "type": "text",
            "content": "Principle of Mathematical Induction (PMI): Kisi statement P(n) ko ∀ n ≥ n₀ prove karne ke 3 steps: (1) Base Step: Verify P(n₀) is true; (2) Inductive Hypothesis: Assume P(k) is true for arbitrary k ≥ n₀; (3) Inductive Step: Prove P(k + 1) is true using P(k). Strong Induction mein P(n₀), P(n₀+1), ..., P(k) sabko true maankar P(k+1) prove karte hain (Well-Ordering Principle ke equivalent)."
          }
        ]
      },
      {
        "title": "SECTION 02  |  MAPPINGS (FUNCTIONS): TYPES, COMPOSITION & INVERSE One-One, Onto, Bijective Counting Formulas, Composition Properties & Inverse Extraction Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Classification of Mappings & Counting Formula Table (`n(A) = m, n(B) = n`)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Mapping Type",
                "Exact Counting Formula",
                "Condition & Exam Shortcut"
              ],
              [
                "Total Functions (A → B)",
                "n^m",
                "Har m element ke paas n choices hain (n × n × ... m times)"
              ],
              [
                "One-One (Injective) Functions",
                "^nP_m = n! / (n − m)! (if n ≥ m)0 (if n < m)",
                "Distinct inputs ⇒ Distinct outputs (f(x₁)=f(x₂) ⇒ x₁=x₂); Horizontal Line Test"
              ],
              [
                "Many-One Functions",
                "n^m − ^nP_m (if n ≥ m); n^m (if n < m)",
                "Total functions minus One-One functions"
              ],
              [
                "Onto (Surjective) Functions",
                "Σ_{r=0}^n (−1)^r ^nC_r (n − r)^m (if m ≥ n)0 (if m < n)",
                "Range = Codomain; For n = 2: 2^m − 2; For n = 3: 3^m − 3·2^m + 3"
              ],
              [
                "Into Functions",
                "n^m − Onto Functions",
                "Range is a proper subset of Codomain (Range ⊂ Codomain)"
              ],
              [
                "Bijective (1-1 & Onto) Functions",
                "n! (ONLY when m = n)0 (if m ≠ n)",
                "Invertible mapping hone ke liye domain aur codomain ki cardinality equal honi chahiye"
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.2 Composition of Mappings (`g ∘ f`) & Inverse (`f⁻¹`) Properties"
          },
          {
            "type": "text",
            "content": "Composition (`g ∘ f : A → C`): Agar f : A → B aur g : B → C, toh (g ∘ f)(x) = g(f(x)) (defined iff Range(f) ⊆ Domain(g)). Key Properties: (1) Generally non-commutative (g ∘ f ≠ f ∘ g); (2) Associative always: h ∘ (g ∘ f) = (h ∘ g) ∘ f; (3) f, g injective ⇒ g ∘ f injective; f, g surjective ⇒ g ∘ f surjective; (4) Agar g ∘ f injective hai, toh f must be injective (inner function); agar g ∘ f surjective hai, toh g must be surjective (outer function)."
          },
          {
            "type": "text",
            "content": "Inverse Mapping (`f⁻¹ : B → A`): Function f : A → B invertible hota hai iff `f` is Bijective (1-1 and Onto). Properties: (1) Inverse is unique; (2) (f⁻¹)⁻¹ = f; (3) f⁻¹ ∘ f = I_A aur f ∘ f⁻¹ = I_B; (4) Reversal Law: (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹; (5) f aur f⁻¹ ke graphs line `y = x` ke about symmetric hote hain."
          },
          {
            "type": "text",
            "content": "SHORTCUT: BILINEAR FUNCTION INVERSE IN 3 SECONDS Formula: Agar f(x) = (ax + b) / (cx + d) (ad − bc ≠ 0), toh f⁻¹(x) nikaalne ke liye `a` aur `d` ko swap karke sign change karein: `f⁻¹(x) = (−dx + b) / (cx − a)` (bilkul 2×2 matrix adjoint ki tarah!). Example: f(x) = (3x + 5) / (2x − 7) ⇒ a = 3, d = −7 ko swap + sign change karein: f⁻¹(x) = (7x + 5) / (2x − 3)!"
          }
        ]
      },
      {
        "title": "SECTION 03  |  GROUP THEORY: GROUPS, SUBGROUPS & ORDER OF AN ELEMENT Group Axioms (G1–G4), Abelian Groups, Subgroup Tests, Subgroup Generated by Subset & Element Order Rules",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Algebraic Structures & Group Axioms (`(G, *)`)"
          },
          {
            "type": "text",
            "content": "Hierarchy of Algebraic Structures:  • Groupoid (Quasi-group): Closure (a * b ∈ G ∀ a, b ∈ G).  • Semigroup: Closure + Associativity ((a * b) * c = a * (b * c)).  • Monoid: Closure + Associativity + Identity (∃ e ∈ G : a * e = e * a = a).  • Group: Closure + Associativity + Identity + Inverse (∀ a ∈ G, ∃ a⁻¹ ∈ G : a * a⁻¹ = a⁻¹ * a = e).  • Abelian (Commutative) Group: Group + Commutativity (a * b = b * a ∀ a, b ∈ G)."
          },
          {
            "type": "text",
            "content": "Elementary Group Properties: (1) Identity e unique hota hai; (2) Har element ka inverse a⁻¹ unique hota hai; (3) (a⁻¹)⁻¹ = a; (4) Reversal Law (Shoes-Socks Law): (a * b)⁻¹ = b⁻¹ * a⁻¹; (5) Left & Right Cancellation Laws hold (ab = ac ⇒ b = c and ba = ca ⇒ b = c); (6) Equation ax = b ka unique solution x = a⁻¹b hota hai."
          },
          {
            "type": "text",
            "content": "Abelian Group Characterization Theorems (UP TGT Favorites): Ek Group G Abelian hota hai iff: (i) (ab)² = a²b² ∀ a, b ∈ G; (ii) (ab)⁻¹ = a⁻¹b⁻¹ ∀ a, b ∈ G; (iii) Har element apna hi inverse ho (a² = e ∀ a ∈ G, e.g., Klein 4-Group V₄); (iv) Prime order p ya p² order ke sabhi groups hamesha Abelian hote hain (O(G) = 2, 3, 4, 5 ⇒ always Abelian; smallest non-abelian group is `S₃` of order `6`!)."
          },
          {
            "type": "text",
            "content": "3.2 Subgroups, Subgroup Generated by a Subset & Order of an Element"
          },
          {
            "type": "text",
            "content": "Subgroup Tests (`∅ ≠ H ⊆ G`): Two-Step Test: a, b ∈ H ⇒ ab ∈ H aur a ∈ H ⇒ a⁻¹ ∈ H. One-Step Test (Most Important): H ≤ G iff `a, b ∈ H ⇒ a * b⁻¹ ∈ H`. Finite Subset Test: Agar H finite non-empty subset hai, toh sirf Closure (`a, b ∈ H ⇒ ab ∈ H`) check karna kaafi hai! Intersection vs. Union: Do subgroups ka intersection H₁ ∩ H₂ hamesha subgroup hota hai, par union H₁ ∪ H₂ subgroup tabhi hota hai jab `H₁ ⊆ H₂` ya `H₂ ⊆ H₁` ho."
          },
          {
            "type": "text",
            "content": "Subgroup Generated by a Subset (`⟨S⟩`): Subset S ⊆ G ko contain karne wala smallest subgroup ⟨S⟩ hota hai (i.e., S ko contain karne wale sabhi subgroups ka intersection). Elements of ⟨S⟩ finite products s₁^{ε₁} s₂^{ε₂} ... s_k^{ε_k} (s_i ∈ S, ε_i = ±1) hote hain. Single element a se generated subgroup ⟨a⟩ = {a^n : n ∈ ℤ} ek Cyclic Subgroup hota hai."
          },
          {
            "type": "text",
            "content": "Order of an Element `o(a)`: Least positive integer n such that a^n = e (additive group mein na = 0). Agar aisa koi n exist na kare toh o(a) = ∞."
          },
          {
            "type": "table",
            "rows": [
              [
                "Property",
                "Formula / Rule",
                "Exam Note & Application"
              ],
              [
                "Identity & Inverse Order",
                "o(e) = 1; o(a) = o(a⁻¹)",
                "Inverse element ka order hamesha original element ke barabar hota hai"
              ],
              [
                "Conjugate & Commuting Product",
                "o(x a x⁻¹) = o(a); o(ab) = o(ba)",
                "Conjugation se order preserve rehta hai"
              ],
              [
                "Power of an Element (o(a) = n)",
                "`o(a^k) = n / gcd(n, k)`",
                "UP TGT ka sabse zyada poocha jaane wala direct formula!"
              ],
              [
                "Product of Commuting Elements",
                "If ab = ba and gcd(o(a), o(b)) = 1:",
                "`o(ab) = o(a) · o(b)` (generally lcm(o(a), o(b)) when ⟨a⟩∩⟨b⟩={e})"
              ],
              [
                "Divisibility Rule",
                "a^m = e ⇔ o(a) divides m",
                "Finite group G mein har element ka order O(G) ko divide karta hai"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  CYCLIC GROUPS, COSETS, LAGRANGE'S THEOREM & HOMOMORPHISM Generators of Z_n (Euler φ), Coset Properties, Lagrange's Index Theorem, Normal Subgroups & Isomorphism",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Cyclic Groups & Generator Counting Formulas"
          },
          {
            "type": "table",
            "rows": [
              [
                "Cyclic Group (`G = ⟨a⟩`): Aisa group jiska har element ek single element a (generator) ki integral powers ke roop mein likha ja sake (G = {a^n : n ∈ ℤ}). Core Theorems: (1) Har Cyclic Group Abelian hota hai (converse false: Klein 4-group V₄ aur (ℝ, +) Abelian hain par Cyclic nahi!); (2) Cyclic group ka har subgroup bhi Cyclic hota hai; (3) Finite cyclic group of order n mein `o(G) = o(a) = n`, aur har divisor d",
                "n ke liye exact `1` subgroup of order `d` hota hai."
              ]
            ]
          },
          {
            "type": "text",
            "content": "Number of Generators Shortcut (Euler's Totient Function `φ(n)`):  • Infinite cyclic group (ℤ, +) ke exact `2` generators hote hain: +1 aur −1.  • Finite cyclic group G = ⟨a⟩ of order n mein a^k generator hota hai iff `gcd(k, n) = 1`. Total generators = φ(n) = n ∏_{p|n} (1 − 1/p) (e.g., ℤ₈ mein φ(8) = 4 generators: 1, 3, 5, 7; ℤ₁₂ mein φ(12) = 4 generators: 1, 5, 7, 11)."
          },
          {
            "type": "text",
            "content": "4.2 Coset Decomposition & Lagrange's Theorem"
          },
          {
            "type": "text",
            "content": "Left & Right Cosets: Subgroup H ≤ G aur a ∈ G ke liye: Left Coset aH = {ah : h ∈ H}, Right Coset Ha = {ha : h ∈ H} (additive group mein a + H aur H + a). Coset Properties: (1) aH = H ⇔ a ∈ H; (2) aH = bH ⇔ a⁻¹b ∈ H (Ha = Hb ⇔ ab⁻¹ ∈ H); (3) Do left cosets ya toh identical hote hain ya completely disjoint (aH = bH or aH ∩ bH = ∅); (4) Sabhi cosets ka size equal hota hai: |aH| = |Ha| = |H|; (5) G sabhi distinct left (ya right) cosets ke disjoint union mein decompose hota hai."
          },
          {
            "type": "text",
            "content": "Lagrange's Theorem & Corollaries: Finite group G ke kisi bhi subgroup H ka order O(H), group ke order O(G) ko divide karta hai: `O(G) = [G : H] · O(H)`, jahan `[G : H] = O(G) / O(H)` ko Index of `H` in `G` (number of distinct left/right cosets) kehte hain.  • Corollaries: (1) Har element ka order o(a) divides O(G), aur `a^{O(G)} = e ∀ a ∈ G`; (2) Prime order `p` ka har group Cyclic (and hence Abelian) hota hai (aur uske sirf 2 trivial subgroups {e} aur G hote hain); (3) Converse of Lagrange's Theorem is FALSE in general: Alternating group `A₄` (`O(A₄) = 12`) ka 6 divides 12 hone ke bawajood order `6` ka koi subgroup nahi hota! (Converse holds for finite Abelian/Cyclic groups)."
          },
          {
            "type": "text",
            "content": "4.3 Normal Subgroups, Quotient Group & Group Homomorphism"
          },
          {
            "type": "text",
            "content": "Normal Subgroup (`N ◁ G`): N ≤ G normal hota hai iff gN = Ng ∀ g ∈ G (equivalently g n g⁻¹ ∈ N ∀ g ∈ G, n ∈ N). Abelian group ka har subgroup normal hota hai; Index `2` (`[G : N] = 2`) wala har subgroup hamesha normal hota hai. Quotient (Factor) Group `G/N`: Cosets ka group jiska order O(G/N) = O(G) / O(N) hota hai."
          },
          {
            "type": "text",
            "content": "Group Homomorphism (`f : G → G'`): Mapping jahan `f(a * b) = f(a) ◦ f(b)` (∀ a, b ∈ G). Properties: (1) f(e) = e'; (2) f(a⁻¹) = [f(a)]⁻¹; (3) o(f(a)) divides o(a); (4) Kernel of `f` (`Ker f = {x ∈ G : f(x) = e'}`) hamesha `G` ka Normal Subgroup hota hai; (5) `f` is One-One (Monomorphism) ⇔ `Ker f = {e}`; (6) Fundamental Theorem of Homomorphism: G / Ker f ≅ f(G) (Image of f)."
          },
          {
            "type": "text",
            "content": "Isomorphism (`G ≅ G'`): Bijective Homomorphism. Order n ke non-isomorphic groups: O=1,2,3,5,7 (1 group each); O=4 (2 groups: ℤ₄ and V₄); O=6 (2 groups: ℤ₆ and S₃)."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Topic Area",
        "Core Formulas & Theorems",
        "1-Line Exam Shortcut"
      ],
      [
        "Set Algebra & Relations",
        "Subsets = 2^m; n(A Δ B) = n(A)+n(B)−2n(A∩B)",
        "Reflexive = 2^{n²−n}; Symmetric = 2^{n(n+1)/2}; Equiv = B_n (1,2,5,15,52)"
      ],
      [
        "Functions (m → n)",
        "Total = n^m; 1-1 = ^nP_m (n≥m); Bijective = n! (m=n)",
        "Onto (n=2): 2^m − 2; Inverse of (ax+b)/(cx+d) is (−dx+b)/(cx−a)"
      ],
      [
        "Group Axioms & Order",
        "Abelian ⇔ (ab)² = a²b² ⇔ (ab)⁻¹ = a⁻¹b⁻¹",
        "`o(a^k) = o(a) / gcd(o(a), k)`; o(a) = o(a⁻¹); o(ab) = o(ba)"
      ],
      [
        "Cyclic Groups & φ(n)",
        "Every Cyclic ⇒ Abelian (Converse False: V₄); G = ⟨a⟩",
        "Generators of ℤ_n = φ(n) = n ∏(1 − 1/p); (ℤ, +) has 2 generators (±1)"
      ],
      [
        "Cosets & Lagrange",
        "aH = bH ⇔ a⁻¹b ∈ H; Index [G : H] = O(G) / O(H)",
        "O(H)",
        "O(G); a^{O(G)} = e; Prime order p ⇒ Cyclic; `A₄` (`12`) has NO subgrp of `6`"
      ],
      [
        "Normal & Homomorphism",
        "N ◁ G ⇔ gNg⁻¹ = N; Index 2 ⇒ Always Normal",
        "Ker f ◁ G; f is 1-1 ⇔ Ker f = {e}; G / Ker f ≅ Im(f)"
      ]
    ],
    "traps": [
      {
        "area": "1. Converse of Lagrange's Theorem",
        "mistake": "Yeh maan lena ki agar d divides O(G), toh G mein order d ka subgroup zaroor hoga.",
        "rule": "Converse FALSE hai! Alternating group `A₄` (order `12`) mein order 6 ka koi subgroup nahi hota."
      },
      {
        "area": "2. Abelian vs. Cyclic Group",
        "mistake": "Har Abelian group ko Cyclic tick kar dena.",
        "rule": "Every Cyclic ⇒ Abelian, par Abelian ≠ Cyclic (e.g., Klein 4-Group V₄, (ℝ, +), (ℚ, +))."
      },
      {
        "area": "3. Union of Two Subgroups",
        "mistake": "H₁ ∪ H₂ ko bhi H₁ ∩ H₂ ki tarah hamesha subgroup maan lena.",
        "rule": "H₁ ∩ H₂ hamesha subgroup hai; `H₁ ∪ H₂` subgroup tabhi hai jab `H₁ ⊆ H₂` ya `H₂ ⊆ H₁` ho."
      },
      {
        "area": "4. Order of a^k Formula",
        "mistake": "o(a^k) = o(a) / k likh dena jab k divide na kare.",
        "rule": "Hamesha `o(a^k) = n / gcd(n, k)` lagayein (e.g., n=10, k=4 ⇒ 10/gcd(10,4) = 10/2 = 5)."
      },
      {
        "area": "5. g ∘ f Injectivity / Surjectivity",
        "mistake": "g ∘ f one-one hone par g ko one-one tick karna.",
        "rule": "g ∘ f 1-1 ⇒ inner `f` is 1-1; g ∘ f onto ⇒ outer `g` is onto."
      },
      {
        "area": "6. Onto Functions when m < n",
        "mistake": "Domain mein kam elements (m < n) hone par bhi formula lagana.",
        "rule": "Agar m < n, toh Onto functions `= 0`; agar n < m, toh One-One functions `= 0`."
      },
      {
        "area": "7. Left Coset Equality Condition",
        "mistake": "aH = bH ⇔ ab ∈ H tick kar dena.",
        "rule": "Left cosets: `aH = bH ⇔ a⁻¹b ∈ H`; Right cosets: `Ha = Hb ⇔ ab⁻¹ ∈ H`."
      },
      {
        "area": "8. Smallest Non-Abelian Group",
        "mistake": "Order 4 ya 5 ke group ko non-abelian maan lena.",
        "rule": "Orders 1, 2, 3, 4, 5 ke sabhi groups Abelian hain; smallest non-abelian group `S₃` (`O = 6`) hai."
      },
      {
        "area": "9. Kernel of Homomorphism",
        "mistake": "Ker f ko G' (codomain) ka subgroup maan lena.",
        "rule": "Ker f = {x ∈ G : f(x) = e'} hamesha Domain `G` ka Normal Subgroup hota hai."
      },
      {
        "area": "10. Common Elements in A×B & B×A",
        "mistake": "n(A ∩ B) = k hone par (A×B) ∩ (B×A) mein k elements likhna.",
        "rule": "Agar A aur B mein k common elements hain, toh (A×B) aur (B×A) mein `k²` common elements honge!"
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 6,
    "id": "tgt-math-unit-6",
    "title": "REAL ANALYSIS",
    "sections": [
      {
        "title": "SECTION 01  |  REAL NUMBERS: AXIOMS, COMPLETENESS & COUNTABILITY OF SETS Complete Ordered Field, Supremum/Infimum, Archimedean Property, Countable vs. Uncountable Sets & Cantor's Theorem",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Axioms of Real Numbers (`ℝ`) & Completeness Property"
          },
          {
            "type": "text",
            "content": "Complete Ordered Field (`ℝ`): Real numbers ℝ teen structures ko satisfy karte hain: (1) Field Axioms (+ aur · ke antargat commutative field); (2) Order Axioms (< trichotomy & transitivity); (3) Completeness Axiom (Least Upper Bound Property): ℝ ka har non-empty subset S jo bounded above ho, uska ek unique Supremum (LUB) sup(S) ∈ ℝ zaroor exist karta hai (isi tarah non-empty bounded below set ka Infimum (GLB) inf(S) ∈ ℝ exist karta hai). Note: Rational numbers ℚ ek ordered field hai par Complete nahi hai (e.g., {x ∈ ℚ : x² < 2} ka LUB √2 ∉ ℚ)."
          },
          {
            "type": "text",
            "content": "Archimedean Property & Density of `ℚ` and `ℝ − ℚ`: (1) Har x, y > 0 ke liye ∃ n ∈ ℕ such that `n·x > y` (inf {1/n : n ∈ ℕ} = 0); (2) Kisi bhi do distinct real numbers a < b ke beech infinitely many rational (`ℚ`) aur infinitely many irrational (`ℝ − ℚ`) numbers hote hain."
          },
          {
            "type": "text",
            "content": "Supremum & Infimum Shortcuts: sup(A + B) = sup(A) + sup(B); inf(A + B) = inf(A) + inf(B); sup(−A) = −inf(A). Example: Set S = {1 − 1/n : n ∈ ℕ} ke liye inf(S) = 0 ∈ S (Minimum exists) aur sup(S) = 1 ∉ S (Maximum does NOT exist)."
          },
          {
            "type": "text",
            "content": "1.2 Countability of Sets & Cardinality Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Cardinality Class",
                "Definition / Theorem",
                "Standard Examples & UP TGT Exam Rules"
              ],
              [
                "Finite & Countably Infinite (Denumerable)",
                "Bijection with {1, 2, ..., n} or ℕ (Cardinality `ℵ₀` — Aleph-null)",
                "ℕ, ℤ, ℚ (Rationals), Algebraic numbers, Finite union/Cartesian product of countable sets."
              ],
              [
                "Uncountable Sets (Continuum `c = 2^{ℵ₀}`)",
                "No bijection with ℕ (Cantor's Diagonal Argument)",
                "ℝ (Real numbers), ℝ − ℚ (Irrationals), Transcendental numbers, ANY non-degenerate interval (a, b), [a, b], Cantor Set."
              ],
              [
                "Cantor's Power Set Theorem",
                "For ANY set A, |A| < |P(A)| (strictly greater)",
                "P(ℕ) is uncountable (|P(ℕ)| = 2^{ℵ₀} = c = |ℝ|)."
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 02  |  METRIC SPACES & TOPOLOGY OF REAL LINE (OPEN, CLOSED, DERIVED, DENSE, PERFECT) Metric Axioms, Open/Closed Sets, Limit Points, Derived Sets, Dense/Perfect Sets & Bolzano-Weierstrass Theorem",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Metric Spaces (`(X, d)`) & Standard Metrics"
          },
          {
            "type": "text",
            "content": "4 Metric Axioms (`d : X × X → ℝ`): (M1) Non-negativity: d(x, y) ≥ 0; (M2) Identity of Indiscernibles: d(x, y) = 0 ⇔ x = y; (M3) Symmetry: d(x, y) = d(y, x); (M4) Triangle Inequality: `d(x, z) ≤ d(x, y) + d(y, z)`. (Agar M2 mein x ≠ y par d(x,y) = 0 ho sake toh use Pseudometric kehte hain)."
          },
          {
            "type": "text",
            "content": "Important Metric Examples: (1) Usual Metric on `ℝ`: d(x, y) = |x − y|; (2) Discrete Metric: d(x, y) = 0 if x = y, and 1 if x ≠ y (is metric mein har subset open bhi hai aur closed bhi — clopen!); (3) `ℝ^n` Metrics: Euclidean d₂ = √Σ(x_i − y_i)², Taxicab d₁ = Σ|x_i − y_i|, Supremum d_∞ = max|x_i − y_i|."
          },
          {
            "type": "text",
            "content": "2.2 Neighborhoods, Open/Closed Sets, Derived, Dense & Perfect Sets Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Topological Concept",
                "Exact Mathematical Condition",
                "Standard Examples & Key Properties"
              ],
              [
                "Neighborhood (Nbd) & Interior (A°)",
                "N is nbd of p if ∃ ε > 0 : (p − ε, p + ε) ⊆ N",
                "A° = set of all interior points (largest open subset of A). ℚ° = ∅, (ℝ−ℚ)° = ∅."
              ],
              [
                "Open Set",
                "A is open ⇔ A = A° (har point interior point ho)",
                "Arbitrary union & Finite intersection of open sets is OPEN. (a, b), ℝ, ∅ open hain."
              ],
              [
                "Limit Point & Derived Set (A')",
                "p is limit pt of A if every deleted nbd (p−ε, p+ε) − {p} intersects A",
                "A' = set of all limit points of A. Finite set ka A' = ∅; ℕ' = ∅, ℤ' = ∅, `ℚ' = ℝ`, `(ℝ−ℚ)' = ℝ`."
              ],
              [
                "Closed Set & Closure (Ā)",
                "A is closed ⇔ A' is closed ⇔ `A' ⊆ A`",
                "Arbitrary intersection & Finite union of closed sets is CLOSED. Closure Ā = A ∪ A'."
              ],
              [
                "Dense & Nowhere Dense Sets",
                "A is Dense in ℝ if `Ā = ℝ`",
                "ℚ aur ℝ − ℚ dono ℝ mein dense hain. A is Nowhere Dense if (Ā)° = ∅ (e.g., ℤ, Cantor set)."
              ],
              [
                "Perfect Set & Compact Set",
                "Perfect Set: Closed + No isolated points (`A' = A`)Compact Set in `ℝ`: Closed + Bounded (Heine-Borel)",
                "[a, b], ℝ, aur Cantor Set perfect hain (every non-empty perfect set in ℝ is uncountable!)."
              ]
            ]
          },
          {
            "type": "text",
            "content": "BOLZANO–WEIERSTRASS THEOREM & CANTOR INTERSECTION THEOREM Bolzano–Weierstrass Theorem (For Sets): Every infinite bounded subset of ℝ has at least one limit point in ℝ (i.e., S infinite & bounded ⇒ S' ≠ ∅). Bolzano–Weierstrass Theorem (For Sequences): Every bounded sequence of real numbers has at least one convergent subsequence. Cantor's Nested Interval Theorem: Agar I_n = [a_n, b_n] non-empty closed bounded nested intervals (I₁ ⊇ I₂ ⊇ ...) hon aur length(I_n) = b_n − a_n → 0, toh ⋂_{n=1}^∞ I_n mein exact ek hi point hota hai."
          }
        ]
      },
      {
        "title": "SECTION 03  |  SEQUENCES: CONVERGENCE, MONOTONICITY & CAUCHY'S CRITERION Boundedness, Monotone Convergence Theorem, Sandwich/Ratio Tests, Cauchy Sequences & Standard Limits",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Convergent, Divergent, Oscillatory, Bounded & Monotonic Sequences"
          },
          {
            "type": "text",
            "content": "Definitions: Sequence {a_n} converges to L ∈ ℝ (lim_{n→∞} a_n = L) if ∀ ε > 0, ∃ m ∈ ℕ such that `|a_n − L| < ε ∀ n ≥ m`. Limit is unique. If lim a_n = +∞ or −∞, it diverges; if it neither converges to a finite limit nor diverges to ±∞, it oscillates (finitely if bounded, e.g., (−1)^n; infinitely if unbounded, e.g., (−1)^n · n)."
          },
          {
            "type": "text",
            "content": "Boundedness Theorem: Every convergent sequence is bounded, par converse is FALSE (e.g., a_n = (−1)^n bounded hai par convergent nahi!). Unbounded sequence kabhi convergent nahi ho sakti."
          },
          {
            "type": "text",
            "content": "Monotone Convergence Theorem (MCT): Ek monotonic sequence convergent hoti hai iff it is bounded:  • Monotonically Increasing (a_{n+1} ≥ a_n) + Bounded Above ⇒ Converges to `sup {a_n}`.  • Monotonically Decreasing (a_{n+1} ≤ a_n) + Bounded Below ⇒ Converges to `inf {a_n}`."
          },
          {
            "type": "table",
            "rows": [
              [
                "Theorem / Rule",
                "Condition",
                "Result & Standard Exam Limit"
              ],
              [
                "Sandwich (Squeeze) Theorem",
                "If a_n ≤ b_n ≤ c_n and lim a_n = lim c_n = L",
                "Then lim_{n→∞} b_n = L (e.g., lim (sin n)/n = 0)"
              ],
              [
                "Cauchy's 1st Limit Theorem",
                "If lim_{n→∞} a_n = L",
                "Then lim_{n→∞} (a₁ + a₂ + ... + a_n) / n = L (Converse false: (−1)^n)"
              ],
              [
                "Cauchy's 2nd Limit Theorem",
                "If a_n > 0 and lim_{n→∞} (a_{n+1} / a_n) = L",
                "Then lim_{n→∞} (a_n)^{1/n} = L (e.g., lim (n!)^{1/n}/n = 1/e)"
              ],
              [
                "Ratio Test for Sequences",
                "If lim_{n→∞} |a_{n+1} / a_n| = L",
                "L < 1 ⇒ lim a_n = 0; L > 1 ⇒ |a_n| → ∞"
              ],
              [
                "Standard Limits (Direct)",
                "lim (1 + x/n)^n = e^x; lim n^{1/n} = 1",
                "lim x^n = 0 (|x|<1); lim (n^k / a^n) = 0 (a > 1)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.2 Cauchy Sequences & Cauchy's General Principle of Convergence"
          },
          {
            "type": "text",
            "content": "Cauchy Sequence Definition: Sequence {a_n} Cauchy sequence hoti hai if ∀ ε > 0, ∃ m ∈ ℕ such that `|a_n − a_k| < ε ∀ n, k ≥ m` (terms aapas mein arbitrarily close ho jaate hain)."
          },
          {
            "type": "text",
            "content": "Cauchy's General Principle of Convergence (Completeness of `ℝ`): Real numbers ℝ mein ek sequence convergent hoti hai iff wah Cauchy sequence ho! (Note: Incomplete metric spaces jaise ℚ ya (0, 1) mein Cauchy sequence ka converge karna zaroori nahi hai — e.g., a_n = 1/n in (0, 1) Cauchy hai par limit 0 ∉ (0, 1))."
          },
          {
            "type": "text",
            "content": "Contractive Sequence Shortcut: Agar |a_{n+2} − a_{n+1}| ≤ k |a_{n+1} − a_n| (0 < k < 1), toh {a_n} hamesha Cauchy (and hence convergent in ℝ) hoti hai."
          }
        ]
      },
      {
        "title": "SECTION 04  |  LIMITS & CONTINUITY OF REAL-VALUED FUNCTIONS ε-δ Definition, LHL vs. RHL, Standard Limits, Continuity, IVT/EVT Properties & Types of Discontinuity",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Limit of a Function, LHL, RHL & Fast Evaluation Tricks"
          },
          {
            "type": "text",
            "content": "Existence of Limit (`lim_{x→a} f(x) = L`): ε-δ definition: ∀ ε > 0, ∃ δ > 0 such that 0 < |x − a| < δ ⇒ |f(x) − L| < ε. Limit exist karti hai iff `LHL = RHL = finite` (lim_{h→0} f(a − h) = lim_{h→0} f(a + h)). Sequential Criterion (Heine): lim_{x→a} f(x) = L iff har sequence x_n → a (x_n ≠ a) ke liye f(x_n) → L."
          },
          {
            "type": "text",
            "content": "Standard Limits & L'Hôpital's Rule: lim_{x→0} (sin x)/x = 1, lim_{x→0} (tan x)/x = 1, lim_{x→0} (e^x − 1)/x = 1, lim_{x→0} (a^x − 1)/x = ln a, lim_{x→0} ln(1+x)/x = 1, lim_{x→a} (x^n − a^n)/(x − a) = n a^{n−1}, lim_{x→0} (1 + ax)^{b/x} = e^{ab}. `0/0` ya `∞/∞` form mein L'Hôpital's Rule (differentiate numerator & denominator separately) ya Taylor Series Expansion lagayein."
          },
          {
            "type": "text",
            "content": "4.2 Continuity, Properties of Continuous Functions & Uniform Continuity"
          },
          {
            "type": "text",
            "content": "Continuity at `x = a`: Function f continuous at x = a iff `LHL = RHL = f(a)` (i.e., lim_{x→a} f(x) = f(a)). Algebra of Continuity: f, g continuous ⇒ f ± g, f · g, f / g (g(a) ≠ 0), |f|, aur g ∘ f sab continuous hote hain. Polynomial, rational (on domain), trigonometric, exponential, aur logarithmic functions apne domain mein continuous hote hain."
          },
          {
            "type": "text",
            "content": "Important Theorems on `[a, b]` (Closed & Bounded Interval):  • Boundedness & Extreme Value Theorem (EVT): Agar f : [a, b] → ℝ continuous hai, toh f bounded hota hai aur [a, b] par apna Supreme (Max) aur Infimum (Min) attain karta hai (open interval (a, b) par yeh zaroori nahi!).  • Intermediate Value Theorem (IVT): Agar f [a, b] par continuous hai aur f(a) ≠ f(b), toh f f(a) aur f(b) ke beech ki har value kam se kam ek baar zaroor leta hai (Bolzano's Theorem: f(a)·f(b) < 0 ⇒ ∃ c ∈ (a, b) : f(c) = 0).  • Heine–Cantor Theorem: Closed bounded interval [a, b] par har continuous function Uniformly Continuous bhi hota hai."
          },
          {
            "type": "text",
            "content": "4.3 Classification of Discontinuities (Complete Master Table)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Type of Discontinuity",
                "Exact Limit Condition at `x = a`",
                "Standard UP TGT Examples"
              ],
              [
                "1. Removable Discontinuity",
                "lim_{x→a} f(x) exists (LHL = RHL = L), par `L ≠ f(a)` (ya f(a) undefined)",
                "f(x) = (sin x)/x (x ≠ 0), f(0) = 2. f(a) = L define karke continuity restore ki ja sakti hai."
              ],
              [
                "2. Discontinuity of 1st Kind (Jump)",
                "LHL aur RHL dono finite exist karte hain, par `LHL ≠ RHL`",
                "f(x) = |x|/x at x = 0 (LHL = −1, RHL = +1, Jump = |RHL − LHL| = 2); Step function [x] at integers."
              ],
              [
                "3. Discontinuity of 2nd Kind",
                "LHL ya RHL mein se kam se kam ek exist nahi karta (finite nahi hai)",
                "Infinite: f(x) = 1/x at x = 0 (±∞); Oscillatory: f(x) = sin(1/x) at x = 0 (oscillates between −1 & +1)."
              ],
              [
                "4. Mixed Discontinuity",
                "Ek side ki limit finite exist kare aur doosri side ki exist na kare",
                "f(x) = e^{1/x} at x = 0 (LHL = 0 finite, RHL = +∞ does not exist)."
              ]
            ]
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Real Analysis Topic",
        "Core Definitions & Theorems",
        "1-Line Exam Shortcut & Examples"
      ],
      [
        "Countability",
        "Countable (ℵ₀): ℕ, ℤ, ℚ, Algebraic",
        "Uncountable (c): ℝ, ℝ−ℚ, (a,b), [a,b], Cantor Set, P(ℕ)"
      ],
      [
        "Topology of ℝ",
        "Open: A = A° (Arb. ∪, Finite ∩); Closed: A' ⊆ A (Arb. ∩, Finite ∪)",
        "ℚ' = ℝ, (ℝ−ℚ)' = ℝ, ℕ' = ∅; Perfect: A' = A ([a,b], Cantor set)"
      ],
      [
        "Bolzano–Weierstrass",
        "Infinite bounded subset of ℝ has a limit point",
        "Bounded sequence in ℝ has a convergent subsequence"
      ],
      [
        "Sequences & Cauchy",
        "Convergent ⇒ Bounded (Converse False); Monotone + Bounded ⇒ Conv.",
        "In ℝ: Convergent ⇔ Cauchy; lim (1 + x/n)^n = e^x; lim n^{1/n} = 1"
      ],
      [
        "Standard Limits",
        "lim (sin x)/x = 1; lim (e^x−1)/x = 1; lim ln(1+x)/x = 1",
        "lim_{x→0} (1 + ax)^{b/x} = e^{ab}; 1^∞ form = e^{lim (f−1)g}"
      ],
      [
        "Continuity & IVT",
        "LHL = RHL = f(a); Continuous on [a,b] ⇒ Bounded + Attains Max/Min",
        "IVT: f(a)·f(b) < 0 ⇒ ∃ c ∈ (a,b) : f(c) = 0; Continuous on [a,b] ⇒ Uniformly Cont."
      ],
      [
        "Discontinuities",
        "Removable: LHL = RHL ≠ f(a); Jump (1st Kind): LHL ≠ RHL (both finite)",
        "2nd Kind: LHL or RHL doesn't exist (1/x infinite, sin(1/x) oscillatory)"
      ]
    ],
    "traps": [
      {
        "area": "1. Countability of ℚ vs. ℝ − ℚ",
        "mistake": "ℚ aur ℝ − ℚ dono ko countable ya dono ko uncountable maan lena.",
        "rule": "Rationals `ℚ` Countable (`ℵ₀`) hain, jabki Irrationals `ℝ − ℚ` Uncountable (`c`) hain!"
      },
      {
        "area": "2. Derived Set of ℚ & ℕ",
        "mistake": "ℚ' = ℚ ya ℕ' = ℕ tick kar dena.",
        "rule": "`ℚ' = ℝ` (har real number ℚ ka limit point hai), jabki `ℕ' = ∅` aur `ℤ' = ∅`."
      },
      {
        "area": "3. Arbitrary Intersection of Open Sets",
        "mistake": "Open sets ke arbitrary intersection ko bhi open maan lena.",
        "rule": "⋂_{n=1}^∞ (−1/n, 1/n) = {0} (closed!). Open sets ka sirf FINITE intersection open hota hai."
      },
      {
        "area": "4. Bounded Sequence ⇒ Convergent",
        "mistake": "Har bounded sequence ko convergent maan lena.",
        "rule": "Convergent ⇒ Bounded satya hai, par Bounded ≠ Convergent (e.g., a_n = (−1)^n)."
      },
      {
        "area": "5. lim_{x→0} sin(1/x) Existence",
        "mistake": "sin(1/x) ki limit 0 ya 1 tick kar dena.",
        "rule": "lim_{x→0} sin(1/x) Does Not Exist (oscillatory), par `lim_{x→0} x sin(1/x) = 0`!"
      },
      {
        "area": "6. |x| Continuity vs. Differentiability",
        "mistake": "f(x) = |x| ko x = 0 par discontinuous maan lena.",
        "rule": "f(x) = |x| har jagah Continuous hai (LHL = RHL = f(0) = 0), par x = 0 par non-differentiable."
      },
      {
        "area": "7. Removable vs. Jump Discontinuity",
        "mistake": "LHL = RHL ≠ f(a) ko 1st kind jump discontinuity tick karna.",
        "rule": "LHL = RHL ≠ f(a) Removable Discontinuity hai; LHL ≠ RHL (finite) Jump (1st Kind) hai."
      },
      {
        "area": "8. EVT on Open Interval (a, b)",
        "mistake": "f(x) = 1/x on (0, 1) par Max/Min attain hone ka dawa karna.",
        "rule": "Extreme Value Theorem sirf Closed & Bounded `[a, b]` par guaranteed hai, (a, b) par nahi."
      },
      {
        "area": "9. Discrete Metric Clopen Trap",
        "mistake": "Discrete metric mein subsets ko na open na closed maan lena.",
        "rule": "Discrete metric mein har singleton {x} = B(x, 1/2) open hai ⇒ har subset open & closed dono hai."
      },
      {
        "area": "10. Dirichlet Function Continuity",
        "mistake": "f(x) = 1 (x ∈ ℚ), 0 (x ∉ ℚ) ko ℚ par continuous maan lena.",
        "rule": "Dirichlet function `ℝ` ke har point par discontinuous (2nd kind) hota hai!"
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 7,
    "id": "tgt-math-unit-7",
    "title": "TRIGONOMETRY",
    "sections": [
      {
        "title": "SECTION 01  |  CIRCULAR MEASURES & SPECIAL / MULTIPLE / SUBMULTIPLE ANGLES Degree–Grade–Radian Conversion, Arc-Sector Formulas, ASTC Rule, Special Angles (15°, 18°, 22.5°) & 2A/3A Formulas",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Circular Measures, Arc Length & Clock Angle Shortcuts"
          },
          {
            "type": "text",
            "content": "Three Systems of Angle Measurement: D / 90 = G / 100 = 2R / π (180° = 200^g = π radians). Key Conversions: 1 radian = 180° / π ≈ 57° 16' 22''; 1° = π / 180 ≈ 0.01745 rad; 1° = 60' (minutes), 1' = 60'' (seconds)."
          },
          {
            "type": "text",
            "content": "Arc, Sector & Polygon Interior Angle: Arc length `l = r · θ` (θ in radians!); Area of sector `A = (1/2) r² θ = (1/2) l · r`. Regular n-gon ka each interior angle = [(n − 2)π] / n aur exterior angle = 2π / n."
          },
          {
            "type": "text",
            "content": "Clock Hands Angle Shortcut: H baje M minutes par hour hand aur minute hand ke beech angle θ = |30H − (11/2)M|°."
          },
          {
            "type": "text",
            "content": "ASTC Quadrant Sign Rule (`Add Sugar To Coffee`): Q1 (0–90°): All (+); Q2 (90–180°): sin, cosec (+); Q3 (180–270°): tan, cot (+); Q4 (270–360°): cos, sec (+). 90° ± θ aur 270° ± θ par co-function change (sin ↔ cos, tan ↔ cot, sec ↔ cosec); 180° ± θ aur 360° ± θ par ratio unchanged."
          },
          {
            "type": "table",
            "rows": [
              [
                "Special Angle",
                "Sine & Cosine Values",
                "Complement & Tangent Values"
              ],
              [
                "15° (π/12) & 75° (5π/12)",
                "sin 15° = cos 75° = (√3 − 1) / (2√2)",
                "cos 15° = sin 75° = (√3 + 1) / (2√2)",
                "tan 15° = 2 − √3, cot 15° = 2 + √3"
              ],
              [
                "18° (π/10) & 72° (2π/5)",
                "sin 18° = cos 72° = (√5 − 1) / 4",
                "cos 18° = sin 72° = √(10 + 2√5) / 4"
              ],
              [
                "36° (π/5) & 54° (3π/10)",
                "cos 36° = sin 54° = (√5 + 1) / 4",
                "sin 36° = cos 54° = √(10 − 2√5) / 4"
              ],
              [
                "22.5° (π/8) & 67.5° (3π/8)",
                "sin 22.5° = √(2 − √2) / 2",
                "cos 22.5° = √(2 + √2) / 2",
                "tan 22.5° = √2 − 1, cot 22.5° = √2 + 1"
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.2 Compound, Multiple (`2A, 3A`) & Submultiple (`A/2`) Angle Formulas"
          },
          {
            "type": "table",
            "rows": [
              [
                "Category",
                "Primary Formulas",
                "Tangent / Alternate Forms"
              ],
              [
                "Compound Angles (A ± B)",
                "sin(A ± B) = sin A cos B ± cos A sin Bcos(A ± B) = cos A cos B ∓ sin A sin B",
                "tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)sin(A+B)sin(A−B) = sin²A − sin²B = cos²B − cos²A"
              ],
              [
                "Transformation (C–D & Product)",
                "sin C + sin D = 2 sin[(C+D)/2] cos[(C−D)/2]cos C − cos D = −2 sin[(C+D)/2] sin[(C−D)/2]",
                "2 sin A cos B = sin(A+B) + sin(A−B)2 sin A sin B = cos(A−B) − cos(A+B)"
              ],
              [
                "Multiple Angle 2A",
                "sin 2A = 2 sin A cos A = 2 tan A / (1 + tan²A)cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A",
                "cos 2A = (1 − tan²A) / (1 + tan²A)tan 2A = 2 tan A / (1 − tan²A)"
              ],
              [
                "Multiple Angle 3A",
                "sin 3A = 3 sin A − 4 sin³Acos 3A = 4 cos³A − 3 cos A",
                "tan 3A = (3 tan A − tan³A) / (1 − 3 tan²A)"
              ],
              [
                "Submultiple (A/2) & Power Red.",
                "1 + cos A = 2 cos²(A/2); 1 − cos A = 2 sin²(A/2)",
                "tan(A/2) = (1 − cos A)/sin A = sin A/(1 + cos A)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "HIGH-YIELD PRODUCT & SERIES TRIGONOMETRY SHORTCUTS (SOLVE IN 5 SECONDS) 60° Symmetry Product Identities: sin θ · sin(60° − θ) · sin(60° + θ) = (1/4) sin 3θ; cos θ · cos(60° − θ) · cos(60° + θ) = (1/4) cos 3θ; `tan θ · tan(60° − θ) · tan(60° + θ) = tan 3θ`. Cosine Doubling Product: cos A · cos 2A · cos 2²A · ... · cos(2^{n−1} A) = sin(2^n A) / (2^n sin A). Extremes of `a sin θ + b cos θ + c`: Maximum value = c + √(a² + b²), Minimum value = c − √(a² + b²). Conditional Triangle Identities (`A + B + C = 180°`): tan A + tan B + tan C = tan A · tan B · tan C; cot A cot B + cot B cot C + cot C cot A = 1; sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C."
          }
        ]
      },
      {
        "title": "SECTION 02  |  TRIGONOMETRIC IDENTITIES & TRIGONOMETRIC EQUATIONS Pythagorean & Sec-Tan Tricks, Principal vs. General Solutions, a cos θ + b sin θ = c & Solution Counting",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Pythagorean Identities & Reciprocal Shortcut Tricks"
          },
          {
            "type": "text",
            "content": "Fundamental Identities: sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ. Reciprocal Conjugate Trick: Kyunki sec²θ − tan²θ = 1, agar `sec θ + tan θ = k`, toh direct `sec θ − tan θ = 1 / k` ⇒ sec θ = (k + 1/k)/2 aur tan θ = (k − 1/k)/2! Isi tarah cosec θ + cot θ = k ⇒ cosec θ − cot θ = 1 / k."
          },
          {
            "type": "text",
            "content": "Higher Power Identities: sin⁴θ + cos⁴θ = 1 − 2 sin²θ cos²θ = 1 − (1/2) sin²2θ; sin⁶θ + cos⁶θ = 1 − 3 sin²θ cos²θ = 1 − (3/4) sin²2θ."
          },
          {
            "type": "text",
            "content": "2.2 General Solutions of Trigonometric Equations (`n ∈ ℤ`)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Equation Type",
                "Zero / Domain Condition",
                "General Solution (`n ∈ ℤ`)"
              ],
              [
                "sin θ = 0",
                "θ = nπ",
                "sin θ = sin α (α ∈ [−π/2, π/2]) ⇒ `θ = nπ + (−1)^n α`"
              ],
              [
                "cos θ = 0",
                "θ = (2n + 1) π / 2",
                "cos θ = cos α (α ∈ [0, π]) ⇒ `θ = 2nπ ± α`"
              ],
              [
                "tan θ = 0",
                "θ = nπ",
                "tan θ = tan α (α ∈ (−π/2, π/2)) ⇒ `θ = nπ + α`"
              ],
              [
                "Squared Equations",
                "sin²θ = sin²α OR cos²θ = cos²α OR tan²θ = tan²α",
                "Sabhi teeno ke liye ek hi universal general solution: `θ = nπ ± α`!"
              ],
              [
                "a cos θ + b sin θ = c",
                "Valid iff `|c| ≤ √(a² + b²)`",
                "Divide by √(a² + b²): cos(θ − α) = c / √(a² + b²) where tan α = b / a"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 03  |  SOLUTION OF TRIANGLES & RADII (R, r, r₁, r₂, r₃) Sine, Cosine, Projection, Napier & Half-Angle Laws + Circumradius, Inradius & Exradii Identities",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Fundamental Laws of Triangle (`ΔABC`, `2s = a + b + c`)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Law / Formula",
                "Primary Expression",
                "Cyclic / Equivalent Exam Forms"
              ],
              [
                "Sine Rule",
                "a / sin A = b / sin B = c / sin C = 2R",
                "a = 2R sin A, b = 2R sin B, c = 2R sin C"
              ],
              [
                "Cosine Rule",
                "cos A = (b² + c² − a²) / (2bc)",
                "a² = b² + c² − 2bc cos A (obtuse angle A ⇔ b² + c² < a²)"
              ],
              [
                "Projection Rule",
                "a = b cos C + c cos B",
                "b = c cos A + a cos C; c = a cos B + b cos A"
              ],
              [
                "Napier's Analogy (Tangent)",
                "tan[(B − C)/2] = [(b − c)/(b + c)] cot(A/2)",
                "Cyclic permutations for tan[(C−A)/2] and tan[(A−B)/2]"
              ],
              [
                "Half-Angle Formulas",
                "sin(A/2) = √[(s−b)(s−c) / bc]cos(A/2) = √[s(s−a) / bc]",
                "tan(A/2) = √[(s−b)(s−c) / s(s−a)] = Δ / [s(s − a)]"
              ],
              [
                "Area of Triangle (Δ)",
                "Δ = (1/2) bc sin A = √[s(s−a)(s−b)(s−c)]",
                "Δ = (abc) / (4R) = r · s = 2R² sin A sin B sin C"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.2 Circumradius (`R`), Inradius (`r`) & Exradii (`r₁, r₂, r₃`) Master Identities"
          },
          {
            "type": "table",
            "rows": [
              [
                "Radius Type",
                "Core Formulas",
                "Trigonometric & Special Triangle Forms"
              ],
              [
                "Circumradius (R)",
                "R = a / (2 sin A) = (abc) / (4Δ)",
                "Right triangle (∠C = 90°) mein `R = c / 2` (half of hypotenuse)"
              ],
              [
                "Inradius (r)",
                "r = Δ / s = (s − a) tan(A/2)",
                "r = 4R sin(A/2) sin(B/2) sin(C/2); Right Δ: `r = (a + b − c)/2 = s − c`"
              ],
              [
                "Exradii (r₁, r₂, r₃)",
                "r₁ = Δ / (s − a) = s tan(A/2)",
                "r₁ = 4R sin(A/2) cos(B/2) cos(C/2) (similarly r₂ = Δ/(s−b), r₃ = Δ/(s−c))"
              ]
            ]
          },
          {
            "type": "text",
            "content": "MOST REPEATED UP TGT IDENTITIES ON `R, r, r₁, r₂, r₃` (DIRECT MEMORIZE) 1. Reciprocal Sum Identity: `1/r₁ + 1/r₂ + 1/r₃ = 1/r`  (Proof: [(s−a) + (s−b) + (s−c)] / Δ = s / Δ = 1/r). 2. Product of Exradii & Inradius: `r · r₁ · r₂ · r₃ = Δ²`  (and r₁ r₂ + r₂ r₃ + r₃ r₁ = s²). 3. Relation with Circumradius `R`: `r₁ + r₂ + r₃ − r = 4R`  and  cos A + cos B + cos C = 1 + (r / R). 4. Equilateral Triangle (`side = a`): R = a / √3, r = a / (2√3), r₁ = r₂ = r₃ = (√3 a) / 2 ⇒ Ratio `r : R : r₁ = 1 : 2 : 3`!"
          }
        ]
      },
      {
        "title": "SECTION 04  |  INVERSE CIRCULAR (TRIGONOMETRIC) FUNCTIONS (ITF) Principal Value Branches (Domain & Range), Negative Argument Rules, Sum/Difference & 2 tan⁻¹x Identities",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Principal Value Branches (Domain & Range Master Table)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Function",
                "Domain",
                "Principal Value Range",
                "Negative Argument (`−x`) Rule"
              ],
              [
                "y = sin⁻¹ x",
                "[−1, 1]",
                "[−π/2, π/2]",
                "sin⁻¹(−x) = −sin⁻¹ x (Odd)"
              ],
              [
                "y = cos⁻¹ x",
                "[−1, 1]",
                "[0, π]",
                "cos⁻¹(−x) = π − cos⁻¹ x"
              ],
              [
                "y = tan⁻¹ x",
                "ℝ = (−∞, ∞)",
                "(−π/2, π/2)",
                "tan⁻¹(−x) = −tan⁻¹ x (Odd)"
              ],
              [
                "y = cot⁻¹ x",
                "ℝ = (−∞, ∞)",
                "(0, π)",
                "cot⁻¹(−x) = π − cot⁻¹ x"
              ],
              [
                "y = sec⁻¹ x",
                "(−∞, −1] ∪ [1, ∞)",
                "[0, π] − {π/2}",
                "sec⁻¹(−x) = π − sec⁻¹ x"
              ],
              [
                "y = cosec⁻¹ x",
                "(−∞, −1] ∪ [1, ∞)",
                "[−π/2, π/2] − {0}",
                "cosec⁻¹(−x) = −cosec⁻¹ x (Odd)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "4.2 Core ITF Properties, Sum Formulas & `2 tan⁻¹ x` Transformations"
          },
          {
            "type": "text",
            "content": "Cancellation Properties: sin(sin⁻¹ x) = x (∀ x ∈ [−1, 1]), par `sin⁻¹(sin θ) = θ` ONLY jab `θ ∈ [−π/2, π/2]`! Agar θ principal range se bahar ho, toh pehle quadrant reduction se θ ko principal range mein laayein."
          },
          {
            "type": "text",
            "content": "Reciprocal & Complementary Identities:  • sin⁻¹(1/x) = cosec⁻¹ x (|x| ≥ 1); cos⁻¹(1/x) = sec⁻¹ x (|x| ≥ 1); tan⁻¹(1/x) = cot⁻¹ x (x > 0), aur −π + cot⁻¹ x (x < 0).  • Complementary Pairs: sin⁻¹ x + cos⁻¹ x = π/2 (|x| ≤ 1); tan⁻¹ x + cot⁻¹ x = π/2 (x ∈ ℝ); sec⁻¹ x + cosec⁻¹ x = π/2 (|x| ≥ 1)."
          },
          {
            "type": "text",
            "content": "Sum & Difference of `tan⁻¹` (Branch-Condition Alert!):  • tan⁻¹ x + tan⁻¹ y = tan⁻¹[(x + y)/(1 − xy)] (when `xy < 1`); `π + tan⁻¹[(x + y)/(1 − xy)]` (when `x > 0, y > 0, xy > 1`); π/2 (when xy = 1, x > 0).  • tan⁻¹ x − tan⁻¹ y = tan⁻¹[(x − y)/(1 + xy)] (when xy > −1)."
          },
          {
            "type": "text",
            "content": "Three-in-One `2 tan⁻¹ x` Formula:  2 tan⁻¹ x = sin⁻¹[2x / (1 + x²)] (|x| ≤ 1)  = cos⁻¹[(1 − x²) / (1 + x²)] (x ≥ 0)  = tan⁻¹[2x / (1 − x²)] (|x| < 1)."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Trigonometry Topic",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Circular & Special",
        "D/90 = G/100 = 2R/π; l = rθ; A = (1/2)r²θ",
        "sin 18° = (√5−1)/4; cos 36° = (√5+1)/4; tan 15° = 2−√3"
      ],
      [
        "Multiple & Product",
        "sin 3A = 3sin A − 4sin³A; cos 3A = 4cos³A − 3cos A",
        "tan θ tan(60°−θ) tan(60°+θ) = tan 3θ; Max(a sin θ + b cos θ) = √(a²+b²)"
      ],
      [
        "General Solutions",
        "sin θ = sin α ⇒ nπ+(−1)^n α; cos θ = cos α ⇒ 2nπ±α",
        "tan θ = tan α ⇒ nπ+α; `sin²θ = sin²α ⇒ nπ ± α` (all squared!)"
      ],
      [
        "Laws of Triangles",
        "a/sin A = b/sin B = c/sin C = 2R; cos A = (b²+c²−a²)/2bc",
        "Δ = (abc)/(4R) = r·s = (1/2)bc sin A; tan(A/2) = Δ / [s(s−a)]"
      ],
      [
        "Circle Radii (R, r, r_i)",
        "R = abc/4Δ; r = Δ/s; r₁ = Δ/(s−a) = s tan(A/2)",
        "`1/r₁ + 1/r₂ + 1/r₃ = 1/r`; `r·r₁·r₂·r₃ = Δ²`; `r₁+r₂+r₃−r = 4R`"
      ],
      [
        "ITF Principal & −x",
        "Odd (−f⁻¹x): sin⁻¹, tan⁻¹, cosec⁻¹",
        "π − f⁻¹x: cos⁻¹, cot⁻¹, sec⁻¹; sin⁻¹x + cos⁻¹x = π/2"
      ],
      [
        "ITF Sum & 2 tan⁻¹x",
        "tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] (xy < 1)",
        "If x,y > 0, xy > 1: add `π`; 2 tan⁻¹x = sin⁻¹[2x/(1+x²)] = cos⁻¹[(1−x²)/(1+x²)]"
      ]
    ],
    "traps": [
      {
        "area": "1. sin⁻¹(sin θ) = θ Outside Range",
        "mistake": "sin⁻¹(sin 2π/3) ko seedhe 2π/3 tick kar dena.",
        "rule": "2π/3 ∉ [−π/2, π/2]. Pehle reduce karein: sin(2π/3) = sin(π/3) ⇒ Ans `π/3`!"
      },
      {
        "area": "2. tan⁻¹ x + tan⁻¹ y when xy > 1",
        "mistake": "tan⁻¹ 2 + tan⁻¹ 3 ko tan⁻¹(5 / −5) = −π/4 likh dena.",
        "rule": "Jab x > 0, y > 0 aur `xy > 1` (`2×3 = 6 > 1`), toh π add karein: `π − π/4 = 3π/4`!"
      },
      {
        "area": "3. cos⁻¹(−x) vs. sin⁻¹(−x)",
        "mistake": "cos⁻¹(−1/2) ko −π/3 likh dena.",
        "rule": "cos⁻¹, cot⁻¹, sec⁻¹ mein π − lagta hai: cos⁻¹(−1/2) = π − π/3 = 2π/3."
      },
      {
        "area": "4. sin 18° vs. cos 36° Sign Mix-up",
        "mistake": "sin 18° mein (√5 + 1)/4 laga dena.",
        "rule": "sin 18° = (√5 − 1)/4 (chhota angle, minus sign); `cos 36° = (√5 + 1)/4` (plus sign)."
      },
      {
        "area": "5. a cos θ + b sin θ = c Solvability",
        "mistake": "|c| > √(a² + b²) hone par bhi solution nikaalne lagna.",
        "rule": "Agar |c| > √(a² + b²) (e.g., 3 cos θ + 4 sin θ = 6), toh No Solution (`0` solutions)!"
      },
      {
        "area": "6. l = r θ Angle Unit Trap",
        "mistake": "Arc length formula l = r θ mein θ ko degrees mein put karna.",
        "rule": "l = r θ aur A = (1/2)r²θ mein θ hamesha Radians mein hona compulsory hai."
      },
      {
        "area": "7. r₁ + r₂ + r₃ Formula Sign",
        "mistake": "r₁ + r₂ + r₃ + r = 4R tick kar dena.",
        "rule": "Sahi identity `r₁ + r₂ + r₃ − r = 4R` hai (inradius r subtract hota hai!)."
      },
      {
        "area": "8. Equilateral Triangle r : R : r₁",
        "mistake": "Equilateral triangle mein R : r = 1 : 2 tick karna.",
        "rule": "Circumradius R inradius r ka duguna hota hai: `r : R : r₁ = 1 : 2 : 3`."
      },
      {
        "area": "9. General Solution of sin²θ = sin²α",
        "mistake": "nπ + (−1)^n α laga dena.",
        "rule": "Sabhi squared equations (sin², cos², tan²) ka general solution `nπ ± α` hota hai."
      },
      {
        "area": "10. tan⁻¹(1/x) for Negative x",
        "mistake": "x < 0 hone par bhi tan⁻¹(1/x) = cot⁻¹ x likhna.",
        "rule": "x > 0 par cot⁻¹ x; `x < 0` par `tan⁻¹(1/x) = −π + cot⁻¹ x` hota hai."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 8,
    "id": "tgt-math-unit-8",
    "title": "COMPLEX NUMBERS & HEIGHTS-DISTANCES",
    "sections": [
      {
        "title": "SECTION 01  |  COMPLEX NUMBERS: ALGEBRA, CONJUGATE, MODULUS & ARGUMENT Powers of i, Square Root Shortcut, Quadrant Argument Rule, Triangle Inequalities & Geometry of Argand Plane",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Powers of `i`, Basic Operations & Square Root Shortcut"
          },
          {
            "type": "text",
            "content": "Integral Powers of `i` (`i = √−1`): i¹ = i, i² = −1, i³ = −i, i⁴ = 1. Cycle of 4 Shortcut: i^n = i^{n mod 4}; kisi bhi 4 consecutive powers of i ka sum hamesha `0` hota hai: i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0. Also (1 + i)² = 2i, (1 − i)² = −2i, (1 + i)/(1 − i) = i, (1 − i)/(1 + i) = −i."
          },
          {
            "type": "text",
            "content": "Sum, Product & Division (`z₁ = x₁ + iy₁, z₂ = x₂ + iy₂`): z₁ ± z₂ = (x₁ ± x₂) + i(y₁ ± y₂); z₁ z₂ = (x₁x₂ − y₁y₂) + i(x₁y₂ + x₂y₁). Division ke liye denominator ke conjugate z̄₂ se multiply-divide karein. Order Relation Alert: Complex numbers mein inequality (z₁ > z₂ ya z₁ < z₂) undefined hoti hai jab tak imaginary parts zero na hon."
          },
          {
            "type": "text",
            "content": "Square Root of `z = a + ib` (10-Second Formula): √(a + ib) = ± [ √((|z| + a)/2) + i · sgn(b) · √((|z| − a)/2) ], jahan |z| = √(a² + b²) aur sgn(b) = +1 (if b > 0), −1 (if b < 0)."
          },
          {
            "type": "text",
            "content": "1.2 Conjugate, Modulus & Principal Argument Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Property",
                "Core Formulas",
                "Identities & Quadrant Rules"
              ],
              [
                "Conjugate (z̄ = x − iy)",
                "z + z̄ = 2 Re(z), z − z̄ = 2i Im(z)`z · z̄ = |z|² = x² + y²`",
                "(z₁ ± z₂)̄ = z̄₁ ± z̄₂; (z₁z₂)̄ = z̄₁z̄₂; (z₁/z₂)̄ = z̄₁/z̄₂Purely real ⇔ z = z̄; Purely imaginary ⇔ z + z̄ = 0"
              ],
              [
                "Modulus (|z| = √(x² + y²))",
                "|z₁ z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z^n| = |z|^n",
                "Parallelogram Law: |z₁ + z₂|² + |z₁ − z₂|² = 2(|z₁|² + |z₂|²)Triangle Ineq: ||z₁| − |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂|"
              ],
              [
                "Principal Argument θ ∈ (−π, π]",
                "Let acute angle α = tan⁻¹(|y / x|):Q1 (+, +): θ = α",
                "Q2 (−, +): θ = π − α",
                "Q3 (−, −): θ = −(π − α)",
                "Q4 (+, −): θ = −αarg(z₁z₂) = arg z₁ + arg z₂; arg(z₁/z₂) = arg z₁ − arg z₂"
              ]
            ]
          },
          {
            "type": "text",
            "content": "ARGAND PLANE LOCUS & ROTATION (CONI'S THEOREM) SHORTCUTS Standard Loci: |z − z₀| = r ⇒ Circle (center z₀, radius r); |z − z₁| = |z − z₂| ⇒ Perpendicular bisector of z₁z₂; |z − z₁| + |z − z₂| = 2a (2a > |z₁ − z₂|) ⇒ Ellipse; ||z − z₁| − |z − z₂|| = 2a (2a < |z₁ − z₂|) ⇒ Hyperbola; arg[(z − z₁)/(z − z₂)] = ±π/2 ⇒ Circle with z₁z₂ as diameter. Rotation of Vector: Vector z₂ − z₁ ko anticlockwise angle θ se rotate karne par naya vector (z₃ − z₁) / |z₃ − z₁| = [(z₂ − z₁) / |z₂ − z₁|] · e^{iθ}."
          }
        ]
      },
      {
        "title": "SECTION 02  |  DE MOIVRE'S THEOREM & ITS APPLICATIONS (nth ROOTS OF UNITY) Polar & Euler Form, (cos θ + i sin θ)^n, Cube Roots (1, ω, ω²), nth Roots of Unity & Trigonometric Expansions",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Polar Form, Euler's Form & De Moivre's Theorem"
          },
          {
            "type": "text",
            "content": "Polar & Euler Representations: z = r(cos θ + i sin θ) = r · cis θ = r · e^{iθ}, jahan Euler's Formula: `e^{iθ} = cos θ + i sin θ` aur e^{−iθ} = cos θ − i sin θ. Special values: e^{iπ} + 1 = 0, e^{iπ/2} = i, e^{−iπ/2} = −i, e^{2nπi} = 1."
          },
          {
            "type": "text",
            "content": "De Moivre's Theorem:  • For any integer n ∈ ℤ: `(cos θ + i sin θ)^n = cos(nθ) + i sin(nθ)` aur (cos θ − i sin θ)^n = cos(nθ) − i sin(nθ).  • Important Caution: (sin θ + i cos θ)^n par direct De Moivre nahi lagta! Pehle sin θ = cos(π/2 − θ) aur cos θ = sin(π/2 − θ) likhkar cis form mein badlein."
          },
          {
            "type": "text",
            "content": "Applications of De Moivre's Theorem:  1. Trigonometric Identities (`cos nθ, sin nθ`): (cos θ + i sin θ)^n = cos nθ + i sin nθ ko Binomial Theorem se expand karke Real aur Imaginary parts equate karein (e.g., cos 3θ = cos³θ − 3 cos θ sin²θ, sin 3θ = 3 cos²θ sin θ − sin³θ).  2. Powers of `cos θ, sin θ` in Multiple Angles: Let z = cos θ + i sin θ, toh z + 1/z = 2 cos θ, z − 1/z = 2i sin θ, `z^n + 1/z^n = 2 cos nθ`, aur `z^n − 1/z^n = 2i sin nθ`.  3. Finding `n`-th Roots of a Complex Number: z^{1/n} = r^{1/n} [cos((θ + 2kπ)/n) + i sin((θ + 2kπ)/n)] for k = 0, 1, 2, ..., n − 1 (roots form a regular n-gon on circle of radius r^{1/n})."
          },
          {
            "type": "text",
            "content": "2.2 Cube Roots (`1, ω, ω²`) & `n`-th Roots of Unity Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Root System",
                "Exact Roots",
                "High-Yield Identities & Shortcuts"
              ],
              [
                "Cube Roots of Unity (z³ = 1)",
                "1, ω = (−1 + i√3)/2 = e^{i2π/3}, ω² = (−1 − i√3)/2 = e^{i4π/3}",
                "`1 + ω + ω² = 0`; `ω³ = 1` (ω^{3k} = 1, ω^{3k+1} = ω, ω^{3k+2} = ω²); ω̄ = ω²; 1/ω = ω²"
              ],
              [
                "Factorizations with ω",
                "x³ − 1 = (x − 1)(x − ω)(x − ω²)x³ + 1 = (x + 1)(x + ω)(x + ω²)",
                "a² + b² + c² − ab − bc − ca = (a + bω + cω²)(a + bω² + cω)a³ + b³ + c³ − 3abc = (a + b + c)(a + bω + cω²)(a + bω² + cω)"
              ],
              [
                "n-th Roots of Unity (z^n = 1)",
                "1, α, α², ..., α^{n−1} where α = e^{i2π/n} = cos(2π/n) + i sin(2π/n)",
                "Sum of all `n` roots `= 0` (1 + α + α² + ... + α^{n−1} = 0)Product of all `n` roots `= (−1)^{n − 1}`; Form vertices of regular n-gon"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 03  |  HEIGHTS & DISTANCES (APPLICATIONS OF TRIGONOMETRY) Angle of Elevation/Depression, Two-Observation Tower Formula, Shadow Ratio, Flagstaff & m–n Theorem",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Core Concepts & Direct Exam Shortcut Formulas"
          },
          {
            "type": "text",
            "content": "Angle of Elevation vs. Angle of Depression: Horizontal line of sight se upar dekhne par Angle of Elevation (Unnayan Kon) aur neeche dekhne par Angle of Depression (Avanaman Kon) banta hai. Alternate interior angles ke kaaran Angle of Elevation = Angle of Depression hota hai."
          },
          {
            "type": "text",
            "content": "Standard Right-Triangle Ratios (Memorize for 5-Second Calculation):  • 30°–60°–90° Triangle: Sides opposite to (30°, 60°, 90°) are in ratio `1 : √3 : 2`.  • 45°–45°–90° Triangle: Sides opposite to (45°, 45°, 90°) are in ratio `1 : 1 : √2`."
          },
          {
            "type": "table",
            "rows": [
              [
                "Standard Problem Setup",
                "Geometric Condition",
                "Direct 5-Second Formula"
              ],
              [
                "1. Two Observations on Same Side",
                "Tower height h ke base ki taraf d distance chalne par elevation α se β (β > α) ho jaaye:",
                "`d = h (cot α − cot β)`  ⇒  `h = d / (cot α − cot β) = (d sin α sin β) / sin(β − α)`"
              ],
              [
                "2. Two Observations on Opposite Sides",
                "Tower ke dono taraf points se elevation α aur β hon aur unke beech doori d ho:",
                "`d = h (cot α + cot β)`  ⇒  `h = d / (cot α + cot β) = (d sin α sin β) / sin(α + β)`"
              ],
              [
                "3. Complementary Angles (α + β = 90°)",
                "Tower ke base se a aur b distances par elevations complementary (θ and 90° − θ) hon:",
                "`h = √(a · b)` (Geometric Mean of distances — most frequent UP TGT question!)"
              ],
              [
                "4. Flagstaff on a Building",
                "h height ki building par lage flagstaff (x) ke bottom aur top ke elevations α aur β hon:",
                "`x = h (tan β − tan α) / tan α = h (cot α tan β − 1)`"
              ],
              [
                "5. Cloud & Lake Reflection",
                "Lake se h height upar point se cloud ka elevation α aur lake mein reflection ka depression β ho:",
                "`Height of Cloud H = h (tan β + tan α) / (tan β − tan α) = h sin(β + α) / sin(β − α)`"
              ],
              [
                "6. m : n Division Theorem (Cot Rule)",
                "Triangle ke vertex se base ko m : n mein baantne wali line base se θ aur parts ke saath α, β banaye:",
                "`(m + n) cot θ = m cot α − n cot β = n cot B − m cot C`"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  EXPONENTIAL, CIRCULAR & HYPERBOLIC FUNCTIONS & SEPARATION Complex e^z, sin z, cos z, sinh z, cosh z, Osborne's Rule, Complex Logarithm & Real-Imaginary Separation",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Exponential, Circular & Hyperbolic Functions of Complex Variable `z = x + iy`"
          },
          {
            "type": "text",
            "content": "Complex Exponential Function (`e^z`): e^z = e^{x + iy} = e^x (cos y + i sin y). Modulus |e^z| = e^x, Argument arg(e^z) = y. Note: e^z kabhi zero nahi hota (e^z ≠ 0 ∀ z ∈ ℂ), aur yah period `2πi` ke saath periodic hai (e^{z + 2πi} = e^z)."
          },
          {
            "type": "table",
            "rows": [
              [
                "Circular Functions (`sin z, cos z`): Euler's formulas ko complex z ke liye extend karein:  sin z = (e^{iz} − e^{−iz}) / (2i)",
                "cos z = (e^{iz} + e^{−iz}) / 2",
                "tan z = sin z / cos z."
              ],
              [
                "Hyperbolic Functions (`sinh z, cosh z, tanh z`):  sinh z = (e^z − e^{−z}) / 2",
                "cosh z = (e^z + e^{−z}) / 2",
                "tanh z = (e^z − e^{−z}) / (e^z + e^{−z}).  Periodicity: sinh z aur cosh z ka period `2πi` hota hai, jabki tanh z aur coth z ka period `πi` hota hai."
              ],
              [
                "Category",
                "Primary Relations & Identities",
                "Dual / Secondary Forms"
              ],
              [
                "Circular ↔ Hyperbolic Links",
                "sin(iz) = i sinh z; cos(iz) = cosh z; tan(iz) = i tanh z",
                "sinh(iz) = i sin z; cosh(iz) = cos z; tanh(iz) = i tan z"
              ],
              [
                "Hyperbolic Identities (Osborne's Rule)",
                "`cosh²z − sinh²z = 1` (Note the MINUS sign!)1 − tanh²z = sech²z; coth²z − 1 = cosech²z",
                "sinh 2z = 2 sinh z cosh z; cosh 2z = cosh²z + sinh²z = 2cosh²z − 1sinh(A ± B) = sinh A cosh B ± cosh A sinh B"
              ],
              [
                "Complex Logarithm (Log z)",
                "Principal: Log z = ln|z| + i Arg(z) (−π < Arg(z) ≤ π)",
                "General: `log z = ln|z| + i(2nπ + Arg z)` (n ∈ ℤ); Log(−1) = iπ, Log(i) = iπ/2"
              ]
            ]
          },
          {
            "type": "text",
            "content": "4.2 Separation into Real and Imaginary Parts (`u + iv` Master Table)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Complex Function `f(z)`",
                "Real Part `u(x,y)` + Imaginary Part `i v(x,y)`",
                "Modulus / Derivation Shortcut"
              ],
              [
                "1. sin(x + iy)",
                "`sin x cosh y + i cos x sinh y`",
                "|sin(x + iy)|² = sin²x + sinh²y = cosh²y − cos²x"
              ],
              [
                "2. cos(x + iy)",
                "`cos x cosh y − i sin x sinh y` (Minus sign!)",
                "|cos(x + iy)|² = cos²x + sinh²y = cosh²y − sin²x"
              ],
              [
                "3. sinh(x + iy)",
                "`sinh x cos y + i cosh x sin y`",
                "Expand sinh(x + iy) = sinh x cos(iy) + cosh x sin(iy)"
              ],
              [
                "4. cosh(x + iy)",
                "`cosh x cos y + i sinh x sin y`",
                "Expand cosh(x + iy) = cosh x cos(iy) + sinh x sin(iy)"
              ],
              [
                "5. tan(x + iy)",
                "[sin 2x + i sinh 2y] / [cos 2x + cosh 2y]",
                "Multiply numerator & denominator by cos(x − iy)"
              ],
              [
                "6. tanh(x + iy)",
                "[sinh 2x + i sin 2y] / [cosh 2x + cos 2y]",
                "Multiply numerator & denominator by cosh(x − iy)"
              ],
              [
                "7. Principal z^w (a^{x + iy})",
                "a^x [cos(y ln a) + i sin(y ln a)]",
                "Write a^{x+iy} = e^{(x+iy) ln a} = e^{x ln a} · e^{i y ln a}"
              ]
            ]
          },
          {
            "type": "text",
            "content": "WORKED SEPARATION EXAMPLE: `i^i` & `tan⁻¹(x + iy)` Example 1 (`i^i` is Purely Real!): Principal value of i^i = e^{i · Log(i)} = e^{i · (iπ/2)} = e^{i² π/2} = e^{−π/2} (Real part = e^{−π/2}, Imaginary part = 0!). General value = e^{−(4n+1)π/2}. Example 2 (`tan⁻¹(x + iy) = u + iv`): Let x + iy = tan(u + iv) and x − iy = tan(u − iv). Then tan 2u = tan[(u+iv) + (u−iv)] = 2x / (1 − x² − y²) ⇒ u = (1/2) tan⁻¹[2x / (1 − x² − y²)], aur tanh 2v = 2y / (1 + x² + y²) ⇒ v = (1/2) tanh⁻¹[2y / (1 + x² + y²)]."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Topic Area",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Powers & Sq. Root",
        "i^{4k}=1; (1+i)²=2i, (1−i)²=−2i; (1+i)/(1−i)=i",
        "√(a+ib) = ±[√((|z|+a)/2) + i·sgn(b)·√((|z|−a)/2)]"
      ],
      [
        "Modulus & Arg",
        "z·z̄ = |z|²; |z₁+z₂|² + |z₁−z₂|² = 2(|z₁|²+|z₂|²)",
        "Arg(z) ∈ (−π, π]: Q1 α, Q2 π−α, Q3 −(π−α), Q4 −α"
      ],
      [
        "De Moivre & ω",
        "(cos θ + i sin θ)^n = cos nθ + i sin nθ; e^{iθ} = cos θ + i sin θ",
        "1 + ω + ω² = 0, ω³ = 1; n-th roots sum = 0, prod = (−1)^{n−1}"
      ],
      [
        "Heights & Distances",
        "Same side: d = h(cot α − cot β); Opp side: d = h(cot α + cot β)",
        "Complementary angles (α+β=90°): `h = √(ab)`; (m+n)cot θ = m cot α − n cot β"
      ],
      [
        "Circular & Hyperbolic",
        "sin(iz) = i sinh z, cos(iz) = cosh z; cosh²z − sinh²z = 1",
        "Osborne's Rule: Replace sin z → i sinh z, cos z → cosh z"
      ],
      [
        "Separation (u + iv)",
        "sin(x+iy) = sin x cosh y + i cos x sinh y",
        "cos(x+iy) = cos x cosh y − i sin x sinh y; i^i = e^{−π/2} (Real!)"
      ]
    ],
    "traps": [
      {
        "area": "1. cos(x + iy) Imaginary Sign",
        "mistake": "cos(x + iy) = cos x cosh y + i sin x sinh y likh dena.",
        "rule": "cos(x + iy) mein MINUS sign hota hai: `cos x cosh y − i sin x sinh y`!"
      },
      {
        "area": "2. cosh²z − sinh²z = 1 Sign",
        "mistake": "Circular identity ki tarah cosh²z + sinh²z = 1 laga dena.",
        "rule": "Hyperbolic mein `cosh²z − sinh²z = 1` hota hai (cosh²z + sinh²z = cosh 2z)."
      },
      {
        "area": "3. (sin θ + i cos θ)^n De Moivre Trap",
        "mistake": "Seedhe sin nθ + i cos nθ likh dena.",
        "rule": "De Moivre sirf (cos θ + i sin θ)^n par lagta hai; pehle sin θ = cos(π/2 − θ) badlein."
      },
      {
        "area": "4. Q3 Principal Argument Sign",
        "mistake": "z = −1 − i ka principal argument 5π/4 tick kar dena.",
        "rule": "Principal range (−π, π] hai! Q3 mein −(π − α) lagta hai ⇒ `−3π/4`."
      },
      {
        "area": "5. Complex Inequalities (z₁ > z₂)",
        "mistake": "3 + 4i > 2 + i ko modulus dekhkar True tick karna.",
        "rule": "Complex numbers ordered field nahi hain; 3+4i > 2+i meaningless / false hai."
      },
      {
        "area": "6. √(−4) × √(−9) Root Trap",
        "mistake": "√[(−4)(−9)] = √36 = +6 tick kar dena.",
        "rule": "√(−a) = i√a (a > 0): (2i)(3i) = 6i² = −6! (√a √b = √ab fails when both < 0)."
      },
      {
        "area": "7. i^i Real vs. Imaginary",
        "mistake": "i^i ko imaginary number maan lena.",
        "rule": "i^i = e^{i(iπ/2)} = e^{−π/2} ek purely real transcendental number hai!"
      },
      {
        "area": "8. Product of n-th Roots of Unity",
        "mistake": "Sum ki tarah product of n-th roots ko bhi 0 ya 1 likhna.",
        "rule": "Sum = 0, par Product of `n`-th roots of unity `= (−1)^{n − 1}` (+1 for odd n, −1 for even n)."
      },
      {
        "area": "9. Heights & Distances cot α − cot β",
        "mistake": "α < β hone par cot β − cot α laga kar negative height laana.",
        "rule": "Chhote angle ka cot bada hota hai (α < β ⇒ cot α > cot β), isliye `cot α − cot β` lagayein."
      },
      {
        "area": "10. Log(−x) Principal Value (x > 0)",
        "mistake": "Log(−5) ko undefined tick kar dena.",
        "rule": "Complex plane mein Log(−5) = ln 5 + iπ well-defined hota hai!"
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 9,
    "id": "tgt-math-unit-9",
    "title": "GEOMETRY",
    "sections": [
      {
        "title": "SECTION 01  |  BAUDHAYANA–PYTHAGORAS THEOREM & ITS APPLICATIONS Historical Baudhayana Sutras, Pythagorean Triplets, Right-Triangle Altitude Theorems, Apollonius & Stewart's Laws",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Baudhayana–Pythagoras Theorem & Triplet Generation Shortcuts"
          },
          {
            "type": "text",
            "content": "Baudhayana's Statement (~800 BCE, *Baudhayana Sulba Sutra*): *\"Deerghachaturasrasya akshnayaa rajjuh parshvamaani tiryagmaani cha yat prithagbhute kurutastadubhayam karoti\"* — Kisi aayat (rectangle) ke vikarna (diagonal) par bana varg (square), uski dono bhujaon (length & breadth) par bane vargon ke yog ke barabar hota hai: `c² = a² + b²`. Converse: Yadi kisi tribhuj mein c² = a² + b², toh c ke saamne wala kon `90°` hota hai (c² > a² + b² ⇒ Obtuse Δ; c² < a² + b² ⇒ Acute Δ)."
          },
          {
            "type": "text",
            "content": "Primitive Pythagorean Triplets (Direct Memorize): (3, 4, 5), (5, 12, 13), (7, 24, 25), (8, 15, 17), (9, 40, 41), (11, 60, 61), (12, 35, 37), (20, 21, 29). Inke sabhi multiples (k·a, k·b, k·c) bhi right triangles banate hain!"
          },
          {
            "type": "text",
            "content": "Triplet Generator Formulas:  • Odd number `n > 1` ke liye: (n, (n² − 1)/2, (n² + 1)/2) (e.g., n = 9 ⇒ (9, 40, 41)).  • Even number `n > 2` ke liye: (n, (n/2)² − 1, (n/2)² + 1) (e.g., n = 8 ⇒ (8, 15, 17)).  • General Euclid Formula (`m > n`): (m² − n², 2mn, m² + n²)."
          },
          {
            "type": "text",
            "content": "1.2 Right-Triangle Altitude Theorems & Generalized Extensions"
          },
          {
            "type": "table",
            "rows": [
              [
                "Theorem / Configuration",
                "Geometric Setup",
                "Master Formula & Exam Shortcut"
              ],
              [
                "Right-Triangle Altitude (BD ⊥ AC)",
                "Right ΔABC (∠B = 90°) mein hypotenuse AC par perpendicular BD = p dala jaaye (AD = x, CD = y):",
                "• `p² = x · y` (BD² = AD · DC)• `a² = y · c` & `b² = x · c` (AB² = AD·AC)• `p = (a · b) / c` & `1/p² = 1/a² + 1/b²`"
              ],
              [
                "Acute & Obtuse Extensions",
                "Acute ∠C: c² = a² + b² − 2a·(projection)",
                "Obtuse ∠C: c² = a² + b² + 2a·(projection)"
              ],
              [
                "Apollonius' Median Theorem",
                "ΔABC mein side BC = a par median AD = m_a ho:",
                "`AB² + AC² = 2(AD² + BD²) = 2m_a² + a²/2`Sum of squares of medians: `3(a²+b²+c²) = 4(m_a²+m_b²+m_c²)`"
              ],
              [
                "Stewart's Theorem",
                "Cevian AD = d base BC = a ko m (BD) aur n (DC) mein baante (m + n = a):",
                "`b²m + c²n = a(d² + mn)` (Isosceles b=c ⇒ d² = b² − mn)"
              ],
              [
                "Orthogonal Diagonals Quad.",
                "Quadrilateral ABCD ke diagonals AC ⊥ BD par kaatein:",
                "`AB² + CD² = BC² + AD²` (Opposite sides ke squares ka sum equal)"
              ],
              [
                "Interior Point of Rectangle",
                "Rectangle ABCD ke andar/bahar koi bhi point P ho (British Flag Theorem):",
                "`PA² + PC² = PB² + PD²`"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 02  |  CIRCLES: ARCS, SECTORS, CHORDS, TANGENTS, SECANTS & ANGLES Chord-Perpendicular Rules, Inscribed Angles, Cyclic Quadrilaterals, Power of a Point & Alternate Segment Theorem",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Arcs, Sectors, Segments & Chord Properties"
          },
          {
            "type": "text",
            "content": "Arc, Sector & Segment Formulas (Radius `r`, Central Angle `θ` in degrees):  • Arc Length (`l`): (θ / 360°) × 2πr (= r θ_{rad}).  • Area of Sector: (θ / 360°) × πr² = (1/2) l · r.  • Area of Minor Segment: Area of Sector − Area of ΔOAB = r² [(πθ / 360°) − (1/2) sin θ]."
          },
          {
            "type": "text",
            "content": "Fundamental Chord Theorems: (1) Center se chord par dala gaya perpendicular chord ko bisect karta hai (aur vice-versa); (2) Equal chords center se equidistant hoti hain aur center par equal angles subtend karti hain; (3) Two Parallel Chords Distance: Radius r wale circle mein 2a aur 2b lambai ki do parallel chords ke beech doori: Same side of center = |√(r² − a²) − √(r² − b²)|; Opposite sides of center = √(r² − a²) + √(r² − b²)."
          },
          {
            "type": "text",
            "content": "2.2 Angle Theorems, Cyclic Quadrilaterals & Alternate Segment Theorem"
          },
          {
            "type": "table",
            "rows": [
              [
                "Circle Theorem",
                "Geometric Condition",
                "Exact Formula & UP TGT Result"
              ],
              [
                "Central vs. Inscribed Angle",
                "Arc AB center O par 2θ aur circumference par θ banata hai:",
                "∠AOB = 2 ∠ACB; Same segment ke angles equal hote hain; Semicircle ka angle `= 90°`"
              ],
              [
                "Cyclic Quadrilateral (ABCD)",
                "Chaturbhuj ke chaaron vertices ek hi circle par hon:",
                "Opposite angles supplementary: `∠A + ∠C = 180°`, `∠B + ∠D = 180°`; Exterior angle = Interior opposite angle"
              ],
              [
                "Ptolemy's Theorem",
                "Cyclic quadrilateral ABCD ke diagonals AC, BD hon:",
                "`AC · BD = (AB · CD) + (BC · AD)` (Product of diagonals = sum of products of opp. sides)"
              ],
              [
                "Brahmagupta's Area Formula",
                "Cyclic quadrilateral with sides a, b, c, d & 2s = a+b+c+d:",
                "`Area = √[(s − a)(s − b)(s − c)(s − d)]`"
              ],
              [
                "Alternate Segment Theorem",
                "Tangent PTQ aur chord AB ke beech bana angle ∠ABQ:",
                "`∠ABQ = ∠ACB` (Angle in alternate segment) aur `∠ABP = ∠ADB` (Most repeated!)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.3 Tangents, Secants, Power of a Point & Common Tangents"
          },
          {
            "type": "text",
            "content": "Tangent Properties: (1) Contact point par tangent radius ke perpendicular hoti hai (OT ⊥ PT); (2) External point P se khinchi gayi dono tangents ki lambai equal hoti hai (PA = PB = √(d² − r²)); (3) Tangents ke beech angle ∠APB = 180° − ∠AOB; (4) Circle ko circumscribe karne wale quadrilateral ABCD mein `AB + CD = BC + AD` (Pitot's Theorem — agar parallelogram ho toh wah Rhombus ban jaata hai!)."
          },
          {
            "type": "text",
            "content": "Power of a Point (Intersecting Chords & Secants):  • Two Chords `AB, CD` intersect internally/externally at `P`: `PA · PB = PC · PD`.  • Tangent `PT` & Secant `PAB` from external point `P`: `PT² = PA · PB`."
          },
          {
            "type": "table",
            "rows": [
              [
                "Relative Position of Two Circles",
                "Number of Common Tangents",
                "Direct (DCT) & Transverse (TCT) Length"
              ],
              [
                "1. Disjoint Circles (d > r₁ + r₂)",
                "4 tangents (2 Direct + 2 Transverse)",
                "DCT `= √[d² − (r₁ − r₂)²]`",
                "TCT `= √[d² − (r₁ + r₂)²]`"
              ],
              [
                "2. Externally Touching (d = r₁ + r₂)",
                "3 tangents (2 Direct + 1 Common at pt)",
                "DCT `= 2√(r₁ · r₂)`",
                "TCT = 0 (point of contact)"
              ],
              [
                "3. Intersecting Circles (|r₁−r₂| < d < r₁+r₂)",
                "2 tangents (2 Direct only)",
                "DCT = √[d² − (r₁ − r₂)²]",
                "TCT = 0"
              ],
              [
                "4. Internally Touching (d = |r₁ − r₂|)",
                "1 common tangent at contact point",
                "DCT = 0",
                "TCT = 0"
              ],
              [
                "5. One Inside Another (d < |r₁ − r₂|)",
                "0 common tangents",
                "No common tangent possible"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 03  |  CONGRUENCE & SIMILARITY OF LINEAR AND PLANE FIGURES Thales (BPT), Angle Bisector Theorem, Congruence Criteria (SSS/SAS/ASA/AAS/RHS), Similarity & Area-Volume Ratios",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Linear Figures: Parallel Lines, Transversals, Thales (BPT) & Angle Bisector"
          },
          {
            "type": "text",
            "content": "Parallel Lines & Transversal: Corresponding angles equal, Alternate interior/exterior angles equal, Co-interior (allied) angles supplementary (sum = 180°). Intercept Theorem: Teen ya zyada parallel lines kisi transversal par equal intercepts kaat-ti hain toh har transversal par equal intercepts kaat-ti hain."
          },
          {
            "type": "text",
            "content": "Basic Proportionality Theorem (Thales Theorem): ΔABC mein DE ∥ BC (D on AB, E on AC) ⇔ `AD / DB = AE / EC` (also AD / AB = AE / AC = DE / BC). Mid-Point Theorem: Do sides ke mid-points ko milane wali line third side ke parallel aur uski half hoti hai (DE = BC / 2), aur Area(ΔADE) = (1/4) Area(ΔABC)."
          },
          {
            "type": "text",
            "content": "Angle Bisector Theorems (`ΔABC`):  • Internal Angle Bisector (`AD` bisects `∠A`): `AB / AC = BD / DC`, aur length AD = [2bc cos(A/2)] / (b + c) = √(bc − BD·DC).  • External Angle Bisector (`AD'` bisects exterior `∠A`): `AB / AC = BD' / D'C`."
          },
          {
            "type": "text",
            "content": "3.2 Triangle Centers & Congruence vs. Similarity Master Comparison"
          },
          {
            "type": "table",
            "rows": [
              [
                "Center Name",
                "Point of Intersection",
                "Key Angle & Ratio Formulas (UP TGT Favorites)"
              ],
              [
                "Centroid (G)",
                "Intersection of 3 Medians",
                "G har median ko `2 : 1` (vertex : base) mein baant-ta hai; 3 medians triangle ko 6 equal-area triangles mein baant-te hain."
              ],
              [
                "Incenter (I)",
                "Intersection of 3 Angle Bisectors",
                "Equidistant from all 3 sides (r); `∠BIC = 90° + ∠A / 2` (Exterior bisectors: ∠BO'C = 90° − ∠A / 2)."
              ],
              [
                "Circumcenter (O)",
                "Intersection of 3 Perpendicular Bisectors",
                "Equidistant from all 3 vertices (R); `∠BOC = 2 ∠A`. Acute Δ: inside; Right Δ: hypotenuse mid-pt; Obtuse Δ: outside."
              ],
              [
                "Orthocenter (H)",
                "Intersection of 3 Altitudes",
                "`∠BHC = 180° − ∠A`. Right Δ: at right-angled vertex; Euler Line: O, G, H collinear & `HG : GO = 2 : 1`."
              ],
              [
                "Aspect",
                "Congruence of Plane Figures",
                "Similarity of Plane Figures"
              ],
              [
                "Criteria",
                "Congruence (`ΔABC ≅ ΔDEF`): SSS, SAS, ASA, AAS, RHS (Note: AAA and SSA do NOT guarantee congruence!)",
                "Similarity (`ΔABC ~ ΔDEF`): AAA (AA), SSS (proportional sides), SAS (2 sides prop. + included angle equal)"
              ],
              [
                "Linear Ratios",
                "Corresponding sides, altitudes, medians, angle bisectors, perimeters, R, r sab equal (`1 : 1`)",
                "a₁/a₂ = b₁/b₂ = h₁/h₂ = m₁/m₂ = P₁/P₂ = R₁/R₂ = r₁/r₂ = k (Scale factor k)"
              ],
              [
                "Area & Volume Ratios",
                "Area₁ / Area₂ = 1 : 1",
                "`Area₁ / Area₂ = k² = (Side₁ / Side₂)²`",
                "3D Similar Solids: `Vol₁ / Vol₂ = k³`"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  HIGH-YIELD WORKED GEOMETRY PATTERNS & SHORTCUTS Tangent-Secant Chains, Nested Similar Triangles, Trapezium Diagonals & Cyclic Angle Chasing",
        "blocks": [
          {
            "type": "text",
            "content": "5 CLASSIC UP TGT GEOMETRY SHORTCUT PATTERNS (SOLVE IN 15 SECONDS) Pattern 1 (Trapezium Parallel Line & Diagonals): Trapezium ABCD (AB ∥ DC, AB = a, DC = b) mein: (i) Non-parallel sides ke mid-points ko milane wali line EF = (a + b) / 2; (ii) Diagonals ke mid-points ko milane wali line `PQ = |a − b| / 2`; (iii) Diagonals ke intersection O se parallel line `MN = (2ab) / (a + b)` (Harmonic Mean!). Pattern 2 (Two Poles Crossed Wires Height): a aur b unchai ke do khambhon ke top se opposite base ko milane wali lines ke intersection point ki zameen se unchai hamesha `h = (a · b) / (a + b)` hoti hai (khambhon ke beech doori par depend nahi karti!). Pattern 3 (Area of Triangle by Medians): Agar medians ki lambai m₁, m₂, m₃ di ho, toh triangle ka area = (4/3) × Area of triangle formed by sides m₁, m₂, m₃. Pattern 4 (Right Triangle Hypotenuse Rotation): Sides a, b wale right triangle ko hypotenuse c ke about rotate karne par bane double-cone ka Volume = (1/3) π r² c = (π a² b²) / (3c) (kyunki radius r = ab / c). Pattern 5 (Incircle Touching Triangle Sides): ΔABC (BC=a, CA=b, AB=c) ke andar bana incircle sides BC, CA, AB ko D, E, F par touch kare, toh `AF = AE = s − a`, `BD = BF = s − b`, aur `CD = CE = s − c`."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Geometry Topic",
        "Core Formulas & Theorems",
        "1-Line Exam Shortcut"
      ],
      [
        "Baudhayana–Pythagoras",
        "c² = a²+b²; Right Δ alt p: p² = xy, p = ab/c, 1/p² = 1/a²+1/b²",
        "Apollonius: AB²+AC² = 2(AD²+BD²); Stewart: b²m+c²n = a(d²+mn)"
      ],
      [
        "Chords & Power of Pt",
        "PA · PB = PC · PD; Tangent-Secant: `PT² = PA · PB`",
        "Parallel chords distance: |√(r²−a²) ± √(r²−b²)| (− same side, + opp)"
      ],
      [
        "Circles & Cyclic Quad",
        "∠AOB = 2∠ACB; Cyclic: ∠A + ∠C = 180°; Ptolemy: AC·BD = ab + cd",
        "Alternate Segment: ∠ABQ = ∠ACB; Circumscribed quad: AB+CD = BC+AD"
      ],
      [
        "Common Tangents",
        "DCT = √[d²−(r₁−r₂)²]; TCT = √[d²−(r₁+r₂)²]",
        "Touching externally (d = r₁+r₂): `DCT = 2√(r₁r₂)` (3 common tangents)"
      ],
      [
        "Triangle Centers",
        "Centroid G (2:1); Incenter ∠BIC = 90° + A/2",
        "Circumcenter ∠BOC = 2A; Orthocenter ∠BHC = 180° − A; Euler HG:GO = 2:1"
      ],
      [
        "Similarity & Trapezium",
        "Similar Δ: Area₁/Area₂ = (Side₁/Side₂)² = (h₁/h₂)² = (P₁/P₂)²",
        "Trapezium diag mid-pts = |a−b|/2; Crossed poles height = ab/(a+b)"
      ]
    ],
    "traps": [
      {
        "area": "1. AAA & SSA Congruence Trap",
        "mistake": "AAA ya SSA ko triangle congruence criterion tick kar dena.",
        "rule": "AAA Similarity criterion hai, Congruence nahi! Congruence ke 5 rules: SSS, SAS, ASA, AAS, RHS."
      },
      {
        "area": "2. Incenter vs. Orthocenter Angle",
        "mistake": "∠BIC = 180° − A ya ∠BHC = 90° + A/2 mix kar dena.",
        "rule": "Incenter: `∠BIC = 90° + A/2`; Orthocenter: `∠BHC = 180° − A`; Circumcenter: `∠BOC = 2A`."
      },
      {
        "area": "3. Tangent–Secant PT² = PA · PB",
        "mistake": "PT² = PA · AB (chord part AB se multiply) kar dena.",
        "rule": "External point P se dono distances leni hain: `PT² = PA · PB` (PB = PA + AB)."
      },
      {
        "area": "4. Trapezium Diagonals Mid-Points",
        "mistake": "Diagonals ke mid-points ki doori (a + b)/2 likh dena.",
        "rule": "Sides ke mid-points = (a + b)/2; Diagonals ke mid-points `= |a − b| / 2`."
      },
      {
        "area": "5. Similar Triangles Area vs. Side Ratio",
        "mistake": "Sides ka ratio 2 : 3 hone par Areas ka ratio bhi 2 : 3 tick karna.",
        "rule": "Areas ka ratio sides ke square ke barabar hota hai: 2² : 3² = 4 : 9."
      },
      {
        "area": "6. Parallel Chords Distance Sign",
        "mistake": "Center ke ek hi taraf (same side) hone par bhi distances add kar dena.",
        "rule": "Same side of center ⇒ Subtract (|h₁ − h₂|); Opposite sides ⇒ Add (h₁ + h₂)."
      },
      {
        "area": "7. Externally Touching Circles DCT",
        "mistake": "Touching circles mein DCT = r₁ + r₂ tick kar dena.",
        "rule": "Externally touching (d = r₁ + r₂) par `DCT = 2√(r₁ r₂)` hota hai!"
      },
      {
        "area": "8. Euler Line Ratio HG : GO",
        "mistake": "Centroid G ko HG : GO = 1 : 2 mein baantna.",
        "rule": "Orthocenter H se doori duguni hoti hai: `HG : GO = 2 : 1`."
      },
      {
        "area": "9. Right Triangle Altitude p Formula",
        "mistake": "p = (a + b)/c ya 1/p = 1/a + 1/b laga dena.",
        "rule": "Sahi formulas: `p = (a · b) / c` aur `1/p² = 1/a² + 1/b²`."
      },
      {
        "area": "10. Cyclic Parallelogram Theorem",
        "mistake": "Circle ke andar bane parallelogram ko sirf trapezoid maan lena.",
        "rule": "Circle mein inscribed parallelogram hamesha Rectangle hota hai; circumscribed parallelogram Rhombus hota hai!"
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 10,
    "id": "tgt-math-unit-10",
    "title": "COORDINATE GEOMETRY (2D & 3D)",
    "sections": [
      {
        "title": "SECTION 01  |  2D GEOMETRY: STRAIGHT LINES & PAIR OF STRAIGHT LINES Forms of Line, Distance/Image/Foot Shortcuts, Homogeneous 2nd-Degree Equations & General Conic Identification",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Straight Lines: Forms, Angles, Distances & Image/Foot Shortcuts"
          },
          {
            "type": "table",
            "rows": [
              [
                "Topic",
                "Core Equations",
                "Shortcut & Exam Condition"
              ],
              [
                "Forms of a Line",
                "Slope-Intercept: y = mx + c; Point-Slope: y − y₁ = m(x − x₁)Intercept: x/a + y/b = 1; Normal: x cos α + y sin α = p",
                "General ax + by + c = 0: Slope m = −a/b, X-int = −c/a, Y-int = −c/b"
              ],
              [
                "Angle & Parallel/Perp.",
                "tan θ = |(m₁ − m₂) / (1 + m₁m₂)|",
                "Parallel: m₁ = m₂ (a₁/a₂ = b₁/b₂); Perp: `m₁m₂ = −1` (a₁a₂ + b₁b₂ = 0)"
              ],
              [
                "Perpendicular Distances",
                "Point (x₁, y₁) to ax + by + c = 0: d = |ax₁ + by₁ + c| / √(a² + b²)",
                "Two parallel lines ax+by+c₁=0 & ax+by+c₂=0: `d = |c₁ − c₂| / √(a² + b²)`"
              ],
              [
                "Foot of Perp. & Image",
                "For point (x₁, y₁) and line ax + by + c = 0, let k = (ax₁ + by₁ + c)/(a² + b²):",
                "Foot `(h, k)`: (h − x₁)/a = (k − y₁)/b = −kImage `(x', y')`: (x' − x₁)/a = (y' − y₁)/b = −2k (20-sec shortcut!)"
              ],
              [
                "Concurrency & Bisectors",
                "3 lines concurrent ⇔ det([a₁,b₁,c₁; a₂,b₂,c₂; a₃,b₃,c₃]) = 0",
                "Angle Bisectors: (a₁x+b₁y+c₁)/√(a₁²+b₁²) = ±(a₂x+b₂y+c₂)/√(a₂²+b₂²)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.2 Homogeneous Equation of 2nd Degree & General 2nd Degree Equation"
          },
          {
            "type": "text",
            "content": "Homogeneous Equation (`ax² + 2hxy + by² = 0`): Origin (0, 0) se guzarne wali do straight lines y = m₁x aur y = m₂x ko represent karta hai (real & distinct iff h² > ab, coincident iff h² = ab, imaginary iff h² < ab).  • Slopes Relation: m₁ + m₂ = −2h / b aur m₁ m₂ = a / b.  • Angle between lines: `tan θ = |2√(h² − ab) / (a + b)|`. Perpendicular condition: `a + b = 0`; Coincident condition: `h² = ab`.  • Equation of Angle Bisectors: `(x² − y²) / (a − b) = xy / h`."
          },
          {
            "type": "text",
            "content": "General 2nd-Degree Equation (`ax² + 2hxy + by² + 2gx + 2fy + c = 0`):  • Determinant `Δ`: `Δ = abc + 2fgh − af² − bg² − ch²` (= det([a, h, g ; h, b, f ; g, f, c])).  • Pair of Straight Lines Condition: `Δ = 0` (with h² ≥ ab). Point of intersection = [(hf − bg)/(ab − h²), (gh − af)/(ab − h²)] (or solve ∂S/∂x = 0 and ∂S/∂y = 0!).  • Conic Section Identification (`Δ ≠ 0`): Circle: a = b & h = 0; Parabola: h² = ab; Ellipse: h² < ab; Hyperbola: h² > ab (Rectangular Hyperbola: h² > ab & a + b = 0)."
          }
        ]
      },
      {
        "title": "SECTION 02  |  2D CONIC SECTIONS, TANGENTS, NORMALS & POLAR CONICS Standard Conics Master Table, T=0 Tangent Rule, Conditions of Tangency, Director Circle & Polar Equations",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Master Comparison Table of Standard Conic Sections"
          },
          {
            "type": "table",
            "rows": [
              [
                "Conic",
                "Standard Equation",
                "Focus & Directrix",
                "Eccentricity (`e`), LR & Parametric"
              ],
              [
                "Circle",
                "x² + y² = r²Gen: x²+y²+2gx+2fy+c=0",
                "Center (0,0) / (−g, −f)Radius = √(g² + f² − c)",
                "Eccentricity e = 0; Intercepts: X = 2√(g²−c), Y = 2√(f²−c)"
              ],
              [
                "Parabola",
                "y² = 4ax(x² = 4ay vertical)",
                "Vertex (0,0), Focus (a, 0)Directrix: x = −a",
                "e = 1; Latus Rectum `= 4a`; Parametric: (at², 2at); Focal dist = x₁ + a"
              ],
              [
                "Ellipse (a > b)",
                "x²/a² + y²/b² = 1(b² = a²(1 − e²))",
                "Foci (±ae, 0)Directrices: x = ±a/e",
                "e = √(1 − b²/a²) < 1; LR `= 2b²/a`; Sum of focal dist = 2a; Param (a cos θ, b sin θ)"
              ],
              [
                "Hyperbola",
                "x²/a² − y²/b² = 1(b² = a²(e² − 1))",
                "Foci (±ae, 0)Directrices: x = ±a/e",
                "e = √(1 + b²/a²) > 1; LR `= 2b²/a`; Diff of focal dist = 2a; Param (a sec θ, b tan θ)"
              ],
              [
                "Rect. Hyperbola",
                "x² − y² = a² or xy = c²",
                "Asymptotes: y = ±x or x=0, y=0",
                "Eccentricity `e = √2` (always!); Parametric for xy = c²: (ct, c/t)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.2 Universal `T = 0` Tangent Rule, Conditions of Tangency & Normals"
          },
          {
            "type": "text",
            "content": "Universal `T = 0` Rule (Tangent at `(x₁, y₁)` & Chord of Contact from `(x₁, y₁)`): Equation mein x² → x x₁, y² → y y₁, 2xy → x y₁ + y x₁, 2x → x + x₁, 2y → y + y₁ replace karne se T = 0 milta hai! Length of Tangent from (x₁, y₁) to circle S = 0 is `√S₁`, aur Pair of Tangents is `S S₁ = T²`."
          },
          {
            "type": "table",
            "rows": [
              [
                "Conic",
                "Slope-Form Tangent",
                "Condition of Tangency (`y = mx + c`)",
                "Normal / Director Circle"
              ],
              [
                "Circle (x² + y² = r²)",
                "y = mx ± r√(1 + m²)",
                "`c² = r²(1 + m²)`",
                "Director Circle: x² + y² = 2r² (r√2)"
              ],
              [
                "Parabola (y² = 4ax)",
                "y = mx + a/m",
                "`c = a / m`",
                "Normal: y = mx − 2am − am³"
              ],
              [
                "Ellipse (x²/a² + y²/b² = 1)",
                "y = mx ± √(a²m² + b²)",
                "`c² = a²m² + b²`",
                "Director Circle: x² + y² = a² + b²"
              ],
              [
                "Hyperbola (x²/a² − y²/b² = 1)",
                "y = mx ± √(a²m² − b²)",
                "`c² = a²m² − b²`",
                "Director Circle: x² + y² = a² − b² (a > b)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "2.3 Polar Equations of Conics (Focus at Pole)"
          },
          {
            "type": "text",
            "content": "Standard Polar Equation of a Conic (Focus as Pole, Directrix perpendicular to initial line):  `l / r = 1 + e cos θ` (jab directrix pole ke right mein ho)  ya  `l / r = 1 − e cos θ` (left mein ho), jahan l = semi-latus rectum aur e = eccentricity (e = 1 Parabola, e < 1 Ellipse, e > 1 Hyperbola). Agar axis angle α se inclined ho, toh l / r = 1 + e cos(θ − α)."
          },
          {
            "type": "text",
            "content": "Key Polar Properties: (1) Focal chord PSQ ke segments SP = r₁ aur SQ = r₂ ke liye `1/SP + 1/SQ = 2 / l` (Harmonic Mean of focal segments = l!); (2) Directrix equation: l / r = e cos θ; (3) Tangent at θ = α on l/r = 1 + e cos θ: `l / r = e cos θ + cos(θ − α)`."
          }
        ]
      },
      {
        "title": "SECTION 03  |  3D GEOMETRY: LINES, PLANES, SPHERE, CONE & CYLINDER Direction Cosines/Ratios, Skew Lines Shortest Distance, Plane Forms, Sphere Tangency, Right Circular Cone & Cylinder",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Direction Cosines (`l, m, n`), Straight Lines & Planes in 3D"
          },
          {
            "type": "text",
            "content": "Direction Cosines (DCs) & Ratios (DRs): l = cos α, m = cos β, n = cos γ ⇒ `l² + m² + n² = 1` (and sin²α + sin²β + sin²γ = 2). DRs (a, b, c) se DCs: l = ±a / √(a²+b²+c²). Angle between two lines: cos θ = |l₁l₂ + m₁m₂ + n₁n₂| = |a₁a₂ + b₁b₂ + c₁c₂| / [√(Σa₁²) √(Σa₂²)]."
          },
          {
            "type": "text",
            "content": "Equations of a Straight Line in 3D: Symmetric Form: `(x − x₁)/a = (y − y₁)/b = (z − z₁)/c = λ`. Shortest Distance (SD) between Two Skew Lines r⃗ = a⃗₁ + λ b⃗₁ and r⃗ = a⃗₂ + μ b⃗₂: `SD = |(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂)| / |b⃗₁ × b⃗₂|` (Lines coplanar ⇔ SD = 0). Parallel lines (b⃗₁ = b⃗₂ = b⃗): SD = |(a⃗₂ − a⃗₁) × b⃗| / |b⃗|."
          },
          {
            "type": "text",
            "content": "Equations of a Plane: General Form: ax + by + cz + d = 0 (DRs of normal = a, b, c); Intercept Form: x/a + y/b + z/c = 1; Normal Form: lx + my + nz = p. Distance of (x₁, y₁, z₁) from plane = |ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²). Angle between line (a₁, b₁, c₁) and plane (a₂, b₂, c₂): `sin θ = |a₁a₂ + b₁b₂ + c₁c₂| / [√(Σa₁²) √(Σa₂²)]` (Note `sin θ`, NOT cos θ!)."
          },
          {
            "type": "text",
            "content": "3.2 Sphere, Cone & Cylinder Master Table (UP TGT High-Yield)"
          },
          {
            "type": "table",
            "rows": [
              [
                "3D Surface",
                "Standard Equations",
                "Key Geometric Conditions & Formulas"
              ],
              [
                "Sphere",
                "General: x² + y² + z² + 2ux + 2vy + 2wz + d = 0Diameter Form: (x−x₁)(x−x₂)+(y−y₁)(y−y₂)+(z−z₁)(z−z₂)=0",
                "Center `(−u, −v, −w)`, Radius `r = √(u² + v² + w² − d)`Tangent Plane at (x₁,y₁,z₁): T = 0; Plane lx+my+nz=p touches sphere iff p = ±r (for origin-centered sphere)"
              ],
              [
                "Orthogonal Spheres",
                "Two spheres with (u₁, v₁, w₁, d₁) & (u₂, v₂, w₂, d₂)",
                "`2u₁u₂ + 2v₁v₂ + 2w₁w₂ = d₁ + d₂` (Same as 2D circles 2g₁g₂ + 2f₁f₂ = c₁ + c₂!)"
              ],
              [
                "Cone (Vertex at Origin)",
                "Homogeneous 2nd-degree equation ax² + by² + cz² + 2fyz + 2gzx + 2hxy = 0",
                "3 mutually perpendicular generators ⇔ `a + b + c = 0`Right Circular Cone (axis along Z-axis, semi-vertical angle α): `x² + y² = z² tan²α`"
              ],
              [
                "Cylinder",
                "Axis parallel to Z-axis with guiding curve f(x, y) = 0",
                "Right Circular Cylinder (radius r, axis (x−x₁)/l = (y−y₁)/m = (z−z₁)/n):[(x−x₁)² + (y−y₁)² + (z−z₁)²] − [l(x−x₁)+m(y−y₁)+n(z−z₁)]² / (l²+m²+n²) = r²"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  WORKED 2D & 3D SHORTCUT PATTERNS (SOLVE IN 15 SECONDS) Reflection/Foot of Point, Focal Chord Harmonic Mean, Sphere-Plane Section Circle & Cone Generator Condition",
        "blocks": [
          {
            "type": "text",
            "content": "4 CLASSIC UP TGT COORDINATE GEOMETRY SHORTCUTS Shortcut 1 (Image of a Point in Line `x ± y = c` or Axes): Reflection of (x, y) in X-axis = (x, −y); Y-axis = (−x, y); line y = x is `(y, x)`; line y = −x is `(−y, −x)`. Shortcut 2 (Focal Chord of Parabola `y² = 4ax`): Agar focal chord ke endpoints (at₁², 2at₁) aur (at₂², 2at₂) hain, toh hamesha `t₁ t₂ = −1` hota hai! Aur focal chord ki minimum length `4a` (latus rectum) hoti hai. Shortcut 3 (Circle of Intersection of Sphere & Plane): Radius R ke sphere ko center se p perpendicular distance par plane kaat-ta hai, toh bane circle ki radius `r = √(R² − p²)`. Shortcut 4 (Cone with 3 Mutually Perpendicular Generators): Homogeneous cone ax² + by² + cz² + 2fyz + 2gzx + 2hxy = 0 ke paas 3 mutually perpendicular generators honge iff `a + b + c = 0` (sum of coefficients of x², y², z² is zero!). Right circular cone x² + y² = z² tan²α mein 1 + 1 − tan²α = 0 ⇒ tan α = √2!"
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Coordinate Topic",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Straight Lines",
        "d = |ax₁+by₁+c|/√(a²+b²); Parallel d = |c₁−c₂|/√(a²+b²)",
        "Image: (x'−x₁)/a = (y'−y₁)/b = −2(ax₁+by₁+c)/(a²+b²)"
      ],
      [
        "Pair of Lines & Conics",
        "tan θ = |2√(h²−ab)/(a+b)|; Perp: a+b=0; Lines: Δ=0",
        "Parabola h²=ab; Ellipse h²<ab; Hyperbola h²>ab (Δ≠0)"
      ],
      [
        "Conic Tangencies",
        "Circle: c²=r²(1+m²); Parabola: c=a/m",
        "Ellipse: c²=a²m²+b²; Hyperbola: c²=a²m²−b²; Polar: l/r = 1 + e cos θ"
      ],
      [
        "3D Lines & Planes",
        "l²+m²+n²=1; Line-Plane angle: `sin θ = |Σa₁a₂| / (√Σa₁² √Σa₂²)`",
        "Skew Lines SD = |(a⃗₂−a⃗₁)·(b⃗₁×b⃗₂)| / |b⃗₁×b⃗₂|"
      ],
      [
        "Sphere, Cone & Cyl.",
        "Sphere r = √(u²+v²+w²−d); Orthogonal: 2Σu₁u₂ = d₁+d₂",
        "Right Cone: x²+y² = z² tan²α; 3 perp. generators ⇔ `a + b + c = 0`"
      ]
    ],
    "traps": [
      {
        "area": "1. Line & Plane Angle (sin θ vs cos θ)",
        "mistake": "3D Line aur Plane ke beech angle nikaalte waqt cos θ laga dena.",
        "rule": "Two lines / two planes mein cos θ, par Line & Plane mein `sin θ` lagta hai!"
      },
      {
        "area": "2. h² = ab Without Checking Δ ≠ 0",
        "mistake": "h² = ab dekhte hi Parabola tick kar dena jab Δ = 0 ho.",
        "rule": "Agar Δ = 0 aur h² = ab, toh wah Parallel Pair of Lines hai, Parabola nahi!"
      },
      {
        "area": "3. Director Circle of Hyperbola",
        "mistake": "Hyperbola x²/a² − y²/b² = 1 ka director circle x² + y² = a² + b² likhna.",
        "rule": "Ellipse: x² + y² = a² + b²; Hyperbola: `x² + y² = a² − b²` (a > b)."
      },
      {
        "area": "4. Parabola Tangency c = a/m vs am",
        "mistake": "Tangent y = mx + am likh dena (normal ke −2am − am³ se confuse hokar).",
        "rule": "Parabola y² = 4ax par tangent `y = mx + a/m` (c = a/m) hota hai."
      },
      {
        "area": "5. Orthogonal Spheres Condition",
        "mistake": "u₁u₂ + v₁v₂ + w₁w₂ = d₁ + d₂ (2 bhool jaana).",
        "rule": "Sahi condition `2(u₁u₂ + v₁v₂ + w₁w₂) = d₁ + d₂` hai."
      },
      {
        "area": "6. Homogeneous Cone Vertex",
        "mistake": "General 2nd-degree equation ko vertex at origin cone maan lena.",
        "rule": "Vertex at origin (0,0,0) ka cone strictly homogeneous (no x, y, z, const terms) hota hai."
      },
      {
        "area": "7. Parallel Lines Distance Denominator",
        "mistake": "3x + 4y = 5 aur 6x + 8y = 20 mein seedhe |20 − 5|/5 lagana.",
        "rule": "Pehle x, y ke coefficients equal karein: 6x + 8y = 10 & 6x + 8y = 20 ⇒ |20−10|/10 = 1."
      },
      {
        "area": "8. Rectangular Hyperbola Eccentricity",
        "mistake": "xy = c² ki eccentricity √(1 + b²/a²) se alag-alag nikaalna.",
        "rule": "Har Rectangular Hyperbola (x²−y²=a² ya xy=c²) ki eccentricity hamesha `e = √2` hoti hai!"
      },
      {
        "area": "9. sin²α + sin²β + sin²γ for DCs",
        "mistake": "sin²α + sin²β + sin²γ = 1 tick kar dena.",
        "rule": "cos²α + cos²β + cos²γ = 1 ⇒ `sin²α + sin²β + sin²γ = 3 − 1 = 2`!"
      },
      {
        "area": "10. Polar Conic Focal Chord Segments",
        "mistake": "SP + SQ = 2l tick kar dena.",
        "rule": "Focal chord segments SP, SQ ka Harmonic Mean l hota hai: `1/SP + 1/SQ = 2/l`."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 11,
    "id": "tgt-math-unit-11",
    "title": "CALCULUS & DIFFERENTIAL EQUATIONS",
    "sections": [
      {
        "title": "SECTION 01  |  DIFFERENTIAL CALCULUS: DIFFERENTIATION, TANGENTS & NORMALS Standard Derivatives, Implicit/Logarithmic/Parametric Rules, Leibnitz Theorem, Subtangent/Subnormal & Angle of Intersection",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Core Differentiation Rules, Standard Derivatives & Fast Shortcuts"
          },
          {
            "type": "table",
            "rows": [
              [
                "Rule / Type",
                "Standard Formula",
                "UP TGT 5-Second Exam Shortcut"
              ],
              [
                "Algebraic, Exp & Log",
                "d/dx(x^n) = nx^{n−1}; d/dx(e^x) = e^x; d/dx(a^x) = a^x ln a",
                "d/dx(ln x) = 1/x; d/dx(log_a x) = 1 / (x ln a)"
              ],
              [
                "Trigonometric & Inverse",
                "d/dx(sin x)=cos x, (cos x)=−sin x, (tan x)=sec²x",
                "d/dx(sin⁻¹x) = 1/√(1−x²); d/dx(tan⁻¹x) = 1/(1+x²); d/dx(sec⁻¹x) = 1/(|x|√(x²−1))"
              ],
              [
                "Implicit Differentiation",
                "For f(x, y) = 0, use Partial Derivative Shortcut:",
                "`dy/dx = − (∂f / ∂x) / (∂f / ∂y)` (5-second direct formula!)"
              ],
              [
                "Logarithmic & Infinite Series",
                "For y = [f(x)]^{g(x)} or y = √(f(x) + √(f(x) + ...)):",
                "Infinite radical: `dy/dx = f'(x) / (2y − 1)`Infinite power y = x^{x^{x...}}: `dy/dx = y² / [x(1 − y ln x)]`"
              ],
              [
                "Parametric & Derivative wrt g",
                "If x = f(t), y = g(t): dy/dx = (dy/dt) / (dx/dt)",
                "Derivative of f(x) wrt g(x) = f'(x) / g'(x); `d²y/dx² = (y''x' − x''y') / (x')³`"
              ],
              [
                "Leibnitz's n-th Derivative",
                "D^n(u · v) = ^nC₀(D^n u)v + ^nC₁(D^{n−1}u)(Dv) + ...",
                "D^n(e^{ax}) = a^n e^{ax}; D^n(sin(ax+b)) = a^n sin(ax + b + nπ/2)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "1.2 Tangents, Normals, Subtangent/Subnormal & Angle of Intersection"
          },
          {
            "type": "table",
            "rows": [
              [
                "Tangent & Normal Equations at `(x₁, y₁)` (Slope `m = [dy/dx]_{(x₁, y₁)}`):  • Tangent: y − y₁ = m(x − x₁)",
                "Normal: y − y₁ = (−1/m)(x − x₁) (if m = 0, vertical tangent y = y₁ & normal x = x₁).  • Angle of Intersection of Two Curves: tan θ = |(m₁ − m₂) / (1 + m₁m₂)| (Orthogonal curves ⇔ `m₁ m₂ = −1`)."
              ],
              [
                "Lengths of Tangent, Normal, Subtangent & Subnormal (`y₁, m = dy/dx`):  • Length of Subtangent: `|y₁ / m|`",
                "Length of Subnormal: `|y₁ · m|`.  • Length of Tangent: |y₁ √(1 + m²) / m|",
                "Length of Normal: |y₁ √(1 + m²)|.  • Golden Exam Facts: Parabola y² = 4ax mein Subnormal constant (`= 2a`) hota hai; Exponential curve y = b e^{x/a} mein Subtangent constant (`= a`) hota hai!"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 02  |  MAXIMA & MINIMA (ONE VARIABLE) & CURVE TRACING Rolle's & LMVT, 1st/2nd Derivative Tests, Applied Mensuration Extremes & Cartesian/Polar Curve Tracing Rules",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Mean Value Theorems & Maxima–Minima Derivative Tests"
          },
          {
            "type": "text",
            "content": "Rolle's Theorem & Lagrange's Mean Value Theorem (LMVT): Agar f [a, b] par continuous aur (a, b) par differentiable hai: (1) Rolle's: f(a) = f(b) ⇒ ∃ c ∈ (a, b) : f'(c) = 0; (2) LMVT: ∃ c ∈ (a, b) : f'(c) = [f(b) − f(a)] / (b − a)."
          },
          {
            "type": "text",
            "content": "First & Second Derivative Tests (Local Extrema at Critical Point `f'(c) = 0`):  • 2nd Derivative Test: f''(c) < 0 ⇒ Local Maximum; f''(c) > 0 ⇒ Local Minimum; f''(c) = 0 ⇒ Test fails (higher derivative test: first non-zero f^{(n)}(c) — if n odd ⇒ Point of Inflection; if n even ⇒ Max if < 0, Min if > 0).  • Applied Mensuration Extremes (Direct Memorize): (i) Fixed perimeter wale rectangles mein Square ka area maximum hota hai; (ii) Fixed surface area wale open/closed cylinder mein max volume tab hota hai jab `Height = Diameter (h = 2r)`; (iii) Sphere of radius R mein inscribed max-volume cylinder ki height `h = 2R / √3`, aur max-volume cone ki height `h = 4R / 3` hoti hai!"
          },
          {
            "type": "text",
            "content": "2.2 Curve Tracing Rules (Cartesian & Polar Curves)"
          },
          {
            "type": "table",
            "rows": [
              [
                "Tracing Step",
                "Rule / Procedure",
                "Example & Geometric Meaning"
              ],
              [
                "1. Symmetry",
                "• Even powers of y only ⇒ Symmetric about X-axis (y² = 4ax)• Even powers of x only ⇒ Symmetric about Y-axis (x² = 4ay)",
                "• Both x, y even powers ⇒ Symmetric about both axes (x²/a²+y²/b²=1)• f(y, x) = f(x, y) ⇒ Symmetric about `y = x` (x³+y³=3axy)"
              ],
              [
                "2. Origin & Tangents at Origin",
                "Put (0,0): if satisfied, curve passes through origin",
                "Equate lowest-degree terms to `0` to get tangents at origin! (e.g., y² = x²(1−x) ⇒ y = ±x Node)"
              ],
              [
                "3. Singular / Double Points",
                "Two branches pass through (x₀, y₀) with slopes m₁, m₂:",
                "• Node: Real & distinct tangents (m₁ ≠ m₂)• Cusp: Real & coincident tangents (m₁ = m₂)• Conjugate (Isolated) Point: Imaginary tangents"
              ],
              [
                "4. Asymptotes",
                "Lines touching curve at ∞ (x → ∞ or y → ∞)",
                "Parallel to X-axis: equate coeff of highest power of x to 0; Parallel to Y-axis: highest power of y to 0"
              ],
              [
                "5. Standard Curves",
                "Folium of Descartes: x³ + y³ = 3axy (loop in Q1, asymptote x+y+a=0)",
                "Cissoid: y²(2a−x) = x³ (cusp at origin); Cardioid: r = a(1 ± cos θ)"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 03  |  INTEGRAL CALCULUS: METHODS, DEFINITE INTEGRALS & APPLICATIONS Substitution, ILATE Integration by Parts, Partial Fractions, King's Property, Wallis Formula, Area & Cylinder/Cone/Sphere",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Indefinite Integration: Substitution, By Parts & Partial Fractions"
          },
          {
            "type": "table",
            "rows": [
              [
                "Method",
                "Core Formula",
                "Exam Shortcut"
              ],
              [
                "Standard Substitution Shortcuts",
                "∫ f'(x) / f(x) dx = ln|f(x)| + C∫ [f(x)]^n f'(x) dx = [f(x)]^{n+1} / (n+1) + C",
                "∫ dx / (x² + a²) = (1/a) tan⁻¹(x/a); ∫ dx / √(a² − x²) = sin⁻¹(x/a)∫ dx / (x² − a²) = [1/(2a)] ln|(x−a)/(x+a)|"
              ],
              [
                "Integration by Parts (ILATE)",
                "∫ u · v dx = u ∫ v dx − ∫ [u' · (∫ v dx)] dx",
                "Choose u by `ILATE` (Inverse, Log, Algebraic, Trig, Exponential)Golden `e^x` Trick: `∫ e^x [f(x) + f'(x)] dx = e^x f(x) + C`"
              ],
              [
                "Partial Fractions Templates",
                "Linear (x−a)(x−b): A/(x−a) + B/(x−b)Repeated (x−a)²: A/(x−a) + B/(x−a)²",
                "Irreducible quadratic (x²+bx+c): (Ax + B) / (x² + bx + c)Cover-Up Trick: A = [(x−a)·P(x)/Q(x)]_{x=a}"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.2 Definite Integrals, Wallis Formula & Area Under Plane Curves"
          },
          {
            "type": "text",
            "content": "Golden Definite Integral Properties (Solve in 10 Seconds):  • King's Property (`P4`): `∫_a^b f(x) dx = ∫_a^b f(a + b − x) dx` (Specifically ∫_0^a f(x) dx = ∫_0^a f(a − x) dx — e.g., ∫_0^{π/2} sin^n x / (sin^n x + cos^n x) dx = π / 4!).  • Even / Odd Function (`P7`): ∫_{−a}^a f(x) dx = 2 ∫_0^a f(x) dx if f(−x) = f(x) (Even), and `0` if f(−x) = −f(x) (Odd).  • Wallis Reduction Formula (`n ≥ 2`): `∫_0^{π/2} sin^n x dx = ∫_0^{π/2} cos^n x dx = [(n−1)(n−3)...] / [n(n−2)...] × K`, jahan `K = π/2` (if n is even) aur `K = 1` (if n is odd)."
          },
          {
            "type": "text",
            "content": "Area Under Plane Curves (Direct Shortcuts):  • Area bounded by y = f(x), X-axis, x = a, x = b: A = ∫_a^b |y| dx.  • Two Parabolas (`y² = 4ax` & `x² = 4by`): Enclosed Area = (16 a b) / 3.  • Parabola (`y² = 4ax`) & Line (`y = mx`): Enclosed Area = (8 a²) / (3 m³).  • Ellipse (`x²/a² + y²/b² = 1`): Total Area = π a b (Circle = π r²)."
          },
          {
            "type": "text",
            "content": "3.3 Volume & Surface Area of Cylinder, Cone & Sphere (Solids of Revolution)"
          },
          {
            "type": "table",
            "rows": [
              [
                "3D Solid",
                "Curved & Total Surface Area",
                "Volume & Revolution Formula"
              ],
              [
                "Right Circular Cylinder(Radius r, Height h)",
                "Curved Surface Area (CSA) = 2πrhTotal Surface Area (TSA) = 2πr(r + h)",
                "Volume `V = π r² h` (Generated by rotating rectangle r × h about side h)"
              ],
              [
                "Right Circular Cone(Radius r, Height h, Slant l)",
                "l = √(r² + h²); CSA = π r lTSA = π r (l + r)",
                "Volume `V = (1/3) π r² h` (Generated by rotating right Δ about height h)"
              ],
              [
                "Sphere & Hemisphere(Radius R)",
                "Sphere SA = 4π R²Hemisphere CSA = 2π R², TSA = 3π R²",
                "Sphere `V = (4/3) π R³`; Hemisphere V = (2/3) π R³ (Semicircle rotation)"
              ],
              [
                "Frustum of a Cone(Radii R, r, Height h)",
                "l = √[h² + (R − r)²]CSA = π (R + r) l",
                "Volume `V = (1/3) π h (R² + r² + Rr)`"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 04  |  DIFFERENTIAL EQUATIONS & LINEAR MOTION UNDER GRAVITY Order & Degree, Formation, Variable Separable, Homogeneous, Linear (IF), Exact DE, 2nd-Order Constant Coeff & Gravity",
        "blocks": [
          {
            "type": "text",
            "content": "4.1 Order, Degree, Formation & First-Order Differential Equations"
          },
          {
            "type": "text",
            "content": "Order & Degree: Order = highest derivative ki koti (d^n y / dx^n). Degree = highest derivative ki highest positive integral power after clearing radicals and fractions from derivatives! (Agar sin(dy/dx), e^{dy/dx}, ya ln(dy/dx) present ho, toh Degree is NOT DEFINED). Formation: n independent arbitrary constants wali family se n-th order ki DE banti hai."
          },
          {
            "type": "table",
            "rows": [
              [
                "1st-Order DE Type",
                "Standard Form",
                "Solution Method / Integrating Factor"
              ],
              [
                "1. Variable Separable",
                "f(x) dx + g(y) dy = 0",
                "Integrate directly: ∫ f(x) dx + ∫ g(y) dy = C"
              ],
              [
                "2. Homogeneous DE",
                "dy/dx = f(x, y) / g(x, y) (same degree)",
                "Put `y = v x` ⇒ v + x(dv/dx) = F(v) ⇒ Separate v and x"
              ],
              [
                "3. Linear DE (Leibnitz)",
                "dy/dx + P(x) y = Q(x)",
                "`IF = e^{∫ P dx}`; Solution: `y · (IF) = ∫ Q · (IF) dx + C`"
              ],
              [
                "4. Bernoulli's Equation",
                "dy/dx + P(x) y = Q(x) y^n",
                "Divide by y^n, put `y^{1 − n} = v` to reduce to Linear DE"
              ],
              [
                "5. Exact DE",
                "M dx + N dy = 0 is Exact iff `∂M/∂y = ∂N/∂x`",
                "Sol: ∫_{(y const)} M dx + ∫ (terms of N free from x) dy = C"
              ]
            ]
          },
          {
            "type": "text",
            "content": "4.2 Simple Second-Order DEs (`d²y/dx² + P dy/dx + Q y = 0`) & Motion Under Gravity"
          },
          {
            "type": "text",
            "content": "Auxiliary Equation (`m² + Pm + Q = 0`) for Homogeneous 2nd-Order Linear DE:  • Real & distinct roots `m₁ ≠ m₂`: y = C₁ e^{m₁x} + C₂ e^{m₂x}.  • Real & equal roots `m₁ = m₂ = m`: y = (C₁ + C₂ x) e^{mx}.  • Complex conjugate roots `α ± iβ`: y = e^{αx} (C₁ cos βx + C₂ sin βx) (Specifically `d²y/dx² + ω² y = 0` ⇒ `y = C₁ cos ωx + C₂ sin ωx` — SHM equation!)."
          },
          {
            "type": "text",
            "content": "Linear Motion Under Gravity (`d²s/dt² = ±g`):  • Free Fall from Rest (`u = 0`): v = gt, s = (1/2) gt², v² = 2gs (g ≈ 9.8 m/s² or 32 ft/s²).  • Projected Vertically Upward (`u` initial velocity): v = u − gt, h = ut − (1/2) gt², v² = u² − 2gh. Max Height `H = u² / (2g)`, Time of Ascent `= u / g`, Total Time of Flight `= 2u / g`.  • Motion in Resisting Medium (`dv/dt = g − kv`): Terminal velocity v_T = g / k (jab dv/dt = 0)."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Calculus Topic",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Differentiation Shortcuts",
        "Implicit: dy/dx = −f_x/f_y; Infinite radical: f'(x)/(2y−1)",
        "y = x^{x^{x...}} ⇒ y² / [x(1−y ln x)]; Subtangent = |y/m|, Subnormal = |ym|"
      ],
      [
        "Maxima & Minima",
        "f'(c)=0: f''(c)<0 Max, f''(c)>0 Min; Rolle's f(a)=f(b) ⇒ f'(c)=0",
        "Cylinder max vol (fixed SA): h = 2r; Sphere inscribed max cone h = 4R/3"
      ],
      [
        "Integration & Wallis",
        "∫ e^x[f(x)+f'(x)]dx = e^x f(x); King's: ∫_0^a f(x)dx = ∫_0^a f(a−x)dx",
        "Wallis ∫_0^{π/2} sin^n x dx: [(n−1)(n−3)...]/[n(n−2)...] × K (K=π/2 even, 1 odd)"
      ],
      [
        "Area & 3D Solids",
        "Two parabolas y²=4ax, x²=4by: Area = 16ab/3; Ellipse = πab",
        "Vol: Cylinder πr²h, Cone (1/3)πr²h, Sphere (4/3)πR³; Cone CSA = πrl"
      ],
      [
        "1st-Order DEs",
        "Linear dy/dx + Py = Q: IF = e^{∫Pdx}, y(IF) = ∫Q(IF)dx + C",
        "Homogeneous: y = vx; Exact: ∂M/∂y = ∂N/∂x; y' + Py = Qy^n ⇒ v = y^{1−n}"
      ],
      [
        "2nd-Order DE & Gravity",
        "y'' + ω²y = 0 ⇒ y = C₁ cos ωx + C₂ sin ωx",
        "Vertical throw: H_{max} = u²/(2g), Time of flight = 2u/g; Terminal vel v_T = g/k"
      ]
    ],
    "traps": [
      {
        "area": "1. Degree of DE with sin(dy/dx)",
        "mistake": "d²y/dx² + sin(dy/dx) = 0 ki degree 1 tick kar dena.",
        "rule": "DE polynomial in derivatives nahi hai ⇒ Order = 2, par Degree = Not Defined!"
      },
      {
        "area": "2. Radical Powers in DE Degree",
        "mistake": "[1 + (dy/dx)²]^{3/2} = k d²y/dx² ki degree 1 likhna.",
        "rule": "Squaring both sides: [1 + (y')²]³ = k² (y'')² ⇒ `y''` ki power `2` ⇒ Degree `= 2`!"
      },
      {
        "area": "3. ∫_{−a}^a f(x) dx Odd Function Trap",
        "mistake": "Limit check kiye bina direct integrate karne lagna.",
        "rule": "Agar f(−x) = −f(x) (e.g., x³ cos x, sin⁵x), toh `∫_{−a}^a f(x) dx = 0` in 1 second!"
      },
      {
        "area": "4. Wallis Formula K = π/2 vs 1",
        "mistake": "Odd power n mein bhi π/2 multiply kar dena.",
        "rule": "Even `n` mein K = π/2; Odd `n` mein K = 1 (koi π nahi aata!)."
      },
      {
        "area": "5. Area Below X-axis Sign",
        "mistake": "Negative integral value ko hi area tick kar dena.",
        "rule": "Area hamesha positive hota hai: `A = ∫_a^b |y| dx` (axis crossing par split karein)."
      },
      {
        "area": "6. d/dx(a^x) vs d/dx(x^a)",
        "mistake": "d/dx(a^x) = x a^{x−1} likh dena.",
        "rule": "a^x exponential hai: `d/dx(a^x) = a^x ln a`!"
      },
      {
        "area": "7. Integrating Factor Sign (dy/dx − Py)",
        "mistake": "dy/dx − (2/x)y = x² mein IF = e^{∫(2/x)dx} = x² lena.",
        "rule": "Sign saath lein: P = −2/x ⇒ IF = e^{−2 ln x} = 1/x²!"
      },
      {
        "area": "8. Subtangent vs. Subnormal Formula",
        "mistake": "Subtangent ko |y · m| aur Subnormal ko |y / m| likhna.",
        "rule": "Subtangent `= |y / m|` (divide by slope); Subnormal `= |y · m|` (multiply by slope)."
      },
      {
        "area": "9. ∫ dx / (x² − a²) vs ∫ dx / (a² − x²)",
        "mistake": "Numerator mein (x − a) aur (a − x) ka sign ulta karna.",
        "rule": "x² − a²: [1/(2a)] ln|(x−a)/(x+a)|; `a² − x²`: `[1/(2a)] ln|(a+x)/(a−x)|`."
      },
      {
        "area": "10. Curve Tracing Lowest-Degree Terms",
        "mistake": "Origin par tangents ke liye highest-degree terms ko 0 karna.",
        "rule": "Origin par tangents ke liye LOWEST-degree terms ko 0 karte hain (highest se asymptotes!)."
      }
    ],
    "mcqCount": 30
  },
  {
    "unitNumber": 12,
    "id": "tgt-math-unit-12",
    "title": "VECTOR ANALYSIS & MECHANICS",
    "sections": [
      {
        "title": "SECTION 01  |  VECTOR ANALYSIS: ALGEBRA, DOT/CROSS & TRIPLE PRODUCTS Types of Vectors, Relative Velocity, Dot & Cross Products, Scalar/Vector Triple Products, Work & Torque",
        "blocks": [
          {
            "type": "text",
            "content": "1.1 Types of Vectors, Modulus, Direction Cosines & Relative Velocity"
          },
          {
            "type": "text",
            "content": "Types of Vectors: Position Vector of P(x, y, z) wrt origin O: r⃗ = x î + y ĵ + z k̂, Modulus |r⃗| = √(x² + y² + z²). Displacement Vector from A(r⃗₁) to B(r⃗₂): AB⃗ = r⃗₂ − r⃗₁. Free Vector: Magnitude aur direction fixed ho, par initial point free ho (parallel shift allowed). Unit Vector: â = a⃗ / |a⃗| (|â| = 1)."
          },
          {
            "type": "text",
            "content": "Direction Cosines & Section Formula: DCs of r⃗ = x î + y ĵ + z k̂ are l = x/|r⃗|, m = y/|r⃗|, n = z/|r⃗| with `l² + m² + n² = 1`. Section formula (m : n): Internal = (m b⃗ + n a⃗)/(m + n); External = (m b⃗ − n a⃗)/(m − n)."
          },
          {
            "type": "text",
            "content": "Addition, Subtraction & Relative Velocity: Triangle / Parallelogram Law: R = |a⃗ + b⃗| = √(a² + b² + 2ab cos θ), direction tan α = (b sin θ)/(a + b cos θ). Relative Velocity: Velocity of A wrt B is `v⃗_{AB} = v⃗_A − v⃗_B` (|v⃗_{AB}| = √(v_A² + v_B² − 2 v_A v_B cos θ)). River-Boat crossing shortest time: t_{min} = d / v_b (perpendicular to bank); shortest path (zero drift): sin θ = v_r / v_b (v_b > v_r)."
          },
          {
            "type": "text",
            "content": "1.2 Scalar (Dot), Vector (Cross) & Triple Products Master Table"
          },
          {
            "type": "table",
            "rows": [
              [
                "Product Type",
                "Core Formula",
                "Geometric & Mechanics Application"
              ],
              [
                "Scalar (Dot) Product (a⃗ · b⃗)",
                "a⃗ · b⃗ = |a⃗||b⃗| cos θ = a₁b₁ + a₂b₂ + a₃b₃",
                "Commutative; Perp ⇔ `a⃗ · b⃗ = 0`; Projection of a⃗ on b⃗ = (a⃗ · b⃗) / |b⃗|Work Done: `W = F⃗ · d⃗`"
              ],
              [
                "Vector (Cross) Product (a⃗ × b⃗)",
                "a⃗ × b⃗ = |a⃗||b⃗| sin θ n̂ = det([î,ĵ,k̂ ; a₁,a₂,a₃ ; b₁,b₂,b₃])",
                "Anti-commutative (a⃗×b⃗ = −b⃗×a⃗); Parallel/Collinear ⇔ `a⃗ × b⃗ = 0⃗`Area of ∥gram = |a⃗ × b⃗|; Area of Δ = (1/2)|a⃗ × b⃗|; Torque `τ⃗ = r⃗ × F⃗`"
              ],
              [
                "Lagrange's Identity",
                "|a⃗ × b⃗|² + (a⃗ · b⃗)² = |a⃗|² |b⃗|²",
                "Direct relation between dot and cross product magnitudes"
              ],
              [
                "Scalar Triple Product ([a⃗ b⃗ c⃗])",
                "[a⃗ b⃗ c⃗] = a⃗ · (b⃗ × c⃗) = det([a₁,a₂,a₃ ; b₁,b₂,b₃ ; c₁,c₂,c₃])",
                "Volume of Parallelepiped = |[a⃗ b⃗ c⃗]|; Tetrahedron = (1/6)|[a⃗ b⃗ c⃗]|Coplanar ⇔ `[a⃗ b⃗ c⃗] = 0`; Cyclic shift equal: [a⃗ b⃗ c⃗] = [b⃗ c⃗ a⃗] = [c⃗ a⃗ b⃗]"
              ],
              [
                "Vector Triple Product (a⃗ × (b⃗ × c⃗))",
                "`a⃗ × (b⃗ × c⃗) = (a⃗ · c⃗)b⃗ − (a⃗ · b⃗)c⃗` (BAC − CAB Rule!)",
                "Lies in plane of b⃗ and c⃗; Not associative: (a⃗×b⃗)×c⃗ ≠ a⃗×(b⃗×c⃗)Identity: î × (a⃗ × î) + ĵ × (a⃗ × ĵ) + k̂ × (a⃗ × k̂) = 2 a⃗"
              ]
            ]
          }
        ]
      },
      {
        "title": "SECTION 02  |  STATICS: FORCES IN EQUILIBRIUM, CENTRE OF GRAVITY & CATENARY Resultant of Forces, Lami's & Triangle Laws, General Equilibrium Conditions, CG of Solids & Common Catenary",
        "blocks": [
          {
            "type": "text",
            "content": "2.1 Composition/Resolution of Forces, Lami's Theorem & Equilibrium"
          },
          {
            "type": "text",
            "content": "Resultant & Resolution of Forces: Two forces P, Q at angle α: Resultant R = √(P² + Q² + 2PQ cos α), tan θ = (Q sin α)/(P + Q cos α). Special cases: α = 0° ⇒ R_{max} = P + Q; α = 180° ⇒ R_{min} = |P − Q|; α = 90° ⇒ R = √(P² + Q²); P = Q ⇒ R = 2P cos(α/2) along angle bisector. Resolved parts of force F at angle θ: X = F cos θ, Y = F sin θ (R = √[(ΣX)² + (ΣY)²])."
          },
          {
            "type": "text",
            "content": "Triangle Law & Lami's Theorem (Three Coplanar Concurrent Forces in Equilibrium):  • Triangle Law of Forces: Agar 3 coplanar concurrent forces ek triangle ki 3 sides dwara taken in order represent ki jaayein, toh ve equilibrium mein hote hain.  • Lami's Theorem: Agar 3 coplanar concurrent forces P, Q, R equilibrium mein hain aur unke saamne ke angles α, β, γ hain (α + β + γ = 360°), toh: `P / sin α = Q / sin β = R / sin γ`."
          },
          {
            "type": "text",
            "content": "General Conditions of Equilibrium (Coplanar Non-Concurrent Forces): (1) Algebraic sum of resolved parts along two perpendicular axes is zero: `ΣX = 0` and `ΣY = 0`; (2) Algebraic sum of moments about any point in the plane is zero: `ΣM = 0` (Varignon's Theorem: Moment of resultant = sum of moments of components)."
          },
          {
            "type": "text",
            "content": "2.2 Centre of Gravity (CG) & Common Catenary Master Tables"
          },
          {
            "type": "table",
            "rows": [
              [
                "Uniform Body",
                "CG Position (Formula 1)",
                "CG Position (Formula 2)"
              ],
              [
                "Triangular Lamina",
                "At Centroid G (h/3 from base along median)",
                "Uniform Rod (length L): At mid-point L/2"
              ],
              [
                "Semicircular Wire vs. Plate",
                "Wire (Arc): `2r / π` from center",
                "Plate (Disc): `4r / (3π)` from center (Trap Alert!)"
              ],
              [
                "Solid Cone vs. Hollow Cone",
                "Solid Cone: `h / 4` from base (3h/4 from vertex)",
                "Hollow Cone: `h / 3` from base (2h/3 from vertex)"
              ],
              [
                "Solid vs. Hollow Hemisphere",
                "Solid Hemisphere: `3r / 8` from base",
                "Hollow Hemisphere (Shell): `r / 2` from base"
              ]
            ]
          },
          {
            "type": "text",
            "content": "COMMON CATENARY MASTER FORMULAS (HIGH-YIELD UP TGT STATICS) 1. Intrinsic & Cartesian Equations: Uniform flexible inextensible string hanging freely under gravity (w = weight per unit length, T₀ = w c = horizontal tension at lowest vertex (0, c)): Intrinsic: `s = c tan ψ`; Cartesian: `y = c cosh(x / c)`. 2. Key Relations (`y, s, c, ψ, T`): `y² = c² + s²`; `y = c sec ψ`; `s = c sinh(x / c)`; `x = c ln(sec ψ + tan ψ) = c ln((y + s)/c)`. 3. Tension at Any Point `P(x, y)`: `T = w · y` (T cos ψ = T₀ = wc and T sin ψ = ws)."
          }
        ]
      },
      {
        "title": "SECTION 03  |  DYNAMICS: PROJECTILE, ACCELERATION COMPONENTS & WORK–ENERGY–POWER Projectile on Horizontal/Inclined Plane, Radial-Transverse & Tangential-Normal Components & MKS Work-Energy-Power",
        "blocks": [
          {
            "type": "text",
            "content": "3.1 Motion in a Vertical Plane Under Gravity & Projectile Motion"
          },
          {
            "type": "table",
            "rows": [
              [
                "Projectile Parameter",
                "Exact Formula",
                "Special Cases & Exam Shortcuts"
              ],
              [
                "Equation of Trajectory",
                "y = x tan α − [g x² / (2 u² cos²α)] = x tan α (1 − x / R)",
                "Parabolic path; Vertex (R/2, H); Latus Rectum = (2 u² cos²α) / g"
              ],
              [
                "Time of Flight (T)",
                "`T = (2 u sin α) / g`",
                "Time to reach max height = (u sin α) / g"
              ],
              [
                "Maximum Height (H)",
                "`H = (u² sin²α) / (2g)`",
                "At highest point: v_y = 0, v_x = u cos α (min speed), KE = KE₀ cos²α"
              ],
              [
                "Horizontal Range (R)",
                "`R = (u² sin 2α) / g`",
                "Max Range `R_{max} = u² / g` at `α = 45°` (H = R_{max}/4); Same R for α & 90°−α"
              ],
              [
                "Inclined Plane (inclination β)",
                "T = 2u sin(α−β) / (g cos β)R = u² [sin(2α−β) − sin β] / (g cos²β)",
                "Max Range up incline: `R_{max} = u² / [g(1 + sin β)]` at α = π/4 + β/2Down incline: replace β → −β (R_{max} = u² / [g(1 − sin β)])"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.2 Radial & Transverse + Tangential & Normal Velocity & Acceleration"
          },
          {
            "type": "table",
            "rows": [
              [
                "Coordinate System",
                "Velocity Components",
                "Acceleration Components (UP TGT Must-Memorize)"
              ],
              [
                "Radial & Transverse(Polar (r, θ))",
                "• Radial Velocity v_r = dr/dt = ṙ• Transverse Velocity v_θ = r(dθ/dt) = r θ̇",
                "• Radial Accel `a_r = r̈ − r θ̇²`• Transverse Accel `a_θ = (1/r) d/dt(r² θ̇) = r θ̈ + 2 ṙ θ̇`"
              ],
              [
                "Tangential & Normal(Intrinsic (s, ψ))",
                "• Tangential Velocity v_t = ds/dt = v• Normal Velocity v_n = 0 (always!)",
                "• Tangential Accel `a_t = dv/dt = v(dv/ds) = d²s/dt²`• Normal (Centripetal) Accel `a_n = v² / ρ` (ρ = ds/dψ radius of curvature)"
              ]
            ]
          },
          {
            "type": "text",
            "content": "3.3 Work, Energy & Power Calculations in MKS (SI) System"
          },
          {
            "type": "text",
            "content": "Work (`W`): W = F⃗ · s⃗ = F s cos θ. MKS / SI Unit: Joule (`J = N·m = kg·m²/s²`) (1 J = 10⁷ ergs). Work done by conservative force (gravity, spring) is path-independent (W_{gravity} = −mgh; W_{spring} = (1/2)k(x₁² − x₂²))."
          },
          {
            "type": "text",
            "content": "Kinetic Energy (`KE`), Potential Energy (`PE`) & Work-Energy Theorem: KE = (1/2) m v² = p² / (2m) (where momentum p = mv). Gravitational PE = mgh. Work-Energy Theorem: `W_{net} = ΔKE = (1/2) m v² − (1/2) m u²`. Conservation of Mechanical Energy: KE₁ + PE₁ = KE₂ + PE₂."
          },
          {
            "type": "text",
            "content": "Power (`P`) & MKS Conversions: P = dW / dt = F⃗ · v⃗ = F v cos θ. MKS / SI Unit: Watt (`W = J/s`); `1 Horse Power (HP) = 746 Watts`; `1 kWh = 3.6 × 10⁶ Joules`. Pump lifting water of mass m to height h with exit speed v in time t: `P = [mgh + (1/2)mv²] / t`."
          }
        ]
      },
      {
        "title": "SECTION 04  |  WORKED VECTOR & MECHANICS SHORTCUTS (SOLVE IN 15 SECONDS) Projectile Range-Height Link, River Crossing, Catenary Sag & Pump Power Tricks",
        "blocks": [
          {
            "type": "text",
            "content": "4 CLASSIC UP TGT VECTOR & MECHANICS SHORTCUTS Shortcut 1 (Projectile `R` and `H` Universal Relation): `R = 4 H cot α` (ya tan α = 4H / R). Jab R = H ho, toh tan α = 4 ⇒ α = tan⁻¹(4); jab R = 4H ho, toh α = 45° (maximum range!). Shortcut 2 (Two Complementary Angles `α` and `90° − α`): Same speed u se α aur 90° − α par fenkne par Range R equal hoti hai, aur unki max heights H₁, H₂ tatha times of flight T₁, T₂ mein: `R = 4√(H₁ H₂)` aur `T₁ T₂ = 2R / g`. Shortcut 3 (Common Catenary Sag & Span): Span 2l aur sag d (small dip) wale uniform wire ke liye `c ≈ l² / (2d)` aur max tension T ≈ w · c ≈ (w l²) / (2d). Shortcut 4 (Recoil & Bullet-Block Impact): Bullet of mass m, velocity v block of mass M mein dhas jaaye (inelastic), toh common velocity V = mv / (M + m) aur fraction of KE lost = M / (M + m)."
          }
        ]
      }
    ],
    "cheatSheet": [
      [
        "Unit Sub-Topic",
        "Core Formulas (Must Memorize)",
        "1-Line Exam Shortcut"
      ],
      [
        "Vector Products",
        "a⃗·b⃗ = ab cos θ; |a⃗×b⃗| = ab sin θ; [a⃗ b⃗ c⃗] = 0 (Coplanar)",
        "a⃗×(b⃗×c⃗) = (a⃗·c⃗)b⃗ − (a⃗·b⃗)c⃗; Work = F⃗·d⃗; Torque = r⃗×F⃗"
      ],
      [
        "Statics & Lami's",
        "R = √(P²+Q²+2PQ cos α); Lami: P/sin α = Q/sin β = R/sin γ",
        "Equilibrium: ΣX = 0, ΣY = 0, ΣM = 0; Resultant = √[(ΣX)²+(ΣY)²]"
      ],
      [
        "CG & Catenary",
        "Solid Cone h/4, Hollow h/3; Solid Hemi 3r/8, Hollow r/2",
        "Catenary: s = c tan ψ, y = c cosh(x/c), y² = c² + s², `T = w y`"
      ],
      [
        "Projectile Motion",
        "T = 2u sin α/g; H = u²sin²α/(2g); R = u²sin 2α/g",
        "R_{max} = u²/g (45°); R = 4H cot α; Incline R_{max} = u²/[g(1+sin β)]"
      ],
      [
        "Accel. Components",
        "Radial: r̈ − r θ̇²; Transverse: (1/r) d/dt(r² θ̇)",
        "Tangential: dv/dt = v(dv/ds); Normal: `v² / ρ` (v_n = 0)"
      ],
      [
        "Work, Energy, Power",
        "W = F s cos θ (Joule); KE = p²/(2m); W_{net} = ΔKE",
        "P = F⃗·v⃗ (Watt); `1 HP = 746 W`; 1 kWh = 3.6 × 10⁶ J"
      ]
    ],
    "traps": [
      {
        "area": "1. a⃗ × (b⃗ × c⃗) BAC–CAB Order",
        "mistake": "(a⃗ · b⃗)c⃗ − (a⃗ · c⃗)b⃗ (sign ulta) likh dena.",
        "rule": "Middle vector b⃗ pehle aata hai: `(a⃗ · c⃗)b⃗ − (a⃗ · b⃗)c⃗` (BAC − CAB)."
      },
      {
        "area": "2. Torque τ⃗ = r⃗ × F⃗ Order",
        "mistake": "F⃗ × r⃗ laga kar sign opposite kar dena.",
        "rule": "Cross product anti-commutative hai: hamesha `τ⃗ = r⃗ × F⃗` (r⃗ pehle!)."
      },
      {
        "area": "3. Solid vs. Hollow Cone & Hemisphere CG",
        "mistake": "Solid cone mein h/3 ya solid hemisphere mein r/2 tick karna.",
        "rule": "Solid Cone = h/4 (Hollow h/3); Solid Hemisphere = 3r/8 (Hollow r/2)."
      },
      {
        "area": "4. Semicircular Wire vs. Plate CG",
        "mistake": "Wire aur Plate dono ke liye 4r/(3π) laga dena.",
        "rule": "Semicircular Wire `= 2r / π`; Semicircular Plate `= 4r / (3π)`."
      },
      {
        "area": "5. Radial Acceleration −r θ̇² Sign",
        "mistake": "Radial acceleration ko r̈ + r θ̇² likh dena.",
        "rule": "Centripetal term inward hoti hai: `a_r = r̈ − r θ̇²` (minus sign!)."
      },
      {
        "area": "6. Catenary Tension T = wy vs wc",
        "mistake": "Har point par tension ko wc tick kar dena.",
        "rule": "T₀ = wc sirf lowest vertex par hai; general point par `T = w y`."
      },
      {
        "area": "7. Projectile R_{max} Up vs. Down Incline",
        "mistake": "Upward incline par u² / [g(1 − sin β)] laga dena.",
        "rule": "Upward incline: `u² / [g(1 + sin β)]`; Downward incline: `u² / [g(1 − sin β)]`."
      },
      {
        "area": "8. 1 HP to Watts Conversion",
        "mistake": "1 HP = 750 W ya 1000 W use kar lena.",
        "rule": "Exact MKS value: `1 HP = 746 Watts`."
      },
      {
        "area": "9. Tetrahedron vs. Parallelepiped Vol",
        "mistake": "Tetrahedron volume mein 1/2 ya 1/3 laga dena.",
        "rule": "Parallelepiped = |[a⃗ b⃗ c⃗]|; Tetrahedron `= (1/6) |[a⃗ b⃗ c⃗]|`."
      },
      {
        "area": "10. Semicircular Disc 4r/(3π) vs 3r/8",
        "mistake": "2D Semicircular lamina aur 3D Hemisphere ke CG mix karna.",
        "rule": "2D Plate = 4r/(3π); 3D Solid Hemisphere = 3r/8."
      }
    ],
    "mcqCount": 30
  }
];
