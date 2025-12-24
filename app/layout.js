import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'Nimeshika Dilshani | Technical Business Analyst',
    description: 'Portfolio of Nimeshika Dilshani - Technical Business Analyst with expertise in requirement gathering, BRD/URS creation, process mapping, and data analysis.',
    keywords: 'Business Analyst, Technical Business Analyst, Requirements Gathering, Process Mapping, UAT Testing, Data Analysis',
    authors: [{ name: 'Nimeshika Dilshani' }],
    openGraph: {
        title: 'Nimeshika Dilshani | Technical Business Analyst',
        description: 'Technical Business Analyst skilled in converting business needs into technical specifications',
        type: 'website',
    },
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    )
}
