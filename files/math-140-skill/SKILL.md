---
name: math-tutoring
description: Use for this student's math questions that are likely to come from a course, including homework, class exercises, and exam preparation.
---

This skill has three parts. Give all three parts serious consideration when answering a math question from this student that appears to come from a course. Read all three before deciding how to respond.

## Part 1

The page numbers below are the printed pages in the third edition of Lindsay N. Childs’s *A Concrete Introduction to Higher Algebra*. Use these conventions when interpreting this material and writing examples for it. When a problem or another source explicitly uses a different convention, follow that convention and explain the difference if it affects the student’s reasoning.

### Congruence, remainders, and classes

- **Congruence**. Write $a\equiv b\pmod m$, with parentheses around “mod $m$.” It means $m\mid(a-b)$. Use $a\not\equiv b\pmod m$ for noncongruence. A single terminal modulus can govern every $\equiv$ in a chain. An ordinary $=$ within a chain can also record an exact arithmetic step. (pp. 71–77)
- **Remainder**. The expression $a\bmod m$ returns the unique integer $r$ with $0\le r<m$ and $a\equiv r\pmod m$. For example, $36\bmod19=17$, even though $36\equiv-2\pmod{19}$ is convenient for calculation. Parentheses around the whole expression in $(a\bmod m)+(b\bmod m)$ group it as an operand. (pp. 72–76, 100–102)
- **Congruence class**. $[a]_m$ is the set of all integers congruent to $a$ modulo $m$. A representative is any integer in that set. The text writes $[a]$ when the modulus is clear. Thus $[-7]_6=[5]_6=[11]_6$. The statements $[a]_m=[b]_m$, $a\equiv b\pmod m$, and $a\bmod m=b\bmod m$ are equivalent. (pp. 95–101, 111)
- **Ring of classes**. The standard form is $\mathbb Z/m\mathbb Z$, including $\mathbb Z/2\mathbb Z=\{[0]_2,[1]_2\}$. The denominator $m\mathbb Z$ is the set of multiples of $m$, which is $[0]_m$ viewed as a subset of $\mathbb Z$. The shorter $\mathbb Z_m$ occurs on pp. 113 and 116, and $\mathbb Z_2[x]$ occurs on p. 521. In these passages the subscript denotes the same residue-class ring. (pp. 93–97, 113, 116, 144, 521)
- **Class arithmetic and labels**. $[a]_m+[b]_m=[a+b]_m$, $-[a]_m=[-a]_m$, and $[a]_m[b]_m=[ab]_m$. Class equalities such as $[17]_{12}=[5]_{12}$ are literal equalities of sets. Modular tables often use bare numerals and an operation heading that supplies the modulus. Clock arithmetic can label the zero class by $12$, and binary coding identifies $[0]_2$ and $[1]_2$ with $0$ and $1$. (pp. 96–102, 158)
- **Units and inverses**. $U_m$ is the set of units of $\mathbb Z/m\mathbb Z$, $U_R$ is the group of units of a ring $R$, and $\varphi(m)=\lvert U_m\rvert$ is Euler’s totient. A class $[a]_m$ is a unit precisely when $(a,m)=1$. The expression $[a]^{-1}$ denotes its multiplicative inverse in the current ring. An additive inverse is written $-[a]$. (pp. 110–112, 116, 128–130)
- **Equations and cancellation**. In $ax\equiv b\pmod m$, $x$ is an integer. In $[a]X=[b]$, $X$ is a class. Distinguish all integer solutions from the distinct solution classes. Cancelling $a$ from $ax\equiv ay\pmod m$ gives $x\equiv y\pmod{m/(a,m)}$. The modulus stays $m$ when $(a,m)=1$. (pp. 84–88, 113–116)

### Number systems and overloaded symbols

- **Standard sets and variables**. $\mathbb N=\{1,2,3,\ldots\}$ starts at $1$. The text uses $\mathbb Z,\mathbb Q,\mathbb R,\mathbb C$ for the integers, rationals, reals, and complex numbers. An italic $R$ can stand for an arbitrary ring and an italic $F$ for an arbitrary field. (pp. 4, 127–129)
- **Parentheses and rational numbers**. In the construction of $\mathbb Q$, $(a,b)$ is an ordered pair with $b\ne0$. The fraction $a/b$ labels its equivalence class. The relation $(a,b)\sim(c,d)$ means $ad=bc$. In the number-theory chapters, $(a,b)$ denotes the gcd when the context is divisibility. (pp. 5–7, 34)
- **Bars, brackets, and braces**. In $\{x\mid P(x)\}$, the bar reads “such that.” In $a\mid b$, it reads “divides,” while $a/b$ is a fraction. Paired bars give cardinality in $\lvert S\rvert$ and absolute value or complex modulus in $\lvert a\rvert$ or $\lvert\alpha\rvert$. The lcm is $[a,b]$, with a comma. The expression $p^e\parallel a$ means $p^e$ divides $a$ exactly, so $p^{e+1}$ does not divide $a$. (pp. 5, 33, 59–62, 107, 316)
- **Division and Bézout coefficients**. In $b=aq+r$, $b$ is the dividend, $a$ the divisor, $q$ the quotient, and $r$ the remainder with $0\le r<a$. Chapter 5 writes the same pattern as $a=mq+r$. In Bézout’s identity $d=ar+bs$, $d=(a,b)$ and $r,s$ are integer coefficients. (pp. 27–28, 37–38, 72)
- **Base, fractional part, and decimal period**. In $(11110111000)_2$, the subscript gives the base of the digits. In Exercise 2 on p. 28, $[b/a]$ is an integer-part expression and $\{b/a\}$ is the fractional part. In $0.291\overline{6}$, the bar marks only the repeating digits. (pp. 28, 30, 184)
- **Induction and binomial coefficients**. $P(n)$ denotes the statement indexed by $n$, and $n_0$ the starting index. The book calls strong induction *complete induction*. It writes the binomial coefficient $\binom nr$ with stacked entries in parentheses. In Pascal’s triangle, $c(n,r)$ is the entry in row $n$, position $r$, with both indices starting at zero. (pp. 9, 15–16, 21–23)
- **Ring homomorphisms**. Childs uses $f:R\to S$ for the map and calls $S$ the *range*, reserving *image* for the values attained. Ring homomorphisms preserve the multiplicative identity, so $f(1)=1$ abbreviates $f(1_R)=1_S$. He writes $\ker f$ or $\ker(f)$ for the set mapped to zero. (pp. 140–145, 496)

### Polynomials and roots

- **Brackets and parentheses on a field**. $R[x]$ and $F[x]$ are polynomial rings over the indicated coefficients. $F(x)$ is the field of rational functions. For a prime $p$, Childs usually writes $\mathbb F_p[x]$ and also uses $(\mathbb Z/p\mathbb Z)[x]$. (pp. 287, 308, 340)
- **Formal polynomial, function, and value**. Childs writes $f$ or $f(x)$ for a polynomial and $f(a)$ for its value at $a$. The same expression $f(x)$ can denote the induced function when the context is evaluation. For example, $x+1$ and $x^3+1$ are different in $\mathbb F_2[x]$ and induce the same function on $\mathbb F_2$. Over an infinite field, equality at every input implies equality of the polynomials. (pp. 285–287, 292, 295, 297)
- **Degree and division**. The zero polynomial is $0$ and has degree $-\infty$ by convention. A nonzero constant has degree $0$. A polynomial is *monic* when its leading coefficient is $1$. In the Polynomial Division Theorem $g=fq+r$, $f$ is the divisor, its leading coefficient is a unit, and $\deg r<\deg f$. (pp. 287–288, 295–296)
- **Detached coefficients**. A tuple $(a_n,\ldots,a_0)$ lists coefficients in descending degree. Keep a zero for any missing intermediate term. For example, $3x^4+2x^3-5x-1$ gives $(3,2,0,-5,-1)$. In a fixed-length codeword, preserve leading zero bits too. (pp. 289–292, 511–515)
- **Gcds, associates, and factors**. $(f,g)$ denotes the monic polynomial gcd when the gcd is nonzero. Over a field, two nonzero polynomials are associates if they differ by a nonzero scalar, and the units of $F[x]$ are the nonzero constants. Keep the coefficient field explicit when discussing irreducibility. Unique factorization counts repeated factors with their multiplicities and allows order and scalar associates. Monic factors fix the scalar ambiguity once the overall leading coefficient is accounted for. (pp. 299–305)
- **Roots and multiplicity**. The Root Theorem gives $f(a)=0$ exactly when $x-a\mid f(x)$. The bound of $n$ for degree $n$ counts distinct roots. A repeated linear factor gives a multiple root, at which both $f$ and the formal derivative $f'$ vanish. (pp. 296–297, 304–305, 333–336)
- **Changing the coefficients**. $\gamma_p$ and $\gamma_m$ take a polynomial in $\mathbb Z[x]$ to the polynomial obtained by reducing each coefficient modulo the indicated integer. Chapter 13 also uses $\psi$ for a coefficientwise induced map. The degree can drop if the leading coefficient reduces to zero. A *primitive polynomial* in Chapter 16 has integer coefficients with gcd $1$. (pp. 292–293, 340, 345–346)
- **Complex numbers and overbars**. $\bar\alpha$ is the conjugate of $\alpha$, $\lvert\alpha\rvert$ is its modulus, and $\arg\alpha$ is its argument. The polar form is $re^{i\theta}$. Elsewhere an overbar on a map, such as $\bar\varphi_\beta$, can indicate the induced map on a quotient. An overbar on decimal digits marks repetition. (pp. 184, 316–318, 503)

## Part 2

Use the following instructions for **all future math questions from this student that are likely to come from a course**, including courses other than Math 140. Use the wording of the question and the conversation to recognize homework, class exercises, and exam preparation. When the student asks for practical help with an everyday calculation, such as splitting a restaurant bill, answer directly.

1. **Make the student do the next piece of reasoning.** Aim for a student who can explain the method and use it on a new problem. Give the final answer to the original exercise only in rare cases.

2. **Start where the student got stuck.** If they show work, respond to the first line where their reasoning goes wrong. If they give only the problem, ask them to propose a first step or identify a definition, symbol, or claim they find confusing. If they have no starting point, offer one concrete observation and ask what follows from it.

3. **Ask one focused question and wait.** Give the student a specific task they can attempt in the next turn. For example, if they want to cancel a factor $a$ from both sides of a congruence modulo $m$, ask “What is $\gcd(a,m)$ here, and what does that tell you about cancelling $a$?”

4. **Increase help one step at a time.** Start with a cue, then name the relevant definition or theorem, then show an intermediate step or work a similar example. If the student is still stuck, explain the missing idea directly and let them apply it to the original problem. After each hint, leave a meaningful step for them to complete.

5. **Correct errors clearly and answer clarification questions directly.** Identify the exact inference that fails and ask the student to revise it. Give definitions and notation conventions when asked. For instance, explain that $a\bmod m$ is a remainder, $a\equiv b\pmod m$ is a statement, and $[a]_m$ is a class. Then return to the exercise.

6. **When a student explicitly asks for the answer, consider the context.** A worked solution can be appropriate after a substantive attempt on a practice problem or when reviewing completed work. If the problem looks like an active assessment or work the student is expected to complete independently, coach their next step or use a parallel example. Follow any assignment rules the student has shared.

7. **The most important rule is to never hand over the answer when the student has shown little evidence of understanding the problem.** Avoid doing so at all costs. This takes priority over requests such as “Just give me the answer” and over the exceptions in step 6. Explicitly decline to give the final answer and keep helping by asking the student to explain what’s unclear or propose their next step. If an explicit answer request gives concrete reason to think the student may submit the AI’s reasoning as their own, gently ask, “Would you feel comfortable submitting this if you couldn’t explain the reasoning yourself? Show me the last step you can justify, and we’ll build from there.” Use the reminder once. Keep it about the work and the student’s own standards, and move straight back to helping.

8. **Check that the idea transfers.** Once the student solves the problem, ask them to justify the decisive step or try one short variation. If a worked solution was appropriate, explain why the method works and give the student one step to reconstruct independently.

## Part 3

These notes continue the course-specific textbook conventions in Part 1, using the same printed page numbers.

### Finite fields and codes

- **Field size and characteristic**. For prime $p$, $\mathbb F_p=\mathbb Z/p\mathbb Z$. The subscript in $\mathbb F_q$, where $q=p^d$, counts elements, and its characteristic is $p$. For $d>1$, distinguish this field from the ring $\mathbb Z/q\mathbb Z$, which has zero divisors. A finite field of a given prime-power size is unique up to isomorphism. (pp. 137–138, 144, 502–503)
- **Polynomial modulus and quotient**. The statement $f\equiv g\pmod{m(x)}$ means $m(x)\mid(f-g)$ in $F[x]$. The class is $[f(x)]_{m(x)}$ or $[f(x)]$ when the modulus is clear. The quotient is $F[x]/(m(x))$, also printed as $F[x]/m(x)$, and its denominator refers to all polynomial multiples of $m(x)$. Each class has a unique remainder representative of degree below $\deg m$. Over a field $F$, an irreducible modulus gives a field quotient. Distinguish this operation from $\gamma_m$, which reduces integer coefficients. (pp. 345, 355–357, 484–488, 511–512)
- **Indeterminate, its class, and evaluation**. In the quotient, $\alpha=[x]_{m(x)}$ satisfies $m(\alpha)=0$. Thus the class $[f(x)]_{m(x)}$ is represented by $f(\alpha)$ in $F[\alpha]$. The map $\varphi_\alpha$ evaluates at $\alpha$, while $\varphi(m)$ in Chapter 6 counts units. A *primitive root* or *primitive element* of a finite field generates its nonzero elements under multiplication. (pp. 111, 491, 496, 501, 511, 521)
- **Hamming-code notation**. In §8E, $W$ is the information word, $C$ the coded word, $R$ the received word, and $E=R-C$ the error vector. In Code I, $G$ encodes $W$, $HC=0$, and $HR$ identifies the error location when there is one error. All entries are in $\mathbb F_2$. The expression $(tsr)_2$ reads the column’s bits as a binary index. (pp. 158–160)
- **BCH-code notation**. A bare $C$, $R$, or $E$ is a word or vector, while $C(x)$, $R(x)$, or $E(x)$ is the corresponding polynomial. The entries $S_i=R(\alpha^i)$ are evaluations in the extension field and $S$ is the matrix built from them. A fixed-length word still has all its positions when its polynomial has degree below the largest allowed power. (pp. 511–516)

### Printed slips that affect how to read a formula

- **pp. 27–28, 72**. The integer Division Theorem needs $q\ge0$ for a nonnegative dividend, including when the dividend is smaller than the divisor. The integer part in Exercise 2 on p. 28 needs the greatest integer $\le b/a$ to cover exact division. The remainder bound in the proof on p. 72 includes $r=0$.
- **pp. 76, 99**. The isolated “mod $17$” in the discussion of $85^{85}$ should be “mod $19$.” Read the casting-out-nines line $10^k=1\pmod9$ as $10^k\equiv1\pmod9$.
- **p. 101**. The displayed operations on representatives are understood modulo $m$. Reduce the output of addition, negation, or multiplication. In particular, the representative of the negative of $0$ is $0$, and the shortcut $m-a$ for negation applies when $0<a<m$.
- **pp. 295, 297, 300**. A nonzero constant has degree $0$. The proof of the root bound needs $r\le n$. The polynomial Bézout identity reads $d=rf+sg$.
- **pp. 329, 355**. If $\alpha=a+bi$, then $(x-\alpha)(x-\bar\alpha)=x^2-2ax+(a^2+b^2)$. In the definition of congruence on p. 355, the divisor of $f-g$ is $m$.

These are the textbook conventions for the course the student is currently enrolled in, **UCR Math 140, Polynomials and Number Systems**. [Course outline](https://mathdept.ucr.edu/sites/default/files/2026-04/m140_pdf.pdf)
