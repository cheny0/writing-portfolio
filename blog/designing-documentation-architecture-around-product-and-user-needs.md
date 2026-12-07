---
title: "Designing documentation architecture around product and user needs"
description: "A framework for thinking about documentation architecture."
category: "IA"
date: 2026-12-03T12:52:44+08:00
slug: "designing-documentation-architecture-around-product-and-user-needs"
---

# Designing documentation architecture around product and user needs

> **AI-assisted content**
>
> This article was researched and drafted with AI assistance.

Documentation architecture is not simply a matter of organizing pages into categories. It reflects how users understand a product, interact with its capabilities, and find the information they need.

Some products need extensive conceptual explanations and technical references; others lean on tutorials and task-oriented guides. Most sit somewhere in between, and where a product sits affects how its site is put together.

Two approaches to that organization come up again and again: product-based and task-based. Stripe and Kubernetes show how the choice plays out.

## Product characteristics shape documentation needs and architecture

Stripe supports established business workflows. Developers integrating it arrive with a specific objective, such as accepting payments, managing subscriptions, or processing refunds. They already know which business problem they need to solve and want to learn how to implement that workflow. Stripe's documentation therefore leans on how-to guides, alongside API references and conceptual explanations. A task-based architecture suits that, because it organizes the site around users' objectives, so the instructions for a given task sit together.

Kubernetes provides a composable technical system. Developers working with it need to understand its architecture, its components, and the concepts underneath. They also have to work out which capabilities to combine, and how, to build and run their own systems. Conceptual documentation and technical references therefore matter as much as tutorials and task-oriented guides, and a product-, component-, or domain-based structure suits it better: that structure organizes the site around the system's capabilities and shows how the parts fit together.

Both kinds of product involve workflows; the difference is whether users arrive with one already or have to assemble it from the product's parts. These are tendencies, not rules. A product can support both patterns, and its documentation often draws on both.

## Content types influence information architecture

The four Diátaxis content types meet different needs, and how much each one matters to a product affects how the site is organized.

| Content type | Primary user need | Common organizational approach |
|---|---|---|
| Concepts | Understand the product and its underlying principles | Feature-, component-, or domain-based |
| Tutorials | Learn through guided practice | Learning paths or structured sequences |
| How-to guides | Accomplish specific tasks | Task-based |
| References | Look up technical specifications | Feature-, resource-, or API-based |

Concepts and references usually organize around product features, components, or technical domains, because users need to understand or look up one part of a system. How-to guides fit task-based organization, since readers arrive with an objective and want the steps for it. Tutorials work differently. They take users through a learning sequence instead of solving one immediate problem, so learning paths or ordered sections suit them better.

A site can use feature-based navigation and still put task-oriented guides inside each feature section.

## Users' mental models also matter

How users picture the product matters as much as what the product does. If they think in tasks, task-based navigation usually feels natural. If they think in components, features, or resources, feature-based navigation tends to fit. If they are learning the product from scratch, learning paths help.

Documentation should not simply mirror the product's internal structure. A product might consist of dozens of independent components while users approach it through a handful of business workflows. Organizing the docs exclusively around those components makes the relevant pages harder to find.

## A framework for thinking about documentation architecture

The relationship between product characteristics, content types, and information architecture can be summarized as follows:

**Product characteristics → User needs and mental models → Documentation content types → Information architecture**

Each stage influences the next:

1. **Product characteristics:** complexity, maturity, composability, and the workflows it supports influence how users interact with it.
2. **User needs and mental models:** users may need to understand the product, learn a workflow, finish a specific task, or look up technical detail.
3. **Documentation content types:** these needs determine the relative importance of concepts, tutorials, how-to guides, and references.
4. **Information architecture:** the structure should make those content types easy to find and navigate.

This framework does not mean that a particular product must adopt a specific information architecture. Feature-based and task-based approaches are not mutually exclusive, and hybrid structures are common.

The goal is to find an organizational approach that aligns with users' needs and helps them find the right information with minimal effort.

## Conclusion

Documentation architecture works best when it starts from the product: what it does, how composable it is, what users already know when they arrive. That analysis points to content types, and the content types point to a structure. Choosing between feature-based and task-based organization comes at the end of that chain, and a hybrid often answers better than either.
