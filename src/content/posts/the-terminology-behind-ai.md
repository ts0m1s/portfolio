---
title: The terminology behind AI
description: What is really hidden behind that pretty little prompt?
date: 2026-12-04
tags: [ai]
---

## Introduction

Unless you have been living under a rock, there is a high chance you have heard of AI. AI this, AI that. It is everywhere, although it does not need to be, but that is a different story in and of itself. In this post, we will be discovering what really hides behind something that has caused a massive shortage of RAM and GPUs :`).

`No, but seriously, I was seeing a lot of AI terms quite often, so I got inspired to write this (little) article, in case someone else also finds it useful, as well as get a better understanding myself.`

*This post will focus on basic terminology of AI because it can get deep really (and I mean really) quickly.*

The term AI is pretty broad on its own. It has many components underneath it that work together that sort of compose the so-called AI. Generally speaking, AI is a technology that lets computers run tasks that would normally require human intelligence. Most of the time, we are talking about **Generative AI** nowadays. Things like ChatGPT, Claude, Grok, Gemini get thrown around a lot.

Something you might be seeing/hearing about a lot on the news, forums, etc. lately is the word **model**. There is a huge arms race between the companies (and the countries) developing these frontier models and a new model seems to be dropping every few weeks maximum. But what is a model really?

***Please keep in mind that AI models and LLMs as you might have heard, are not the same thing. They will be distinguished later on***

## AI Model
An AI Model is pretty much the backbone of it all. The AI model is what is being used at the core, that "holds" the knowledge and produces the results. You might have been hearing about AI models like GPT-6, Claude Fable, Gemini Argon and so on. Not all models are the same. Some are better or worse than others in different tasks; therefore, we can't say that there is just one to rule them all exactly.

At the end of the day, these models are programs trained on massive amounts of data, adjusting their internal numbers over and over to get better at predicting the right output, and then evaluated against benchmarks to see how well they actually perform. Instead of storing facts like a database, a trained model encodes statistical patterns and relationships from that data.

The way AI models represent both data and what they have learned is through HUGE, multi-dimensional grids of numbers called tensors. Depending on their role in the math, they have different names—for example, your prompt is converted into input tensors, while the model's learned parameters are stored in weight tensors.

## Large Language Models (LLMs)
Remember earlier when I said AI models and LLMs are not the same thing? Here is the difference: all LLMs are AI models, but not all AI models are LLMs.

"AI model" is the umbrella term. Some AI models are trained to spot tumors on X-rays, generate realistic images from a sentence, transcribe audio, or predict tomorrow's weather. A Large Language Model (LLM) is a specific type of AI model built to understand and generate human language (and programming code, which is basically a stricter language).

At their core, LLMs are ridiculously good next-word, or rather, next-**token** prediction machines. When you ask one a question, it isn't "thinking" the way a human does; it is calculating the most statistically plausible sequence of words to follow your prompt based on the patterns it absorbed during training. (Though nowadays, many frontier models are multimodal, meaning they have evolved beyond just text to natively understand images, audio, and video too.)

The word **token** I mentioned earlier is really important, because it is actually one of the biggest problems in this world of Generative AI, and you will understand why everyone is trying to optimize their token usage and why they are so costly.

## Tokens: The AI currency

So you are there drafting your prompt into the AI of your choice in plain words, and then you hit Enter. When you hit that Enter, before the request is even sent, there is a piece of software called the **tokenizer** that splits your text into smaller (if needed) chunks called tokens. And I say if needed because if the word is small, then it does not need to chop it up into something smaller.

For example:

* A common word like "apple" is a whole token
* A bigger word like "unbelievable" will be split into something like "un" "believ" "able".
* Punctuation marks, spaces, etc. are also tokens,

As a rough rule of thumb in English, 1 token is about 0.75 of a word (or roughly 4 characters). Each token gets converted into a number ID, and that list of numbers is what gets turned into the input tensors we talked about earlier so the model can actually do math on your sentence. Now you are probably asking, why doesn't the word "apple" get split? That is because common words like "apple" are processed as a single token.

Now there are two types of tokens: **input and output tokens**. Every word you send in **(input tokens)** and every word the model writes back **(output tokens)** is counted in tokens. That count determines how fast the model responds, how much an API call costs, and how much the model can "remember" at once, which brings us directly to the term **context window**.

## Context Window: The Model’s Short-Term Memory
If tokens are the words an AI reads, the context window is the size of the desk it gets to spread them out on.

Every LLM has a hard limit on how many tokens it can hold in its "head" at one time—and that single budget covers everything in the active conversation:

Your current prompt

* Any files, code, or images you uploaded
* The entire chat history up to that point
* The answer the model is currently generating

Once a conversation crosses that limit, the app has to make a choice: either silently drop the oldest messages off the desk (so the model 'forgets' the start of your chat), summarize older messages into a shorter recap (a trick coding tools like **Claude Code** call compaction), or stop you and ask you to start a new thread.

## AI Agents & Agentic Harnesses

Up until now, we have only talked about a very basic, and actually very limited, text-in, text-out machine. The machine takes in tokens, processes them, and then gives you an answer. But the model right now does not have "hands". It can't browse the web, and it generally does not have access to other useful tools, etc.

Think of it like a fully capable brain trapped inside a jar. It has the ability to process information and generate responses, but it cannot actually interact with the world around it.

So how do we get around that limitation? How do we give our model the ability to actually *do* things?

This is where **AI Agents** and **Agentic Harnesses** come in.

An AI agent basically takes the model and gives it a goal, a set of tools, and the ability to work on the task until it is done. Instead of just answering once and stopping, an agent can search the web for info, read and edit files on the computer, run commands, and many, many more.

But something is connecting all of this: the **harness**.

The harness is the surrounding software that makes all of this possible. It manages the interaction between the model, the tools, and the environment it operates in. It also handles things like providing context to the model, executing tool calls, and feeding the results back.

Think of it this way: the model is the brain, the tools are its hands, and the harness is the system that connects everything together.

When you use a coding tool like Claude Code or the Gemini App, you are interacting with a complete system built around the model, rather than the raw model itself.

And now you might be wondering, okay, if the model does not have hands and can't perform all these tasks on its own, then how does it actually operate as an agent?

**Four words: Think, Act, Observe, Repeat.**

Or, in other words, the **Agentic Loop**. Most modern frontier models, if not all of them, use the ReAct Pattern, but we do not need to get into the details right now.

Instead of a single one-and-done reply, the system runs a continuous cycle:

* **Think:** The model looks at your goal and everything that has happened so far, then decides the next logical step.
* **Act:** Instead of talking back to you yet, the model emits a request to use a tool (like search_web or read_file).
* **Observe:** That tool runs in the real world, and its output, or error message, gets fed right back into the model's context window as new tokens.
* **Repeat (or Finish):** The model reads the result, decides what to do next, and runs the cycle again until the task is complete and it finally writes a response to you.

What makes this loop "agentic" is that nobody hard-coded the exact steps ahead of time. The model dynamically chooses its own next move at every turn, fixing a bug when a test fails, running a second search when the first one comes up short, or deciding it finally has enough info to answer you.

## Extra notes

There is one more thing that needs to be mentioned, though, since we have the fundamentals down. Web/desktop apps and harnesses are different in the way they work. Claude, ChatGPT, Gemini, and many others mostly have three different versions: a Web app, a desktop app, and a harness. Now they sort of differ in terms of how they work, but Web apps and Desktop apps are mostly there just to perform basic everyday tasks like browsing the web, reading files, drafting text, etc. But those apps are a bit limited if you want to do something more than just simple prompts. They are limited because they can't really interact with your system, read/edit directories, produce code directly into your project, and so on. If you want to develop projects, or even tell the model to install stuff or make changes to your overall system, then you need the harness. Claude Code, ChatGPT Codex, and Gemini Antigravity (there are others too, like DeepSeek harness) are all harnesses. You install the harness on your computer, and then you can give it access to tools, files, and other services inside your system, and then it can interact with your system directly. For example, you tell it to build you a working web app, and it starts generating code, creating/editing files, create/managing directories, and when it reaches a point where the goal is met, it gives you the result.

One more topic that is of utmost importance, especially when you are using models a lot, is usage efficiency, aka burning tokens as efficiently as possible. There are a few things to consider here. First of all, the model. Use the appropriate model and effort for your task. For example, using Fable 5.2 (one of Anthropic's latest and best models) with High Effort to browse the web will drain your tokens for no particular reason. The applications themselves often tell you what model and effort are optimal to use depending on the complexity of the task. The other thing that requires slight learning but can reduce token usage by some percentage is how you prompt the AI. Anthropic has learning modules on their site teaching how Claude works and how to prompt it in order to get the maximum result without burning your tokens. If you don't yet understand the fuss about token usage and efficiency, you will once you start using a model for something outside just basic tasks. Oh, you will.

Also, you can have multiple subagents working on different tasks. For example, let's say you want to build a website. One agent can handle the frontend, one agent can handle the database, one agent can handle the backend, and so on. It is a collection of agents, working together to collectively produce the main goal.

Now, for the more visual learners out there, and in order to get a better understanding of how all this is orchestrated, I will explain all the above using a visual diagram ([Excalidraw](https://excalidraw.com/), obviously).

![Visual diagram for the fundamental AI terms](./images/ai.png)

## Quick overview

| Term | In one sentence | Think of it as |
|---|---|---|
| AI model | A program trained on huge amounts of data that turns an input into an output | The brain |
| LLM | An AI model built specifically for language (and code) | A brain that specializes in words |
| Tensor | A huge, multi-dimensional grid of numbers that models use for data and what they learned | The brain's raw wiring |
| Token | A small chunk of text that the model actually reads and writes | The words the brain reads |
| Context window | The maximum number of tokens the model can hold at once | Short-term memory, or the size of the desk |
| AI agent | A model with a goal and tools, working until the task is done | A brain with hands |
| Harness | The software around the model that runs the tools and feeds results back | The body that connects brain and hands |
| Agentic loop | The Think → Act → Observe → Repeat cycle an agent runs | How the brain and hands work together |
| Subagents | Several agents splitting one big task between them | A team |

## Wrapping up

So, what is really hiding behind that pretty little prompt? A model that has learned patterns from enormous amounts of data, reading and writing your words as tokens, limited by how much fits in its context window. Give it tools and a harness to run them, and it stops being just a chatbot and becomes an agent that can actually get things done on its own.

Hopefully this article helped give a better understanding of what all the AI jargon and all the fuss is really about. Of course, this can go much, much deeper than this, but I didn't want this article to become a whole course. I don't know if it is only me, but I find myself often wondering this:

*`How on God's green Earth (phrase, not trying to get religious) did we even get from sticks and stones to this?`*

I mean, it is truly fascinating if you think about it, like almost everything in the field of Computer Science.

Lastly, I would like to add a personal opinion of mine. Just because AI can get it done does not mean that the person sitting behind it does not have to be knowledgeable. You still have to guide it. Of course, I am not saying write all your code by hand. Who doesn't want something that could have taken weeks or months, done in a few days? I am not disputing that. I am just saying that you should still stay curious and keep learning things your own way, because if you don't know what the AI is actually giving you and you just assume that everything it does and says is correct, then you are in for a heck of a ride.

Below you will also find some sources that helped me.

## Sources

These are the resources that helped me while learning all of this:

* [AI Model vs Agentic Harness: What Actually Drives AI
](https://www.youtube.com/watch?v=ZELPNFXJ4_o)
* [Claude Academy Courses](https://academy.claude.com/courses)
* [What is an Agentic Harness?](https://www.youtube.com/watch?v=W9BX0jyzd2k)
