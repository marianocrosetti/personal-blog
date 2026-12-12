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

Motivational problem: _Given an even length string X formed by the characters ‘{’, ‘}’, ‘\[’, ‘\]’, ‘(’ and ‘)’, calculate the minimal number of “character changes” that must be applied to obtain a “good parenthesized” string. A “character change” consists of overwriting a character from the string for another one. A string T that is “good parenthesized” is inductively defined as follows:_

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/01.png" alt="" />
  <figcaption>The inductive definition of a “good parenthesized” string T, assuming S, <em>S₁, and S₂ are “</em>good parenthesized”.</figcaption>
</figure>

Observe that the inductive definition suggests a recursive implementation of transforming the input string _X_ to a good “parenthesized string” _T_:

-   _T_ is empty will be the base case, which is only possible when X is empty.
-   _T_ is _{S}_, _\[S\]_ or _(S)_ will imply matching the first and last characters of _X_ (possibly by changing one or both of them) and then solving the problem for the rest of the characters (without the first and last).
-   _T_ is _S₁S₂_ then the cost of transforming _X_ to _T_ is transforming certain _X₁_ to _S₁_ and _X₂_ to _S₂_ _(X = X₁X₂_ with _|X₁| = |S₁|_ and _|X₂| = |S₂|_). This is clear because the _“character changes”_ will not affect the length of the string. So we can try every possible _X₁X₂_ split of the input _X_, do a recursive call and take the minimum of those costs.

Our implementation represents every substring as a pair of indices _a_, _b_ representing the string _X\[a,b)_ (from character _X\[a\]_ to _X\[b-1\]_):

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

Notice that every time, we are calling the recursive function in a substring of the input _X._ And we only have O(N²) substrings! From [Part I](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/), we know that if we have a recursive function we can pass it to a “Top-Down” DP implementation by memorization of the states and obtaining the complexity:

![](/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/02.png)

This gives us a resultant complexity of O(N³).

Also, as we‘ve seen in [Part I](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/), we can translate our “Top-Down” implementation to “Bottom-Up” if we do a calculation in a group of nested for loops that visit all the states respecting the dependency order of the calculations:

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

In this case, every state call recursively other states that are always _shorter_ (in length). To ensure that we already have the shorter results already calculated, we iterate in the outermost loop through the length of the state. In that way, we calculate the solutions for every subrange in _increasing_ order of length.

**Homework:** [https://www.spoj.com/problems/MIXTURES/](https://www.spoj.com/problems/MIXTURES/)

### Bitmask DP

Motivational problem: _Given a list of 2N students (N ≤ 8) and their locations in the 2D plane, calculate the min cost of student pairing. The cost of a pairing is the sum of the costs of each pair. The cost of a pair (s₁,s₂) is the euclidean distance between s₁ and s₂._

We can calculate the solution for every subset _S_ of the _2N_ students:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/03.png" alt="" />
  <figcaption><em>S ⊆ {1,2&nbsp;..&nbsp;2N}.</em></figcaption>
</figure>

The number of states of this recursion is small: 2¹⁶ = 65536 (s[ee the cardinality of the set of subsets](https://www.mathsisfun.com/sets/power-set.html)). We can apply memorization!

The implementation trick is to use an integer _msk_ to represent a subset _S_: the element _i_ belongs to _S_ (i ∈ S) iff the _i-th_ bit of _msk_ is 1 (read [here](https://www.mathsisfun.com/sets/power-set.html) more about the bijection between binary numbers and elements of the power set):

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

Also, notice that in our implementation we are matching the element _p_ with _i_. We don’t need to do two nested iterations (that would be O(N²)). The key idea is that for any element _p,_ eventually, we will need to match it, so we can take an arbitrary _p_ and then iterate only over possibles _i._

For turning on/off a bit, checking if a bit is on/off, or choosing a bit from a mask, it’s useful to know how C++ bit operators work:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/04.png" alt="" />
  <figcaption>The last two are built-in functions from&nbsp;GCC.</figcaption>
</figure>

This can be trivially translated to a “Bottom-Up” implementation with a simple for loop for visiting the single variable we have in the state. Notice that for recursive calls we are always turning off bits so the recursive calls are applied to _“smaller”_ masks (seeing them as numbers). So the “for” can be just iterating all masks in order (from 0 to 2ⁿ).

**Homework:** [https://www.spoj.com/problems/TRSTAGE/](https://www.spoj.com/problems/TRSTAGE/)

### DP on digits

Motivational problem: _Given X ≤ 10¹⁵, calculate the number of numbers Y such that 0 ≤ Y ≤ X, and Y doesn’t contain consecutive numbers in its base 10 representation._

For example, for X = 112 we should consider all the numbers in the range \[0,112\] except {11, 22, 33, 44, 55, 66, 77, 88, 99, 100, 110, 111, 112}.

The idea for solving this problem as a “Digit DP” problem is to think of the number _Y_ as a string consisting of digits, and build the number _Y._ This technique is usually useful in many counting problems that have constraints over the digits (for some base representations).

As we said, we are going to construct a string that will be the decimal (base 10) representation of _Y._ For that, we will be considering all possible _Y_ with the same length. The maximum length will be the length of _X_ (because _Y ≤ X_) so we will be considering this as the length of _Y_, by adding leading (non-significant) zeros to the shorter numbers. For example, when _X =_ 112 we will represent _Y_ = 2 as 002 (notice that 002 must be considered valid, even when it repeats the 0 because they are leading zeros).

We can formulate the construction of _Y_ as a recursive function that has the following arguments:

-   The position **_p_** that we are currently filling. We are going to complete from left (most significant digit) to right.
-   We don’t really need “all the past” (the digits already filled). By knowing the last digit we filled **_u_**, we can ensure to not repeat consecutive digits.
-   We will also need some extra information about the past that will be codified in a state **_b_**. It will be useful to know if we filled with a non-zero digit (because that determines if we can or can’t repeat zeros as they would be leading zeroes). And also it’s necessary to know if the prefix we completed is matching (or not) with the respective prefix in _X_, that’s important to fill the position with a digit and respect that _Y ≤ X._

**Note:** The first and the last items are typical of any “DP on Digits” problem. The second one is particular to this problem: it’s the necessary information to satisfy the particular constraint over the digits.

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

The possible values for the state **_b_** are:

-   0: if the already filled prefix matches the respective one from _X._
-   1: if the already completed prefix is lexicographically less than the respective one from _X_ and there is some filled digit in the past different from zero.
-   2: if the already filled prefix is all 0's.

Then, the recursive function _f(pos, last, state)_ calculates the number of possible filling from _\[_**_post_**_, |X|)_, considering that the last digit was **_last_** and the past (already filled) prefix is any from the state indicated by **_state_**_. f_ will do that by completing **_pos_** with some digit and calling itself accordingly (in _pos+1_, and with updated _last_ and _state_):

-   _Y\[pos\]_ can be _d_ ∈ \[0 .. 9\] if _state_ = 1,2 or _d_ ∈ \[0 .. X\[pos\]\] if _state = 0._
-   If _pos_ > 0 then we will have to check that _d_ ≠ _last_, except that _state_ = 2 and _last_ = 0 (because it will be a non-significant 0).
-   We must update the state considering the current state and _d._

As the function computation is O(1) and the number of states is |X| x 10 x 3, the total complexity of the DP is O(|X|), so O(log X). Wow!

**Note:** many of these problems are solvable by number theory, combinatorics, or a greedy algorithm but solving them using “DP on digits” is really easy to implement (once we have practice) and it’s very easy to think that the solution is correct. Also, we can apply the techniques already known from DP and (for example) find the _K-th_ solution that satisfies the constraints!

### Homework

-   [https://codeforces.com/contest/489/problem/C](https://codeforces.com/contest/489/problem/C)
-   Many problems: [https://codeforces.com/blog/entry/53960](https://codeforces.com/blog/entry/53960)

### Layer DP

Motivational problem: _Calculate the number of 2D boards of size N ≤ 16, with 0 or 1 on their cells such that doesn’t exist adjacents 1 (that have an edge in common)._

A brute-force solution that constructs all the combinations would be _very_ exponential O(2ᴺ ˣ ᴺ). A backtracking implementation will be filling the board, for example from cell _(0,0)_ to _(N-1, N-1)_, trying 1 and 0 and calling recursively (probably prunning checking there are no adjacent ones):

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

But notice again: _we don’t need so much information about the past!_ If we are completing row by row from _(0,0)_ to _(N-1, N-1)_, as the backtracking does, we only need the information about the last _N_ completed cells: this constitute the “last layer” and are the only cells that can be conflicting with the cells we will be completing in the future.

![](/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/05.png)

The last observation allows us to only have a state with the current position _(i,j)_ and the state of the last _N-filled_ cells. This state can be codified in a _bitmask_ (it’s only 2ᴺ = 2¹⁶ = 65536 possibilities at most). The overall state has a size equal to N²2ᴺ_._ This is very small (16.777.216), we can apply memorization!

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

As each single function computation is O(1), then the total complexity of the DP is O(N²2ᴺ). _Wow_ moment, again!

**Homework:** [https://www.spoj.com/problems/GNY07H/](https://www.spoj.com/problems/GNY07H/)

See also (it has a problem section with many exercises): [https://cp-algorithms.com/dynamic\_programming/profile-dynamics.html](https://cp-algorithms.com/dynamic_programming/profile-dynamics.html)

### Subset Bitmask Trick

Motivational problem: _N friends want to share a piece of chocolate of size w x h blocks (w, h ≤ 100). Each of them wants_ **_one_** _rectangular piece of_ **_exactly_** _v₁, v₂, … vₙ blocks. We can split a piece of chocolate across an_ **_entire_** _row or column and create two pieces. We can successively apply this operation. We want to know if we can satisfy the requirements of all the friends_ **_without remaining_** _chocolate._

Example: if we have a 3 x 4 chocolate and 4 friends that want respectively pieces of sizes 6, 3, 2, 1. We can split it as follows:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/06.png" alt="" />
  <figcaption>The first split consist on splitting the 3x4 chocolate by column in two pieces of 3x3 and 3x1. The second split takes the 3x3 piece and split it by row in two pieces of 2x3 and 1x3. The third split takes the 1x3 piece and split it by column in pieces of 1x2 and 1x1. Finally, we got 4 pieces: 3x1, 2x3, 1x2 and 1x1 of respectively sizes 3, 6, 2, and 1 as required.</figcaption>
</figure>

Another example: if we have a 2 x 3 chocolate and only 2 friends that want respectively pieces of 5 and 1 the answer is that is not possible: we only can make 1 split (as we will always have _N-1_ splits), and it’s impossible to obtain rectangle from size 1 as the height and width are both greater.

We can solve the problem for any size w x h and subset of friends _S_ with a function _f(w, h, S)_ by just iterating all the subsets _T ⊂ S_ and splitting the chocolate (by column or by row) to satisfy consistently the demand of the subset _T_ and _S-T_ (recursive calls will call _f_ on _f(w’, h, T)_ and _f(w-w’, h, S-T)_ or _f(w, h’, T)_ and _f(w, h-h’, S-T)_). Remember that for codifying a subset _S_ in a function we can use a bitmask.

Notice that:

-   It’s only necessary to iterate across all the subsets _T ⊂ S_ (and not necessary to iterate through possible splits _h’_, _h-h’_) because for given _h_ and _w_ and _T_ we have only one possible _h’_ (as the _T_ friends want exactly some amount of chocolate that must be equal to _w x h’_).
-   The number of states is _w_ x _h_ x 2ᴺ. The cost of iteration (all subsets of _S_) is O(2ᴺ). That would make the complexity O(N²4ᴺ). But the reality is that if we iterate only the subsets of _S_ (and not all the bitmasks _T_, and then check if they are subsets of _S_) the complexity is much less. That’s can be shown by a subtler analysis: for each iteration of the loop (on a different function call) we will have a different 4-uple _(w, h, S, T)_. The complexity of the whole DP is the number of different 4-uples. Now, as _T ⊂ S,_ the number of _(S,T)_ is not 4ᴺ but 3ᴺ: that’s clear if we consider there is a bijection between each _(S,T)_ with _T ⊂ S_ ⊆ _\[1,N\]_ and the number of way of “coloring” with 3 colors _N_ integers (the colors would be different for elements belonging to _T_, _T-S_ and _\[1,N\]-S_).
-   For a given _w_ and _S_ the value of _h_ is determined. As we explained in [Part I (recovering a parameter section)](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/) we can drop the parameter from the state.

So finally, the complexity is O(_w_ x 3ᴺ)

```cpp
for(int subset=set; subset; subset=(subset-1) & set) {
    print subset
}
```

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


