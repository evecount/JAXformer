# The Three Pillars of ForgePipeline

These are three absolutely essential pillars for building a successful platform like ForgePipeline. They represent the key takeaways from the DevFest sessions that inspired this project.

## 1. Modularizing Tools

This pillar relates directly to the concepts of **Function Calling** and a **Model Context Protocol (MCP)**. The primary goal is to break down complex tasks into discrete, reusable functions. By creating a library of well-defined tools, we enable an AI agent to intelligently select and combine capabilities to solve novel problems, rather than relying on a single monolithic model.

## 2. Creating Safety

Safety is the core of the **Code Executor and GCE Containers** concept. This pillar ensures that any user-generated code—whether it's JAX for a model or JavaScript for an agent tool—is executed in a secure, isolated sandbox environment. This prevents security vulnerabilities and ensures that one user's process cannot interfere with another's, providing a stable and trustworthy platform for all.

## 3. Enforcing Best Practices

This pillar is enforced by our **AI Architect Prompts**. When the system generates code or configurations, it must do so with precision. This requires correct parameter naming, adherence to defined data schemas, and constraint-aware decisions for both JAX model parameters and agent tool schemas. It ensures that the AI's output is not just functional, but also high-quality, maintainable, and efficient.
