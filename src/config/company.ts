export const COMPANY_INFO = {
    name: 'AXONROCK',
    legalName: 'Axonrock Technologies Private Limited',
    tagline: 'High-Performance PC Hardware & Storage Architecture.',
    description:
        'Headquartered in Bengaluru, India, Axonrock engineers reliable high-speed memory and NVMe storage solutions built for sustained throughput and thermal efficiency.',
    location: 'Bengaluru, Karnataka, India',
    logoPath: '/images/axonrock-logo.png',
    contacts: {
        general: 'contact@axonrock.com',
        sales: 'sales@axonrock.com',
        partnerships: 'partners@axonrock.com',
    },
    pillars: [
        {
            code: '01 // CORE FOCUS',
            title: 'High-Speed Storage & Memory',
            summary:
                'Precision-engineered PCIe Gen4 NVMe SSDs and DDR5 memory modules built for thermal efficiency, low-latency workloads, and sustained throughput.',
            highlights: [
                'Single-sided M.2 2280 thermal-optimized PCB architecture',
                'High-endurance TLC NAND & sustained sequential performance',
                'Enterprise, workstation, and OEM system integration ready',
            ],
        },
    ],
} as const;