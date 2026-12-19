-- CodeVerse Seed Data (Core 10 Worlds + Achievements)
-- Run after applying 001_initial_schema.sql

insert into public.worlds (slug, title, short_title, description, difficulty, category, order_index, accent_color, estimated_hours)
values
  ('fundamentals', 'World 1: Computer & Programming Fundamentals', 'CS Fundamentals', 'Start from zero: hardware, binary, algorithms, flowcharts, variables, loops, and functions.', 'Beginner', 'core', 1, '#38bdf8', 14),
  ('python', 'World 2: Python Programming', 'Python Mastery', 'Master Python syntax, data structures, functions, recursion, files, exceptions, decorators, and best practices.', 'Beginner', 'core', 2, '#8b5cf6', 24),
  ('oop', 'World 3: Object-Oriented Programming', 'OOP & Design', 'Learn classes, objects, encapsulation, inheritance, polymorphism, abstraction, SOLID, and design patterns.', 'Intermediate', 'core', 3, '#6366f1', 16),
  ('dsa', 'World 4: Data Structures & Algorithms', 'DSA', 'Big O, arrays, linked lists, stacks, queues, trees, graphs, sorting, DP, and interview patterns.', 'Intermediate', 'core', 4, '#06b6d4', 36),
  ('databases', 'World 5: Databases & SQL', 'Databases', 'Relational databases, SQL queries, joins, indexing, normalization, ACID, PostgreSQL, and MongoDB.', 'Intermediate', 'core', 5, '#3b82f6', 18),
  ('web-backend', 'World 6: Web & Backend Development', 'Web & Backend', 'HTTP, HTML/CSS/JS, TypeScript, React, Next.js, REST APIs, auth, Node.js, and Python FastAPI.', 'Intermediate', 'core', 6, '#a855f7', 28),
  ('software-engineering', 'World 7: Software Engineering', 'Software Eng', 'Git, testing, Agile/Scrum, clean code, system design, Docker, Kubernetes, CI/CD, and cloud.', 'Intermediate', 'core', 7, '#0ea5e9', 22),
  ('math-for-ai', 'World 8: Mathematics for AI', 'Math for AI', 'Algebra, probability, statistics, vectors, matrices, derivatives, gradients, and optimization.', 'Intermediate', 'core', 8, '#818cf8', 20),
  ('ai-ml', 'World 9: AI & Machine Learning', 'AI & ML', 'Supervised/unsupervised learning, regression, classification, neural networks, CNN, RNN, NLP, and CV.', 'Advanced', 'core', 9, '#22d3ee', 32),
  ('genai', 'World 10: Generative AI & AI Engineering', 'GenAI & Agents', 'LLMs, transformers, embeddings, RAG, AI agents, tool calling, fine-tuning, PyTorch, and MLOps.', 'Advanced', 'core', 10, '#c084fc', 30)
on conflict (slug) do nothing;

insert into public.achievements (slug, title, description, icon, xp_bonus, category)
values
  ('first-lesson', 'First Lesson', 'Complete your very first CodeVerse lesson.', 'sparkles', 50, 'milestone'),
  ('python-beginner', 'Python Beginner', 'Complete 3 Python Programming lessons.', 'code', 100, 'mastery'),
  ('loop-master', 'Loop Master', 'Master loops and iteration quizzes.', 'repeat', 100, 'mastery'),
  ('function-master', 'Function Master', 'Complete the Functions lesson and pass its challenge.', 'braces', 120, 'mastery'),
  ('oops-explorer', 'OOPS Explorer', 'Complete your first Object-Oriented Programming lesson.', 'boxes', 120, 'mastery'),
  ('dsa-warrior', 'DSA Warrior', 'Solve a Data Structures & Algorithms challenge.', 'swords', 150, 'mastery'),
  ('debugging-hero', 'Debugging Hero', 'Answer 3 Find-the-Bug or Output Prediction questions correctly.', 'bug', 100, 'mastery'),
  ('ai-explorer', 'AI Explorer', 'Start learning Mathematics for AI, ML, or Generative AI.', 'brain', 150, 'mastery'),
  ('project-builder', 'Project Builder', 'Complete your first practical hands-on project.', 'rocket', 200, 'builder')
on conflict (slug) do nothing;
