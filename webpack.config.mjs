import HtmlWebpackPlugin from "html-webpack-plugin";
import { resolve as _resolve, dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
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
            // {
            //     test: /\.css$/,
            //     use: [
            //         "style-loader",
            //         {
            //             loader: "css-loader",
            //             options: {
            //                 importLoaders: 1,
            //                 modules: true,
            //             },
            //         },
            //     ],
            //     include: /\.module\.css$/,
            // },
            // {
            //     test: /\.css$/,
            //     use: ["style-loader", "css-loader"],
            //     exclude: /\.module\.css$/,
            // },
            {
                test: /\.css$/,
                loader: "style-loader!css-loader?modules=true"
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
    mode: 'development', // Add mode
    devtool: 'source-map' // Add source maps for better debugging
}
