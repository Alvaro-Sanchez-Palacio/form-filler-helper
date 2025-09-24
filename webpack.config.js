const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: {
    background: './src/background/background.js',
    'sidebar-content': './src/content/sidebar-content.js',
    sidebar: './src/sidebar/sidebar.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        {
          from: 'manifest.json',
          to: 'manifest.json'
        },
        {
          from: 'src/sidebar/sidebar.html',
          to: 'sidebar.html'
        },
        {
          from: 'src/sidebar/sidebar.css',
          to: 'sidebar.css'
        },
        {
          from: 'assets/icons',
          to: 'icons'
        },
        {
          from: 'data',
          to: 'data'
        }
      ]
    })
  ],
  resolve: {
    extensions: ['.js', '.json']
  },
  optimization: {
    minimize: true
  },
  devtool: 'source-map'
};

