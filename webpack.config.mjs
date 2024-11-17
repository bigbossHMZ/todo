import HtmlWebpackPlugin from "html-webpack-plugin";
import { resolve as _resolve, dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
    entry: "./src/index.jsx",
    output: {
        path: _resolve(__dirname, "dist"),
        filename: "bundle.js"
    },
    resolve: {
        extensions: [".js", ".jsx", ".svg"],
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
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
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
    }
}
