---
title: "Dynamic Programming amazing tricks! — Part III.c— All you need about DP optimizations — Knapsack DP on trees!"
description: "This is the second article of Part III. In this part, I will present some popular DP optimizations. I will explain them with a problem example as they are…"
pubDate: "2024-10-22T23:59:17.000Z"
thumbnail: "/images/dynamic-programming-amazing-tricks-d0de75946597/09.gif"
mediumClaps: 0
tags: ["dynamic-programming", "divide-and-conquer", "competitive-programming", "technical-interview", "algorithms"]
---
This is the second article of Part III. In this part, I will present some popular DP optimizations. I will explain them with a problem example as they are hard-to-understand topics. And give an intuition to recognize scenarios where they might be applicable.

Part III will consist of three sub-articles: [(a) Knuth optimization](https://blog.marianocrosetti.com/dynamic-programming-amazing-tricks-13aaa7b9a130), **(b) D&C optimization (this one),** and (c) Knapsack on trees.

### Motivation

This series of guides will be helpful for you if you are:

-   preparing coding interviews.
-   training for competitive programming.
-   just want to learn how to develop ideas to solve dynamic programming problems.

I assume that you have **read the** [**last parts**](/blog/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/)**.**

In this article, I aim to explain popular **_“DP optimization tricks”_**: advanced artifices that reduce time complexity. I will focus on providing insights so you can recognize DP’s formulas that can be optimized with them.

Also, in this chapter, I will explain **how to come up with the idea of the optimization trick**. This is very important when training our problem-solving skills: to think about how the chain of thought could have been the technique's inventor to come up with it. After all, **if we aim to be great problem-solvers,** we must be able to come up with our original techniques and ideas.

As I said in past articles, you will only truly understand it once you practice the ideas. So, I put the **homework** section with exercises in it again.

Finally, remember this article's content is more advanced than [the previous ones](https://medium.com/r?url=https%3A%2F%2Fmcrosetti.medium.com%2Fdynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b), so don’t be demotivated if you don’t understand the concepts in the first read.

## D&C optimization trick

### Introduction

Motivational problem: _$N$ people in a queue are waiting to get into $K$ ships. Each ship has an arbitrarily large capacity. ($N \le 4000$, $K \le 800$). We have a symmetric square matrix of size $N \times N$. In each entry $u_{xy}$, we have how much discomfort person $x$ feels being in the same boat with person $y$. We have to assign the people to ships, respecting the order of the queue: we can start filling a ship with the people from the queue in order and decide when we should stop using that ship and start using an empty one._  
_Let's call the discomfort of a ship the sum of the discomfort of a pair of people inside that boat. We want to minimize the total discomfort, which is defined as the sum of each boat's discomfort._  
For example, if $N = 3$, $K = 2$ and we have the following discomfort matrix:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/01.png" alt="" />
  <figcaption>The pair of people (1st,2nd) feels 2 of disconfort being toghether and the pair of people (2nd, 3rd) feel 3 of disconfort being togheter.</figcaption>
</figure>

The answer is 2: as we have only two ships, at least a pair of people must be together. As the pair of consecutive people with the most minor discomfort is (1st, 2nd), we will put them in a ship. And 3rd in another boat. Notice that we can't put (1st, 3rd) in a ship and 2nd in another boat because we have to respect the other of the queue (that would be convenient as the discomfort of this pair is 0).

Other example: if we have $N = 5$ and $K = 2$ and the following discomfort matrix:

![](/images/dynamic-programming-amazing-tricks-d0de75946597/02.png)

The optimal solution is to put the first two people on a ship and the rest on another boat. Notice that by doing this, we get 0 of total discomfort.

### First attempt

We start filling the first ship. We can put 1, 2, 3 … people there. How do we know which is the optimal decision? We are in a DP tutorial so we will try all the alternatives! For each alternative, we can calculate the ship's discomfort by summing the discomfort of the people there and then call the function recursively: we will have a list of people and a certain amount of ships again.

With the last idea, we can write a recursive function $f(k, i)$ that calculates the minimum total discomfort for specific suffix of people $[i, N)$ by having $k$ boats:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/03.png" alt="" />
  <figcaption>Then, the answer can be obtained by calling <code>f(K,0)</code>. Note: <code>C[i,j]</code> is the boat's discomfort by putting all the consecutive people from position $i$ to $j$ into a ship. We can calculate it in $O(1)$ by precalculating $O(N^2)$ with <a href="https://www.youtube.com/watch?v=WibxoqMSMCw&amp;ab_channel=ProfoundAcademy">2D range sum&nbsp;queries.</a></figcaption>
</figure>

From [Part I](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/), we know that if we have a recursive function, we can pass it to a “Top-Down” DP implementation by memorizing the states and obtaining the complexity:

![](/images/dynamic-programming-amazing-tricks-d0de75946597/04.jpeg)

This gives us a resultant complexity of $O(K N^2)$.

### A key observation

How can we make it better? As we did with Knuth optimization, the trick consists of narrowing down the loop we are doing. Let's call `opt[k][i]` to the minimum $j$, which is optimum for $f(k, i)$. In other words, $j$ holds:

![](/images/dynamic-programming-amazing-tricks-d0de75946597/05.png)

For this particular problem, it verifies that:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/06.png" alt="" />
  <figcaption><code>opt[k][i]</code> is monotonous at $i$: when we increase $i$, the optimal split never move&nbsp;left.</figcaption>
</figure>

These are the **criteria** that will allow us to apply D&C Trick:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/07.png" alt="" />
  <figcaption>“D&amp;C condition" or “D&amp;C criteria"</figcaption>
</figure>

It expresses that:

-   `opt[k][i]` is monotonous at $i$ (for a fixed $k$)
-   In other words, for a fixed $k$, the optimal position to split the group is not greater than the optimal position for any sub-suffix (a shorter suffix).

### Optimizing our solution

Notice that for different $k$, the `opt[k][i]` are not related. This could suggest we should compute independently for each $k$. As `dp[k][i]` is based on `dp[k-1][j]`, it’s natural to think we should calculate by increasing the $k$ order.

How we will limit the $\min_{i < j \le N}$ loop inside the formula of `dp[k][i]` ? Notice that the "D&C criteria" are different from the "Knuth criteria" seen in the last chapter: here, the `opt[k][i]` is only limited by an upper bound of a smaller substate.

A thinking strategy for recursive solutions is to analyze as if we were in the middle of solving a problem, having all the smaller states already calculated and trying to calculate a particular state. It's good to be as concrete as possible (even maybe with a concrete example!):

-   So we will suppose we have $N = 200$ people and $K = 5$ boats.
-   Our final goal is to compute `dp[5][0]`.
-   Let's suppose we already calculate `dp[k][i]` for $k \le 3$, and we want to calculate `dp[4][i]` for every $i$. This is necesary for our final goal.
-   Notice that we can choose any $i$: we don't have to do it in increasing or decreasing order as the formula only depends on `dp[3][j]` that's already calculated.
-   Suppose we choose the middle as the first $i$ ($i = 100$), as we don't know if it's better to start calculating for $i = 0$ or $i = 200$.
-   We can calculate `dp[4][100]` with the given formula (iterating  
    $100 < j \le 200$ ). This is $O(N)$. We don't want to do $O(N)$ for every $i$, because that will result in $O(K N^2)$.  
    But notice that when we calculate `dp[4][100]`, we can calculate  
    `opt[4][100]` trivially: it's the $j$ that reach the minimum in the for loop we've done. This value will be useful for calculating the others `dp[4][i]` because it give us some constraint for the remaining `dp[4][i]` :

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/08.png" alt="" />
  <figcaption><code>opt[4][100]</code> set respectively an upper bound and lower bound for <code>opt[4][i₁]</code> and <code>opt[4][i₂]</code> for $0 \le i_1 \le 100 \le i_2 \le n$.</figcaption>
</figure>

-   Now we will have to calculate `dp[4][i₁]` for $i_1 \in [0,99]$ and $i_2 \in [101,199]$. We can do it recursively (this has the smell of D&C!). Notice that the values across which we have to iterate $j$ for calculating `dp[4][i]` are split by `opt[4][100]`. This definitely has the smell of D&C!

The D&C trick

We will create a function `compute(k, L, R, optL, optR)` that will:

-   Calculate `dp[k][i]` for every $i \in [L, R]$
-   It will assume that `dp[k - 1][i]` is already calculated.
-   It will assume that `opt[k][L..R]` is between $[\mathit{optL}..\mathit{optR}]$.

Then we will do:

```cpp
for(int k = 1 ; k<K ; k++) { 
    compute(k, 0, N, 0, N)
}
```

`compute(k, L, R, optL, optR)` is relatively straightforward: we will generalize what we did when calculating `dp[4][i]` in the analyzed example:

1.  If $L = R$, we calculate the formula by hand  
    (by iterating through $\mathit{optL} \le j \le \mathit{optR}$).
2.  If not, we will set $M = (L+R) / 2$ and calculate `dp[k][M]` (and `opt[k][M]`) by iterating through $\mathit{optL} \le j \le \mathit{optR}$.
3.  We will then recursively call:  
    a. `compute(k, L, M-1, optL, opt[k][M])`  
    b. `compute(k, M, R, opt[k][M], optR)`

The code:

<figure>

```cpp
// It's a conceptual code, I did not test it in a problem. Use it by your own risk

void compute(int L, int R, int optL, int optR){
    if (L > R || optL > optR) 
      return;
    
    int mid = (L + R) >> 1;
    int current_opt_pos = L;
    dp[k][mid] = cost[mid][mid] + dp[k-1][mid+1];
      
    for(int j = max(mid,optL) ; j < optR ; j++){
        int current_cost = precomputed_cost[mid][j] + dp[k-1][j+1];
        if (current_cost < dp[k][mid]) {
          dp[k][mid] = current_cost
          current_opt_pos = j;
        }
    }
     = 
      
    dp(L, mid-1, optL, current_opt_pos);
    dp(mid, R, current_opt_pos, optR);
}
```

<figcaption>WARNING: this is a conceptual code, I did not test it in a problem. Use it by your own risk 😂</figcaption>
</figure>

This is $O(K N \log N)$ … what? Why?  
Because `compute(k, 0, N, 0, N)` is $O(N \log N)$:

1.  The recursion tree's height is $\log(N)$ because at each time, we split $[L,R]$ by half and we stop recursing when $L = R$.
2.  Let's analyze the work done by all the calls from the same height (we will call this set of calls a level):  
    Notice that seeing all the level's call:  
    a. The intervals $[\mathit{optL}, \mathit{optR}]$ do not overlap (because we are splitting each time we do recursive calls into non-overlapping intervals).  
    b. The work done for each call is $O(\mathit{optR}-\mathit{optL})$: in both cases, when $L = R$ or when we do recursive calls, we iterate from $\mathit{optL}$ to $\mathit{optR}$.  
    c. So the total work doesn't exceed $O(N)$: each $0 \le j \le N$ is iterated only by one call from the level.  
    d. We have a total $O(N)$ work for each level height.

Combining (1) and (2), we demonstrated that the entire recursion tree of `compute(k, 0, N, 0, N)` is $O(N \log N)$ for every $k$.

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/09.gif" alt="" />
  <figcaption>Graphically, the compute recursion subtree looks very similar to the merge-sort algorithm. If we set $cn = [0,N]$ in each call, $[L, R]$ is divided by a factor of 2. The recursion tree's height is $\lg n$. The difference with the merge-sort is that the amount of work per function is not $[L, R]$; it's $[\mathit{optL}, \mathit{optR}]$. But anyway, as at a certain height, the $[\mathit{optL}, \mathit{optR}]$ intervals partitioned the whole interval $[0, N]$, then the amount of work performed by the calls at a certain height sums up $cn$. So, same as merge-sort, we have $cn \lg n$ in total.</figcaption>
</figure>

### General case

Notice that the D&C is applied $K$ times (for each $K$). The general case of the D&C doesn't depend on $K$. If we have a function:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/10.png" alt="" />
  <figcaption>Notice that <code>cost(i,j)</code> may depend on a recursive call&nbsp;<code>f(j)</code>.</figcaption>
</figure>

That satisfies `opt[i]` is monotonous:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/11.png" alt="" />
  <figcaption>"D&amp;C criteria" for the general&nbsp;case.</figcaption>
</figure>

Then we can apply D&C: computing all $f(i)$ for every $i \in [0,N]$ in a recursive way:  
We will have to `compute(L, R, optL, optR)` that will calculate $f(i)$ for $i \in [L, R]$. The implementation is equal to the explained implementation in the last subsection. Each call will compute $f(M)$ and `opt[M]` for $M = (L+R) / 2$ by looping $\mathit{optL} \le j \le \mathit{optR}$ and then do the recursive calls:

-   `compute(L, M, optL, opt[M])`
-   `compute(M, R, opt[M], optR)`

### Recognizing when "D&C trick" problems

In the last chapter, we saw D&C's general case. But what does it mean?  
In particular, it applies to all the problems where we must partition an interval $[0, N]$ into $K$ subranges. These problems are trivially recursive: if we choose $[0, i]$ as the first partition, we must solve the same problem in the suffix $[i+1, N]$ but make $K$ subranges.  
Notice that there could be subtle variations like having prefixes instead of suffixes or if we must divide $[0, N]$ in at most $K$ subranges (instead of at least), etc. That's why it's always good to know the idea behind the trick: to adapt when necessary.

### Relationship with Knuth optimization trick

By renaming the variables in the "D&C trick criteria," we get the following:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/12.png" alt="" />
  <figcaption>"D&amp;C criteria" that we saw previously if we rename $k, i$ by $i, j$ respectively.</figcaption>
</figure>

Let's remember "Knuth trick criteria":

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/13.jpeg" alt="" />
  <figcaption>“Knuth trick criteria” from the <a href="https://blog.marianocrosetti.com/dynamic-programming-amazing-tricks-13aaa7b9a130">previous blog&nbsp;entry.</a></figcaption>
</figure>

Notice that if we have a formula that satisfies "Knuth trick criteria," it will satisfy "D&C trick criteria" (**Knuth applies $\to$ D&C applies**!). D&C is a more powerful tool (it applies to more cases), but Knuth optimization reduces the complexity by a factor of $N$, while D&C reduces it by a factor of $N / \log (N)$.

So it's not entirely true that the intuition that "D&C criteria" only applies to suffix-dp-problems; it also applies, for instance, to range problems. Especially all the ones where you can use the "Knuth trick." Be aware of that!

### Homework

**Problems for practicing:**

-   [ICPC Regional Latam 2012 - Arranging Heaps](https://matcomgrader.com/problem/9331/arranging-heaps/) (the official solution is applying convex hull trick optimization, but with D&C, it is easier).
-   [ICPC Regional Latam 2016 — Internet Troulbe.](https://matcomgrader.com/problem/9287/internet-trouble/)

And also you can read these **other tutorials:**

-   [Tutorial de Ciels and Gondolas](https://codeforces.com/blog/entry/8192): the technique is very well explained, and there is an intuitive explanation of when to apply it.
-   [DP optimization Codeforces](https://codeforces.com/blog/entry/8219): This blog entry lists the conditions the cost function must satisfy to apply the optimization trick. Read the comments; there is essential insight there.
-   DP optimization by CP Algorithm: a great website with great tutorials. Here, you can find more implementations**; at the end of the tutorials, you will find problems.**

## About Me

If you liked this post / my style, [follow me](https://twitter.com/marianocrosetti).

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-d0de75946597/14.jpeg" alt="" />
  <figcaption>Goodbye long hair, I'm a tech bro&nbsp;again.</figcaption>
</figure>

I will try to keep on posting regularly about SE, Web, and ML, always with these objectives in mind:

-   **keep it short**
-   **being meaningful**
-   **explain with examples**


