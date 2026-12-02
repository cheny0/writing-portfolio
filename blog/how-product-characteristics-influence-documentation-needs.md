---
title: "How product characteristics influence documentation needs"
slug: "how-product-characteristics-influence-documentation-needs"
---

# How product characteristics influence documentation needs

> **AI-assisted content**
>
> This article was researched and drafted with AI assistance.

Not all products need the same balance of documentation. Some require extensive explanations of underlying concepts, while others rely more heavily on task-oriented guides or technical references.

The Diátaxis framework identifies four types of documentation: tutorials, how-to guides, explanations (concepts), and references. These categories describe different user needs, but they also provide a useful way to examine how product characteristics influence documentation requirements.

Rather than treating these as mutually exclusive product categories, we can look at which type of documentation tends to dominate for different kinds of products and why.

## Products with complex underlying concepts need more explanations

Products built around complex technical architectures, unfamiliar paradigms, or interconnected components often require substantial conceptual documentation.

Examples include:
- Distributed systems and infrastructure
- Programming frameworks
- Blockchain protocols
- Machine learning frameworks
- Networking and communication protocols

Users need to understand the underlying concepts before they can use these products effectively. They may need to learn the terminology, understand component relationships, and develop a mental model of how the system works.

For example, someone learning Kubernetes needs to understand concepts such as clusters, nodes, pods, and the control plane. These concepts explain how the different parts of the system relate to one another and provide the foundation for understanding individual operations.

Without this knowledge, procedural instructions can become difficult to follow because users may not understand what each step accomplishes.

**The primary documentation need is understanding:** helping users build a mental model of the product and its underlying principles.

## Products with unfamiliar workflows need more tutorials

Products that introduce new technologies, development approaches, or workflows often benefit from tutorial-oriented documentation.

Examples include:
- Programming languages and frameworks
- SDKs and development environments
- Low-code and no-code development platforms
- Developer tools with unfamiliar workflows

In these cases, users may not know where to start or how different capabilities fit together. Tutorials provide a structured learning experience that guides users through a series of steps toward a meaningful outcome.

For example, someone learning React might start by creating an application, building components, managing state, and displaying dynamic data.

The purpose is not simply to explain individual features. It is to help users gain practical experience and understand how to use the technology through a guided exercise.

**The primary documentation need is learning:** helping users acquire the knowledge and skills required to work with the product.

## Products supporting established workflows need more how-to guides

Products that support relatively well-understood use cases and established workflows often need more task-oriented documentation.

Examples include:
- Payment processing services
- Cloud services
- SaaS products
- Business applications
- Established developer platforms

Users generally know what they want to accomplish. Their challenge is understanding how to perform a particular task using the product.

For example, a developer integrating a payment service might need to:
- Configure webhooks.
- Implement subscription billing.
- Handle failed payments.
- Issue refunds.

These users do not necessarily need to learn the entire product before getting started. They need instructions that address specific tasks and help them complete their work.

**The primary documentation need is accomplishing:** helping users solve particular problems or complete specific tasks.

## Products with extensive functionality need more references

Products that expose a large number of technical interfaces, configuration options, or commands often require comprehensive reference documentation.

Examples include:
- APIs and SDKs
- Programming languages
- Command-line tools
- Configuration-driven systems
- Protocol specifications
- Libraries and developer packages

Users often consult these references while working on a task. They need precise information about available functionality rather than a guided learning experience.

For example, an API reference might document:
- Available endpoints and HTTP methods.
- Request parameters.
- Response schemas.
- Authentication requirements.
- Error codes.

The quality of reference documentation depends heavily on accuracy, completeness, consistency, and ease of information retrieval.

**The primary documentation need is looking up information:** helping users find precise details about the product's functionality.

## Product characteristics influence the balance of documentation types

The relationship between product characteristics and documentation needs can be summarized as follows:

| Product characteristics | Dominant documentation type | Primary user need |
|---|---|---|
| Complex underlying architecture | Concepts | Understand |
| Unfamiliar technology or workflows | Tutorials | Learn |
| Established use cases and workflows | How-to guides | Accomplish |
| Extensive exposed functionality | References | Look up |

This classification provides a starting point for thinking about documentation requirements. However, it should not be interpreted as a fixed mapping between product categories and documentation types.

Two additional factors can significantly influence the balance.

### Product maturity

An early-stage product introducing a new technical approach may require substantial conceptual documentation and tutorials. Users need to understand what the product does, how it works, and how to get started.

As the product matures, its use cases and workflows may become more established. Documentation may consequently place greater emphasis on how-to guides and references that support users implementing specific solutions.

This is not necessarily a linear progression. New features, architectural changes, or emerging use cases can introduce new conceptual and learning requirements.

### User expertise

Different audiences may need different types of documentation even when they use the same product.

Consider a cloud service:

- Architects may need conceptual documentation to understand its architecture and evaluate whether it meets their requirements.
- New developers may need tutorials to learn how to use the service.
- Experienced developers may need how-to guides to implement specific integrations.
- Developers working with its APIs may frequently consult references to look up parameters and response schemas.

Documentation needs therefore depend not only on what a product does, but also on what its users already know and what they are trying to accomplish.

## Implications for documentation architecture

Understanding these relationships can help documentation teams make more informed decisions about content planning and information architecture.

Instead of starting with a predefined set of documentation categories, consider the following questions:

1. **What do users need to understand?** How complex is the product's underlying architecture, terminology, and conceptual model?
2. **What do users need to learn?** Does the product introduce unfamiliar technologies or workflows that require guided practice?
3. **What do users need to accomplish?** Are there established use cases and tasks that users repeatedly perform?
4. **What information do users need to look up?** How much functionality, configuration, and technical detail needs to be documented?

The answers can help determine which documentation types deserve greater attention and how they should be organized.

Ultimately, the goal is not to fit a product into a documentation category. It is to understand the knowledge and tasks users need support with, then build a documentation structure that reflects those needs.
