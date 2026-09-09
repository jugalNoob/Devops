
---

# 4. README levels

Think of it like this:

| Level | README contains |
|---|---|
| Beginner | Description + installation |
| Junior | Features + API + environment |
| Mid-level | Architecture + project structure + API examples |
| Advanced | Design decisions + scalability + security |
| Production | Architecture + deployment + monitoring + testing + troubleshooting |

For **your resume projects**, I'd aim for the **Advanced/Production level**.

For example, your AI-agent project README should clearly show:

```text
                    USER
                     ↓
                API Gateway
                     ↓
               Agent Service
                     ↓
             ┌───────┴───────┐
             ↓               ↓
         Planner          Memory
             ↓
        Tool Selection
             ↓
     ┌───────┼────────┐
     ↓       ↓        ↓
   User    Company   Search
   Tool     Tool      Tool
     ↓       ↓        ↓
          Database / APIs
             ↓
            LLM
             ↓
        Final Response