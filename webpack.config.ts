import { mathjslabAliases, MathJSLabDistributionPlugin } from './script/helper/mathjslab-distribution.mjs';
import { markdownBrowserAliases, MarkdownNetlistBrowserPlugin, MarkdownRuntimeAssetsPlugin } from './script/helper/markdown-runtime-assets.mjs';
/**
 * webpack.config.ts: Webpack configuration factory.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';
import 'webpack-dev-server';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import MinimizerPlugin from 'minimizer-webpack-plugin';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';
import buildConfig from './build.config.json' with { type: 'json' };

import { components, templates } from './src/components/component.include';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default (env: any, argv: any): webpack.Configuration[] => {
    const mode = (argv.mode || 'production') as 'production' | 'development';
    const isProduction = mode === 'production';
    const buildConfiguration = buildConfig[mode];
    const defaultExclude = ['node_modules', 'dist', 'data', 'doc', 'example', 'help', 'images', 'm-file', 'script'];
    const htmlPages = [
        { filename: 'index.html', source: path.join(__dirname, 'src', 'main.html') },
        { filename: 'en/index.html', source: path.join(__dirname, 'src', 'en', 'index.html') },
        { filename: 'es/index.html', source: path.join(__dirname, 'src', 'es', 'index.html') },
        { filename: 'pt/index.html', source: path.join(__dirname, 'src', 'pt', 'index.html') },
    ];

    console.log(`\nWebpack configuration: ${path.basename(__filename)}`);
    console.log(`Web components included:`);
    console.table(components.include);
    console.log(`Building ${mode} bundle.`);
    console.log(`Build environment variables:`);
    console.table(env);

    const WebpackConfiguration: webpack.Configuration[] = [
        {
            name: 'mathjslab-app',
            mode: argv.mode,
            // Webpack's native minifier corrupts ELK, ABC and Verovio output.
            optimization: { minimizer: [new MinimizerPlugin({ minify: MinimizerPlugin.terserMinify })] },
            entry: {
                'mathjslab-app': path.join(__dirname, 'src', 'main.ts'),
            },
            module: {
                rules: [
                    { test: /run-tex\.js$/i, resourceQuery: /url/, type: 'asset/resource', generator: { filename: 'tikzjax/run-tex.js' } },
                    {
                        test: /\.ts$/i,
                        exclude: defaultExclude.map((dir) => (typeof dir === 'string' ? path.join(__dirname, dir) : dir)),
                        use: [
                            {
                                loader: 'ts-loader',
                                options: {
                                    compiler: '@typescript/native',
                                    configFile: 'tsconfig.build.json',
                                },
                            },
                        ],
                    },
                    {
                        test: /\.module\.(c|sa|sc)ss$/i,
                        exclude: defaultExclude.map((dir) => (typeof dir === 'string' ? path.join(__dirname, dir) : dir)),
                        use: [
                            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
                            {
                                loader: 'css-loader',
                                options: {
                                    modules: {
                                        auto: true,
                                        localIdentName: isProduction ? '[hash:base64:6]' : '[path][name]__[local]',
                                    },
                                },
                            },
                            {
                                loader: 'sass-loader',
                                options: {
                                    sassOptions: {
                                        outputStyle: 'compressed',
                                    },
                                },
                            },
                        ],
                    },
                    {
                        test: /\.styles\.(c|sa|sc)ss$/i,
                        exclude: defaultExclude.map((dir) => (typeof dir === 'string' ? path.join(__dirname, dir) : dir)),
                        type: 'asset/source',
                        use: ['sass-loader'],
                    },
                    {
                        test: /node_modules[\\/]leaflet[\\/]dist[\\/]leaflet\.css$/i,
                        resourceQuery: { not: [/inline/] },
                        use: [isProduction ? MiniCssExtractPlugin.loader : 'style-loader', 'css-loader'],
                    },
                    {
                        test: /\.css$/i,
                        resourceQuery: /inline/,
                        type: 'asset/source',
                    },
                    {
                        test: /\.(c|sa|sc)ss$/i,
                        // Inline styles are text for a ShadowRoot. Linked local
                        // packages resolve outside this app's node_modules path,
                        // so exclude by query instead of relying on that path.
                        resourceQuery: { not: [/inline/] },
                        exclude: [...defaultExclude, /\.module\.(c|sa|sc)ss$/i, /\.styles\.(c|sa|sc)ss$/i].map((dir) => (typeof dir === 'string' ? path.join(__dirname, dir) : dir)),
                        use: [
                            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
                            'css-loader',
                            {
                                loader: 'sass-loader',
                                options: {
                                    sassOptions: {
                                        outputStyle: 'compressed',
                                    },
                                },
                            },
                        ],
                    },
                ],
            },
            resolve: {
                alias: { ...mathjslabAliases, ...markdownBrowserAliases },
                extensions: ['.ts', '.js'],
                fallback: {
                    module: false,
                    // onml uses sax.parser(), not the optional Node SAXStream API.
                    stream: false,
                },
                extensionAlias: {
                    '.js': ['.js', '.ts'],
                },
            },
            // MathJax publishes tex-svg.js as a prebuilt component whose
            // extension loader intentionally uses a dynamic require(). The
            // optional Node `module` dependency is disabled above; suppress
            // only this vendor warning while preserving every other critical
            // dependency warning.
            ignoreWarnings: [
                {
                    module: /node_modules[\\/]mathjax[\\/]tex-svg\.js$/,
                    message: /Critical dependency: require function is used in a way in which dependencies cannot be statically extracted/,
                },
            ],
            output: {
                filename: 'mathjslab-app.js',
                chunkFilename: '[name].[contenthash:12].js',
                path: path.join(__dirname, 'dist'),
                publicPath: 'auto',
                environment: {
                    module: true,
                    dynamicImport: true,
                },
            },
            plugins: [
                new MathJSLabDistributionPlugin(),
                // Verovio's Emscripten module contains a Node-only dynamic
                // import guarded by its runtime environment check. Omitting
                // that unreachable browser dependency keeps the WASM chunk
                // usable without polyfilling Node's module API.
                new webpack.IgnorePlugin({ resourceRegExp: /^node:module$/ }),
                new MarkdownNetlistBrowserPlugin(),
                new MarkdownRuntimeAssetsPlugin(),
                ...htmlPages.map(
                    (page) =>
                        new HtmlWebpackPlugin({
                            filename: page.filename,
                            title: 'MathJSLab',
                            templateContent: (_templateParameters: { [option: string]: any }): string => fs.readFileSync(page.source, 'utf-8').replace('</body>', templates + '</body>'),
                            inject: 'body',
                        }),
                ),
                ...(isProduction ? [new MiniCssExtractPlugin({ filename: '[name].css' })] : []),
            ],
        },
    ];
    const bundlesConfiguration = WebpackConfiguration.filter((config) => buildConfiguration.bundles.includes(config.name!));
    if (isProduction) {
        const analyzerConfig = env?.analyze === 'false' ? undefined : (buildConfiguration as any).analyzer;
        if (typeof analyzerConfig !== 'undefined') {
            bundlesConfiguration.forEach((config) => {
                let options: BundleAnalyzerPlugin.Options = {
                    analyzerMode: 'static',
                    openAnalyzer: true,
                    generateStatsFile: true,
                    defaultSizes: 'stat',
                    statsFilename: `../report/${config.name}.stats.json`,
                    reportFilename: `../report/${config.name}.html`,
                };
                if (typeof analyzerConfig === 'object') {
                    options = Object.assign(options, analyzerConfig);
                }
                config.plugins!.push(new BundleAnalyzerPlugin(options));
            });
        }
    } else {
        const devServerConfig = (buildConfiguration as any).devServer;
        if (typeof devServerConfig !== 'undefined') {
            bundlesConfiguration.forEach((config) => {
                Object.assign(config, {
                    devtool: 'inline-source-map',
                    devServer: {
                        devMiddleware: { publicPath: '/', writeToDisk: true },
                        static: [
                            { directory: path.join(__dirname, 'dist'), serveIndex: false, publicPath: '/' },
                            {
                                directory: path.join(__dirname, 'node_modules', 'mathjslab-markdown', 'example'),
                                serveIndex: false,
                                publicPath: '/markdown-examples/',
                            },
                        ],
                        historyApiFallback: { index: '/index.html', disableDotRule: true },
                        compress: typeof devServerConfig.compress !== 'undefined' ? devServerConfig.compress : true,
                        port: typeof devServerConfig.port !== 'undefined' ? devServerConfig.port : 8080,
                        hot: typeof devServerConfig.hot !== 'undefined' ? devServerConfig.hot : true,
                        liveReload: typeof devServerConfig.liveReload !== 'undefined' ? devServerConfig.liveReload : true,
                        open: typeof devServerConfig.open !== 'undefined' ? devServerConfig.open : false,
                        server:
                            typeof devServerConfig.server !== 'undefined'
                                ? devServerConfig.server
                                : {
                                      type: typeof devServerConfig.server.type !== 'undefined' ? devServerConfig.server.type : 'https',
                                  },
                    },
                });
            });
        }
    }
    return bundlesConfiguration;
};
