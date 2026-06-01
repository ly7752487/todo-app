# 📝 To-Do List Application

A modern, responsive to-do list web application with local storage functionality built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **✅ Add Tasks**: Add new tasks with a simple input interface
- **☑️ Mark Complete**: Click checkboxes to mark tasks as done/undone
- **~~Strikethrough~~**: Completed tasks display with a strikethrough
- **🗑️ Delete Tasks**: Remove tasks with the delete button
- **📊 Statistics**: Real-time count of completed and active tasks
- **💾 Local Storage**: All data persists in browser, survives page refresh
- **📱 Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **🎨 Modern UI**: Clean, contemporary design with smooth animations
- **🔒 Security**: XSS protection with HTML escaping

## 🎯 Technical Stack

- **HTML5**: Semantic page structure
- **CSS3**: Modern styling with gradients, shadows, and animations
- **JavaScript (Vanilla)**: No dependencies, pure DOM manipulation
- **LocalStorage API**: Client-side data persistence

## 🚀 Getting Started

### Option 1: Direct File Access
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start adding tasks!

### Option 2: GitHub Pages (if enabled)
Visit your repository's GitHub Pages URL to use the app online.

## 📁 File Structure

```
todo-app/
├── index.html      # Page structure and markup
├── styles.css      # Styling and responsive design
├── script.js       # Application logic and localStorage management
└── README.md       # Documentation
```

## 🎨 Design Features

- **Color Scheme**: Cool blue gradients with purple accents
- **Rounded UI**: 10px border-radius for buttons and inputs
- **Shadows**: Subtle depth with box-shadow effects
- **Animations**: Smooth transitions and slide-in effects
- **Mobile-First**: Responsive breakpoints for all screen sizes

## 💾 Data Storage

Data is automatically saved to the browser's `localStorage` under the key `todoList`. Each task object contains:

```javascript
{
  id: timestamp,           // Unique identifier
  text: "Task content",    // Task description
  completed: false,        // Completion status
  createdAt: ISO_DATE      // Creation timestamp
}
```

## 🔧 How to Use

1. **Add a Task**: 
   - Type in the input field
   - Press Enter or click "Add" button

2. **Complete a Task**:
   - Click the checkbox next to the task
   - Task will show with a strikethrough

3. **Delete a Task**:
   - Click the "Delete" button
   - Confirm the deletion

4. **View Statistics**:
   - Check the counters at the top
   - Shows active and completed task counts

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛡️ Security

- HTML entities are properly escaped to prevent XSS attacks
- All user input is sanitized before rendering
- No external dependencies or CDN vulnerabilities

## 🎓 Learning Resources

This project demonstrates:
- DOM manipulation without frameworks
- LocalStorage API usage
- Event handling (click, keypress, change)
- CSS Grid and Flexbox layouts
- Responsive design patterns
- Component-based thinking in vanilla JS

## 📝 Customization

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #3b82f6;      /* Main blue */
    --primary-hover: #2563eb;      /* Darker blue */
    --success-color: #10b981;      /* Green */
    --danger-color: #ef4444;       /* Red */
}
```

### Add New Features
Extend `script.js` to add:
- Task categories
- Due dates
- Priority levels
- Task filtering
- Export/import functionality

## 🐛 Troubleshooting

**Tasks disappearing after refresh?**
- Check if localStorage is enabled in your browser
- Check browser console for errors
- Clear browser cache and try again

**Styles not loading?**
- Ensure `styles.css` is in the same directory as `index.html`
- Check browser console for 404 errors

**JavaScript not working?**
- Ensure `script.js` is in the same directory
- Check if JavaScript is enabled in your browser
- Open browser developer tools (F12) to see console errors

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📧 Support

If you encounter any issues, please:
1. Check the Troubleshooting section above
2. Review the browser console for error messages
3. Open an issue on GitHub

---

**Happy organizing! 🎉**
