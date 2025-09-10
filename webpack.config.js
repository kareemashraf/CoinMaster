const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: './src/index.js', // or wherever your main file is located
    output: {
        path: path.resolve(__dirname, 'dist'), // Ensure output goes to 'dist' folder
        filename: 'bundle.js',
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                    },
                },
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|jpg|svg)$/,
                use: ['file-loader'],
            },
            {
                test: /\.gif$/,
                use: [
                    'file-loader',
                    {
                        loader: 'image-webpack-loader',
                        options: {
                            mozjpeg: {
                                progressive: true,
                            },
                            // optipng.enabled: false will disable optipng
                            optipng: {
                                enabled: false,
                            },
                            pngquant: {
                                quality: [0.65, 0.90],
                                speed: 4
                            },
                            gifsicle: {
                                interlaced: false,
                            },
                            // the webp option will enable WEBP
                            webp: {
                                quality: 75
                            }
                        }
                    },
                ],
            },
        ],
    },
    resolve: {
        extensions: ['.js', '.jsx'],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html',
            filename: 'index.html',
            inject: true,
        }),
        new CopyWebpackPlugin({
            patterns: [
                {
                    from: 'public/serviceWorker.js',  // relative path is fine
                    to: 'dist/serviceWorker.js',      // copy directly into dist/
                    noErrorOnMissing: true,           // optional
                },
                {
                    from: path.resolve(__dirname, 'manifest.json'),
                    to: path.resolve(__dirname, 'dist/manifest.json'),
                },
                {
                    from: path.resolve(__dirname, 'cmctLogo.png'),
                    to: path.resolve(__dirname, 'dist/cmctLogo.png'),
                },
            ],
        }),
    ],
};
