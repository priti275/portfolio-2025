# Portfolio Website

This is a portfolio website built with Remix and deployed on Netlify.

## Getting Started

### Development

To run the app locally in development mode:

```bash
npm run dev
```

This starts your app in development mode, rebuilding assets on file changes.

### Production

To build the app for production:

```bash
npm run build
```

### Deployment

#### Deploying to Netlify

This project is configured for deployment to Netlify. You have two options:

1. **Using Netlify CLI (Recommended)**:
   ```bash
   # Install Netlify CLI globally (if not already installed)
   npm install -g netlify-cli
   
   # Login to your Netlify account
   netlify login
   
   # Deploy to Netlify
   netlify deploy --prod
   ```

2. **Using Netlify Dashboard**:
   - Push your code to a Git repository (GitHub, GitLab, or BitBucket)
   - Create a new site in Netlify dashboard
   - Connect your repository
   - Set the build settings:
     - Build command: `npm run build`
     - Publish directory: `build/client`
   - Deploy the site

The project is already configured with:
- Proper Netlify Functions setup in [netlify/functions/server.js](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/netlify/functions/server.js)
- Correct [netlify.toml](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/netlify.toml) configuration
- Environment variables support for session secrets

#### Environment Variables

For the theme toggle functionality to work properly on Netlify, you need to set the following environment variable in your Netlify site settings:

- `SESSION_SECRET` - A random string used to sign the session cookie

You can set this in the Netlify dashboard under Site settings > Build & deploy > Environment.

## Project Structure

- [app/](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/app) - Contains the Remix application code
- [public/](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/public) - Static assets
- [netlify/functions/](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/netlify/functions) - Netlify Functions
- [netlify.toml](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/netlify.toml) - Netlify configuration

## Customization

To customize this portfolio for your own use:

1. Update the content in the [app/routes/](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/app/routes) directory
2. Replace images in the [public/](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/public) directory with your own
3. Update personal information in [app/config.json](file:///c:/Users/Lenovo/Desktop/PERSONAL/PRITI%20PORTFOLIO%20-%20Copy/app/config.json)
4. Modify styles in the CSS modules as needed