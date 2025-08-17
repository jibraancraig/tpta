# TPT Seller App - Vanilla JavaScript Version

A complete, working Teachers Pay Teachers seller dashboard built with vanilla JavaScript, HTML, and CSS.

## 🚀 Features

- **Dashboard Overview** - Sales metrics, product counts, and recent activity
- **Product Management** - View and manage your TPT products
- **Analytics** - Sales trends and product performance
- **SEO Tools** - SEO scoring and keyword suggestions
- **Social Media** - Social media performance tracking
- **Rankings** - Keyword ranking monitoring
- **Settings** - Account and workspace management
- **Multi-language Support** - English and Spanish
- **Responsive Design** - Works on all devices
- **Real-time Data** - Connected to Supabase backend

## 🛠️ Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Styling**: Tailwind CSS (via CDN)
- **Backend**: Supabase (PostgreSQL + Auth)
- **Server**: Live Server (development) or any HTTP server

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd tpt-database
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 🚀 Alternative Server Options

### Option 1: Live Server (Recommended for Development)
```bash
npm run dev
# Opens at http://localhost:8080
```

### Option 2: Python HTTP Server
```bash
npm run serve
# Opens at http://localhost:8000
```

### Option 3: Node.js HTTP Server
```bash
npm run serve-node
# Opens at http://localhost:8000
```

### Option 4: Open index.html directly
Simply double-click `index.html` to open in your browser (no server needed)

## 🌟 Key Benefits of Vanilla JavaScript

✅ **No Build Process** - Instant development, no compilation needed  
✅ **No Dependencies** - Everything loads from CDN or is built-in  
✅ **Fast Loading** - Smaller bundle size, faster performance  
✅ **Easy Debugging** - Standard browser dev tools work perfectly  
✅ **Portable** - Can run on any web server or even locally  
✅ **Maintainable** - Simple, readable code structure  

## 📁 Project Structure

```
tpt-database/
├── index.html          # Main HTML file
├── app.js             # JavaScript application logic
├── package.json       # Project configuration
├── README.md          # This file
└── src/               # Next.js version (alternative)
    └── app/           # React components
```

## 🔧 Configuration

The app is pre-configured with:
- Supabase backend connection
- Tailwind CSS styling
- Multi-language support (EN/ES)
- Mock data for development

## 🎯 Usage

1. **Dashboard**: View your overall performance metrics
2. **Products**: Manage your TPT product catalog
3. **Analytics**: Analyze sales and performance data
4. **SEO**: Optimize your product listings
5. **Social**: Track social media engagement
6. **Rankings**: Monitor keyword performance
7. **Settings**: Configure your account

## 🌍 Language Support

- **English** (default)
- **Español** (Spanish)

Click the language switcher in the top-right corner to change languages.

## 🚨 Troubleshooting

### App stuck on loading screen?
- Check browser console for errors
- Verify Supabase connection
- Try refreshing the page

### Styling not loading?
- Ensure internet connection (Tailwind CSS loads from CDN)
- Check browser console for CSS errors

### Navigation not working?
- Make sure JavaScript is enabled
- Check browser console for JavaScript errors

## 🔄 Migration from Next.js

This vanilla JavaScript version includes all the same features as the Next.js version:
- Same UI components and layout
- Same functionality and data flow
- Same Supabase integration
- Same multi-language support

The main difference is no React/Next.js complexity - just pure HTML, CSS, and JavaScript!

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - see LICENSE file for details.

---

**Built with ❤️ for TPT Sellers**
