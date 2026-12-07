import type { StateLocation } from '@/types/report';

// Sample Nigerian States & LGAs subset (full 37 states / 774 LGAs seeded in Laravel backend)
export const NIGERIA_LOCATIONS: StateLocation[] = [
  { id: 25, name: "Lagos", lgas: [
    { id: 501, name: "Kosofe" }, { id: 502, name: "Ikeja" }, { id: 503, name: "Eti-Osa" },
    { id: 504, name: "Alimosho" }, { id: 505, name: "Surulere" }, { id: 506, name: "Ikorodu" }
  ]},
  { id: 37, name: "FCT - Abuja", lgas: [
    { id: 769, name: "Abuja Municipal (AMAC)" }, { id: 770, name: "Bwari" },
    { id: 771, name: "Gwagwalada" }, { id: 772, name: "Kuje" }
  ]},
  { id: 28, name: "Ogun", lgas: [
    { id: 560, name: "Obafemi Owode" }, { id: 561, name: "Ado-Odo/Ota" }, { id: 562, name: "Sagamu" }
  ]},
  { id: 33, name: "Rivers", lgas: [
    { id: 680, name: "Port Harcourt" }, { id: 681, name: "Obio/Akpor" }, { id: 682, name: "Eleme" }
  ]},
  { id: 20, name: "Kano", lgas: [
    { id: 410, name: "Kano Municipal" }, { id: 411, name: "Nassarawa" }, { id: 412, name: "Tarauni" }
  ]},
  { id: 4, name: "Anambra", lgas: [
    { id: 80, name: "Onitsha North" }, { id: 81, name: "Awka South" }, { id: 82, name: "Nnewi North" }
  ]}
];