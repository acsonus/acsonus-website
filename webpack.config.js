const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const webpack = require('webpack');
const Dotenv = require('dotenv-webpack');

module.exports = (env, argv) =>{
   const isProduction = argv.mode === 'production';
  return {
    mode: isProduction ? 'production' : 'development',
    devtool: isProduction ? 'source-map' : 'cheap-module-source-map',
    entry: './src/index.tsx',
    plugins: [
      new HtmlWebpackPlugin({
        template: 'src/index.html',
      },
      ),
      new webpack.ProvidePlugin({
        React: 'react',
      }),
      new CopyPlugin({
        patterns: [
          { from: 'public', to: '' },
        ],
      }),
      new Dotenv({path: isProduction ? '.env.production' : '.env.development'})
    ],
    module: {
      rules: [
        {
          test: /\.(ts|tsx)$/,
          exclude: /node_modules/,
          use: 'babel-loader'
        },
        {
          test: /\.css$/i,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif|ico|mp4)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
        },
      ],
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js'],
    },
    devServer: {
      historyApiFallback: true,
      proxy: [
        {
          context: ['/api'],
          target: 'http://localhost:8080',
          changeOrigin: true,
        },
        {
          context: ['/uploads'],
          target: 'http://localhost:8080',
          changeOrigin: true,
        }
      ],
    },
    output: {
      filename: 'bundle.js',

      path: path.resolve(__dirname, 'dist'),
      clean: true,
      publicPath: '/',
    },
  }
};