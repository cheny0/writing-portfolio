---
title: "How product characteristics influence documentation architecture"
description: "A comparison of how Stripe and GitHub structure developer documentation and how product characteristics influence information architecture."
slug: "how-product-characteristics-influence-documentation-architecture"
---

# How product characteristics influence documentation architecture

> **AI-assisted content**
>
> This article was researched and drafted with AI assistance.

Documentation architecture is not simply a matter of organizing pages into categories. It reflects how users understand a product, interact with its capabilities, and find the information they need.

Different products have different documentation needs. Some require extensive conceptual explanations and technical references, while others rely more heavily on tutorials and task-oriented guides. These differences influence how documentation is organized and presented.

This article explores the relationship between product characteristics, documentation content types, and information architecture, focusing on two common approaches: product-based and task-based organization.

## Product characteristics shape documentation needs and architecture

The nature of a product influences how users interact with it, what information they need, and how they expect to navigate its documentation.

Consider two examples: Stripe and Kubernetes.

**Stripe supports established business workflows.**

Developers integrating Stripe generally have specific objectives, such as accepting payments, managing subscriptions, or processing refunds. They already understand the business problems they need to solve and want to learn how to implement particular workflows.

Consequently, Stripe documentation places considerable emphasis on how-to guides, alongside API references and conceptual explanations.

A task-based information architecture is well suited to this scenario because it organizes documentation around users' objectives, allowing them to find instructions for accomplishing specific tasks.

**Kubernetes provides a composable technical system.**

Developers working with Kubernetes need to understand its architecture, components, and underlying concepts. They must also explore its capabilities and determine how to combine them to build and operate their own systems.

Consequently, conceptual documentation and technical references play an important role, alongside tutorials and task-oriented guides.

A product-, component-, or domain-based information architecture can be more suitable in this scenario because it organizes documentation around the product's capabilities and helps users understand how different parts of the system fit together.

These examples illustrate two different approaches to product usage:

- **Established workflows:** Users know what they want to accomplish and need guidance on how to do it. Task-based organization is often suitable.
- **Composable capabilities:** Users need to explore the product's capabilities and determine how to incorporate them into their own workflows. Feature-, component-, or domain-based organization is often suitable.

The distinction is not that one type of product has workflows and the other does not. Rather, it is whether users approach the product with established workflows or need to construct their own using the product's capabilities.

These are tendencies rather than strict rules. A product can support both usage patterns, and its documentation may benefit from combining different organizational approaches.

## Content types influence information architecture

The four Diátaxis content types serve different user needs. Their relative importance can influence the organizational approach of a documentation site.

| Content type | Primary user need | Common organizational approach |
|---|---|---|
| Concepts | Understand the product and its underlying principles | Feature-, component-, or domain-based |
| Tutorials | Learn through guided practice | Learning paths or structured sequences |
| How-to guides | Accomplish specific tasks | Task-based |
| References | Look up technical specifications | Feature-, resource-, or API-based |

Concepts and references are often organized around product features, components, or technical domains because users need to understand or look up specific parts of a system.

How-to guides are naturally suited to task-based organization because users typically arrive with a particular objective and want to find instructions for achieving it.

Tutorials are slightly different. Rather than addressing an immediate task, they guide users through a learning experience. As a result, learning paths or sequential structures may be more appropriate.

However, these relationships are tendencies rather than rules. A documentation site can use feature-based navigation while providing task-oriented guides within each feature section.

## Users' mental models also matter

Product characteristics and user workflows do not fully determine the best information architecture. Another consideration is how users mentally conceptualize the product.

For example:

- If users think about a product in terms of tasks they need to accomplish, task-based navigation is likely to feel intuitive.
- If users think about a product in terms of its components, features, or resources, feature-based navigation may be more intuitive.
- If users think about a product in terms of a learning progression, learning paths may provide a better experience.

This is important because documentation should not simply mirror the product's internal architecture.

A product might consist of dozens of independent components, but users may approach it through a handful of business workflows. Organizing documentation exclusively around internal components could make it harder for users to find relevant information.

The information architecture should reflect how users understand and interact with the product, not just how the product is built.

## A framework for thinking about documentation architecture

The relationship between product characteristics, content types, and information architecture can be summarized as follows:

**Product characteristics → User needs and mental models → Documentation content types → Information architecture**

Each stage influences the next:

1. **Product characteristics:** Product complexity, maturity, composability, and the workflows it supports influence how users interact with it.
2. **User needs and mental models:** Users may need to understand the product, learn a new workflow, accomplish a specific task, or look up technical information.
3. **Documentation content types:** These needs determine the relative importance of concepts, tutorials, how-to guides, and references.
4. **Information architecture:** The documentation structure should make these content types easy to discover and navigate.

This framework does not mean that a particular product must adopt a specific information architecture. Feature-based and task-based approaches are not mutually exclusive, and hybrid structures are common.

The goal is to find an organizational approach that aligns with users' needs and helps them find the right information with minimal effort.

## Conclusion

Documentation architecture should not be designed solely around the product's internal structure or a predefined content model.

The nature of the product influences what users need to learn and accomplish. Their workflows and mental models, in turn, influence how they expect to navigate documentation.

Understanding these relationships provides a more practical starting point for designing documentation architecture than simply choosing between feature-based and task-based organization.
