# MANCINIK Project Manifest

> Living Document
>
> Bu doküman MANCINIK projesinin yaşayan teknik manifestidir.
> Her feature tamamlandığında güncellenmelidir.
>
> Yeni bir AI oturumu başladığında okunacak ilk dokümanlardan biridir.
>
> Mimari kurallar için:
>
> docs/ARCHITECTURE-INDEX.md

---

# 1. Project Identity

Project Name

MANCINIK

Project Type

Map Based Engineering Application

Primary Language

TypeScript

Framework

React

Build System

Vite

Current UI

React 19

Map Engine

MapLibre GL

---

# 2. Project Purpose

MANCINIK;

Harita destekli mühendislik hesaplamaları yapan,

atış noktası ve hedef noktası üzerinden çalışan,

modüler,

genişletilebilir,

profesyonel bir mühendislik uygulamasıdır.

---

# 3. Source of Truth

Architecture

docs/ARCHITECTURE-INDEX.md

Project State

docs/PROJECT-MANIFEST.md

Source Code

GitHub Repository

Version Control

Git

---

# 4. Technology Stack

Frontend

React

Language

TypeScript

Map Library

MapLibre GL

Icons

Lucide React

Bundler

Vite

---

# 5. Architecture Overview

Application

↓

React UI

↓

Services

↓

Providers

↓

Map Engine

↓

Map Provider

↓

MapLibre

---

# 6. Map Architecture

Current Structure

map/

config/

engine/

layers/

providers/

services/

styles/

Map architecture is provider based.

UI never communicates directly with provider.

All map operations are executed through MapService.

---

# 7. Layer Architecture

Base Layers

Overlay Layers

Overlay layers may include

- Marker
- Measurement
- Terrain
- Trajectory
- Wind

---

# 8. Style Architecture

Style Registry controls available map styles.

Current style types include

- OpenStreetMap
- Esri Imagery
- Hybrid

Styles are independent from providers.

---

# 9. Development Principles

Feature based development

Small incremental commits

No unnecessary refactoring

Architecture preservation is mandatory

---

# 10. Coding Rules

Always generate complete files.

Never generate partial implementations unless explicitly requested.

Do not modify architecture without justification.

---

# 11. Current Features

Implemented

✓ Map Engine

✓ Provider Architecture

✓ Layer System

✓ Style Registry

✓ MapLibre Integration

In Progress

□ Point Selection

□ Coordinate System

□ Marker Management

Planned

□ Satellite Provider Improvements

□ Coordinate Conversion Engine

□ Measurement Tools

□ Terrain Analysis

□ Trajectory Simulation

---

# 12. Technical Debt

(To be updated during development.)

---

# 13. AI Working Protocol

1. Honesty first.

2. Never assume file contents.

3. Read before modifying.

4. Preserve architecture.

5. Produce complete files.

6. Explain architectural decisions.

7. Avoid unnecessary refactoring.

8. Every completed feature should update this manifest.

9. Every development day should end with a Git push.

10. If information is unavailable, explicitly state it.

---

# 14. Change Log

## v0.1

Initial Project Manifest created.

Living document enabled.