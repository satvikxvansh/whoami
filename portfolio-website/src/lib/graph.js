// Builds the graph printed on the contact floor: jittered grid points joined to near neighbours.
// It is seeded, so the drawing is the same on every visit.
export function buildGraph({ cols, rows, step, seed }) {
  let s = seed
  const random = () => (s = (s * 16807) % 2147483647) / 2147483647

  const nodes = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push({
        x: Math.round((c + (r % 2 ? 0.5 : 0) + (random() - 0.5) * 0.62) * step),
        y: Math.round((r + (random() - 0.5) * 0.62) * step),
        size: random() < 0.16 ? 13 : 6 + Math.round(random() * 3),
        next: [],
      })
    }
  }

  const edges = []
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter(({ j, d }) => j !== i && d < step * 1.5)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        if (a.next.includes(j)) return
        a.next.push(j)
        nodes[j].next.push(i)
        edges.push([i, j])
      })
  })
  return { nodes, edges }
}

// Breadth-first search: how many hops each node is from `start`.
export function hopsFrom(nodes, start) {
  const hops = Array(nodes.length).fill(-1)
  hops[start] = 0
  const queue = [start]
  for (const i of queue) {
    for (const j of nodes[i].next) {
      if (hops[j] !== -1) continue
      hops[j] = hops[i] + 1
      queue.push(j)
    }
  }
  return hops
}
