# University Landing Pages - Assignment Project

This project contains two single-page landing pages for private universities with integrated lead forms, API endpoints, and responsive design.

## 📋 Project Structure

```
KOLLEGEAPPLY/
├── index.html              # Landing Page 1 - Tech Innovation University
├── university2.html        # Landing Page 2 - Global Business Institute
├── styles/
│   └── style.css          # Modern responsive CSS
├── js/
│   └── script.js          # JavaScript functionality
├── api/
│   ├── fees.json          # Simple JSON API (fee structure)
│   ├── courses.json       # Nested JSON API (course details)
│   └── placements.json    # Additional nested JSON API
└── README.md              # This file
```

## ✨ Features

### Landing Pages
- ✅ Two complete single-page landing pages for different universities
- ✅ All required sections: Overview, Courses, Fees, Placements, Facilities
- ✅ Three CTAs: "Check Course-wise Fees", "Download Brochure", "Apply Now"
- ✅ Fully responsive design (mobile & desktop)
- ✅ Modern UI/UX with smooth animations

### Lead Form
- ✅ All required fields:
  - Full Name
  - Email
  - Phone Number (10-digit, India validation)
  - State (All 36 Indian states + UTs)
  - Course Interested
  - Intake Year
  - Consent Checkbox
- ✅ Integrated with Pipedream API workflow
- ✅ Success/Error messages without page refresh
- ✅ Form validation and error handling

### API Endpoints
- ✅ **Simple JSON API**: `api/fees.json` - Returns simple fee structure
- ✅ **Nested JSON API**: `api/courses.json` - Returns nested course information
- ✅ **Additional API**: `api/placements.json` - Nested placement data

### Modal
- ✅ "Check Course-wise Fees" opens modal with dynamic fee ranges
- ✅ Data fetched from JSON API
- ✅ Beautiful presentation with fee ranges

### Responsive Design
- ✅ Mobile-first approach
- ✅ Tablet and desktop optimized
- ✅ Smooth animations and transitions
- ✅ Touch-friendly interface

## 🚀 Deployment

### Free Hosting Options with SSL

1. **Netlify** (Recommended)
   - Go to [netlify.com](https://www.netlify.com)
   - Drag and drop your project folder
   - SSL is automatically enabled
   - Get a free `.netlify.app` domain

2. **Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository or upload folder
   - SSL is automatically enabled

3. **GitHub Pages**
   - Push code to GitHub repository
   - Go to Settings > Pages
   - Enable GitHub Pages
   - SSL is automatically enabled for `.github.io` domains

4. **Firebase Hosting**
   - Install Firebase CLI: `npm install -g firebase-tools`
   - Run `firebase init hosting`
   - Deploy: `firebase deploy`

### Pipedream Integration

The form is configured to send data to:
```
https://eocp2ff32b9g81x.m.pipedream.net
```

To set up your own Pipedream workflow:
1. Go to [pipedream.com](https://pipedream.com)
2. Create a new HTTP API workflow
3. Copy the endpoint URL
4. Update the `PIPEDREAM_ENDPOINT` constant in `js/script.js`

## 📱 Testing

### Desktop Testing
- Open `index.html` or `university2.html` in a browser
- Test all sections and navigation
- Test form submission
- Test modal functionality

### Mobile Testing
- Use browser DevTools (F12) > Toggle device toolbar
- Test on various screen sizes (320px, 375px, 768px, 1024px)
- Test touch interactions
- Test form on mobile keyboard

## 🔧 Customization

### Changing University Information
- Edit content in `index.html` or `university2.html`
- Update colors in `styles/style.css` (CSS variables at top)
- Modify course data in `api/courses.json`
- Update fee structure in `api/fees.json`

### Styling
- All colors are defined as CSS variables in `:root`
- Easy to customize by changing variable values
- Responsive breakpoints: 768px (tablet), 480px (mobile)

## 📊 API Endpoints

### Simple JSON API
**Endpoint**: `api/fees.json`
```json
{
  "fees": [
    {
      "course": "B.Tech Computer Science",
      "annualFee": 250000,
      "duration": 4
    }
  ]
}
```

### Nested JSON API
**Endpoint**: `api/courses.json`
```json
{
  "courses": {
    "engineering": {
      "undergraduate": [
        {
          "name": "B.Tech Computer Science",
          "specializations": [...]
        }
      ]
    }
  }
}
```

## ✅ Assignment Checklist

- [x] Two Single-Page Landing Pages
- [x] Lead Form with all required fields
- [x] Pipedream API integration
- [x] Simple JSON API (fees.json)
- [x] Nested JSON API (courses.json)
- [x] Mobile & Desktop Responsive
- [x] Modal for Course-wise Fees
- [x] All Indian States in dropdown
- [x] Form validation
- [x] Success/Error messages
- [x] Download Brochure functionality
- [x] Modern UI/UX

## 📝 Notes

- The form submits to Pipedream endpoint (update if needed)
- All APIs are static JSON files (can be converted to dynamic APIs)
- SSL is automatically provided by hosting platforms
- No backend server required for static hosting

## 🎨 Design Features

- Modern gradient hero sections
- Smooth scroll animations
- Hover effects on cards
- Professional color scheme
- Clean typography
- Icon-based visual elements
- Responsive grid layouts

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Verify Pipedream endpoint is working
3. Ensure all files are in correct directories
4. Test on different browsers

---

**Good luck with your assignment! 🎓**

