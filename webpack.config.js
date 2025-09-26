const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');
const packageJson = require('./package.json');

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
          from: 'manifest.json',
          to: 'manifest.json',
          transform(content) {
            const manifest = JSON.parse(content.toString());
            // Sync version from package.json
            manifest.version = packageJson.version;
            // Fix paths in manifest for built files
            manifest.content_scripts[0].js = ['sidebar-content.js'];
            manifest.side_panel.default_path = 'sidebar.html';
            manifest.background.service_worker = 'background.js';
            manifest.action.default_icon = {
              "16": "icons/icon16.png",
              "48": "icons/icon48.png",
              "128": "icons/icon128.png"
            };
            manifest.icons = {
              "16": "icons/icon16.png",
              "48": "icons/icon48.png",
              "128": "icons/icon128.png"
            };
            return JSON.stringify(manifest, null, 2);
          }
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

