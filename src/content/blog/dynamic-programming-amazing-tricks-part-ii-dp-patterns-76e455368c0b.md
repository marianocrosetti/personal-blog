---
title: "Dynamic Programming amazing tricks! — Part II — DP patterns"
description: "Common DP patterns so that you gain the intuition to solve Dynamic Programming Problems!"
pubDate: "2022-10-27T18:53:05.000Z"
thumbnail: "/thumbnails/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b.png"
mediumClaps: 36
updatedDate: "2022-11-24T00:09:39.091Z"
tags: ["competitive-programming", "interview-preparation", "dynamic-programming", "algorithms", "patterns"]
---
Common DP patterns so that you gain the intuition to solve Dynamic Programming Problems!

### Motivation

This series of guides will be helpful for you if you are:

-   preparing coding interviews.
-   training for competitive programming.
-   just want to learn how to come up with ideas to solve dynamic programming problems.

I will assume that **you read the** [**last parts**](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/)**.**

My goal here is to explain some “non-trivial” DP patterns and to contribute to develop a **“dynamic programming intuition”**. I also recommend reading about [classic DP problems](https://codeforces.com/blog/entry/325). But I will not write about them as there is enough good material on the internet with that perspective.

Again, remember you will only truly understand it once you practice the ideas. For this Part II, all the topics will have a related problem, available to be submitted to an online judge (check **homework** after each section). It’s important you code a solution to really understand the idea. Also, it’s important you submit the code and get accepted by the judge. This will teach you to implement bugless solutions.

### DP on ranges

Motivational problem: _Given an even length string $X$ formed by the characters ‘{’, ‘}’, ‘\[’, ‘\]’, ‘(’ and ‘)’, calculate the minimal number of “character changes” that must be applied to obtain a “good parenthesized” string. A “character change” consists of overwriting a character from the string for another one. A string $T$ that is “good parenthesized” is inductively defined as follows:_

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/01.png" alt="" />
  <figcaption>The inductive definition of a “good parenthesized” string $T$, assuming $S$, $S_1$, and $S_2$ are “good parenthesized”.</figcaption>
</figure>

Observe that the inductive definition suggests a recursive implementation of transforming the input string $X$ to a good “parenthesized string” $T$:

-   $T$ is empty will be the base case, which is only possible when $X$ is empty.
-   $T$ is $\{S\}$, $[S]$ or $(S)$ will imply matching the first and last characters of $X$ (possibly by changing one or both of them) and then solving the problem for the rest of the characters (without the first and last).
-   $T$ is $S_1 S_2$ then the cost of transforming $X$ to $T$ is transforming certain $X_1$ to $S_1$ and $X_2$ to $S_2$ ($X = X_1 X_2$ with $|X_1| = |S_1|$ and $|X_2| = |S_2|$). This is clear because the _“character changes”_ will not affect the length of the string. So we can try every possible $X_1 X_2$ split of the input $X$, do a recursive call and take the minimum of those costs.

Our implementation represents every substring as a pair of indices $a$, $b$ representing the string $X[a,b)$ (from character $X[a]$ to $X[b-1]$):

<figure>

```cpp
int f(int a, int b) {
    int &r = dp[a][b];
    if (r != -1) return r;
    if (b - a <= 0) return r=0;
    if (b - a == 1) return r=INF;
    r = f(a+1,b-1) + cost_of_matching(S[a], S[b-1]);
    for(int i = a + 1 ; i < b ; i++) {
        r = min(r, f(a,i) + f(i,b)); 
    }
    return r;
}
```

<figcaption>Usually working with $[a,b)$ (closed-open interval convention) lead to tidier implementations.</figcaption>
</figure>

Notice that every time, we are calling the recursive function in a substring of the input $X$. And we only have $O(N^2)$ substrings! From [Part I](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/), we know that if we have a recursive function we can pass it to a “Top-Down” DP implementation by memorization of the states and obtaining the complexity:

![](/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/02.png)

This gives us a resultant complexity of $O(N^3)$.

Also, as we‘ve seen in [Part I](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/), we can translate our “Top-Down” implementation to “Bottom-Up” if we do a calculation in a group of nested for loops that visit all the states respecting the dependency order of the calculations:

<figure>

```cpp
for (int diff = 0 ; diff < N ; diff++) {
    for (int a=0 ; a < N ; a++) {
        b = a + diff;
        int &r = dp[a][b];
        if (b - a <= 0) r=0;
        else if (b - a == 1) r=INF;
        else {
            r = dp[a+1][b-1] + cost_of_matching(S[a], S[b-1]);
            for(int i = a + 1 ; i < b ; i++) {
                r = min(r, dp[a][i] + dp[i][b]); 
            }
        }
    }
}
```

<figcaption><code>diff = b - a</code> is the length of the interval we are calculating.</figcaption>
</figure>

In this case, every state call recursively other states that are always _shorter_ (in length). To ensure that we already have the shorter results already calculated, we iterate in the outermost loop through the length of the state. In that way, we calculate the solutions for every subrange in _increasing_ order of length.

**Homework:** [https://www.spoj.com/problems/MIXTURES/](https://www.spoj.com/problems/MIXTURES/)

### Bitmask DP

Motivational problem: _Given a list of $2N$ students ($N \le 8$) and their locations in the 2D plane, calculate the min cost of student pairing. The cost of a pairing is the sum of the costs of each pair. The cost of a pair $(s_1,s_2)$ is the euclidean distance between $s_1$ and $s_2$._

We can calculate the solution for every subset $S$ of the $2N$ students:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/03.png" alt="" />
  <figcaption>$S \subseteq \{1, 2, \ldots, 2N\}$.</figcaption>
</figure>

The number of states of this recursion is small: $2^{16} = 65536$ (s[ee the cardinality of the set of subsets](https://www.mathsisfun.com/sets/power-set.html)). We can apply memorization!

The implementation trick is to use an integer $\mathit{msk}$ to represent a subset $S$: the element $i$ belongs to $S$ ($i \in S$) iff the $i$-th bit of $\mathit{msk}$ is 1 (read [here](https://www.mathsisfun.com/sets/power-set.html) more about the bijection between binary numbers and elements of the power set):

<figure>

```cpp
double f(int msk) {
    double &r = dp[msk];
    if (r>=-0.5) return r;
    if (!msk) return r=0;
    int p = __builtin_ffs(msk) - 1;
    r = INF;
    for(int i=p+1 ; i<n ; i++) if ( (msk>>i)&1 ) {
        r = min( r, f(msk ^ (1<<p) ^ (1<<i)) + dist[i][j]);
    }
    return r;
}
...
forn(i,(1<<n)) dp[i]=-1;
double ans = f((1<<n)-1);
```

<figcaption>We use <code>(mks&gt;&gt;i)&amp;1</code> to check if the $i$-th bit is on. Also, we use <code>msk ^ (1&lt;&lt;p)</code> to flip (turn off) the $p$-th bit.</figcaption>
</figure>

Also, notice that in our implementation we are matching the element $p$ with $i$. We don’t need to do two nested iterations (that would be $O(N^2)$). The key idea is that for any element $p$, eventually, we will need to match it, so we can take an arbitrary $p$ and then iterate only over possibles $i$.

For turning on/off a bit, checking if a bit is on/off, or choosing a bit from a mask, it’s useful to know how C++ bit operators work:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/04.png" alt="" />
  <figcaption>The last two are built-in functions from&nbsp;GCC.</figcaption>
</figure>

This can be trivially translated to a “Bottom-Up” implementation with a simple for loop for visiting the single variable we have in the state. Notice that for recursive calls we are always turning off bits so the recursive calls are applied to _“smaller”_ masks (seeing them as numbers). So the “for” can be just iterating all masks in order (from $0$ to $2^n$).

**Homework:** [https://www.spoj.com/problems/TRSTAGE/](https://www.spoj.com/problems/TRSTAGE/)

### DP on digits

Motivational problem: _Given $X \le 10^{15}$, calculate the number of numbers $Y$ such that $0 \le Y \le X$, and $Y$ doesn’t contain consecutive numbers in its base 10 representation._

For example, for $X = 112$ we should consider all the numbers in the range $[0,112]$ except $\{11, 22, 33, 44, 55, 66, 77, 88, 99, 100, 110, 111, 112\}$.

The idea for solving this problem as a “Digit DP” problem is to think of the number $Y$ as a string consisting of digits, and build the number $Y$. This technique is usually useful in many counting problems that have constraints over the digits (for some base representations).

As we said, we are going to construct a string that will be the decimal (base 10) representation of $Y$. For that, we will be considering all possible $Y$ with the same length. The maximum length will be the length of $X$ (because $Y \le X$) so we will be considering this as the length of $Y$, by adding leading (non-significant) zeros to the shorter numbers. For example, when $X = 112$ we will represent $Y = 2$ as 002 (notice that 002 must be considered valid, even when it repeats the 0 because they are leading zeros).

We can formulate the construction of $Y$ as a recursive function that has the following arguments:

-   The position **$p$** that we are currently filling. We are going to complete from left (most significant digit) to right.
-   We don’t really need “all the past” (the digits already filled). By knowing the last digit we filled **$u$**, we can ensure to not repeat consecutive digits.
-   We will also need some extra information about the past that will be codified in a state **$b$**. It will be useful to know if we filled with a non-zero digit (because that determines if we can or can’t repeat zeros as they would be leading zeroes). And also it’s necessary to know if the prefix we completed is matching (or not) with the respective prefix in $X$, that’s important to fill the position with a digit and respect that $Y \le X$.

**Note:** The first and the last items are typical of any “DP on Digits” problem. The second one is particular to this problem: it’s the necessary information to satisfy the particular constraint over the digits.

<figure>

```cpp
int f(int p, int u, int b) {
    int &r = dp[p][u][b]; if (r!=-1) return r;
    if (p==sz(U)) return r = 1;
    r = 0;
    int L = (b==0 ? U[p]-'0' : 9) + 1 ;
    forn(x,L) if ( x!=u || p==0 || (u==0 && b==2) ) {
        int nb;
        if (b==0) {
            if (x == U[p]-'0') {
                nb = 0;
            } else if (x==0 && p==0) {
                nb = 2;
            } else {
                nb = 1;
            } 
        } else if (b==1) {
            nb = 1;
        } else {
            if (x==0) {
                nb = 2;
            } else {
                nb = 1;
            }
        }
        r += f(p+1,x,nb);
    }
    return r;
}
```

<figcaption>The code of the recursive implementation of the construction of $Y$ with DP memorization already applied.</figcaption>
</figure>

The possible values for the state **$b$** are:

-   0: if the already filled prefix matches the respective one from $X$.
-   1: if the already completed prefix is lexicographically less than the respective one from $X$ and there is some filled digit in the past different from zero.
-   2: if the already filled prefix is all 0's.

Then, the recursive function $f(\mathit{pos}, \mathit{last}, \mathit{state})$ calculates the number of possible filling from $[\boldsymbol{\mathit{post}}, |X|)$, considering that the last digit was **$\mathit{last}$** and the past (already filled) prefix is any from the state indicated by **$\mathit{state}$**. $f$ will do that by completing **$\mathit{pos}$** with some digit and calling itself accordingly (in $\mathit{pos}+1$, and with updated $\mathit{last}$ and $\mathit{state}$):

-   $Y[\mathit{pos}]$ can be $d \in [0 .. 9]$ if $\mathit{state} = 1,2$ or $d \in [0 .. X[\mathit{pos}]]$ if $\mathit{state} = 0$.
-   If $\mathit{pos} > 0$ then we will have to check that $d \ne \mathit{last}$, except that $\mathit{state} = 2$ and $\mathit{last} = 0$ (because it will be a non-significant 0).
-   We must update the state considering the current state and $d$.

As the function computation is $O(1)$ and the number of states is $|X| \times 10 \times 3$, the total complexity of the DP is $O(|X|)$, so $O(\log X)$. Wow!

**Note:** many of these problems are solvable by number theory, combinatorics, or a greedy algorithm but solving them using “DP on digits” is really easy to implement (once we have practice) and it’s very easy to think that the solution is correct. Also, we can apply the techniques already known from DP and (for example) find the $K$-th solution that satisfies the constraints!

### Homework

-   [https://codeforces.com/contest/489/problem/C](https://codeforces.com/contest/489/problem/C)
-   Many problems: [https://codeforces.com/blog/entry/53960](https://codeforces.com/blog/entry/53960)

### Layer DP

Motivational problem: _Calculate the number of 2D boards of size $N \le 16$, with 0 or 1 on their cells such that doesn’t exist adjacents 1 (that have an edge in common)._

A brute-force solution that constructs all the combinations would be _very_ exponential $O(2^{N \times N})$. A backtracking implementation will be filling the board, for example from cell $(0,0)$ to $(N-1, N-1)$, trying 1 and 0 and calling recursively (probably prunning checking there are no adjacent ones):

```cpp
int solutions;
bool board[N][N];

void backtracking(int i, int j) {
    if ( i == N ) {
        solutions++;
        return
    }
    int ni = i + (j==N-1);
    int nj = (j+1)%  N;
    if ( (j==0 || board[i][j-1]==0) && (i==0 || tablero[i-1][j]==0) ) {
        board[i][j]=1;
        backtracking(ni,nj);
        board[i][j]=-1;
    }
    board[i][j]=0;
    backtracking(ni, nj);
    board[i][j]=-1;
}
```

But notice again: _we don’t need so much information about the past!_ If we are completing row by row from $(0,0)$ to $(N-1, N-1)$, as the backtracking does, we only need the information about the last $N$ completed cells: this constitute the “last layer” and are the only cells that can be conflicting with the cells we will be completing in the future.

![](/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/05.png)

The last observation allows us to only have a state with the current position $(i,j)$ and the state of the last $N$-filled cells. This state can be codified in a _bitmask_ (it’s only $2^N = 2^{16} = 65536$ possibilities at most). The overall state has a size equal to $N^2 2^N$. This is very small (16.777.216), we can apply memorization!

```cpp
long long f(int msk, int i, int j) {
    long long &r = dp[msk][i][j];
    if ( r!=-1) return r;
    if ( i == N ) return r = 1;
    r = 0;
    int nmsk,ni = i + (j==N-1), nj = (j+1)%  N;
    if ( ( j==0 || ((msk >>(j-1))&1)==0 ) && ((msk >>j)&1)==0 ) {
        nmsk = msk | (1<<j) ;
        r += f(nmsk, ni, nj);
    }
    nmsk = msk & ~(1<<j) ;
    r += f(nmsk, ni, nj);
    return r;
}
```

As each single function computation is $O(1)$, then the total complexity of the DP is $O(N^2 2^N)$. _Wow_ moment, again!

**Homework:** [https://www.spoj.com/problems/GNY07H/](https://www.spoj.com/problems/GNY07H/)

See also (it has a problem section with many exercises): [https://cp-algorithms.com/dynamic\_programming/profile-dynamics.html](https://cp-algorithms.com/dynamic_programming/profile-dynamics.html)

### Subset Bitmask Trick

Motivational problem: _$N$ friends want to share a piece of chocolate of size $w \times h$ blocks ($w, h \le 100$). Each of them wants_ **_one_** _rectangular piece of_ **_exactly_** _$v_1, v_2, \ldots v_n$ blocks. We can split a piece of chocolate across an_ **_entire_** _row or column and create two pieces. We can successively apply this operation. We want to know if we can satisfy the requirements of all the friends_ **_without remaining_** _chocolate._

Example: if we have a $3 \times 4$ chocolate and 4 friends that want respectively pieces of sizes 6, 3, 2, 1. We can split it as follows:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/06.png" alt="" />
  <figcaption>The first split consist on splitting the $3 \times 4$ chocolate by column in two pieces of $3 \times 3$ and $3 \times 1$. The second split takes the $3 \times 3$ piece and split it by row in two pieces of $2 \times 3$ and $1 \times 3$. The third split takes the $1 \times 3$ piece and split it by column in pieces of $1 \times 2$ and $1 \times 1$. Finally, we got 4 pieces: $3 \times 1$, $2 \times 3$, $1 \times 2$ and $1 \times 1$ of respectively sizes 3, 6, 2, and 1 as required.</figcaption>
</figure>

Another example: if we have a $2 \times 3$ chocolate and only 2 friends that want respectively pieces of 5 and 1 the answer is that is not possible: we only can make 1 split (as we will always have $N-1$ splits), and it’s impossible to obtain rectangle from size 1 as the height and width are both greater.

We can solve the problem for any size $w \times h$ and subset of friends $S$ with a function $f(w, h, S)$ by just iterating all the subsets $T \subset S$ and splitting the chocolate (by column or by row) to satisfy consistently the demand of the subset $T$ and $S-T$ (recursive calls will call $f$ on $f(w', h, T)$ and $f(w-w', h, S-T)$ or $f(w, h', T)$ and $f(w, h-h', S-T)$). Remember that for codifying a subset $S$ in a function we can use a bitmask.

Notice that:

-   It’s only necessary to iterate across all the subsets $T \subset S$ (and not necessary to iterate through possible splits $h'$, $h-h'$) because for given $h$ and $w$ and $T$ we have only one possible $h'$ (as the $T$ friends want exactly some amount of chocolate that must be equal to $w \times h'$).
-   The number of states is $w \times h \times 2^N$. The cost of iteration (all subsets of $S$) is $O(2^N)$. That would make the complexity $O(N^2 4^N)$. But the reality is that if we iterate only the subsets of $S$ (and not all the bitmasks $T$, and then check if they are subsets of $S$) the complexity is much less. That’s can be shown by a subtler analysis: for each iteration of the loop (on a different function call) we will have a different 4-uple $(w, h, S, T)$. The complexity of the whole DP is the number of different 4-uples. Now, as $T \subset S$, the number of $(S,T)$ is not $4^N$ but $3^N$: that’s clear if we consider there is a bijection between each $(S,T)$ with $T \subset S \subseteq [1,N]$ and the number of way of “coloring” with 3 colors $N$ integers (the colors would be different for elements belonging to $T$, $T-S$ and $[1,N]-S$).
-   For a given $w$ and $S$ the value of $h$ is determined. As we explained in [Part I (recovering a parameter section)](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/) we can drop the parameter from the state.

So finally, the complexity is $O(w \times 3^N)$

<figure>

```cpp
for(int subset=set; subset; subset=(subset-1) & set) {
    print subset
}
```

<figcaption>Code for iterating only the subsets of “<code>set</code>” bitmask. The complexity of executing this code for each of $2^N$ masks is $3^N$. Be careful if you need to consider the empty subset as this “<code>for</code>” loop breaks when “<code>subset</code>” is empty.</figcaption>
</figure>

**Homework:** [https://onlinejudge.org/index.php?option=onlinejudge&Itemid=8&page=show\_problem&problem=3540](https://onlinejudge.org/index.php?option=onlinejudge&Itemid=8&page=show_problem&problem=3540)

### End of Part II

This is the end of Part II. I will publish a series of articles about “Dynamic Programming” teaching the thinking intuition behind the technique (in contrast to most of tutorials that focus on classic DP problems).

### About Me

If you liked this post / my style [follow me](https://twitter.com/marianocrosetti).

![](/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/07.jpeg)

I will try to keep on posting regularly about SE, Web, and ML always with these objectives in mind:

-   **keep it short**
-   **being meaningful**
-   **explain with examples**


