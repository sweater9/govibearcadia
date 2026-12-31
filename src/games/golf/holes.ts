/** Hand-made holes on a 100 by 150 green. Walls are polygons; `blocks` sit inside the course. */
export type Pt = [number, number]
export type HoleDef = { name: string; par: number; outer: Pt[]; blocks: Pt[][]; sand: [number, number, number, number][]; bumpers: [number, number, number][]; tee: Pt; cup: Pt }

const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]

export const HOLES: HoleDef[] = [
  { name: 'Straight Start', par: 2, outer: rect(30, 10, 70, 140), blocks: [], sand: [], bumpers: [], tee: [50, 128], cup: [50, 24] },
  { name: 'Dogleg', par: 3, outer: [[15, 140], [45, 140], [45, 45], [90, 45], [90, 12], [15, 12]], blocks: [], sand: [], bumpers: [], tee: [30, 128], cup: [78, 28] },
  { name: 'The Block', par: 2, outer: rect(15, 10, 85, 140), blocks: [rect(35, 60, 65, 88)], sand: [], bumpers: [], tee: [50, 128], cup: [50, 22] },
  { name: 'Switchback', par: 3, outer: rect(10, 10, 90, 140), blocks: [rect(10, 95, 65, 101), rect(35, 50, 90, 56)], sand: [], bumpers: [], tee: [20, 128], cup: [80, 24] },
  { name: 'Sand Trap', par: 2, outer: rect(25, 10, 75, 140), blocks: [], sand: [[30, 55, 70, 80]], bumpers: [], tee: [50, 130], cup: [50, 22] },
  { name: 'Pinball Lane', par: 2, outer: rect(15, 10, 85, 140), blocks: [], sand: [], bumpers: [[35, 78, 6], [65, 78, 6], [50, 52, 6]], tee: [50, 128], cup: [50, 22] },
  { name: 'Diamond', par: 2, outer: [[50, 8], [90, 60], [70, 142], [30, 142], [10, 60]], blocks: [[[50, 66], [60, 88], [40, 88]]], sand: [], bumpers: [], tee: [50, 130], cup: [50, 24] },
  { name: 'The Gate', par: 3, outer: rect(10, 10, 90, 140), blocks: [rect(10, 73, 45, 78), rect(55, 73, 90, 78)], sand: [[55, 30, 90, 45]], bumpers: [], tee: [25, 128], cup: [75, 22] },
  { name: 'Hide and Seek', par: 3, outer: rect(10, 10, 90, 140), blocks: [rect(10, 60, 70, 67)], sand: [], bumpers: [[70, 100, 5]], tee: [80, 128], cup: [25, 25] },
  { name: 'U-Turn', par: 3, outer: rect(10, 10, 90, 140), blocks: [rect(47, 36, 53, 140)], sand: [], bumpers: [], tee: [28, 128], cup: [72, 126] },
  { name: 'Twin Posts', par: 3, outer: rect(15, 10, 85, 140), blocks: [], sand: [[15, 92, 85, 104]], bumpers: [[32, 50, 7], [68, 50, 7]], tee: [50, 130], cup: [50, 20] },
  { name: 'Zigzag', par: 4, outer: rect(10, 10, 90, 140), blocks: [rect(10, 100, 70, 106), rect(30, 62, 90, 68), rect(10, 30, 70, 36)], sand: [], bumpers: [], tee: [25, 128], cup: [25, 19] },
]
