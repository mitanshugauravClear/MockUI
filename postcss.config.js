export default {
    plugins: {
        '@tailwindcss/postcss': {},
        autoprefixer: {}, // Autoprefixer is still good to have explicit? Or tailwind includes it?
        // Tailwind 4 docs say @tailwindcss/postcss includes equivalent of autoprefixer. 
        // But usually keeping it doesn't hurt, but let's stick to minimal v4 recommendation.
        // Actually, v4 plugin handles prefixing.
    },
}
