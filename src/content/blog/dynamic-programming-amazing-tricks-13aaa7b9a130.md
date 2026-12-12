---
title: "Dynamic Programming amazing tricks! — Part III.a — All you need about DP optimizations — Knuth Magic!"
description: "In Part III, I will present some popular DP optimizations. I will explain them with a story as they are hard-to-understand topics. And give an intuition to…"
pubDate: "2022-12-12T13:30:38.000Z"
thumbnail: "/images/dynamic-programming-amazing-tricks-13aaa7b9a130/07.png"
mediumClaps: 2
updatedDate: "2024-10-20T21:51:40.846Z"
tags: ["algorithms", "competitive-programming", "interview-questions", "dynamic-programming", "data-structures"]
---
In Part III, I will present some popular DP optimizations. I will explain them with a story as they are hard-to-understand topics. And give an intuition to recognize scenarios where it might be applicable.

Part III will consist of three sub-articles: **(a) Knuth optimization** (this one), (b) D&C optimization, and (c) Knapsack on trees.

### Motivation

This series of guides will be helpful for you if you are:

-   preparing coding interviews.
-   training for competitive programming.
-   just want to learn how to come up with ideas to solve dynamic programming problems.

I will assume that **you read the** [**last parts**](/blog/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/)**.**

My goal in this article is to explain popular **_“DP optimizations tricks”_**: advanced artifices that reduce time complexity. I will focus on providing insights so you to recognize DP’s formulas that can be optimized with them.

As I said in past articles, you will only truly understand it once you practice the ideas. So again, I put a **homework** section with exercises.

Finally, remember the content of this article is more advanced compared to [the previous ones](https://medium.com/r?url=https%3A%2F%2Fmcrosetti.medium.com%2Fdynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b), so don’t demotivate if you don’t understand the concepts on the first read.

### _Knuth’s optimization_

Motivational problem: _Having $N$ different integers $V_i$ with their frequencies $F_i$, calculate the cost of the binary search tree with the minimum cost where the cost of a binary tree is calculated by the frequencies with the formula:_

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/01.png" alt="" />
  <figcaption>$L_i$ is the height of each node: the distance to the root plus&nbsp;one.</figcaption>
</figure>

For example, if $V_i = [2, 1, 3]$ and the respective $F_i = [1, 100, 1]$ the answer is 105. The best solution will use 1 as the root, even when the resulting trees are imbalanced because it has a huge frequency compared with the others.

![](/images/dynamic-programming-amazing-tricks-13aaa7b9a130/02.png)

Observe that for any solution (any search tree) the [Inorder traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/) of the $V_i$ will be always the same: the $V_i$ sorted. We can construct the tree from the Inorder of the nodes: as all the solutions have the same in-order we are considering all of them. So we will sort the input by $V_i$.

The first step then is to choose which node will be the root. Notice that once we sort, if $V_r$ is the root, then $V_i < V_r < V_j$ for all $i < r < j$ so the $V_i$ ‘s will be placed on the left subtree and the $V_j$ ‘s will be placed on the right subtree. Then we can apply the algorithm recursively to both remaining subsets of nodes obtaining respective costs $C_0$ and $C_1$. The optimal tree that has $V_r$ as the root will have these optimal subtrees as respective left and right subtrees. For calculating the cost of this optimal tree we have to take into account the cost added by the root ($F_r$) and the fact that the nodes from the subtrees will have in the resulting tree +1 of depth (so will have to add the sum of $F_i$ and $F_j$ to the cost). In conclusion, the cost will be:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/03.png" alt="" />
  <figcaption>We note $\mathit{sum}(i,j)$ the sum of the $F_i$ in the subrange $[i,j)$. It can be calculated in $O(1)$ with a pre-processing of $O(N)$.</figcaption>
</figure>

We can notice that the successive recursive calls can be computed by following the same logic of iterating through all the possible choices of the root, recursively calculating the cost of the left and right tree costs, using them to calculate the cost of the optimal subtree that use the chosen root and minimizing the cost for all the choices of the root. Essentially:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/04.png" alt="" />
  <figcaption>Notice that the invariant of the recursion is that we always calculate an optimal subtree for a range of the original (sorted by $V_i$) array. A subrange of $V_k$ with $i \le k \lt j$ can be represented by the endpoints $(i,j)$.</figcaption>
</figure>

As we explained in the [DP Part I](/blog/dynamic-programming-amazing-tricks-part-i-dp-strategies-d4afb3d8e099/) the total complexity is the product of the number of states and the complexity of the function (assuming the recursive calls are already calculated). Here we have $O(N^2)$ states and $f$ does a loop of $O(N)$. So the total complexity of the DP is $O(N^3)$.

We will see an optimization that easily converts it to $O(N^2)$. First, let’s do some observations. Let’s define $K(i,j)$ as the minimum position $k$ for which the minimization from $f(i,j)$ finds an optimal value. Notice that if we magically know $K(i,j)$ in $O(1)$, we could reduce the complexity to $O(N^2)$ so it’s a pretty interesting function. It can be proven that for this particular problem the following condition holds:

![](/images/dynamic-programming-amazing-tricks-13aaa7b9a130/05.png)

-   $K(i,j)$ is monotonic in both parameters.
-   In terms of our range DP, this means that if we observe the optimal root $k$ for a subrange $(i,j)$ and compare it with the optimal choice for a subrange $(i-1, j)$ —the one that includes an element more to the left— the optimal root in this last subrange is the same or it’s on the left of optimal root from the $(i,j)$ case: if we add elements to the left, the optimal “break” choice for the DP doesn’t move to the right (move left or stays equal).
-   Similarly, the first inequality expresses that if we add an element to the right the optimal choice doesn’t move to the left (move right or stay equal).

Even when we can’t calculate magically $K$ in $O(1)$, if we delimit $A \le K(i,j) \le B$ we can loop $k$ from $A$ to $B$ (instead that doing it from $i$ to $j-1$). Notice that we delimited $K(i,j)$ by $K(i, j-1)$ and $K(i+1, j)$. Also notice that $[i, j-1)$ and $[i+1, j)$ are smaller subranges (in length) than $(i, j]$. So we can compute $K(i,j)$ while calculating $f$ and be sure that $K(i, j-1)$ and $K(i+1, j)$ are calculated (for example in a bottom-up implementation) when we calculate $K(i,j)$. So we can use these bounds to delimit the iteration.

### Cost Analysis

This magically reduces the complexity to $O(N^2)$. Wow! Why? You can find a formal demonstration [here](https://cp-algorithms.com/dynamic_programming/knuth-optimization.html#proof-of-correctness) (see _“Proof of correctness”_ subsection). But let’s explain with images:

-   The iteration cost of $f$ is now: $K(i+1, j) - K(i, j-1) + 1$. We represent it in a grid and painted $K(i+1, j)$, and $K(i, j-1)$ in green and red respectively (for some arbitrary choice of $i,j$):

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/06.png" alt="" />
  <figcaption>Source of the image: <a href="https://www.pc-arg.com/media/attachment/dpavanzada.pdf">https://www.pc-arg.com/media/attachment/dpavanzada.pdf</a> (ICPC Argentinian Training Camp 2019) Author: Agustin Guitierrez (youtube.com/@agustin.elsantodel90).</figcaption>
</figure>

-   Painting similarly for every $(i,j)$:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/07.png" alt="" />
  <figcaption>Source of the image: <a href="https://www.pc-arg.com/media/attachment/dpavanzada.pdf">https://www.pc-arg.com/media/attachment/dpavanzada.pdf</a> (ICPC Argentinian Training Camp 2019) Author: Agustin Guitierrez (youtube.com/@agustin.elsantodel90).</figcaption>
</figure>

-   Notice that all the internal costs get canceled contributing (each) with only a cost of 1. In total, here we get $O(N^2)$.
-   The costs from the right border didn’t cancel with anything, contributing (each) with $O(N)$. In total, we get $O(N^2)$ from there.

So, the total cost is $O(N^2)$. This is an example of [amortized cost analysis](https://brilliant.org/wiki/amortized-analysis/#:~:text=Amortized%20analysis%20is%20a%20method,t%20get%20performed%20very%20often.).

### General Case

Notice that the exposed argument applied for any DP of the form:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/08.png" alt="" />
  <figcaption>The generic form of the DP where we can apply the “Knuth Optimization Trick” is a range DP where we are optimizing (minimizing or maximizing) something. We are not assuming anything about the&nbsp;cost.</figcaption>
</figure>

If the optimal position $K(i,j)$ of the minimization for a range $(i,j)$ satisfy:

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/09.png" alt="" />
  <figcaption>This condition is essential for the optimization so it’s called the “Knuth Condition”.</figcaption>
</figure>

For deciding if it holds is good to think: How do behave the optimal “break” of a range $(i,j)$ if we add an element to the right or left? Remember that the monotonic condition is the same as the optimal stay equal or moves left when we add elements to the left (and respectively the same for the right).

Sometimes is easier to check that the cost function $C(i,j)$ satisfies the conditions (for $a \le b \le c \le d$):

<figure>
  <img src="/images/dynamic-programming-amazing-tricks-13aaa7b9a130/10.png" alt="" />
  <figcaption>The first condition can be understood as the cost increase (or at least doesn’t decrease) when the interval grows. The second condition (also known as quadrangle inequality) generally is a consequence as the cost grows at least linearly, or faster (so longer intervals have much longer costs than the sum of subintervals).</figcaption>
</figure>

These conditions guarantee that Knuth’s condition holds.

### Recognizing when it might apply

Always we get a DP on the range with minimization (or maximization) in $O(N^3)$ but we need a better complexity of $O(N^2)$ we must consider an instance of the problem for the subrange $(i,j)$ and ask ourselves how the optimal “break” behaves regarding we add an element to the left or right. Does it always stay or move accordingly? If our intuition says “Yes” maybe it deserves to add the optimization and send it to the judge! (you don’t need to demonstrate the correctness for competitive programming!).

![](/images/dynamic-programming-amazing-tricks-13aaa7b9a130/11.jpeg)

### Generic implementation

Implementing it is an easy and tiny modification to the DP.

<figure>

```cpp
int solve() {
    int N;
    ... // read N and input
    int dp[N][N], K[N][N];

    auto C = [&](int i, int j) {
        ... // Implement cost function C.
    };

    for (int i = 0; i < N; i++) {
        K[i][i] = i;
        ... // Initialize dp[i][i] according to the problem
    }

    // length = j - i
    for (int length = 1; length <= N; length++) {
        // length + i = j <= N
        for (int i = 0; i <= N - length; i++) {
            int j = i + length;
            int mini = INT_MAX;
            int cost = C(i, j);
            for (int k = K[i][j-1]; k <= min(j-1, K[i+1][j]); k++) {
                if (mini >= dp[i][k] + dp[k+1][j] + cost) {
                    K[i][j] = k; 
                    mini = dp[i][k] + dp[k+1][j] + cost; 
                }
            }
            dp[i][j] = mini; 
        }
    }

    cout << dp[0][N-1] << endl;
}
```

<figcaption>Based on the code of <a href="https://cp-algorithms.com/dynamic_programming/knuth-optimization.html#generic-implementation">CP Algorithm</a>, but respecting the bottom-up form of ranges DP defined in <a href="/blog/dynamic-programming-amazing-tricks-part-ii-dp-patterns-76e455368c0b/">Part II</a>.</figcaption>
</figure>

If we want, we can easily implement Knuth Optimization also for a Top-Down range DP:

<figure>

```cpp
int dp[N][N], K[N][N];

int f(int i, int j) {
    int &r = dp[i][j];
    if (r != -1) return r;
    if (j - i <= 0) {
      if (i == j) K[i][i] = i;
      // Base case depend on the problem
      return r = ...;
    }

    // This dummy calls are necessary because we will need K[i][j-1] and K[i+1][j] calculated in the next loop.
    f(i,j-1);
    f(i+1,j)

    r = INT_MAX;
    int cost = C(i, j);
    for(int k = K[i][j-1] ; k < min(j-1, K[i+1][j]) ; k++) {
        if (mini >= dp[i][k] + dp[k+1][j] + cost) {
          K[i][j] = k; 
          r = dp[i][k] + dp[k+1][j] + cost; 
        } 
    }
    return r;
}
```

<figcaption>The only things we added to the classical range DP are the bounds to the <code>for</code> loop and the previous dummy calls (lines 12–14).</figcaption>
</figure>

### **Homework**

-   [Optimal Binary Search Tree (UVa 10304).](https://onlinejudge.org/index.php?option=onlinejudge&Itemid=8&page=show_problem&problem=1245)
-   [Cutting Sticks (UVa 10003).](https://onlinejudge.org/index.php?option=onlinejudge&Itemid=8&page=show_problem&problem=944)
-   [CP Algorithms](https://cp-algorithms.com/dynamic_programming/knuth-optimization.html#proof-of-correctness) (see _“Practice Problems”_ subsection).

## About Me

If you liked this post / my style [follow me](https://twitter.com/marianocrosetti).

![](/images/dynamic-programming-amazing-tricks-13aaa7b9a130/12.jpeg)

I will try to keep on posting regularly about SE, Web, and ML always with these objectives in mind:

-   **keep it short**
-   **being meaningful**
-   **explain with examples**


