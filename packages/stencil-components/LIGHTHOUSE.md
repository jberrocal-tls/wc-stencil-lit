# Lighthouse Performance Audit

This document explains how to run Lighthouse performance audits on the Stencil components.

## Prerequisites

### Chrome/Chromium Browser

Lighthouse requires Chrome or Chromium to be installed. The `find-chrome.sh` script will automatically detect Chrome in common locations.

**Installation instructions:**

- **Linux (Debian/Ubuntu)**:
  ```bash
  sudo apt-get update
  sudo apt-get install chromium-browser
  ```

- **Linux (RHEL/CentOS)**:
  ```bash
  sudo yum install chromium
  ```

- **macOS**:
  ```bash
  brew install --cask google-chrome
  ```

- **Manual installation**:
  Download from [https://www.google.com/chrome/](https://www.google.com/chrome/)

### Custom Chrome Path

If Chrome is installed in a non-standard location, set the `CHROME_PATH` environment variable:

```bash
export CHROME_PATH=/path/to/chrome
npm run lighthouse
```

## Running Lighthouse

### Quick Start

```bash
npm run lighthouse
```

This command will:
1. Build the Stencil components
2. Start a local web server on port 3002
3. Wait for the server to be ready
4. Run Lighthouse audit with the configuration from `lighthouse.config.js`
5. Generate an HTML report at `./lighthouse-report.html`
6. Clean up the server process

### Configuration

The Lighthouse configuration is defined in `lighthouse.config.js`:

- **Categories**: Performance, Accessibility, Best Practices, SEO
- **Form Factor**: Desktop
- **Throttling**: Minimal (desktop-class connection)
- **Screen Size**: 1350x940 pixels

### View Results

After the audit completes, open the generated report:

```bash
open lighthouse-report.html  # macOS
xdg-open lighthouse-report.html  # Linux
```

## Troubleshooting

### Error: Chrome not found

If you see an error about Chrome not being found:

1. Install Chrome/Chromium using the instructions above
2. Or set the `CHROME_PATH` environment variable to point to your Chrome installation

### Error: Server not ready

If the server doesn't start in time (30 seconds):

1. Check if port 3002 is already in use:
   ```bash
   lsof -i :3002  # Linux/macOS
   netstat -ano | findstr :3002  # Windows
   ```

2. Kill any existing processes on port 3002
3. Try running the build separately to check for errors:
   ```bash
   npm run build
   ```

### Error: CHROME_INTERSTITIAL_ERROR

This error typically means:
- The server wasn't ready when Lighthouse tried to connect
- The `wait-for-server.sh` script should handle this automatically
- If it persists, try increasing the timeout in `wait-for-server.sh`

## Files

- **package.json**: Contains the `lighthouse` npm script
- **lighthouse.config.js**: Lighthouse configuration settings
- **wait-for-server.sh**: Script to wait for the dev server to be ready
- **find-chrome.sh**: Script to automatically find Chrome/Chromium installation
- **lighthouse-report.html**: Generated audit report (gitignored)

## CI/CD Integration

For CI/CD pipelines, ensure Chrome is installed in your build environment:

### GitHub Actions Example

```yaml
- name: Install Chrome
  run: |
    sudo apt-get update
    sudo apt-get install -y chromium-browser

- name: Run Lighthouse
  run: npm run lighthouse
```

### Docker Example

```dockerfile
# Install Chromium in your Dockerfile
RUN apt-get update && apt-get install -y chromium-browser

# Set Chrome path
ENV CHROME_PATH=/usr/bin/chromium-browser
```

## Performance Optimization Tips

Based on Lighthouse results, consider:

1. **Performance**:
   - Minimize JavaScript bundle size
   - Implement code splitting
   - Optimize images and assets
   - Use lazy loading for components

2. **Accessibility**:
   - Add proper ARIA labels
   - Ensure sufficient color contrast
   - Implement keyboard navigation

3. **Best Practices**:
   - Use HTTPS (in production)
   - Set proper Content Security Policy
   - Optimize resource loading

4. **SEO**:
   - Add meta descriptions
   - Use semantic HTML
   - Ensure proper heading hierarchy
