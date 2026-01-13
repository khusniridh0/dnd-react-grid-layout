# 🧩 Rancangan Arsitektur Drag & Layout Builder

Dokumen ini merangkum rancangan teknis untuk membangun **layout builder** dengan kebutuhan:

* drag & drop global
* save & load layout aman (state-driven)
* unlimited nested container
* panel dengan layout table / grid (row, column, rowSpan, colSpan)
* drag lintas konteks (sidebar ↔ canvas ↔ panel)

---

## 🎯 Tujuan Utama

Membangun sistem layout yang:

* **deterministik** (tidak rawan race condition)
* **scalable** (nested tanpa batas)
* **library-agnostic** (tidak bergantung magic DOM)
* **mudah diserialisasi** (JSON-based state)

---

## 🧠 Prinsip Desain

1. **State adalah sumber kebenaran tunggal**
2. Drag & drop **tidak mengatur layout langsung**, hanya memicu perubahan state
3. Setiap level layout **punya tanggung jawab sendiri**
4. Tidak ada library yang dipaksa mengerti semuanya

---

## 🧱 Stack & Library

### 🔰 Stack Dasar (Existing)

* **ReactJS (JS / JSX, tanpa TypeScript)**
* **React Router (SPA)**
* **TailwindCSS**
* **shadcn/ui + Radix UI**

Stack ini **sepenuhnya kompatibel** dengan rancangan arsitektur di bawah dan **tidak memerlukan perubahan framework**.

---

### 1️⃣ Canvas Layout (Global)

* **React-Grid-Layout**
* Fungsi:

  * drag & resize widget level atas
  * posisi global
  * save & load layout

### 2️⃣ Drag System Universal

* **dnd-kit**
* Fungsi:

  * sidebar → canvas
  * canvas → panel
  * panel → canvas
  * panel → panel

### 3️⃣ Panel / Container Layout

* **CSS Grid (custom)**
* Fungsi:

  * row & column
  * rowSpan & colSpan
  * unlimited nested

### 4️⃣ State Management

* **Zustand**
* Fungsi:

  * single source of truth
  * serialisasi state
  * undo / redo (opsional)

---

## 🧩 Arsitektur Tingkat Tinggi

```
[dnd-kit]
   ↓ (drag event)
[State Manager]
   ↓
[React-Grid-Layout]   ← Canvas
[CSS Grid Panel]      ← Container / Panel
```

---

## 📦 Model Data (State)

### 🔹 Canvas Node

```ts
{
  id: string,
  type: 'widget' | 'container',
  layout: { x, y, w, h },
  children?: string[]
}
```

### 🔹 Container / Panel Node

```ts
{
  id: string,
  layoutType: 'table',
  rows: number,
  cols: number,
  cells: [
    {
      id: string,
      row: number,
      col: number,
      rowSpan: number,
      colSpan: number,
      childId: string
    }
  ]
}
```

### 🔹 Global State Tree

```ts
{
  nodes: Record<string, Node>,
  rootCanvas: string[]
}
```

---

## 🧲 Drag & Drop Flow

### 1️⃣ Sidebar → Canvas

1. dnd-kit detect drag
2. Tentukan drop target (canvas)
3. Buat node baru
4. Insert ke `rootCanvas`

### 2️⃣ Canvas → Panel

1. Remove node dari canvas
2. Insert ke panel.cells
3. Update parent reference

### 3️⃣ Panel → Panel

1. Remove dari panel A
2. Insert ke panel B
3. Hitung row/col target

### 4️⃣ Panel → Canvas

1. Remove dari panel
2. Convert ke widget canvas
3. Tambah ke layout RGL

---

## 📐 Panel Rendering (CSS Grid)

```css
.panel {
  display: grid;
  grid-template-rows: repeat(rows, 1fr);
  grid-template-columns: repeat(cols, 1fr);
}

.cell {
  grid-row: row / span rowSpan;
  grid-column: col / span colSpan;
}
```

---

## 💾 Save & Load Layout

### Save

```ts
JSON.stringify(globalState)
```

### Load

```ts
rehydrateState(parsedState)
```

Tidak ada DOM sync.
Tidak ada async layout recalculation.

---

## 🧪 Tahapan Implementasi (Disarankan)

### 🟢 Fase 1 – Fondasi

* Canvas drag & drop
* Save & load
* Sidebar → Canvas

### 🟡 Fase 2 – Panel

* CSS Grid panel
* row / col / span
* Canvas → Panel

### 🔵 Fase 3 – Advanced

* Panel → Panel
* Unlimited nested
* Undo / Redo

---

## ⚠️ Hal yang Sengaja Dihindari

* Nested Gridstack
* DOM-based state sync
* Library spreadsheet full
* Magic auto-layout

---

## ✅ Hasil Akhir yang Diharapkan

* Sistem layout **stabil & scalable**
* Tidak rawan race condition
* Bisa dikembangkan jangka panjang
* Mudah dijelaskan ke klien / tim

---

## Q&E
1. State Management
    - Zustand

2. Library Versions
    - latest
    - semua paket dnd

3. Widget Types
    - Grid
    - Text
    - Chart

4. Sidebar sebagai Drag Source (src/components/dashbaord/nav-menus.jsx)
    - NavMenu

5. Canvas Area
    - AppContent (src/components/dashbaord/app-content.jsx)

6. Save & Load Format
    - JSON
    - file download
    - file upload

7. Initial State
    - Mulai dari canvas kosong

8. Panel Layout Type
    - no table
    - grid custom
    - flex

9. Nested Depth
    - 50 level

10. Resize Behavior
    - Semua widgets bisa di resize
    - Responsive (optional)