# JAXforge: A Quick Explainer for the Confused

Welcome, operative. If you've just been granted access to the JAXforge pipeline, this document is your orientation. Our goal here is not to mass-produce AI; it is to forge specialized, mission-ready agents.

---

### The Big Picture: The 7-Stage Pipeline

Everything flows through a structured pipeline. Each stage produces a specific, contracted artifact that becomes the input for the next.

1.  **Stage 0: The Q Consultant** - Define the mission. We translate strategic goals into a technical blueprint.
2.  **Stage 1: The JAXforge** - Forge the computational engine (the JAX/FLAX model).
3.  **Stage 2: The ToolForge** - Forge the agent's gadgets (the callable tools).
4.  **Stage 3: The AgentForge** - Assemble the agent, defining its persona and equipping its tools.
5.  **Stage 4: The DeployForge** - Deploy the agent to a live, scalable endpoint.
6.  **Stage 5: The Feedback Loop** - Ingest raw performance data from the live agent.
7.  **Stage 6: The GovernForge** - Analyze performance, manage the agent's memory, and close the MLOps loop.

### The Golden Thread: The Pipeline Reference Matrix (PRM)

**Concept:** How do we prove an agent's actions today trace back to its original mission from six months ago?

**Answer:** The `rootConfigId`.

Think of it as a unique serial number assigned at Stage 0. This ID is **mandatory** in every artifact created in every subsequent stage. It creates an unbreakable chain of evidence, allowing us to trace any model, tool, or log entry back to its original strategic intent. This is the **Pipeline Reference Matrix**—our system for complete vertical traceability.

### Capabilities: From Hyperplanes to Hyperedges

-   **Hyperplane:** When we create a single tool for a single agent, we are defining its "hyperplane"—the conceptual boundary that tells the agent *when* to use that tool.
-   **Hyperedge:** True power comes from collaboration. When a tool is published to the shared "Hyperedge Connector" (our service discovery layer), it becomes a **hyperedge**. It's a single capability that can be discovered and used by an entire *team* of autonomous agents, connecting them all.

### Our Guiding Philosophy: Selective Curation

More is not better. Better is better.

-   **Curation of Data:** We prefer a small, clean dataset that creates a sharp **hyperplane** over a massive, noisy one.
-   **Curation of Architecture:** We prefer a smaller, optimized JAX model tuned for its hardware over a bloated, generic one.
-   **Curation of Cognition:** We prefer an agent with a few, high-salience memories over an agent with a cluttered, slow context window.

This ensures our agents are efficient, precise, and cost-effective.

---

This is the foundation of the Forge. Welcome aboard.
