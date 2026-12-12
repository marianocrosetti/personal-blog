---
title: "My 3-days experience using Github Copilot: surprisingly smart!"
description: "Github Copilot is an editor extension launched by Github which makes code suggestions while you are programming."
pubDate: "2021-12-29T21:24:29.000Z"
thumbnail: "/thumbnails/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9.png"
mediumClaps: 4
updatedDate: "2022-09-13T19:51:49.783Z"
tags: ["github-copilot", "code-generation", "generative-model", "product-design", "programming"]
---
![Github Copilot logo is a cute flight copilot.](/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/01.png)

[Github Copilot](https://copilot.github.com/) is an editor extension launched by Github which **makes code suggestions** while you are programming.

Microsoft came up with this disruptive product as a result of their association with OpenAI (and the state of the art on generative text models) and the acquisition of Github (data for training!).

You only have to [**join a waitlist**](https://github.com/features/copilot/signup). Wait for their invitation to try it. Install it in an editor. I personally installed it on VSCode (don’t forget to [associate your github account](https://code.visualstudio.com/docs/editor/github) and [agree with the terms and conditions](https://stackoverflow.com/questions/68253302/github-copilot-commands-not-working-and-showing-error)).

Far away from being a post full of text and explanation (you have many other posts on Google for it) I want to share with you **my personal experience after using Copilot for just 3 days.**

## First experience

![](/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/02.png)

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/03.png" alt="" />
  <figcaption>The first dummy tests I made were trying to code some famous competitive programming codes: dfs, segment tree, binary search. Not too surprising: it could be copying from some repository after&nbsp;all.</figcaption>
</figure>

## Working on real project

**Context:** I’m programming ESP32 on an Arduino environment to upload some sensor data to a cloud. The device is configured by a local website accessible for a self-provided WiFi network (provisioning mode) and has a physical button to switch to “operative mode” (the self-provided WiFi network disappears and connects to the configured WiFi). Notice is quite “niche” project so I was not expecting a good accuracy with the suggestions.

### Detecting patterns of code

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/04.png" alt="I have many <function>_loop that are called periodically. Many of them (but not all) have an analogous logic: an if statement to control that the main logic executes with certain periodicity. Apparently Copilot not only noticed that, but also created a new constant to specify the time period length! Mindblowing!!" />
  <figcaption>I have many &lt;function&gt;_loop that are called periodically. Many of them (but not all) have an analogous logic: an if statement to control that the main logic executes with certain periodicity. Apparently Copilot not only noticed that, but also created a new constant to specify the time period length! Mindblowing!!</figcaption>
</figure>

### Understanding algorithmic logic

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/05.png" alt="Copilot is also good at generating non-existing logic (at least in the present codebase). Here I was forming an IPv4 address by concatenating 4 numbers. And the Copilot noticed that was necessary to erase the first dot character. Smart!" />
  <figcaption>Copilot is also good at generating non-existing logic (at least in the present codebase). Here I was forming an IPv4 address by concatenating 4 numbers. And the Copilot noticed that was necessary to erase the first dot character. Smart!</figcaption>
</figure>

### Proposing alternative way of doing something

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/06.png" alt="Not as awesome as the before but helpful: I was refactoring and commenting on the “sendToBackend” function that uses XMLHttpRequest. Automatically Copilot suggests a way of doing it using jQuery." />
  <figcaption>Not as awesome as the before but helpful: I was refactoring and commenting on the <code>sendToBackend</code> function that uses <code>XMLHttpRequest</code>. Automatically Copilot suggests a way of doing it using&nbsp;jQuery.</figcaption>
</figure>

### Understanding the purpose and the context

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/07.png" alt="I was surprised by this example for two reasons: Copilot noticed my intention when I said “change_mode” (switching between providing a WiFi network or not) and also it detected and understood what triggered the function call (that the button was pressed)." />
  <figcaption>I was surprised by this example for two reasons: Copilot noticed my intention when I said <code>change_mode</code> (switching between providing a WiFi network or not) and also it detected and understood what triggered the function call (that the button was pressed).</figcaption>
</figure>

I personally think that it’s better to put the debug message where the function was call (because in that way you can call the function in another place and the comment will still make sense). But one of the big pitfalls of Copilot is (I say next) that it only proposes changes after where you have the cursor.

## Personal opinion

I think that as challenging as the teach-skills necessary for developing AI products is **the product design**.

Copilot seems amazing , capturing the semantic of what _we are trying to accomplish_. But my humble opinion to make a better product is: **coding is not always about adding lines of code**. Think about how much time do you spend _modifying copy-pasted code_?

**Proposal #1:** It would be awesome if it **suggested you make modifications** on the code you already have. (maybe selecting the block of code that must suffer modifications).

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/08.png" alt="I was creating some constant for not repeating some string literals around this module. Copilot successfully proposed to me to create all the constants I need after I wrote the first one (and proposed it with a consistent naming). But it did not help me replacing the literals below with the created constants." />
  <figcaption>I was creating some constant for not repeating some string literals around this module. Copilot successfully proposed to me to create all the constants I need after I wrote the first one (and proposed it with a consistent naming). But it did not help me replacing the literals below with the created constants.</figcaption>
</figure>

Also there are some jobs that are not critical but necessary. The copilot does it very well: commenting on the code and suggesting logging messages.

**Proposal #2:** A shortcut that you press and start **suggesting you comments/logging all around the codebase**. Think about it: I’m sure I’m not the only one that leaves the comments/logging for the very end and this feature seems straightforward with the already existing functionality and very time saving probably.

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/09.png" alt="An example of good comments generated by Copilot: it noticed that the class was responsible for writing the flash memory." />
  <figcaption>An example of good comments generated by Copilot: it noticed that the class was responsible for writing the flash&nbsp;memory.</figcaption>
</figure>

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/10.png" alt="I can only check if a button is currently pressed or not. So I wrote the logic for “keystroke”. Here Copilot awesomely captures the meaning of “released”: was pressed last time this code executed and now is not. Amazing!! It just makes a mistake after it: we are not resetting factory settings but changing operationals mode." />
  <figcaption>I can only check if a button is currently pressed or not. So I wrote the logic for “keystroke”. Here Copilot awesomely captures the meaning of “released”: was pressed last time this code executed and now is not. Amazing!! It just makes a mistake after it: we are not resetting factory settings but changing operationals mode.</figcaption>
</figure>

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/11.png" alt="Here Copilot really surprised me: it assosciated the macros CONFIGVAR_<…> with a method declared but not currently implemented! Below you have the delcaration at the time of the suggestion." />
  <figcaption>Here Copilot really surprised me: it assosciated the macros CONFIGVAR_&lt;…&gt; with a method declared but not currently implemented! Below you have the delcaration at the time of the suggestion.</figcaption>
</figure>

<figure>
  <img src="/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/12.png" alt="The only clue that had for the suggestion showed before, was the comment on the declaration of the function. Notice also that the arguments type are String so no very helpful for deciding anything." />
  <figcaption>The only clue that had for the suggestion showed before, was the comment on the declaration of the function. Notice also that the arguments type are String so no very helpful for deciding anything.</figcaption>
</figure>

## About me

![A picture of me](/images/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/13.jpeg)

If you liked this post / my style [follow me.](https://twitter.com/marianocrosetti)

I will try to keep on posting regularly about SE, Web, ML and DApps always with an objective in mind:

-   **keep it short**
-   **being meaningful**
-   **explain with examples**

* * *

[My 3-days experience using Github Copilot: surprisingly smart!](/blog/my-3-days-experience-using-github-copilot-surprisingly-smart-3c6e59fa0bc9/) was originally published in [Bootcamp](https://medium.com/design-bootcamp) on Medium, where people are continuing the conversation by highlighting and responding to this story.
