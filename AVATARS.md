# Avatar Feature

## 🎭 Item Avatars

Each budget item can now have a custom avatar image!

## ✨ Features

### 🖼️ Avatar Display
- **Round avatar circle** (60x60px)
- **Gradient placeholder** with first letter of item name
- **Smooth hover effects** with scaling
- **Professional shadow** and border

### 📤 Upload Avatar
- Click **avatar circle** or **+ button** to upload
- Supports all image formats (PNG, JPG, GIF, WebP, etc.)
- **Max file size**: 2MB
- **Automatic resize** to fit circle
- **Base64 encoding** - stored directly in JSON

### 🎨 Visual Features
- **Gradient background** (purple) when no image
- **First letter placeholder** from item name
- **Hover zoom effect** (1.05x scale)
- **Professional shadows** and borders
- **Remove button** appears on hover (red X)

### 🔧 How to Use

1. **Add Avatar**:
   - Click on the avatar circle or + button
   - Select an image from your computer
   - Image appears instantly

2. **Change Avatar**:
   - Click avatar circle again
   - Choose a new image
   - Replaces the old one

3. **Remove Avatar**:
   - Hover over avatar
   - Click the red × button in top-left corner
   - Reverts to letter placeholder

## 🎯 Technical Details

### Storage
- Avatars stored as **Base64 data URLs**
- Saved in item's `avatar` property
- Persists in `data/calculations.json`
- No separate file storage needed

### File Validation
- ✅ Image type validation
- ✅ 2MB size limit
- ✅ Error messages for invalid files
- ✅ Prevents non-image uploads

### Data Structure
```json
{
  "name": "Marketing Campaign",
  "amount": 15000,
  "avatar": "data:image/png;base64,iVBORw0KG...",
  "attributes": [...]
}
```

### Performance
- Base64 images load instantly
- No network requests needed
- Cached with calculation data
- Efficient for small images

## 🎨 Design Specifications

### Avatar Circle
- **Size**: 60px × 60px
- **Border Radius**: 50% (perfect circle)
- **Border**: 3px white
- **Shadow**: 0 2px 8px rgba(0,0,0,0.1)
- **Background**: Linear gradient (purple)

### Upload Button (+)
- **Size**: 24px × 24px
- **Position**: Bottom-right corner
- **Color**: Purple (#667eea)
- **Icon**: + symbol

### Remove Button (×)
- **Size**: 20px × 20px
- **Position**: Top-left corner
- **Color**: Red (#ef4444)
- **Visibility**: Hidden, shows on hover

### Placeholder
- **Text**: First letter of item name
- **Font Size**: 20px
- **Color**: White with transparency
- **Fallback**: "?" if no name

## 📱 Responsive Design

### Desktop
- Full size avatars (60px)
- All buttons visible on hover
- Smooth animations

### Mobile
- Maintains size for visibility
- Touch-friendly tap targets
- Adjusted grid layout

## 🎭 Use Cases

- **Team Members**: Assign budget items to people
- **Departments**: Visual identification of departments
- **Projects**: Project logos or icons
- **Categories**: Visual categorization
- **Branding**: Company logos for vendors
- **Personal**: Personal touch to items

## ⚡ Best Practices

### Image Selection
- Use **square images** for best fit
- Recommended: **500x500px** or smaller
- Keep files **under 500KB** for best performance
- Use **clear, recognizable** images
- **Logos** work great in circles

### Naming
- Name items before uploading avatar
- First letter updates automatically
- Helps with placeholder generation

### Organization
- Use consistent image style across items
- Consider using icons or logos
- Keep visual hierarchy clear

## 🔮 Future Enhancements

Possible additions:
- 🎨 Built-in icon library
- 🌈 Color picker for placeholders
- 📐 Image cropping tool
- 🖼️ Avatar gallery/templates
- 👥 Default avatar sets
- 🔗 Load from URL option

## ✅ Validation Rules

- ✅ Must be an image file
- ✅ Maximum 2MB file size
- ✅ Supported formats: JPG, PNG, GIF, WebP, SVG
- ✅ Automatically converts to Base64
- ✅ Error messages for invalid uploads

---

Avatars make budget items more visual and engaging! 🎨✨
