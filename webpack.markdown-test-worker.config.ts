import { mathjslabAliases, MathJSLabDistributionPlugin } from './script/helper/mathjslab-distribution.mjs';
import { markdownBrowserAliases } from './script/helper/markdown-runtime-assets.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';
import MinimizerPlugin from 'minimizer-webpack-plugin';

const directory = path.dirname(fileURLToPath(import.meta.url));

export default (_environment: unknown, arguments_: { mode?: 'development' | 'production' }): webpack.Configuration => ({
    name: 'markdown-test-worker',
    mode: arguments_.mode ?? 'production',
    optimization: { minimizer: [new MinimizerPlugin({ minify: MinimizerPlugin.terserMinify })] },
    entry: path.join(directory, 'test', 'browser', 'fixtures', 'mathjslab-worker-probe.ts'),
    experiments: { outputModule: true },
    module: {
        rules: [
            {
                test: /\.ts$/i,
                exclude: /node_modules/,
                use: [{ loader: 'ts-loader', options: { compiler: '@typescript/native', configFile: 'tsconfig.build.json' } }],
            },
        ],
    },
    resolve: {
        alias: { ...mathjslabAliases, ...markdownBrowserAliases },
        extensions: ['.ts', '.js'],
        fallback: { module: false },
        extensionAlias: { '.js': ['.js', '.ts'] },
    },
    output: {
        path: path.join(directory, 'dist', 'markdown-test-worker'),
        filename: 'mathjslab-worker.js',
        module: true,
        publicPath: 'auto',
        clean: true,
    },
    plugins: [new MathJSLabDistributionPlugin(), new webpack.IgnorePlugin({ resourceRegExp: /^node:module$/ })],
});
