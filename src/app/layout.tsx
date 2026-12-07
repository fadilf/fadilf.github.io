import './globals.css'
import '@fontsource-variable/atkinson-hyperlegible-next'
import Script from 'next/script'

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {

	const GA_MEASUREMENT_ID = 'G-L536E2FBC2';

	return (
		<html lang="en" id="top">
			<head>
				<title>Fadil Eledath</title>
				<Script
					src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
					strategy="afterInteractive"
				/>
				<Script id="google-analytics" strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){window.dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', '${GA_MEASUREMENT_ID}');
					`}
				</Script>
			</head>
			<body className='min-h-screen bg-noir-bg font-sans text-noir-text antialiased overflow-x-clip'>
				<SmudgeFilter />
				<main>
					{children}
				</main>
				<div className='film-grain' aria-hidden='true'></div>
			</body>
		</html>
	)
}

// SVG filters shared by the whole site. #smudge is the "aged lit sign" text effect, used through
// the .smudge class; #noisyGlow is defined below it.
// Tuned values: smudge strength 0.4, yellow 0.05 (from the design canvas).
//  - warp: the letters wobble slightly behind uneven glass
//  - halo: a faint warm glow around each letter
//  - grime: low-frequency noise that dims patches of each word
function SmudgeFilter() {
	return (
		<svg width='0' height='0' aria-hidden='true' focusable='false' style={{ position: 'absolute' }}>
			<filter id='smudge' x='-8%' y='-25%' width='116%' height='150%' colorInterpolationFilters='sRGB'>
				<feTurbulence type='fractalNoise' baseFrequency='0.012 0.035' numOctaves={2} seed={3} result='smear' />
				<feDisplacementMap in='SourceGraphic' in2='smear' scale={0.32} xChannelSelector='R' yChannelSelector='G' result='warp' />
				<feGaussianBlur in='warp' stdDeviation={2.6} result='halo' />
				<feColorMatrix in='halo' type='matrix' values='1 0 0 0 0.048  0 0.883 0 0 0.026  0 0 0.6725 0 0  0 0 0 0.1 0' result='warmHalo' />
				<feTurbulence type='fractalNoise' baseFrequency='0.035' numOctaves={3} seed={11} result='grime' />
				<feColorMatrix in='grime' type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.48 0 0 0 1.2' result='grimeMask' />
				<feColorMatrix in='warp' type='matrix' values='1 0 0 0 0  0 1 0 0 0  0 0 0.986 0 0  0 0 0 1 0' result='tinted' />
				<feComposite in='tinted' in2='grimeMask' operator='in' result='dirty' />
				<feMerge>
					<feMergeNode in='warmHalo' />
					<feMergeNode in='dirty' />
				</feMerge>
			</filter>
			{/* Grainy underlight behind the home page's highlighted project tiles (ProjectBrowser.tsx).
			    Tuned on the design canvas: strength 1, blur 19, colour #f2e0c2, grain 0.5 / contrast 4, soft 0.85. */}
			<filter id='noisyGlow' x='-60%' y='-80%' width='220%' height='260%' colorInterpolationFilters='sRGB'>
				<feGaussianBlur in='SourceAlpha' stdDeviation={19} result='blur' />
				<feTurbulence type='fractalNoise' baseFrequency={0.5} numOctaves={3} seed={4} stitchTiles='stitch' result='noise' />
				<feColorMatrix in='noise' type='matrix' values='0 0 0 0 0.949  0 0 0 0 0.878  0 0 0 0 0.761  4 0 0 0 -1.4' result='grain' />
				<feComposite in='grain' in2='blur' operator='in' result='grainyHalo' />
				<feColorMatrix in='blur' type='matrix' values='0 0 0 0 0.949  0 0 0 0 0.878  0 0 0 0 0.761  0 0 0 0.85 0' result='softHalo' />
				<feMerge>
					<feMergeNode in='softHalo' />
					<feMergeNode in='grainyHalo' />
				</feMerge>
			</filter>
		</svg>
	)
}
