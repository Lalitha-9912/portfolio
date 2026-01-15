'use client'

export default function Grain() {
    return (
        <div className="fixed inset-0 pointer-events-none z-[100] opacity-20 mix-blend-overlay">
            <svg className='filter w-full h-full'>
                <filter id='noise'>
                    <feTurbulence type='fractalNoise' baseFrequency='0.6' stitchTiles='stitch' />
                    <feColorMatrix type="saturate" values="0" />
                </filter>
                <rect width='100%' height='100%' filter='url(#noise)' />
            </svg>
        </div>
    )
}
