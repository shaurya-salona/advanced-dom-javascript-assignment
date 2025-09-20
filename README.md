# Advanced DOM & JavaScript Assignment

This repository contains two interactive web applications built with vanilla JavaScript, demonstrating advanced DOM manipulation techniques, event handling, and modern web development practices.

## 🚀 Projects Overview

### 1. Smart Contact Form (`contact-form/`)
A sophisticated contact form with real-time validation, message history, and data persistence.

### 2. Dynamic Todo List (`todo-app/`)
A feature-rich todo application with search, filtering, and local storage capabilities.

## 📁 Project Structure

```
advanced-dom-javascript-assignment/
├── contact-form/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── todo-app/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## 🎯 Features Implemented

### Smart Contact Form Features

#### ✅ Form Validation
- **Real-time validation**: Instant feedback as users type
- **Debounced validation**: 300ms delay to optimize performance
- **Field requirements**:
  - Name: Minimum 2 characters
  - Email: Valid email format validation
  - Message: Minimum 10 characters
- **Visual feedback**: Error states with color-coded borders and messages

#### ✅ Message Management
- **Message history**: Display all submitted messages
- **localStorage persistence**: Messages survive page refresh
- **Delete functionality**: Remove individual messages with confirmation
- **Event delegation**: Single event listener for all delete buttons
- **Empty state**: User-friendly message when no messages exist

#### ✅ User Experience
- **Success notifications**: Confirmation when messages are sent
- **Responsive design**: Works on desktop and mobile devices
- **Modern UI**: Gradient backgrounds, smooth animations, and hover effects
- **Form reset**: Clear form after successful submission

### Dynamic Todo List Features

#### ✅ Todo Management
- **Add todos**: Input field with Add button and Enter key support
- **Display todos**: Clean list with checkboxes and timestamps
- **Mark complete**: Toggle completion status with visual feedback
- **Delete todos**: Remove individual todos with hover-revealed delete buttons
- **Todo counter**: Real-time count of total and completed todos
- **localStorage**: Persistent storage across browser sessions

#### ✅ Search & Filter
- **Debounced search**: 400ms delay for optimal performance
- **Live filtering**: Real-time results as user types
- **Filter options**: All, Active, Completed todos
- **No results state**: Clear messaging when no todos match criteria
- **Smart timestamps**: Relative time display (hours, days, weeks)

#### ✅ Advanced Features
- **Event delegation**: Efficient handling of dynamic content
- **Unique IDs**: Each todo has a timestamp-based unique identifier
- **Data structure**: Comprehensive todo objects with metadata
- **Error handling**: Graceful localStorage error management
- **Responsive design**: Mobile-optimized interface

## 🛠️ Technical Implementation

### Key Technologies Used
- **Vanilla JavaScript**: No frameworks or libraries
- **HTML5**: Semantic markup and modern form elements
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **localStorage API**: Client-side data persistence
- **DOM APIs**: Advanced manipulation and event handling

### Advanced JavaScript Techniques

#### Debouncing Implementation
```javascript
debouncedValidation(event, fieldName) {
    if (this.validationTimers[fieldName]) {
        clearTimeout(this.validationTimers[fieldName]);
    }
    
    this.validationTimers[fieldName] = setTimeout(() => {
        this.validateField(event.target, fieldName);
    }, 300);
}
```

#### Event Delegation
```javascript
this.messagesList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const messageId = parseInt(e.target.getAttribute('data-id'));
        this.deleteMessage(messageId);
    }
});
```

#### Data Persistence
```javascript
saveTodos() {
    try {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    } catch (error) {
        console.error('Error saving todos to localStorage:', error);
    }
}
```

### Data Structures

#### Contact Message Object
```javascript
{
    id: 1642123456789,
    name: "John Doe",
    email: "john@email.com",
    message: "Hello, this is a test message...",
    timestamp: "2024-01-15T10:30:00.000Z"
}
```

#### Todo Object
```javascript
{
    id: 1642123456789,
    text: "Learn JavaScript DOM",
    completed: false,
    createdAt: "2024-01-15T10:30:00.000Z"
}
```

## 🎨 Design Features

### Modern UI Elements
- **Gradient backgrounds**: Beautiful color transitions
- **Smooth animations**: Hover effects and transitions
- **Card-based layout**: Clean, organized content presentation
- **Responsive design**: Mobile-first approach
- **Accessibility**: Proper labels, focus states, and keyboard navigation

### Color Scheme
- **Primary**: Blue gradient (#4facfe to #00f2fe)
- **Success**: Green gradient (#56ab2f to #a8e6cf)
- **Error**: Red gradient (#ff6b6b to #ee5a52)
- **Neutral**: Grays and whites for text and backgrounds

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- No additional dependencies required

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/[your-username]/advanced-dom-javascript-assignment.git
   ```

2. Navigate to the project directory:
   ```bash
   cd advanced-dom-javascript-assignment
   ```

3. Open the applications:
   - **Contact Form**: Open `contact-form/index.html` in your browser
   - **Todo App**: Open `todo-app/index.html` in your browser

### Usage

#### Contact Form
1. Fill in the name, email, and message fields
2. Watch real-time validation feedback
3. Submit the form to see success message
4. View message history below the form
5. Delete messages using the delete buttons

#### Todo App
1. Add new todos using the input field
2. Mark todos as complete by clicking checkboxes
3. Search todos using the search bar
4. Filter todos by status (All/Active/Completed)
5. Delete todos using the delete buttons (hover to reveal)

## 🔧 Browser Compatibility

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## 📱 Responsive Design

Both applications are fully responsive and optimized for:
- **Desktop**: Full feature set with hover effects
- **Tablet**: Touch-friendly interface
- **Mobile**: Stacked layout with larger touch targets

## 🧪 Testing

### Manual Testing Checklist

#### Contact Form
- [ ] Form validation works for all fields
- [ ] Debounced validation delays properly
- [ ] Messages persist after page refresh
- [ ] Delete functionality works
- [ ] Success messages display correctly
- [ ] Responsive design on mobile

#### Todo App
- [ ] Add todos functionality
- [ ] Toggle completion status
- [ ] Delete todos
- [ ] Search with debouncing
- [ ] Filter by status
- [ ] Data persistence
- [ ] Responsive design

## 🎓 Learning Objectives Achieved

This project demonstrates mastery of:

1. **DOM Manipulation**: Creating, updating, and removing elements
2. **Event Handling**: addEventListener, event delegation, and custom events
3. **Form Validation**: Real-time and debounced validation
4. **Data Persistence**: localStorage API usage
5. **Performance Optimization**: Debouncing and event delegation
6. **Modern JavaScript**: ES6+ features and best practices
7. **Responsive Design**: Mobile-first CSS approach
8. **User Experience**: Intuitive interfaces and feedback

## 🔮 Future Enhancements

### Potential Improvements
- **Contact Form**:
  - Email sending functionality
  - Message categories/tags
  - Export messages to CSV
  - Message search functionality

- **Todo App**:
  - Due dates and reminders
  - Todo categories/projects
  - Drag and drop reordering
  - Export/import functionality
  - Dark mode toggle

## 📄 License

This project is created for educational purposes as part of a DOM & JavaScript assignment.

## 👨‍💻 Author

Created as part of an advanced DOM & JavaScript assignment demonstrating modern web development techniques with vanilla JavaScript.

---

**Note**: This project showcases advanced DOM manipulation, event handling, and modern web development practices using only vanilla JavaScript, HTML, and CSS.
