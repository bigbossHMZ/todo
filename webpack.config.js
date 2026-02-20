import HtmlWebpackPlugin from "html-webpack-plugin";
import { resolve as _resolve, dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const modules = {
    entry: "./src/index.jsx",
    output: {
        path: _resolve(__dirname, "dist"),
        filename: "bundle.js",
        clean: true
    },
    resolve: {
        extensions: [".js", ".jsx", ".svg", ".css", ".json"],
        alias: {
            '@': _resolve(__dirname, 'src'),
            '@components': _resolve(__dirname, 'src/components'),
            '@utils': _resolve(__dirname, 'src/utils'),
            '@hooks': _resolve(__dirname, 'src/hooks'),
            '@assets': _resolve(__dirname, 'src/assets'),
        },
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/preset-env", "@babel/preset-react"],
                    },
                },
            },
            {
                test: /\.json$/,
                type: 'json'
            },
            {
                test: /\.css$/,
                exclude: /\.module\.css$/,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.module\.css$/,
                use: [
                    "style-loader", // Injects styles into the DOM
                    {
                        loader: "css-loader",
                        options: {
                            esModule: false, // I need to understand this better
                            modules: {
                                localIdentName: "[name]__[local]__[hash:base64:5]", // For unique class names
                            },
                            importLoaders: 1, // Ensures the correct loader is applied after css-loader
                        },
                    },
                ],
            },
            {
                test: /\.svg$/,
                use: ["@svgr/webpack", "url-loader"],
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html",
        }),
    ],
    devServer: {
        static: {
            directory: join(__dirname, "dist"),
        },
        port: 3000,
    },
    mode: 'development',
    devtool: 'source-map'
}

export default modules;
